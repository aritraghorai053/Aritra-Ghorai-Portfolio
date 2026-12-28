import React from 'react'
import { ExternalLink, GitFork, Star, Trophy } from 'lucide-react'
import { GitHubLogo, LeetCodeLogo, TakeUForwardLogo } from './PlatformIcons'

export function GitHubPanel({ data }) {
  if (!data) return null
  return (
    <div className="glass-card rounded-2xl p-5 sm:p-6 space-y-5 hover:border-[#7C5CC4]/50 dark:hover:border-[#B9A5E8]/50">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#F4F3F8] dark:bg-[#211F30] border border-[#DAD8E5] dark:border-[#393448] text-[#7C5CC4] dark:text-[#B9A5E8] flex items-center justify-center">
            <GitHubLogo className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-bold text-lg text-[#252536] dark:text-[#F5F3FA]">GitHub</h3>
            <a
              href={data.profile_url}
              target="_blank"
              rel="noreferrer"
              className="text-xs text-[#777487] dark:text-[#AAA5BA] hover:text-[#7C5CC4] dark:hover:text-[#B9A5E8] inline-flex items-center gap-1"
            >
              @{data.username} <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>
        <span className="text-[11px] px-2.5 py-1 rounded-lg bg-[#7C5CC4]/10 dark:bg-[#B9A5E8]/15 text-[#7C5CC4] dark:text-[#B9A5E8] font-medium">
          {data.total_contributions_365d} contribs / 365d
        </span>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          { label: 'Public Repos', val: data.public_repos },
          { label: 'Repo Stars', val: data.total_stars },
          { label: 'Followers', val: data.followers },
          { label: 'Following', val: data.following },
        ].map((stat) => (
          <div key={stat.label} className="p-3 rounded-xl bg-[#F4F3F8] dark:bg-[#211F30] border border-[#DAD8E5] dark:border-[#393448]">
            <div className="text-xs text-[#777487] dark:text-[#AAA5BA]">{stat.label}</div>
            <div className="text-xl font-bold mt-0.5 text-[#252536] dark:text-[#F5F3FA]">{stat.val}</div>
          </div>
        ))}
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        <div className="space-y-2.5">
          <h4 className="text-xs font-semibold uppercase tracking-wider text-[#777487] dark:text-[#AAA5BA]">
            Top Repositories
          </h4>
          <div className="space-y-2">
            {data.top_repos.slice(0, 4).map((repo) => (
              <a
                key={repo.name}
                href={repo.url}
                target="_blank"
                rel="noreferrer"
                className="block p-3 rounded-xl bg-[#F4F3F8] dark:bg-[#211F30] border border-[#DAD8E5] dark:border-[#393448] hover:border-[#7C5CC4]/60 dark:hover:border-[#B9A5E8]/60 transition-all"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-semibold text-sm truncate text-[#252536] dark:text-[#F5F3FA]">
                    {repo.name}
                  </span>
                  <div className="flex items-center gap-2 text-xs text-[#777487] dark:text-[#AAA5BA] shrink-0">
                    <span className="inline-flex items-center gap-0.5"><Star className="w-3 h-3 text-amber-500" /> {repo.stars}</span>
                    <span className="inline-flex items-center gap-0.5"><GitFork className="w-3 h-3" /> {repo.forks}</span>
                  </div>
                </div>
                {repo.language && (
                  <span className="text-[11px] text-[#7C5CC4] dark:text-[#B9A5E8] mt-1 inline-block font-medium">
                    {repo.language}
                  </span>
                )}
              </a>
            ))}
          </div>
        </div>

        <div className="space-y-2.5">
          <h4 className="text-xs font-semibold uppercase tracking-wider text-[#777487] dark:text-[#AAA5BA]">
            Recent Public Activity
          </h4>
          <div className="space-y-2 max-h-60 overflow-y-auto pr-1">
            {data.recent_events.length ? (
              data.recent_events.slice(0, 5).map((ev) => (
                <div
                  key={ev.id}
                  className="p-2.5 rounded-xl bg-[#F4F3F8] dark:bg-[#211F30] border border-[#DAD8E5] dark:border-[#393448] text-xs"
                >
                  <div className="font-medium text-[#252536] dark:text-[#F5F3FA]">{ev.summary}</div>
                  <div className="text-[11px] text-[#777487] dark:text-[#AAA5BA] mt-0.5">
                    {ev.created_at ? new Date(ev.created_at).toLocaleDateString() : ''}
                  </div>
                </div>
              ))
            ) : (
              <div className="text-xs text-[#777487] dark:text-[#AAA5BA]">
                No recent public events returned by GitHub API.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export function LeetCodePanel({ data }) {
  if (!data) return null
  const pct = data.total_questions > 0 ? Math.min(100, (data.total_solved / data.total_questions) * 100) : 0
  const radius = 46
  const circumference = 2 * Math.PI * radius
  const dashOffset = circumference - (pct / 100) * circumference

  const diffColors = {
    Easy: 'bg-emerald-500',
    Medium: 'bg-amber-500',
    Hard: 'bg-rose-500',
  }

  return (
    <div className="glass-card rounded-2xl p-5 sm:p-6 space-y-5 hover:border-[#7C5CC4]/50 dark:hover:border-[#B9A5E8]/50">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#F4F3F8] dark:bg-[#211F30] border border-[#DAD8E5] dark:border-[#393448] text-[#7C5CC4] dark:text-[#B9A5E8] flex items-center justify-center">
            <LeetCodeLogo className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-bold text-lg text-[#252536] dark:text-[#F5F3FA]">LeetCode</h3>
            <a
              href={data.profile_url}
              target="_blank"
              rel="noreferrer"
              className="text-xs text-[#777487] dark:text-[#AAA5BA] hover:text-[#7C5CC4] dark:hover:text-[#B9A5E8] inline-flex items-center gap-1"
            >
              @{data.username} <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>
        {data.acceptance_rate !== null && data.acceptance_rate !== undefined && (
          <span className="text-[11px] px-2.5 py-1 rounded-lg bg-[#7C5CC4]/10 dark:bg-[#B9A5E8]/15 text-[#7C5CC4] dark:text-[#B9A5E8] font-medium">
            {data.acceptance_rate}% Acceptance
          </span>
        )}
      </div>

      <div className="grid sm:grid-cols-12 gap-5 items-center">
        <div className="sm:col-span-5 flex flex-col items-center justify-center p-4 rounded-xl bg-[#F4F3F8] dark:bg-[#211F30] border border-[#DAD8E5] dark:border-[#393448]">
          <div className="relative w-28 h-28 flex items-center justify-center">
            <svg className="w-28 h-28 -rotate-90" viewBox="0 0 112 112">
              <circle
                cx="56"
                cy="56"
                r={radius}
                strokeWidth="8"
                fill="none"
                className="stroke-[#DAD8E5] dark:stroke-[#393448]"
              />
              <circle
                cx="56"
                cy="56"
                r={radius}
                strokeWidth="8"
                fill="none"
                strokeLinecap="round"
                className="stroke-[#7C5CC4] dark:stroke-[#B9A5E8] transition-all duration-700"
                strokeDasharray={circumference}
                strokeDashoffset={dashOffset}
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-2xl font-extrabold text-[#252536] dark:text-[#F5F3FA]">
                {data.total_solved}
              </span>
              <span className="text-[10px] text-[#777487] dark:text-[#AAA5BA]">
                / {data.total_questions || '—'}
              </span>
            </div>
          </div>

          {data.contest && (
            <div className="mt-3 flex items-center gap-1.5 text-xs text-[#7C5CC4] dark:text-[#B9A5E8] font-medium">
              <Trophy className="w-3.5 h-3.5" /> Rating: {data.contest.rating}
            </div>
          )}
        </div>

        <div className="sm:col-span-7 space-y-3">
          {data.difficulty_stats.map((d) => {
            const barPct = d.total > 0 ? Math.min(100, (d.solved / d.total) * 100) : 0
            return (
              <div key={d.difficulty} className="space-y-1">
                <div className="flex justify-between text-xs">
                  <span className="font-semibold text-[#252536] dark:text-[#F5F3FA]">{d.difficulty}</span>
                  <span className="text-[#777487] dark:text-[#AAA5BA]">
                    <strong className="text-[#252536] dark:text-[#F5F3FA]">{d.solved}</strong> / {d.total}
                  </span>
                </div>
                <div className="h-2 rounded-full bg-[#E8E8EF] dark:bg-[#211F30] overflow-hidden">
                  <div
                    style={{ width: `${barPct}%` }}
                    className={`h-full rounded-full transition-all duration-700 ${diffColors[d.difficulty] || 'bg-[#7C5CC4]'}`}
                  />
                </div>
              </div>
            )
          })}
          <div className="grid grid-cols-2 gap-2 pt-1 text-xs">
            <div className="p-2.5 rounded-xl bg-[#F4F3F8] dark:bg-[#211F30] border border-[#DAD8E5] dark:border-[#393448]">
              <span className="text-[#777487] dark:text-[#AAA5BA]">Submissions: </span>
              <strong className="text-[#252536] dark:text-[#F5F3FA]">{data.total_submissions}</strong>
            </div>
            <div className="p-2.5 rounded-xl bg-[#F4F3F8] dark:bg-[#211F30] border border-[#DAD8E5] dark:border-[#393448]">
              <span className="text-[#777487] dark:text-[#AAA5BA]">Active Days: </span>
              <strong className="text-[#252536] dark:text-[#F5F3FA]">{data.active_days}</strong>
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-2">
        <h4 className="text-xs font-semibold uppercase tracking-wider text-[#777487] dark:text-[#AAA5BA]">
          Recent Accepted Problems
        </h4>
        <div className="grid sm:grid-cols-2 gap-2 max-h-48 overflow-y-auto pr-1">
          {data.recent_problems.slice(0, 6).map((prob) => (
            <a
              key={prob.id}
              href={prob.url}
              target="_blank"
              rel="noreferrer"
              className="p-2.5 rounded-xl bg-[#F4F3F8] dark:bg-[#211F30] border border-[#DAD8E5] dark:border-[#393448] hover:border-[#7C5CC4]/60 dark:hover:border-[#B9A5E8]/60 text-xs flex items-center justify-between gap-2 transition-all"
            >
              <span className="font-medium truncate text-[#252536] dark:text-[#F5F3FA]">{prob.title}</span>
              <ExternalLink className="w-3 h-3 text-[#777487] dark:text-[#AAA5BA] shrink-0" />
            </a>
          ))}
        </div>
      </div>
    </div>
  )
}

export function TakeUForwardPanel({ data }) {
  if (!data) return null
  const dsaPct = data.dsa_total > 0 ? Math.min(100, (data.dsa_solved / data.dsa_total) * 100) : 0

  return (
    <div className="glass-card rounded-2xl p-5 sm:p-6 space-y-5 hover:border-[#7C5CC4]/50 dark:hover:border-[#B9A5E8]/50">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#F4F3F8] dark:bg-[#211F30] border border-[#DAD8E5] dark:border-[#393448] text-[#7C5CC4] dark:text-[#B9A5E8] flex items-center justify-center">
            <TakeUForwardLogo className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-bold text-lg text-[#252536] dark:text-[#F5F3FA]">Take U Forward</h3>
            <a
              href={data.profile_url}
              target="_blank"
              rel="noreferrer"
              className="text-xs text-[#777487] dark:text-[#AAA5BA] hover:text-[#7C5CC4] dark:hover:text-[#B9A5E8] inline-flex items-center gap-1"
            >
              @{data.username} <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>
        <span className="text-[11px] px-2.5 py-1 rounded-lg bg-[#7C5CC4]/10 dark:bg-[#B9A5E8]/15 text-[#7C5CC4] dark:text-[#B9A5E8] font-medium">
          {data.dsa_solved} / {data.dsa_total} DSA Solved
        </span>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          { label: 'Contributions', val: data.total_contributions },
          { label: 'Active Days', val: data.active_days },
          { label: 'Best Streak', val: `${data.best_streak}d` },
          { label: 'Current Streak', val: `${data.current_streak}d` },
        ].map((stat) => (
          <div key={stat.label} className="p-3 rounded-xl bg-[#F4F3F8] dark:bg-[#211F30] border border-[#DAD8E5] dark:border-[#393448]">
            <div className="text-xs text-[#777487] dark:text-[#AAA5BA]">{stat.label}</div>
            <div className="text-xl font-bold mt-0.5 text-[#252536] dark:text-[#F5F3FA]">{stat.val}</div>
          </div>
        ))}
      </div>

      <div className="space-y-2 p-4 rounded-xl bg-[#F4F3F8] dark:bg-[#211F30] border border-[#DAD8E5] dark:border-[#393448]">
        <div className="flex justify-between text-xs text-[#252536] dark:text-[#F5F3FA]">
          <span className="font-semibold">A2Z &amp; TUF DSA Progress</span>
          <span>
            <strong>{data.dsa_solved}</strong> / {data.dsa_total} ({dsaPct.toFixed(1)}%)
          </span>
        </div>
        <div className="h-2.5 rounded-full bg-[#E8E8EF] dark:bg-[#191824] overflow-hidden">
          <div
            style={{ width: `${dsaPct}%` }}
            className="h-full rounded-full bg-[#7C5CC4] dark:bg-[#B9A5E8]"
          />
        </div>
        {data.categories.length > 0 && (
          <div className="flex flex-wrap gap-2.5 pt-2 text-xs text-[#777487] dark:text-[#AAA5BA]">
            {data.categories.map((cat) => (
              <span
                key={cat.label}
                className="px-2.5 py-1 rounded-lg bg-[#FFFFFF] dark:bg-[#282538] border border-[#DAD8E5] dark:border-[#393448]"
              >
                {cat.label}: <strong className="text-[#252536] dark:text-[#F5F3FA]">{cat.solved}</strong>/{cat.total}
              </span>
            ))}
          </div>
        )}
      </div>

      <div className="space-y-2.5">
        <h4 className="text-xs font-semibold uppercase tracking-wider text-[#777487] dark:text-[#AAA5BA]">
          Topic-wise Solved Problems
        </h4>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-2.5 max-h-56 overflow-y-auto pr-1">
          {data.topics.map((topic) => {
            const pct = topic.total > 0 ? Math.min(100, (topic.solved / topic.total) * 100) : 0
            return (
              <div
                key={topic.label}
                className="p-2.5 rounded-xl bg-[#F4F3F8] dark:bg-[#211F30] border border-[#DAD8E5] dark:border-[#393448] space-y-1.5"
              >
                <div className="flex justify-between text-xs">
                  <span className="font-medium truncate pr-2 text-[#252536] dark:text-[#F5F3FA]">
                    {topic.label}
                  </span>
                  <span className="text-[#777487] dark:text-[#AAA5BA] shrink-0">
                    {topic.solved}/{topic.total}
                  </span>
                </div>
                <div className="h-1.5 rounded-full bg-[#E8E8EF] dark:bg-[#191824] overflow-hidden">
                  <div
                    style={{ width: `${pct}%` }}
                    className="h-full rounded-full bg-[#7C5CC4] dark:bg-[#B9A5E8]"
                  />
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
