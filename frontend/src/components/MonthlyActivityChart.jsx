import React, { useState } from 'react'
import { motion } from 'framer-motion'

export function MonthlyActivityChart({ monthly = [], platformFilter = 'all' }) {
  const [hoveredMonth, setHoveredMonth] = useState(null)

  const maxVal = Math.max(
    1,
    ...monthly.map((m) => {
      if (platformFilter === 'github') return m.github_contributions
      if (platformFilter === 'leetcode') return m.leetcode_submissions
      if (platformFilter === 'takeuforward') return m.tuf_contributions
      return Math.max(m.github_contributions, m.leetcode_submissions, m.tuf_contributions)
    })
  )

  return (
    <div className="glass-card rounded-2xl p-5 sm:p-6 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="text-lg font-bold text-[#252536] dark:text-[#F5F3FA]">
            Monthly Activity Breakdown
          </h3>
          <p className="text-xs text-[#777487] dark:text-[#AAA5BA]">
            Separate monthly counts per platform (never merged into incompatible totals)
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 text-xs text-[#777487] dark:text-[#AAA5BA]">
          {(platformFilter === 'all' || platformFilter === 'github') && (
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-sm bg-emerald-500" /> GitHub
            </span>
          )}
          {(platformFilter === 'all' || platformFilter === 'leetcode') && (
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-sm bg-amber-500" /> LeetCode
            </span>
          )}
          {(platformFilter === 'all' || platformFilter === 'takeuforward') && (
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-sm bg-[#7C5CC4] dark:bg-[#B9A5E8]" /> Take U Forward
            </span>
          )}
        </div>
      </div>

      <div className="overflow-x-auto pb-2">
        <div className="min-w-[600px] h-52 flex items-end gap-2 pt-6 px-1">
          {monthly.map((m) => {
            const ghH = Math.round((m.github_contributions / maxVal) * 100)
            const lcH = Math.round((m.leetcode_submissions / maxVal) * 100)
            const tufH = Math.round((m.tuf_contributions / maxVal) * 100)
            const label = m.month.slice(2)

            return (
              <div
                key={m.month}
                onMouseEnter={() => setHoveredMonth(m)}
                onMouseLeave={() => setHoveredMonth(null)}
                className="flex-1 flex flex-col items-center gap-2 group relative h-full justify-end"
              >
                <div className="w-full flex items-end justify-center gap-1 h-40">
                  {(platformFilter === 'all' || platformFilter === 'github') && (
                    <motion.div
                      initial={{ height: 0 }}
                      animate={{ height: `${Math.max(ghH, m.github_contributions > 0 ? 4 : 0)}%` }}
                      transition={{ duration: 0.45 }}
                      className="w-full max-w-[10px] rounded-t bg-emerald-500/85 group-hover:bg-emerald-400"
                    />
                  )}
                  {(platformFilter === 'all' || platformFilter === 'leetcode') && (
                    <motion.div
                      initial={{ height: 0 }}
                      animate={{ height: `${Math.max(lcH, m.leetcode_submissions > 0 ? 4 : 0)}%` }}
                      transition={{ duration: 0.45 }}
                      className="w-full max-w-[10px] rounded-t bg-amber-500/85 group-hover:bg-amber-400"
                    />
                  )}
                  {(platformFilter === 'all' || platformFilter === 'takeuforward') && (
                    <motion.div
                      initial={{ height: 0 }}
                      animate={{ height: `${Math.max(tufH, m.tuf_contributions > 0 ? 4 : 0)}%` }}
                      transition={{ duration: 0.45 }}
                      className="w-full max-w-[10px] rounded-t bg-[#7C5CC4]/85 dark:bg-[#B9A5E8]/85 group-hover:bg-[#7C5CC4] dark:group-hover:bg-[#B9A5E8]"
                    />
                  )}
                </div>
                <span className="text-[10px] text-[#777487] dark:text-[#AAA5BA] font-medium">{label}</span>
              </div>
            )
          })}
        </div>
      </div>

      {hoveredMonth && (
        <div className="text-xs flex flex-wrap items-center gap-4 px-3.5 py-2.5 rounded-xl bg-[#F4F3F8] dark:bg-[#211F30] border border-[#DAD8E5] dark:border-[#393448]">
          <span className="font-semibold text-[#252536] dark:text-[#F5F3FA]">{hoveredMonth.month}:</span>
          <span className="text-emerald-600 dark:text-emerald-400">
            GitHub: {hoveredMonth.github_contributions} contributions
          </span>
          <span className="text-amber-600 dark:text-amber-400">
            LeetCode: {hoveredMonth.leetcode_submissions} submissions
          </span>
          <span className="text-[#7C5CC4] dark:text-[#B9A5E8]">
            TUF: {hoveredMonth.tuf_contributions} contributions
          </span>
        </div>
      )}
    </div>
  )
}
