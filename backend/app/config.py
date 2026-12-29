import os
from pathlib import Path
from dotenv import load_dotenv

BASE_DIR = Path(__file__).resolve().parent.parent
load_dotenv(BASE_DIR / ".env")


class Settings:
    GITHUB_USERNAME: str = os.getenv("GITHUB_USERNAME", "aritraghorai053")
    GITHUB_TOKEN: str = os.getenv("GITHUB_TOKEN", "").strip()
    LEETCODE_USERNAME: str = os.getenv("LEETCODE_USERNAME", "wOQEfpQGef")
    TUF_USERNAME: str = os.getenv("TUF_USERNAME", "aritrax")
    CACHE_TTL_SECONDS: int = int(os.getenv("CACHE_TTL_SECONDS", "300"))
    CACHE_FILE: Path = BASE_DIR / "cache_store.json"
    RESEND_API_KEY: str = os.getenv("RESEND_API_KEY", "").strip()
    CONTACT_EMAIL: str = os.getenv("CONTACT_EMAIL", "").strip()
    RESEND_FROM_EMAIL: str = os.getenv(
        "RESEND_FROM_EMAIL", "Portfolio Contact <onboarding@resend.dev>"
    ).strip()


settings = Settings()
