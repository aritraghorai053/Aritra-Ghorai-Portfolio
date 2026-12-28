from __future__ import annotations
from datetime import date, timedelta


def build_365_day_window(
    counts_by_date: dict[str, int],
    levels_by_date: dict[str, int] | None = None,
    end_date: date | None = None,
) -> list[dict]:
    """Return exactly 365 daily entries ending on end_date (default today)."""
    today = end_date or date.today()
    start = today - timedelta(days=364)

    max_count = max(counts_by_date.values(), default=0)
    days: list[dict] = []

    for offset in range(365):
        d = start + timedelta(days=offset)
        iso = d.isoformat()
        count = int(counts_by_date.get(iso, 0))
        if levels_by_date is not None and iso in levels_by_date:
            level = int(levels_by_date[iso])
        else:
            level = compute_intensity_level(count, max_count)
        days.append({"date": iso, "count": count, "level": level})

    return days


def compute_intensity_level(count: int, max_count: int) -> int:
    """Map an activity count to a 0..4 intensity level."""
    if count <= 0:
        return 0
    if max_count <= 4:
        return min(4, count)
    ratio = count / max_count
    if ratio <= 0.25:
        return 1
    if ratio <= 0.50:
        return 2
    if ratio <= 0.75:
        return 3
    return 4


def compute_streaks(heatmap: list[dict]) -> tuple[int, int]:
    """Compute (current_streak, longest_streak) from a chronologically sorted heatmap."""
    longest = 0
    running = 0
    for day in heatmap:
        if day["count"] > 0:
            running += 1
            if running > longest:
                longest = running
        else:
            running = 0

    # Current streak: allow today to have 0 if yesterday was active
    current = 0
    idx = len(heatmap) - 1
    if idx >= 0 and heatmap[idx]["count"] == 0:
        idx -= 1
    while idx >= 0 and heatmap[idx]["count"] > 0:
        current += 1
        idx -= 1

    return current, longest
