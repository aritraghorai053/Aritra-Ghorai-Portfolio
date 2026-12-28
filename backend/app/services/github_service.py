from __future__ import annotations
import asyncio
import json
import subprocess
from datetime import datetime, timezone

from ..config import settings
from .heatmap_utils import build_365_day_window, compute_streaks
from .http_client import fetch_json

GITHUB_API = "https://api.github.com"
GITHUB_GRAPHQL = "https://api.github.com/graphql"
GITHUB_CONTRIBS_FALLBACK = "https://github-contributions-api.jogruber.de/v4"


def _github_headers() -> dict[str, str]:
    headers = {
        "Accept": "application/vnd.github+json",
        "User-Agent": "Aritra-Portfolio-Dashboard/1.0",
    }
    if settings.GITHUB_TOKEN:
        headers["Authorization"] = f"Bearer {settings.GITHUB_TOKEN}"
    return headers


def _format_event_summary(ev: dict) -> str:
    etype = ev.get("type", "Activity")
    repo = ev.get("repo", {}).get("name", "")
    payload = ev.get("payload") or {}
    if etype == "PushEvent":
        commits = payload.get("commits") or []
        count = len(commits) or payload.get("size", 1)
        return f"Pushed {count} commit{'s' if count != 1 else ''} to {repo}"
    if etype == "CreateEvent":
        ref_type = payload.get("ref_type", "repository")
        return f"Created {ref_type} in {repo}"
    if etype == "PullRequestEvent":
        action = payload.get("action", "updated")
        return f"{action.capitalize()} pull request in {repo}"
    if etype == "WatchEvent":
        return f"Starred {repo}"
    if etype == "ForkEvent":
        return f"Forked {repo}"
    return f"{etype.replace('Event', '')} on {repo}"


async def _fetch_contributions(username: str) -> tuple[dict[str, int], dict[str, int], str]:
    """Fetch 365-day contribution counts via GraphQL (if token) or public mirror."""
    if settings.GITHUB_TOKEN:
        query = """
        query($login: String!) {
          user(login: $login) {
            contributionsCollection {
              contributionCalendar {
                totalContributions
                weeks {
                  contributionDays {
                    date
                    contributionCount
                    contributionLevel
                  }
                }
              }
            }
          }
        }
        """
        payload = json.dumps({"query": query, "variables": {"login": username}})
        def _curl_gql() -> dict:
            res = subprocess.run(
                [
                    "curl.exe", "-sS", "--max-time", "20", "-X", "POST", GITHUB_GRAPHQL,
                    "-H", "Content-Type: application/json",
                    "-H", f"Authorization: Bearer {settings.GITHUB_TOKEN}",
                    "-H", "User-Agent: Aritra-Portfolio-Dashboard/1.0",
                    "-d", payload,
                ],
                capture_output=True, text=True, timeout=25,
            )
            res.raise_for_status()
            return json.loads(res.stdout)

        gql_data = await asyncio.to_thread(_curl_gql)
        cal = (
            gql_data.get("data", {})
            .get("user", {})
            .get("contributionsCollection", {})
            .get("contributionCalendar")
        )
        if cal:
            level_map = {
                "NONE": 0,
                "FIRST_QUARTILE": 1,
                "SECOND_QUARTILE": 2,
                "THIRD_QUARTILE": 3,
                "FOURTH_QUARTILE": 4,
            }
            counts: dict[str, int] = {}
            levels: dict[str, int] = {}
            for week in cal.get("weeks", []):
                for day in week.get("contributionDays", []):
                    counts[day["date"]] = int(day["contributionCount"])
                    levels[day["date"]] = level_map.get(day["contributionLevel"], 0)
            return counts, levels, "GitHub REST + Authenticated GraphQL API"

    data = await fetch_json(
        f"{GITHUB_CONTRIBS_FALLBACK}/{username}?y=last",
        headers={"User-Agent": "Aritra-Portfolio-Dashboard/1.0"},
    )
    counts = {}
    levels = {}
    for item in data.get("contributions", []):
        counts[item["date"]] = int(item.get("count", 0))
        levels[item["date"]] = int(item.get("level", 0))
    return counts, levels, "GitHub Official REST API + Public Contributions Calendar"


async def fetch_github_activity(username: str | None = None) -> dict:
    user = username or settings.GITHUB_USERNAME
    headers = _github_headers()

    async def _safe_events():
        try:
            return await fetch_json(
                f"{GITHUB_API}/users/{user}/events/public?per_page=20",
                headers=headers,
            )
        except Exception:
            return []

    profile, repos_raw, events_raw, (counts, levels, data_source) = await asyncio.gather(
        fetch_json(f"{GITHUB_API}/users/{user}", headers=headers),
        fetch_json(f"{GITHUB_API}/users/{user}/repos?per_page=100&sort=updated", headers=headers),
        _safe_events(),
        _fetch_contributions(user),
    )

    total_stars = sum(int(r.get("stargazers_count", 0)) for r in repos_raw)
    sorted_repos = sorted(
        repos_raw,
        key=lambda r: (r.get("stargazers_count", 0), r.get("updated_at", "")),
        reverse=True,
    )
    top_repos = [
        {
            "name": r["name"],
            "description": r.get("description"),
            "url": r["html_url"],
            "stars": int(r.get("stargazers_count", 0)),
            "forks": int(r.get("forks_count", 0)),
            "language": r.get("language"),
            "updated_at": r.get("updated_at", ""),
        }
        for r in sorted_repos[:6]
    ]

    recent_events = [
        {
            "id": str(ev.get("id", "")),
            "type": ev.get("type", "Event").replace("Event", ""),
            "repo": (ev.get("repo") or {}).get("name", ""),
            "created_at": ev.get("created_at", ""),
            "summary": _format_event_summary(ev),
        }
        for ev in (events_raw[:10] if isinstance(events_raw, list) else [])
    ]

    heatmap = build_365_day_window(counts, levels)
    total_contribs = sum(d["count"] for d in heatmap)
    active_days = sum(1 for d in heatmap if d["count"] > 0)
    current_streak, longest_streak = compute_streaks(heatmap)

    return {
        "platform": "github",
        "username": user,
        "profile_url": profile.get("html_url", f"https://github.com/{user}"),
        "avatar_url": profile.get("avatar_url"),
        "name": profile.get("name") or user,
        "bio": profile.get("bio"),
        "public_repos": int(profile.get("public_repos", 0)),
        "followers": int(profile.get("followers", 0)),
        "following": int(profile.get("following", 0)),
        "total_stars": total_stars,
        "total_contributions_365d": total_contribs,
        "active_days_365d": active_days,
        "current_streak": current_streak,
        "longest_streak": longest_streak,
        "data_source": data_source,
        "top_repos": top_repos,
        "recent_events": recent_events,
        "heatmap": heatmap,
        "last_synced": datetime.now(timezone.utc).isoformat(),
        "is_stale": False,
        "error": None,
    }
