from __future__ import annotations
import asyncio
import json
import time
from datetime import datetime, timezone
from pathlib import Path
from typing import Any, Callable, Coroutine, Optional, TypeVar

from .config import settings

T = TypeVar("T")


class PersistentCache:
    """In-memory + disk-backed cache with TTL and stale fallback."""

    def __init__(self, cache_file: Path, ttl_seconds: int) -> None:
        self._cache_file = cache_file
        self._ttl = ttl_seconds
        self._store: dict[str, dict[str, Any]] = {}
        self._locks: dict[str, asyncio.Lock] = {}
        self._load_from_disk()

    def _load_from_disk(self) -> None:
        if self._cache_file.exists():
            try:
                raw = json.loads(self._cache_file.read_text(encoding="utf-8"))
                if isinstance(raw, dict):
                    self._store = raw
            except Exception:
                self._store = {}

    def _save_to_disk(self) -> None:
        try:
            self._cache_file.write_text(
                json.dumps(self._store, indent=2), encoding="utf-8"
            )
        except Exception:
            pass

    def _get_lock(self, key: str) -> asyncio.Lock:
        if key not in self._locks:
            self._locks[key] = asyncio.Lock()
        return self._locks[key]

    async def get_or_fetch(
        self,
        key: str,
        fetcher: Callable[[], Coroutine[Any, Any, dict[str, Any]]],
        force_refresh: bool = False,
    ) -> dict[str, Any]:
        lock = self._get_lock(key)
        async with lock:
            now = time.time()
            entry = self._store.get(key)
            if (
                not force_refresh
                and entry is not None
                and (now - entry.get("fetched_at_ts", 0)) < self._ttl
            ):
                data = dict(entry["data"])
                data["is_stale"] = False
                data["error"] = None
                return data

            try:
                fresh = await fetcher()
                fresh["last_synced"] = datetime.now(timezone.utc).isoformat()
                fresh["is_stale"] = False
                fresh["error"] = None
                self._store[key] = {
                    "fetched_at_ts": now,
                    "data": fresh,
                }
                self._save_to_disk()
                return dict(fresh)
            except Exception as exc:
                if entry is not None and "data" in entry:
                    stale = dict(entry["data"])
                    stale["is_stale"] = True
                    stale["error"] = f"Using cached data (live sync failed: {exc})"
                    return stale
                raise


cache = PersistentCache(settings.CACHE_FILE, settings.CACHE_TTL_SECONDS)
