import React, { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, Moon, Sun, X } from 'lucide-react'

const NAV_ITEMS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Journey', href: '#journey' },
  { label: 'Education', href: '#education' },
  { label: 'Coding Activity', href: '#coding-activity' },
  { label: 'Contact', href: '#contact' },
]

export function Navbar({ darkMode, onToggleTheme }) {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <header className="fixed top-0 inset-x-0 z-50 backdrop-blur-md bg-[#E8E8EF]/85 dark:bg-[#191824]/85 border-b border-[#DAD8E5] dark:border-[#393448] transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <a href="#home" className="flex items-center gap-2.5 group">
          <span className="w-9 h-9 rounded-xl bg-[#7C5CC4] dark:bg-[#9879D5] text-white dark:text-[#191824] font-extrabold text-sm flex items-center justify-center transition-transform group-hover:scale-105">
            AG
          </span>
          <span className="text-lg font-bold tracking-tight hidden sm:inline text-[#252536] dark:text-[#F5F3FA]">
            Aritra <span className="text-[#7C5CC4] dark:text-[#B9A5E8]">Ghorai</span>
          </span>
        </a>

        <nav className="hidden lg:flex items-center gap-6 text-sm font-medium">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-[#777487] dark:text-[#AAA5BA] hover:text-[#7C5CC4] dark:hover:text-[#B9A5E8] transition-colors"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={darkMode ? 'Switch to day mode' : 'Switch to night mode'}
            className="relative w-10 h-10 rounded-xl border border-[#DAD8E5] dark:border-[#393448] bg-[#FFFFFF] dark:bg-[#282538] hover:border-[#7C5CC4] dark:hover:border-[#B9A5E8] flex items-center justify-center overflow-hidden transition-colors"
          >
            <AnimatePresence mode="wait" initial={false}>
              {darkMode ? (
                <motion.span
                  key="sun"
                  initial={{ rotate: -90, opacity: 0, scale: 0.6 }}
                  animate={{ rotate: 0, opacity: 1, scale: 1 }}
                  exit={{ rotate: 90, opacity: 0, scale: 0.6 }}
                  transition={{ duration: 0.2 }}
                >
                  <Sun className="w-4 h-4 text-[#B9A5E8]" />
                </motion.span>
              ) : (
                <motion.span
                  key="moon"
                  initial={{ rotate: 90, opacity: 0, scale: 0.6 }}
                  animate={{ rotate: 0, opacity: 1, scale: 1 }}
                  exit={{ rotate: -90, opacity: 0, scale: 0.6 }}
                  transition={{ duration: 0.2 }}
                >
                  <Moon className="w-4 h-4 text-[#7C5CC4]" />
                </motion.span>
              )}
            </AnimatePresence>
          </button>

          <a
            href="#contact"
            className="hidden sm:inline-flex items-center px-4 py-2 rounded-xl text-sm font-semibold bg-[#7C5CC4] hover:bg-[#6A4AB2] dark:bg-[#9879D5] dark:hover:bg-[#B9A5E8] text-white dark:text-[#191824] transition-colors"
          >
            Connect
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
            className="lg:hidden p-2 rounded-xl border border-[#DAD8E5] dark:border-[#393448] bg-[#FFFFFF] dark:bg-[#282538]"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden overflow-hidden border-t border-[#DAD8E5] dark:border-[#393448] bg-[#F4F3F8] dark:bg-[#211F30]"
          >
            <div className="px-4 py-3 flex flex-col gap-1">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="py-2 px-3 rounded-lg text-sm font-medium text-[#252536] dark:text-[#F5F3FA] hover:bg-[#E8E8EF] dark:hover:bg-[#282538] hover:text-[#7C5CC4] dark:hover:text-[#B9A5E8]"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
