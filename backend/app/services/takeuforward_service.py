from __future__ import annotations
import json
from datetime import datetime, timezone

from ..config import settings
from .heatmap_utils import build_365_day_window, compute_streaks
from .http_client import fetch_text

TUF_PROFILE_BASE = "https://takeuforward.org/profile"


def _extract_balanced_json(text: str, start_idx: int) -> dict | None:
    """Extract a JSON object starting at the first '{' at or after start_idx."""
    brace_start = text.find("{", start_idx)
    if brace_start == -1:
        return None
    depth = 0
    in_string = False
    escape = False
    for i in range(brace_start, len(text)):
        ch = text[i]
        if escape:
            escape = False
            continue
        if ch == "\\":
            escape = True
            continue
        if ch == '"':
            in_string = not in_string
            continue
        if not in_string:
            if ch == "{":
                depth += 1
            elif ch == "}":
                depth -= 1
                if depth == 0:
                    raw = text[brace_start : i + 1]
                    try:
                        return json.loads(raw)
                    except json.JSONDecodeError:
                        return None
    return None


def _parse_tuf_html(html: str) -> tuple[dict, dict]:
    """Parse initialHeatmap and dsaProgress from Take U Forward's Next.js RSC payload."""
    unescaped = html.replace('\\"', '"')

    heatmap_idx = unescaped.find('"initialHeatmap":')
    if heatmap_idx == -1:
        raise RuntimeError("Could not locate initialHeatmap in Take U Forward profile")
    heatmap_obj = _extract_balanced_json(unescaped, heatmap_idx + len('"initialHeatmap":'))
    if not heatmap_obj:
        raise RuntimeError("Failed to parse initialHeatmap JSON")

    dsa_idx = unescaped.find('"dsaProgress":')
    dsa_obj = {}
    if dsa_idx != -1:
        parsed_dsa = _extract_balanced_json(unescaped, dsa_idx + len('"dsaProgress":'))
        if parsed_dsa:
            dsa_obj = parsed_dsa

    return heatmap_obj, dsa_obj


async def fetch_takeuforward_activity(username: str | None = None) -> dict:
    user = username or settings.TUF_USERNAME
    profile_url = f"{TUF_PROFILE_BASE}/{user}"

    html = await fetch_text(
        profile_url,
        headers={
            "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36"
        },
    )

    heatmap_obj, dsa_obj = _parse_tuf_html(html)
    stats = heatmap_obj.get("stats") or {}
    raw_days = heatmap_obj.get("heatmapData") or []

    counts_by_date: dict[str, int] = {}
    for item in raw_days:
        d = item.get("date")
        if d:
            counts_by_date[d] = int(item.get("count", 0))

    heatmap = build_365_day_window(counts_by_date)
    current_streak, computed_longest = compute_streaks(heatmap)

    tuf_dsa = (dsa_obj.get("byPlatform") or {}).get("TUF") or {}
    categories = [
        {
            "label": str(c.get("label", "")),
            "solved": int(c.get("solved", 0)),
            "total": int(c.get("total", 0)),
        }
        for c in (tuf_dsa.get("categories") or [])
    ]
    topics = [
        {
            "label": str(t.get("label", "")),
            "solved": int(t.get("solved", 0)),
            "total": int(t.get("total", 0)),
        }
        for t in (tuf_dsa.get("topics") or [])
    ]

    return {
        "platform": "takeuforward",
        "username": user,
        "profile_url": profile_url,
        "total_contributions": int(stats.get("totalContributions", sum(counts_by_date.values()))),
        "active_days": int(stats.get("activeDays", sum(1 for d in heatmap if d["count"] > 0))),
        "best_streak": int(stats.get("bestStreak", computed_longest)),
        "current_streak": current_streak,
        "contests": int(stats.get("contests", 0)),
        "dsa_solved": int(tuf_dsa.get("solved", 0)),
        "dsa_total": int(tuf_dsa.get("total", 0)),
        "categories": categories,
        "topics": topics,
        "heatmap": heatmap,
        "data_source": "Take U Forward Public Profile (SSR Data)",
        "last_synced": datetime.now(timezone.utc).isoformat(),
        "is_stale": False,
        "error": None,
    }
