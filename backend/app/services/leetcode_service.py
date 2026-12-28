from __future__ import annotations
import asyncio
import json
import subprocess
from datetime import datetime, timezone
import httpx

from ..config import settings
from .heatmap_utils import build_365_day_window, compute_streaks
from .http_client import fetch_json

LEETCODE_GRAPHQL = "https://leetcode.com/graphql"
LEETCODE_FALLBACK_API = "https://leetcode-api-faisalshohag.vercel.app"

LEETCODE_QUERY = """
query($u: String!) {
  allQuestionsCount { difficulty count }
  matchedUser(username: $u) {
    username
    profile { ranking realName userAvatar }
    submitStats {
      acSubmissionNum { difficulty count submissions }
      totalSubmissionNum { difficulty count submissions }
    }
    userCalendar {
      streak
      totalActiveDays
      submissionCalendar
    }
  }
  userContestRanking(username: $u) {
    attendedContestsCount
    rating
    globalRanking
    topPercentage
  }
  recentAcSubmissionList(username: $u, limit: 15) {
    id
    title
    titleSlug
    timestamp
  }
}
"""


def _curl_graphql(username: str) -> dict:
    """Query LeetCode GraphQL via curl.exe to avoid Python TLS 499 rejections."""
    payload = json.dumps({"query": LEETCODE_QUERY, "variables": {"u": username}})
    res = subprocess.run(
        [
            "curl.exe",
            "-sS",
            "--max-time",
            "20",
            "-X",
            "POST",
            LEETCODE_GRAPHQL,
            "-H",
            "Content-Type: application/json",
            "-H",
            f"Referer: https://leetcode.com/u/{username}/",
            "-H",
            "User-Agent: Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
            "-d",
            payload,
        ],
        capture_output=True,
        text=True,
        timeout=25,
    )
    if res.returncode != 0:
        raise RuntimeError(f"curl failed: {res.stderr.strip()}")
    parsed = json.loads(res.stdout)
    if not parsed.get("data") or not parsed["data"].get("matchedUser"):
        raise RuntimeError("LeetCode GraphQL returned no matchedUser")
    return parsed["data"]


def _parse_calendar(raw_calendar: str | dict | None) -> dict[str, int]:
    if not raw_calendar:
        return {}
    cal_dict = (
        json.loads(raw_calendar) if isinstance(raw_calendar, str) else raw_calendar
    )
    counts: dict[str, int] = {}
    for ts_str, count in cal_dict.items():
        dt = datetime.fromtimestamp(int(ts_str), tz=timezone.utc).date().isoformat()
        counts[dt] = counts.get(dt, 0) + int(count)
    return counts


async def _fetch_via_graphql(username: str) -> dict:
    data = await asyncio.to_thread(_curl_graphql, username)
    user = data["matchedUser"]
    all_q = {item["difficulty"]: int(item["count"]) for item in (data.get("allQuestionsCount") or [])}
    ac_list = {
        item["difficulty"]: item
        for item in (user.get("submitStats", {}).get("acSubmissionNum") or [])
    }
    total_list = {
        item["difficulty"]: item
        for item in (user.get("submitStats", {}).get("totalSubmissionNum") or [])
    }

    total_solved = int(ac_list.get("All", {}).get("count", 0))
    ac_submissions = int(ac_list.get("All", {}).get("submissions", 0))
    total_submissions = int(total_list.get("All", {}).get("submissions", 0))
    acceptance_rate = (
        round((ac_submissions / total_submissions) * 100, 2)
        if total_submissions > 0
        else None
    )

    difficulty_stats = []
    for diff in ("Easy", "Medium", "Hard"):
        difficulty_stats.append(
            {
                "difficulty": diff,
                "solved": int(ac_list.get(diff, {}).get("count", 0)),
                "total": int(all_q.get(diff, 0)),
                "submissions": int(ac_list.get(diff, {}).get("submissions", 0)),
            }
        )

    cal = user.get("userCalendar") or {}
    counts_by_date = _parse_calendar(cal.get("submissionCalendar"))
    heatmap = build_365_day_window(counts_by_date)
    computed_current, computed_longest = compute_streaks(heatmap)

    contest_raw = data.get("userContestRanking")
    contest = None
    if contest_raw and contest_raw.get("attendedContestsCount", 0) > 0:
        contest = {
            "attended": int(contest_raw["attendedContestsCount"]),
            "rating": round(float(contest_raw["rating"]), 1),
            "global_ranking": contest_raw.get("globalRanking"),
            "top_percentage": contest_raw.get("topPercentage"),
        }

    recent = []
    for item in data.get("recentAcSubmissionList") or []:
        ts = int(item.get("timestamp", 0))
        iso = datetime.fromtimestamp(ts, tz=timezone.utc).isoformat() if ts else ""
        slug = item.get("titleSlug", "")
        recent.append(
            {
                "id": str(item.get("id", "")),
                "title": item.get("title", ""),
                "title_slug": slug,
                "timestamp": iso,
                "url": f"https://leetcode.com/problems/{slug}/" if slug else "",
            }
        )

    return {
        "platform": "leetcode",
        "username": username,
        "profile_url": f"https://leetcode.com/u/{username}/",
        "ranking": (user.get("profile") or {}).get("ranking"),
        "total_solved": total_solved,
        "total_questions": int(all_q.get("All", 0)),
        "total_submissions": total_submissions,
        "accepted_submissions": ac_submissions,
        "acceptance_rate": acceptance_rate,
        "active_days": int(cal.get("totalActiveDays") or sum(1 for d in heatmap if d["count"] > 0)),
        "current_streak": computed_current,
        "longest_streak": max(int(cal.get("streak") or 0), computed_longest),
        "difficulty_stats": difficulty_stats,
        "contest": contest,
        "recent_problems": recent,
        "heatmap": heatmap,
        "data_source": "LeetCode GraphQL Adapter",
        "last_synced": datetime.now(timezone.utc).isoformat(),
        "is_stale": False,
        "error": None,
    }


async def _fetch_via_fallback(username: str) -> dict:
    d = await fetch_json(f"{LEETCODE_FALLBACK_API}/{username}")

    if "totalSolved" not in d:
        raise RuntimeError("Fallback LeetCode API returned invalid payload")

    counts_by_date = _parse_calendar(d.get("submissionCalendar"))
    heatmap = build_365_day_window(counts_by_date)
    current_streak, longest_streak = compute_streaks(heatmap)

    total_subs_list = d.get("totalSubmissions") or []
    all_total_subs = next((x.get("submissions", 0) for x in total_subs_list if x.get("difficulty") == "All"), 0)
    ac_list = (d.get("matchedUserStats") or {}).get("acSubmissionNum") or []
    all_ac_subs = next((x.get("submissions", 0) for x in ac_list if x.get("difficulty") == "All"), 0)
    acceptance_rate = (
        round((all_ac_subs / all_total_subs) * 100, 2)
        if all_total_subs > 0
        else None
    )

    recent = []
    for item in (d.get("recentSubmissions") or [])[:15]:
        ts = int(item.get("timestamp", 0))
        iso = datetime.fromtimestamp(ts, tz=timezone.utc).isoformat() if ts else ""
        slug = item.get("titleSlug", "")
        recent.append(
            {
                "id": f"{slug}-{ts}",
                "title": item.get("title", ""),
                "title_slug": slug,
                "timestamp": iso,
                "url": f"https://leetcode.com/problems/{slug}/" if slug else "",
            }
        )

    return {
        "platform": "leetcode",
        "username": username,
        "profile_url": f"https://leetcode.com/u/{username}/",
        "ranking": d.get("ranking"),
        "total_solved": int(d.get("totalSolved", 0)),
        "total_questions": int(d.get("totalQuestions", 0)),
        "total_submissions": int(all_total_subs),
        "accepted_submissions": int(all_ac_subs),
        "acceptance_rate": acceptance_rate,
        "active_days": sum(1 for day in heatmap if day["count"] > 0),
        "current_streak": current_streak,
        "longest_streak": longest_streak,
        "difficulty_stats": [
            {"difficulty": "Easy", "solved": int(d.get("easySolved", 0)), "total": int(d.get("totalEasy", 0)), "submissions": 0},
            {"difficulty": "Medium", "solved": int(d.get("mediumSolved", 0)), "total": int(d.get("totalMedium", 0)), "submissions": 0},
            {"difficulty": "Hard", "solved": int(d.get("hardSolved", 0)), "total": int(d.get("totalHard", 0)), "submissions": 0},
        ],
        "contest": None,
        "recent_problems": recent,
        "heatmap": heatmap,
        "data_source": "LeetCode Public Stats Adapter (Fallback)",
        "last_synced": datetime.now(timezone.utc).isoformat(),
        "is_stale": False,
        "error": None,
    }


async def fetch_leetcode_activity(username: str | None = None) -> dict:
    user = username or settings.LEETCODE_USERNAME
    try:
        return await _fetch_via_graphql(user)
    except Exception:
        return await _fetch_via_fallback(user)
