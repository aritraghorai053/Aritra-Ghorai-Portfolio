from __future__ import annotations
import asyncio
import json
import subprocess
import urllib.request
from typing import Any


def _urllib_get(url: str, headers: dict[str, str] | None = None, timeout: int = 20) -> str:
    req = urllib.request.Request(url, headers=headers or {"User-Agent": "Mozilla/5.0"})
    with urllib.request.urlopen(req, timeout=timeout) as resp:
        return resp.read().decode("utf-8", errors="replace")


def _curl_get(url: str, headers: dict[str, str] | None = None, timeout: int = 20) -> str:
    cmd = ["curl.exe", "-sS", "-L", "--max-time", str(timeout)]
    for k, v in (headers or {}).items():
        cmd.extend(["-H", f"{k}: {v}"])
    cmd.append(url)
    res = subprocess.run(cmd, capture_output=True, text=True, timeout=timeout + 5)
    if res.returncode != 0:
        raise RuntimeError(f"curl failed ({res.returncode}): {res.stderr.strip()}")
    return res.stdout


async def fetch_text(url: str, headers: dict[str, str] | None = None, timeout: int = 20) -> str:
    try:
        return await asyncio.to_thread(_urllib_get, url, headers, timeout)
    except Exception:
        return await asyncio.to_thread(_curl_get, url, headers, timeout)


async def fetch_json(url: str, headers: dict[str, str] | None = None, timeout: int = 20) -> Any:
    text = await fetch_text(url, headers=headers, timeout=timeout)
    return json.loads(text)
