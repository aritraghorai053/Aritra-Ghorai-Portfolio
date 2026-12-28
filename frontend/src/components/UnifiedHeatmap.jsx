import React, { useMemo, useState } from 'react'
import { motion } from 'framer-motion'

const MONTH_NAMES = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
const WEEKDAY_LABELS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

const MODES = [
  { id: 'all', label: 'Combined Activity' },
  { id: 'github', label: 'GitHub Activity' },
  { id: 'leetcode', label: 'LeetCode Activity' },
  { id: 'takeuforward', label: 'Take U Forward Activity' },
]

function getCellColor(level, mode) {
  if (level === 0) {
    return 'bg-[#E8E8EF] dark:bg-[#211F30] border border-[#DAD8E5]/60 dark:border-[#393448]/60'
  }
  if (mode === 'github') {
    return [
      '',
      'bg-emerald-200 dark:bg-emerald-950/90 border border-emerald-300/40 dark:border-emerald-700/40',
      'bg-emerald-400 dark:bg-emerald-700',
      'bg-emerald-500 dark:bg-emerald-500',
      'bg-emerald-600 dark:bg-emerald-400',
    ][level]
  }
  if (mode === 'leetcode') {
    return [
      '',
      'bg-amber-200 dark:bg-amber-950/90 border border-amber-300/40 dark:border-amber-700/40',
      'bg-amber-400 dark:bg-amber-700',
      'bg-amber-500 dark:bg-amber-500',
      'bg-amber-600 dark:bg-amber-400',
    ][level]
  }
  if (mode === 'takeuforward') {
    return [
      '',
      'bg-[#DDD3F4] dark:bg-[#393448]',
      'bg-[#B9A5E8] dark:bg-[#7C5CC4]/80',
      'bg-[#9879D5] dark:bg-[#9879D5]',
      'bg-[#7C5CC4] dark:bg-[#B9A5E8]',
    ][level]
  }
  // Combined normalized intensity: Soft Lavender -> Deep Violet
  return [
    '',
    'bg-[#DDD3F4] dark:bg-[#393448]',
    'bg-[#B9A5E8] dark:bg-[#7C5CC4]/80',
    'bg-[#9879D5] dark:bg-[#9879D5]',
    'bg-[#7C5CC4] dark:bg-[#B9A5E8]',
  ][level]
}

export function UnifiedHeatmap({ unifiedHeatmap = [], mode, onModeChange }) {
  const [hovered, setHovered] = useState(null)

  const { weeks, monthLabels } = useMemo(() => {
    if (!unifiedHeatmap.length) return { weeks: [], monthLabels: [] }

    const firstDate = new Date(`${unifiedHeatmap[0].date}T00:00:00Z`)
    const leadingEmpty = firstDate.getUTCDay()
    const padded = [
      ...Array.from({ length: leadingEmpty }, () => null),
      ...unifiedHeatmap,
    ]

    const cols = []
    for (let i = 0; i < padded.length; i += 7) {
      const slice = padded.slice(i, i + 7)
      while (slice.length < 7) slice.push(null)
      cols.push(slice)
    }

    const labels = []
    let lastMonth = -1
    cols.forEach((col, colIdx) => {
      const firstValid = col.find((d) => d !== null)
      if (!firstValid) return
      const m = new Date(`${firstValid.date}T00:00:00Z`).getUTCMonth()
      if (m !== lastMonth) {
        labels.push({ colIdx, label: MONTH_NAMES[m] })
        lastMonth = m
      }
    })

    return { weeks: cols, monthLabels: labels }
  }, [unifiedHeatmap])

  const getLevel = (day) => {
    if (!day) return 0
    if (mode === 'github') return day.github_level
    if (mode === 'leetcode') return day.leetcode_level
    if (mode === 'takeuforward') return day.tuf_level
    return day.combined_level
  }

  return (
    <div className="glass-card rounded-2xl p-5 sm:p-6 space-y-5">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <h3 className="text-lg font-bold text-[#252536] dark:text-[#F5F3FA]">
            365-Day Activity Heatmap
          </h3>
          <p className="text-xs text-[#777487] dark:text-[#AAA5BA] mt-0.5">
            {mode === 'all'
              ? 'Normalized daily intensity across platforms — hover any cell to inspect each platform separately.'
              : `Showing daily activity intensity for ${MODES.find((m) => m.id === mode)?.label}.`}
          </p>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {MODES.map((m) => {
            const active = mode === m.id
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => onModeChange(m.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-all ${
                  active
                    ? 'bg-[#7C5CC4] dark:bg-[#9879D5] text-white dark:text-[#191824] shadow-sm'
                    : 'bg-[#F4F3F8] dark:bg-[#211F30] text-[#777487] dark:text-[#AAA5BA] border border-[#DAD8E5] dark:border-[#393448] hover:border-[#7C5CC4]/50 dark:hover:border-[#B9A5E8]/50'
                }`}
              >
                {m.label}
              </button>
            )
          })}
        </div>
      </div>

      <div className="relative overflow-x-auto pb-2">
        <div className="min-w-[760px]">
          <div className="flex pl-9 mb-1.5 text-[11px] text-[#777487] dark:text-[#AAA5BA] relative h-4">
            {monthLabels.map((m, idx) => (
              <span
                key={`${m.label}-${idx}`}
                style={{ left: `calc(36px + ${(m.colIdx / Math.max(weeks.length, 1)) * 100}%)` }}
                className="absolute whitespace-nowrap"
              >
                {m.label}
              </span>
            ))}
          </div>

          <div className="flex gap-2">
            <div className="grid grid-rows-7 gap-[3px] text-[10px] text-[#777487] dark:text-[#AAA5BA] pr-1 select-none w-7">
              {WEEKDAY_LABELS.map((day, idx) => (
                <div key={day} className="h-[12px] flex items-center justify-end">
                  {idx % 2 === 1 ? day : ''}
                </div>
              ))}
            </div>

            <div
              className="grid gap-[3px] flex-1"
              style={{ gridTemplateColumns: `repeat(${weeks.length}, minmax(0, 1fr))` }}
            >
              {weeks.map((col, colIdx) => (
                <div key={colIdx} className="grid grid-rows-7 gap-[3px]">
                  {col.map((day, rowIdx) => {
                    if (!day) {
                      return <div key={rowIdx} className="w-full aspect-square max-w-[13px] opacity-0" />
                    }
                    const lvl = getLevel(day)
                    return (
                      <motion.button
                        key={day.date}
                        type="button"
                        whileHover={{ scale: 1.35, zIndex: 20 }}
                        transition={{ duration: 0.12 }}
                        onMouseEnter={(e) => {
                          const rect = e.currentTarget.getBoundingClientRect()
                          setHovered({ day, x: rect.left + rect.width / 2, y: rect.top })
                        }}
                        onMouseLeave={() => setHovered(null)}
                        aria-label={`${day.date}: GitHub ${day.github_count}, LeetCode ${day.leetcode_count}, Take U Forward ${day.tuf_count}`}
                        className={`w-full aspect-square max-w-[13px] rounded-[3px] transition-colors ${getCellColor(lvl, mode)}`}
                      />
                    )
                  })}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-[#777487] dark:text-[#AAA5BA] pt-1">
        <span>Last 365 days</span>
        <div className="flex items-center gap-1.5">
          <span>Less</span>
          {[0, 1, 2, 3, 4].map((lvl) => (
            <span key={lvl} className={`w-3 h-3 rounded-[3px] inline-block ${getCellColor(lvl, mode)}`} />
          ))}
          <span>More</span>
        </div>
      </div>

      {hovered && (
        <div
          style={{ left: hovered.x, top: hovered.y - 10 }}
          className="fixed z-50 -translate-x-1/2 -translate-y-full pointer-events-none px-3.5 py-2.5 rounded-xl bg-[#252536] dark:bg-[#191824] text-[#F5F3FA] text-xs shadow-xl border border-[#393448] min-w-[205px]"
        >
          <div className="font-semibold text-[#B9A5E8] mb-1">{hovered.day.date}</div>
          {(mode === 'all' || mode === 'github') && (
            <div className="flex justify-between gap-4">
              <span className="text-[#AAA5BA]">GitHub commits/contribs:</span>
              <span className="font-semibold text-emerald-400">{hovered.day.github_count}</span>
            </div>
          )}
          {(mode === 'all' || mode === 'leetcode') && (
            <div className="flex justify-between gap-4">
              <span className="text-[#AAA5BA]">LeetCode submissions:</span>
              <span className="font-semibold text-amber-400">{hovered.day.leetcode_count}</span>
            </div>
          )}
          {(mode === 'all' || mode === 'takeuforward') && (
            <div className="flex justify-between gap-4">
              <span className="text-[#AAA5BA]">Take U Forward contribs:</span>
              <span className="font-semibold text-[#B9A5E8]">{hovered.day.tuf_count}</span>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
