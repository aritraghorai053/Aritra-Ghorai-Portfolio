from __future__ import annotations
import re
from typing import Any, Optional
from pydantic import BaseModel, Field, field_validator


class HeatmapDay(BaseModel):
    date: str
    count: int
    level: int


class RepoItem(BaseModel):
    name: str
    description: Optional[str] = None
    url: str
    stars: int
    forks: int
    language: Optional[str] = None
    updated_at: str


class GitHubEventItem(BaseModel):
    id: str
    type: str
    repo: str
    created_at: str
    summary: str


class GitHubData(BaseModel):
    platform: str = "github"
    username: str
    profile_url: str
    avatar_url: Optional[str] = None
    name: Optional[str] = None
    bio: Optional[str] = None
    public_repos: int = 0
    followers: int = 0
    following: int = 0
    total_stars: int = 0
    total_contributions_365d: int = 0
    active_days_365d: int = 0
    current_streak: int = 0
    longest_streak: int = 0
    data_source: str
    top_repos: list[RepoItem] = []
    recent_events: list[GitHubEventItem] = []
    heatmap: list[HeatmapDay] = []
    last_synced: str
    is_stale: bool = False
    error: Optional[str] = None


class DifficultyStat(BaseModel):
    difficulty: str
    solved: int
    total: int
    submissions: int = 0


class ContestInfo(BaseModel):
    attended: int
    rating: float
    global_ranking: Optional[int] = None
    top_percentage: Optional[float] = None


class RecentProblem(BaseModel):
    id: str
    title: str
    title_slug: str
    timestamp: str
    url: str


class LeetCodeData(BaseModel):
    platform: str = "leetcode"
    username: str
    profile_url: str
    ranking: Optional[int] = None
    total_solved: int = 0
    total_questions: int = 0
    total_submissions: int = 0
    accepted_submissions: int = 0
    acceptance_rate: Optional[float] = None
    active_days: int = 0
    current_streak: int = 0
    longest_streak: int = 0
    difficulty_stats: list[DifficultyStat] = []
    contest: Optional[ContestInfo] = None
    recent_problems: list[RecentProblem] = []
    heatmap: list[HeatmapDay] = []
    data_source: str
    last_synced: str
    is_stale: bool = False
    error: Optional[str] = None


class TUFTopicStat(BaseModel):
    label: str
    solved: int
    total: int


class TUFCategoryStat(BaseModel):
    label: str
    solved: int
    total: int


class TakeUForwardData(BaseModel):
    platform: str = "takeuforward"
    username: str
    profile_url: str
    total_contributions: int = 0
    active_days: int = 0
    best_streak: int = 0
    current_streak: int = 0
    contests: int = 0
    dsa_solved: int = 0
    dsa_total: int = 0
    categories: list[TUFCategoryStat] = []
    topics: list[TUFTopicStat] = []
    heatmap: list[HeatmapDay] = []
    data_source: str
    last_synced: str
    is_stale: bool = False
    error: Optional[str] = None


class PlatformMeta(BaseModel):
    last_synced: str
    is_stale: bool
    error: Optional[str] = None
    data_source: str


class MonthlyActivityPoint(BaseModel):
    month: str
    github_contributions: int
    leetcode_submissions: int
    tuf_contributions: int


class UnifiedDayPoint(BaseModel):
    date: str
    github_count: int
    github_level: int
    leetcode_count: int
    leetcode_level: int
    tuf_count: int
    tuf_level: int
    combined_level: int


class ActivitySummaryResponse(BaseModel):
    generated_at: str
    cache_ttl_seconds: int
    github: GitHubData
    leetcode: LeetCodeData
    takeuforward: TakeUForwardData
    monthly_activity: list[MonthlyActivityPoint]
    unified_heatmap: list[UnifiedDayPoint]
    meta: dict[str, Any]


EMAIL_REGEX = re.compile(r"^[^\s@]+@[^\s@]+\.[^\s@]+$")


class ContactRequest(BaseModel):
    name: str = Field(..., min_length=2, max_length=100)
    email: str = Field(..., min_length=5, max_length=150)
    subject: str = Field(..., min_length=2, max_length=150)
    message: str = Field(..., min_length=5, max_length=3000)
    website: str = Field(default="", max_length=200)  # Honeypot field

    @field_validator("name", "email", "subject", "message", mode="before")
    @classmethod
    def strip_text(cls, v: Any) -> str:
        if not isinstance(v, str):
            raise ValueError("Must be a string")
        return v.strip()

    @field_validator("email")
    @classmethod
    def validate_email(cls, v: str) -> str:
        if not EMAIL_REGEX.match(v):
            raise ValueError("Invalid email address")
        return v


class ContactResponse(BaseModel):
    status: str
    message: str
    id: Optional[str] = None
