from __future__ import annotations
import asyncio
import time
from collections import defaultdict
from datetime import datetime, timezone
from fastapi import FastAPI, HTTPException, Query, Request
from fastapi.middleware.cors import CORSMiddleware

from .cache import cache
from .config import settings
from .models import ActivitySummaryResponse, ContactRequest, ContactResponse
from .services.email_service import send_contact_email
from .services.github_service import fetch_github_activity
from .services.leetcode_service import fetch_leetcode_activity
from .services.takeuforward_service import fetch_takeuforward_activity

app = FastAPI(
    title="Aritra Ghorai Coding Activity API",
    version="1.0.0",
    description="Real-time coding activity aggregator and contact service for Aritra Ghorai's portfolio.",
)

ALLOWED_ORIGINS = [
    "https://aritraghorai053.github.io",
    "http://localhost:5173",
    "http://127.0.0.1:5173",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=ALLOWED_ORIGINS,
    allow_credentials=False,
    allow_methods=["GET", "POST", "OPTIONS"],
    allow_headers=["Content-Type", "Accept"],
)

# Simple in-memory sliding-window rate limiter (per IP: max 5 contact requests per 10 mins)
_CONTACT_RATE_WINDOW_SEC = 600
_CONTACT_RATE_LIMIT = 5
_contact_ip_hits: dict[str, list[float]] = defaultdict(list)


async def _get_all_platforms(force_refresh: bool = False) -> tuple[dict, dict, dict]:
    gh, lc, tuf = await asyncio.gather(
        cache.get_or_fetch("github", fetch_github_activity, force_refresh=force_refresh),
        cache.get_or_fetch("leetcode", fetch_leetcode_activity, force_refresh=force_refresh),
        cache.get_or_fetch("takeuforward", fetch_takeuforward_activity, force_refresh=force_refresh),
        return_exceptions=True,
    )

    def _ensure_dict(res, platform: str) -> dict:
        if isinstance(res, Exception):
            raise HTTPException(status_code=502, detail=f"{platform} upstream error: {res}")
        return res

    return (
        _ensure_dict(gh, "GitHub"),
        _ensure_dict(lc, "LeetCode"),
        _ensure_dict(tuf, "Take U Forward"),
    )


def _build_unified_heatmap(gh: dict, lc: dict, tuf: dict) -> list[dict]:
    gh_map = {d["date"]: d for d in gh.get("heatmap", [])}
    lc_map = {d["date"]: d for d in lc.get("heatmap", [])}
    tuf_map = {d["date"]: d for d in tuf.get("heatmap", [])}

    dates = sorted(set(gh_map.keys()) | set(lc_map.keys()) | set(tuf_map.keys()))
    unified: list[dict] = []
    for dt in dates:
        g = gh_map.get(dt, {"count": 0, "level": 0})
        l = lc_map.get(dt, {"count": 0, "level": 0})
        t = tuf_map.get(dt, {"count": 0, "level": 0})
        # Use max normalized intensity across platforms rather than summing incompatible units
        combined_level = max(int(g["level"]), int(l["level"]), int(t["level"]))
        unified.append(
            {
                "date": dt,
                "github_count": int(g["count"]),
                "github_level": int(g["level"]),
                "leetcode_count": int(l["count"]),
                "leetcode_level": int(l["level"]),
                "tuf_count": int(t["count"]),
                "tuf_level": int(t["level"]),
                "combined_level": combined_level,
            }
        )
    return unified


def _build_monthly_activity(unified: list[dict]) -> list[dict]:
    buckets: dict[str, dict[str, int]] = defaultdict(
        lambda: {"github_contributions": 0, "leetcode_submissions": 0, "tuf_contributions": 0}
    )
    for day in unified:
        ym = day["date"][:7]  # YYYY-MM
        buckets[ym]["github_contributions"] += day["github_count"]
        buckets[ym]["leetcode_submissions"] += day["leetcode_count"]
        buckets[ym]["tuf_contributions"] += day["tuf_count"]

    return [
        {"month": ym, **buckets[ym]}
        for ym in sorted(buckets.keys())
    ]


@app.get("/api/health")
async def health():
    return {"status": "ok", "timestamp": datetime.now(timezone.utc).isoformat()}


@app.get("/api/activity/github")
async def get_github(refresh: bool = Query(False)):
    try:
        return await cache.get_or_fetch("github", fetch_github_activity, force_refresh=refresh)
    except Exception as exc:
        raise HTTPException(status_code=502, detail=str(exc))


@app.get("/api/activity/leetcode")
async def get_leetcode(refresh: bool = Query(False)):
    try:
        return await cache.get_or_fetch("leetcode", fetch_leetcode_activity, force_refresh=refresh)
    except Exception as exc:
        raise HTTPException(status_code=502, detail=str(exc))


@app.get("/api/activity/takeuforward")
async def get_takeuforward(refresh: bool = Query(False)):
    try:
        return await cache.get_or_fetch("takeuforward", fetch_takeuforward_activity, force_refresh=refresh)
    except Exception as exc:
        raise HTTPException(status_code=502, detail=str(exc))


@app.get("/api/activity/history")
async def get_history(platform: str = Query("all")):
    gh, lc, tuf = await _get_all_platforms(force_refresh=False)
    unified = _build_unified_heatmap(gh, lc, tuf)
    monthly = _build_monthly_activity(unified)

    if platform == "github":
        return {"platform": "github", "heatmap": gh["heatmap"], "monthly": monthly}
    if platform == "leetcode":
        return {"platform": "leetcode", "heatmap": lc["heatmap"], "monthly": monthly}
    if platform == "takeuforward":
        return {"platform": "takeuforward", "heatmap": tuf["heatmap"], "monthly": monthly}
    return {"platform": "all", "unified_heatmap": unified, "monthly": monthly}


@app.get("/api/activity/summary", response_model=ActivitySummaryResponse)
async def get_summary(refresh: bool = Query(False)):
    gh, lc, tuf = await _get_all_platforms(force_refresh=refresh)
    unified = _build_unified_heatmap(gh, lc, tuf)
    monthly = _build_monthly_activity(unified)

    return {
        "generated_at": datetime.now(timezone.utc).isoformat(),
        "cache_ttl_seconds": settings.CACHE_TTL_SECONDS,
        "github": gh,
        "leetcode": lc,
        "takeuforward": tuf,
        "monthly_activity": monthly,
        "unified_heatmap": unified,
        "meta": {
            "github": {
                "last_synced": gh["last_synced"],
                "is_stale": gh["is_stale"],
                "error": gh.get("error"),
                "data_source": gh["data_source"],
            },
            "leetcode": {
                "last_synced": lc["last_synced"],
                "is_stale": lc["is_stale"],
                "error": lc.get("error"),
                "data_source": lc["data_source"],
            },
            "takeuforward": {
                "last_synced": tuf["last_synced"],
                "is_stale": tuf["is_stale"],
                "error": tuf.get("error"),
                "data_source": tuf["data_source"],
            },
        },
    }


@app.post("/api/activity/refresh")
async def refresh_all():
    return await get_summary(refresh=True)


def _get_client_ip(request: Request) -> str:
    forwarded = request.headers.get("x-forwarded-for", "")
    if forwarded:
        return forwarded.split(",")[0].strip()
    return request.client.host if request.client else "unknown"


@app.post("/api/contact", response_model=ContactResponse)
async def submit_contact(payload: ContactRequest, request: Request):
    # Honeypot spam check: bots often fill hidden fields
    if payload.website:
        raise HTTPException(status_code=400, detail="Spam submission detected.")

    # Sliding-window rate limit per IP
    ip = _get_client_ip(request)
    now = time.time()
    recent = [t for t in _contact_ip_hits[ip] if (now - t) < _CONTACT_RATE_WINDOW_SEC]
    if len(recent) >= _CONTACT_RATE_LIMIT:
        raise HTTPException(
            status_code=429,
            detail="Too many messages sent recently. Please wait a few minutes and try again.",
        )
    recent.append(now)
    _contact_ip_hits[ip] = recent

    try:
        result = await send_contact_email(
            name=payload.name,
            email=payload.email,
            subject=payload.subject,
            message=payload.message,
        )
        email_id = result.get("id") if isinstance(result, dict) else None
        return ContactResponse(
            status="success",
            message="Your message has been delivered successfully. I'll get back to you soon!",
            id=email_id,
        )
    except RuntimeError as exc:
        raise HTTPException(status_code=500, detail=str(exc))
    except Exception as exc:
        raise HTTPException(
            status_code=502,
            detail=f"Failed to send email via Resend: {exc}",
        )
