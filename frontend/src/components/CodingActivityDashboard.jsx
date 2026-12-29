
import React, { useCallback, useEffect, useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import {
  AlertTriangle,
  Calendar,
  CheckCircle2,
  Flame,
  RefreshCw,
  Sparkles,
  Trophy,
  Zap,
} from 'lucide-react'

import { AnimatedCounter } from './AnimatedCounter'
import {
  GitHubLogo,
  LeetCodeLogo,
  TakeUForwardLogo,
} from './PlatformIcons'
import { UnifiedHeatmap } from './UnifiedHeatmap'
import { MonthlyActivityChart } from './MonthlyActivityChart'
import {
  GitHubPanel,
  LeetCodePanel,
  TakeUForwardPanel,
} from './PlatformDetails'

// Vercel backend URL
const API_BASE_URL = 'https://portfoliobackend-bay.vercel.app'

const REFRESH_INTERVAL_MS = 5 * 60 * 1000

const FILTERS = [
  { id: 'all', label: 'All Platforms', icon: Sparkles },
  { id: 'github', label: 'GitHub', icon: GitHubLogo },
  { id: 'leetcode', label: 'LeetCode', icon: LeetCodeLogo },
  { id: 'takeuforward', label: 'Take U Forward', icon: TakeUForwardLogo },
]

function DashboardSkeleton() {
  return (
    <div className="space-y-6 animate-pulse">
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i} className="glass-card rounded-2xl p-5 h-28" />
        ))}
      </div>

      <div className="glass-card rounded-2xl p-6 h-56" />

      <div className="grid lg:grid-cols-2 gap-6">
        <div className="glass-card rounded-2xl p-6 h-72" />
        <div className="glass-card rounded-2xl p-6 h-72" />
      </div>
    </div>
  )
}

export function CodingActivityDashboard() {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [refreshing, setRefreshing] = useState(false)
  const [error, setError] = useState(null)
  const [platformFilter, setPlatformFilter] = useState('all')
  const [heatmapMode, setHeatmapMode] = useState('all')

  const fetchActivity = useCallback(async (isManual = false) => {
    if (isManual) setRefreshing(true)

    setError(null)

    try {
      const endpoint = isManual
        ? '/api/activity/refresh'
        : '/api/activity/summary'

      const url = `${API_BASE_URL}${endpoint}`

      const res = await fetch(url, {
        method: isManual ? 'POST' : 'GET',
        headers: {
          Accept: 'application/json',
        },
      })

      if (!res.ok) {
        throw new Error(`Backend returned HTTP ${res.status}`)
      }

      const json = await res.json()

      if (!json || typeof json !== 'object') {
        throw new Error('Invalid response received from backend')
      }

      setData(json)
    } catch (err) {
      console.error('Coding Activity API Error:', err)
      setError(err.message || 'Failed to load coding activity')
    } finally {
      setLoading(false)
      setRefreshing(false)
    }
  }, [])

  useEffect(() => {
    fetchActivity(false)

    const timer = setInterval(() => {
      fetchActivity(false)
    }, REFRESH_INTERVAL_MS)

    return () => clearInterval(timer)
  }, [fetchActivity])

  const handleFilterChange = (id) => {
    setPlatformFilter(id)
    setHeatmapMode(id)
  }

  const kpis = useMemo(() => {
    if (!data) return null

    const {
      github,
      leetcode,
      takeuforward,
      unified_heatmap,
    } = data

    if (platformFilter === 'github') {
      return {
        primaryLabel: 'GitHub Contributions (365d)',
        primaryValue: github.total_contributions_365d,
        primarySub: `${github.public_repos} public repos · ${github.total_stars} stars`,
        solvedLabel: 'Public Repositories',
        solvedValue: github.public_repos,
        solvedSub: `${github.total_stars} total stars`,
        activeDays: github.active_days_365d,
        currentStreak: github.current_streak,
        longestStreak: github.longest_streak,
      }
    }

    if (platformFilter === 'leetcode') {
      return {
        primaryLabel: 'Total Submissions',
        primaryValue: leetcode.total_submissions,
        primarySub: `${leetcode.accepted_submissions} accepted (${leetcode.acceptance_rate ?? '—'}%)`,
        solvedLabel: 'Problems Solved',
        solvedValue: leetcode.total_solved,
        solvedSub: `of ${leetcode.total_questions} LeetCode problems`,
        activeDays: leetcode.active_days,
        currentStreak: leetcode.current_streak,
        longestStreak: leetcode.longest_streak,
      }
    }

    if (platformFilter === 'takeuforward') {
      return {
        primaryLabel: 'TUF Contributions (12m)',
        primaryValue: takeuforward.total_contributions,
        primarySub: `${takeuforward.contests} contests tracked`,
        solvedLabel: 'TUF DSA Solved',
        solvedValue: takeuforward.dsa_solved,
        solvedSub: `of ${takeuforward.dsa_total} problems`,
        activeDays: takeuforward.active_days,
        currentStreak: takeuforward.current_streak,
        longestStreak: takeuforward.best_streak,
      }
    }

    const unifiedActiveDays = unified_heatmap.filter(
      (d) =>
        d.github_count > 0 ||
        d.leetcode_count > 0 ||
        d.tuf_count > 0
    ).length

    return {
      primaryLabel: 'Platform Activity (Separate)',
      primaryValue: leetcode.total_submissions,
      primarySub: `GH: ${github.total_contributions_365d} · LC: ${leetcode.total_submissions} · TUF: ${takeuforward.total_contributions}`,
      solvedLabel: 'Problems Solved (LC + TUF)',
      solvedValue: leetcode.total_solved + takeuforward.dsa_solved,
      solvedSub: `LC: ${leetcode.total_solved} · TUF: ${takeuforward.dsa_solved}`,
      activeDays: unifiedActiveDays,
      currentStreak: Math.max(
        github.current_streak,
        leetcode.current_streak,
        takeuforward.current_streak
      ),
      longestStreak: Math.max(
        github.longest_streak,
        leetcode.longest_streak,
        takeuforward.best_streak
      ),
    }
  }, [data, platformFilter])

  const recentDailyRows = useMemo(() => {
    if (!data?.unified_heatmap) return []

    return [...data.unified_heatmap]
      .reverse()
      .filter((d) => {
        if (platformFilter === 'github') return d.github_count > 0
        if (platformFilter === 'leetcode') return d.leetcode_count > 0
        if (platformFilter === 'takeuforward') return d.tuf_count > 0

        return (
          d.github_count > 0 ||
          d.leetcode_count > 0 ||
          d.tuf_count > 0
        )
      })
      .slice(0, 7)
  }, [data, platformFilter])

  const anyStale = Boolean(
    data &&
    (
      data.github?.is_stale ||
      data.leetcode?.is_stale ||
      data.takeuforward?.is_stale
    )
  )

  return (
    <section
      id="coding-activity"
      className="py-20 max-w-7xl mx-auto px-4 sm:px-6 space-y-6"
    >
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div>
          <span className="text-xs font-semibold uppercase tracking-widest text-[#7C5CC4] dark:text-[#B9A5E8]">
            Live Developer Analytics
          </span>

          <h2 className="text-3xl sm:text-4xl font-extrabold mt-1 text-[#252536] dark:text-[#F5F3FA]">
            My{' '}
            <span className="text-[#7C5CC4] dark:text-[#B9A5E8]">
              Coding Activity
            </span>
          </h2>

          <p className="text-sm text-[#777487] dark:text-[#AAA5BA] mt-1">
            Real-time synchronized data from GitHub, LeetCode, and Take U Forward.
            Auto-refreshes every 5 minutes.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {data?.generated_at && (
            <div className="text-xs text-[#777487] dark:text-[#AAA5BA] px-3.5 py-2 rounded-xl bg-[#F4F3F8] dark:bg-[#211F30] border border-[#DAD8E5] dark:border-[#393448]">
              Last synced:{' '}
              <strong className="text-[#252536] dark:text-[#F5F3FA]">
                {new Date(data.generated_at).toLocaleTimeString()}
              </strong>
            </div>
          )}

          <button
            type="button"
            onClick={() => fetchActivity(true)}
            disabled={refreshing}
            className="btn-primary text-xs px-4 py-2 disabled:opacity-60"
          >
            <RefreshCw
              className={`w-3.5 h-3.5 ${
                refreshing ? 'animate-spin' : ''
              }`}
            />
            {refreshing ? 'Refreshing...' : 'Refresh Now'}
          </button>
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        {FILTERS.map((f) => {
          const Icon = f.icon
          const active = platformFilter === f.id

          return (
            <button
              key={f.id}
              type="button"
              onClick={() => handleFilterChange(f.id)}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                active
                  ? 'bg-[#7C5CC4] dark:bg-[#9879D5] text-white dark:text-[#191824] shadow-sm'
                  : 'glass-card text-[#777487] dark:text-[#AAA5BA] hover:border-[#7C5CC4]/60 dark:hover:border-[#B9A5E8]/60 hover:text-[#252536] dark:hover:text-[#F5F3FA]'
              }`}
            >
              <Icon className="w-4 h-4" />
              {f.label}
            </button>
          )
        })}
      </div>

      {anyStale && (
        <div className="flex items-center gap-2.5 p-3.5 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-amber-700 dark:text-amber-300 text-xs">
          <AlertTriangle className="w-4 h-4 shrink-0" />
          <span>
            One or more platforms are displaying last successfully synchronized cached data due to an upstream timeout.
          </span>
        </div>
      )}

      {error && (
        <div className="flex flex-wrap items-center justify-between gap-3 p-4 rounded-2xl bg-rose-500/10 border border-rose-500/30 text-rose-600 dark:text-rose-300 text-sm">
          <span>Unable to sync live data: {error}</span>

          <button
            type="button"
            onClick={() => fetchActivity(true)}
            disabled={refreshing}
            className="px-3 py-1.5 rounded-lg bg-rose-500 text-white text-xs font-semibold disabled:opacity-60"
          >
            Retry
          </button>
        </div>
      )}

      {loading ? (
        <DashboardSkeleton />
      ) : (
        data &&
        kpis && (
          <motion.div
            key={platformFilter}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25 }}
            className="space-y-6"
          >
            <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
              <div className="glass-card rounded-2xl p-4 sm:p-5 space-y-1 col-span-2 sm:col-span-1 hover:border-[#7C5CC4]/50 dark:hover:border-[#B9A5E8]/50">
                <div className="flex items-center justify-between text-xs text-[#777487] dark:text-[#AAA5BA]">
                  <span>{kpis.primaryLabel}</span>
                  <Zap className="w-4 h-4 text-[#7C5CC4] dark:text-[#B9A5E8]" />
                </div>

                <div className="text-2xl sm:text-3xl font-extrabold text-[#252536] dark:text-[#F5F3FA]">
                  {platformFilter === 'all' ? (
                    <span className="text-lg sm:text-xl font-bold">
                      Multi-Source
                    </span>
                  ) : (
                    <AnimatedCounter value={kpis.primaryValue} />
                  )}
                </div>

                <div className="text-[11px] text-[#777487] dark:text-[#AAA5BA]">
                  {kpis.primarySub}
                </div>
              </div>

              <div className="glass-card rounded-2xl p-4 sm:p-5 space-y-1 hover:border-[#7C5CC4]/50 dark:hover:border-[#B9A5E8]/50">
                <div className="flex items-center justify-between text-xs text-[#777487] dark:text-[#AAA5BA]">
                  <span>{kpis.solvedLabel}</span>
                  <CheckCircle2 className="w-4 h-4 text-[#7C5CC4] dark:text-[#B9A5E8]" />
                </div>

                <div className="text-2xl sm:text-3xl font-extrabold text-[#252536] dark:text-[#F5F3FA]">
                  <AnimatedCounter value={kpis.solvedValue} />
                </div>

                <div className="text-[11px] text-[#777487] dark:text-[#AAA5BA]">
                  {kpis.solvedSub}
                </div>
              </div>

              <div className="glass-card rounded-2xl p-4 sm:p-5 space-y-1 hover:border-[#7C5CC4]/50 dark:hover:border-[#B9A5E8]/50">
                <div className="flex items-center justify-between text-xs text-[#777487] dark:text-[#AAA5BA]">
                  <span>Active Coding Days</span>
                  <Calendar className="w-4 h-4 text-[#7C5CC4] dark:text-[#B9A5E8]" />
                </div>

                <div className="text-2xl sm:text-3xl font-extrabold text-[#252536] dark:text-[#F5F3FA]">
                  <AnimatedCounter value={kpis.activeDays} />
                </div>

                <div className="text-[11px] text-[#777487] dark:text-[#AAA5BA]">
                  Last 365 days
                </div>
              </div>

              <div className="glass-card rounded-2xl p-4 sm:p-5 space-y-1 hover:border-[#7C5CC4]/50 dark:hover:border-[#B9A5E8]/50">
                <div className="flex items-center justify-between text-xs text-[#777487] dark:text-[#AAA5BA]">
                  <span>Current Streak</span>
                  <Flame className="w-4 h-4 text-[#7C5CC4] dark:text-[#B9A5E8]" />
                </div>

                <div className="text-2xl sm:text-3xl font-extrabold text-[#252536] dark:text-[#F5F3FA]">
                  <AnimatedCounter value={kpis.currentStreak} suffix="d" />
                </div>

                <div className="text-[11px] text-[#777487] dark:text-[#AAA5BA]">
                  Consecutive days
                </div>
              </div>

              <div className="glass-card rounded-2xl p-4 sm:p-5 space-y-1 hover:border-[#7C5CC4]/50 dark:hover:border-[#B9A5E8]/50">
                <div className="flex items-center justify-between text-xs text-[#777487] dark:text-[#AAA5BA]">
                  <span>Longest Streak</span>
                  <Trophy className="w-4 h-4 text-[#7C5CC4] dark:text-[#B9A5E8]" />
                </div>

                <div className="text-2xl sm:text-3xl font-extrabold text-[#252536] dark:text-[#F5F3FA]">
                  <AnimatedCounter value={kpis.longestStreak} suffix="d" />
                </div>

                <div className="text-[11px] text-[#777487] dark:text-[#AAA5BA]">
                  Best recorded run
                </div>
              </div>
            </div>

            <UnifiedHeatmap
              unifiedHeatmap={data.unified_heatmap}
              mode={heatmapMode}
              onModeChange={setHeatmapMode}
            />

            <div className="grid lg:grid-cols-12 gap-6">
              <div className="lg:col-span-8">
                <MonthlyActivityChart
                  monthly={data.monthly_activity}
                  platformFilter={platformFilter}
                />
              </div>

              <div className="lg:col-span-4 glass-card rounded-2xl p-5 sm:p-6 space-y-4">
                <div>
                  <h3 className="text-lg font-bold text-[#252536] dark:text-[#F5F3FA]">
                    Recent Daily Activity
                  </h3>
                  <p className="text-xs text-[#777487] dark:text-[#AAA5BA]">
                    Latest active days
                  </p>
                </div>

                <div className="space-y-2">
                  {recentDailyRows.map((day) => (
                    <div
                      key={day.date}
                      className="flex items-center justify-between p-2.5 rounded-xl bg-[#F4F3F8] dark:bg-[#211F30] border border-[#DAD8E5] dark:border-[#393448] text-xs"
                    >
                      <span className="font-medium text-[#252536] dark:text-[#F5F3FA]">
                        {day.date}
                      </span>

                      <div className="flex items-center gap-2">
                        {(platformFilter === 'all' || platformFilter === 'github') &&
                          day.github_count > 0 && (
                            <span className="px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 font-semibold">
                              GH: {day.github_count}
                            </span>
                          )}

                        {(platformFilter === 'all' || platformFilter === 'leetcode') &&
                          day.leetcode_count > 0 && (
                            <span className="px-2 py-0.5 rounded bg-amber-500/15 text-amber-700 dark:text-amber-300 font-semibold">
                              LC: {day.leetcode_count}
                            </span>
                          )}

                        {(platformFilter === 'all' || platformFilter === 'takeuforward') &&
                          day.tuf_count > 0 && (
                            <span className="px-2 py-0.5 rounded bg-[#7C5CC4]/15 dark:bg-[#B9A5E8]/15 text-[#7C5CC4] dark:text-[#B9A5E8] font-semibold">
                              TUF: {day.tuf_count}
                            </span>
                          )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="space-y-6">
              {(platformFilter === 'all' || platformFilter === 'github') && (
                <GitHubPanel data={data.github} />
              )}

              {(platformFilter === 'all' || platformFilter === 'leetcode') && (
                <LeetCodePanel data={data.leetcode} />
              )}

              {(platformFilter === 'all' || platformFilter === 'takeuforward') && (
                <TakeUForwardPanel data={data.takeuforward} />
              )}
            </div>
          </motion.div>
        )
      )}
    </section>
  )
}
