import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, Award, BookOpen, Calendar, Compass, GraduationCap } from 'lucide-react'
import { GitHubLogo, LeetCodeLogo, TakeUForwardLogo } from './PlatformIcons'

const ROLES = [
  'Full-Stack Developer',
  'Machine Learning Enthusiast',
  'Python Developer',
  'Problem Solver',
]

export function HeroSection() {
  const [roleIndex, setRoleIndex] = useState(0)
  const [charIndex, setCharIndex] = useState(0)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const current = ROLES[roleIndex]
    const speed = deleting ? 40 : 75

    const timer = setTimeout(() => {
      if (!deleting && charIndex < current.length) {
        setCharIndex((c) => c + 1)
      } else if (!deleting && charIndex === current.length) {
        setTimeout(() => setDeleting(true), 1200)
      } else if (deleting && charIndex > 0) {
        setCharIndex((c) => c - 1)
      } else {
        setDeleting(false)
        setRoleIndex((r) => (r + 1) % ROLES.length)
      }
    }, speed)

    return () => clearTimeout(timer)
  }, [charIndex, deleting, roleIndex])

  return (
    <section id="home" className="pt-28 pb-20 sm:pt-36 sm:pb-28 relative overflow-hidden">
      {/* Subtle lavender decorative shapes */}
      <div className="pointer-events-none absolute top-16 right-[8%] w-72 h-72 rounded-full bg-[#B9A5E8]/25 dark:bg-[#7C5CC4]/15 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-10 left-[5%] w-64 h-64 rounded-full bg-[#7C5CC4]/10 dark:bg-[#B9A5E8]/10 blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 grid lg:grid-cols-12 gap-12 items-center relative">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="lg:col-span-7 space-y-6"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-medium bg-[#F4F3F8] dark:bg-[#211F30] text-[#7C5CC4] dark:text-[#B9A5E8] border border-[#DAD8E5] dark:border-[#393448]">
            <span className="w-2 h-2 rounded-full bg-[#7C5CC4] dark:bg-[#B9A5E8]" />
            B.Tech CSE Student · Full-Stack &amp; ML Explorer
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.08] text-[#252536] dark:text-[#F5F3FA]">
            Hi, I&apos;m <span className="text-[#7C5CC4] dark:text-[#B9A5E8]">Aritra Ghorai</span>
          </h1>

          <div className="h-9 flex items-center text-xl sm:text-2xl font-bold text-[#7C5CC4] dark:text-[#B9A5E8]">
            <span>{ROLES[roleIndex].slice(0, charIndex)}</span>
            <span className="ml-1 w-0.5 h-6 bg-[#7C5CC4] dark:bg-[#B9A5E8] animate-pulse" />
          </div>

          <p className="text-base sm:text-lg text-[#777487] dark:text-[#AAA5BA] max-w-2xl leading-relaxed">
            I&apos;m a Computer Science and Engineering student passionate about building modern web applications and exploring Machine Learning. I enjoy solving challenging DSA problems, developing practical projects, and continuously expanding my technical skills.
          </p>

          <div className="flex flex-wrap gap-3 pt-1">
            <a href="#coding-activity" className="btn-primary">
              Live Coding Activity <ArrowRight className="w-4 h-4" />
            </a>
            <a href="#projects" className="btn-secondary">
              View Projects
            </a>
          </div>

          <div className="flex flex-wrap items-center gap-6 pt-2 text-sm font-medium text-[#777487] dark:text-[#AAA5BA]">
            <a
              href="https://github.com/aritraghorai053"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-[#7C5CC4] dark:hover:text-[#B9A5E8] transition-colors"
            >
              <GitHubLogo className="w-4 h-4" /> GitHub
            </a>
            <a
              href="https://leetcode.com/u/wOQEfpQGef/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-[#7C5CC4] dark:hover:text-[#B9A5E8] transition-colors"
            >
              <LeetCodeLogo className="w-4 h-4" /> LeetCode
            </a>
            <a
              href="https://takeuforward.org/profile/aritrax"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-[#7C5CC4] dark:hover:text-[#B9A5E8] transition-colors"
            >
              <TakeUForwardLogo className="w-4 h-4" /> Take U Forward
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.55 }}
          className="lg:col-span-5 flex justify-center lg:justify-end"
        >
          <div className="relative px-4 sm:px-6 py-4 max-w-full">
            {/* Subtle blurred lavender background glow */}
            <div className="pointer-events-none absolute inset-2 rounded-full bg-[#B9A5E8]/35 dark:bg-[#7C5CC4]/25 blur-3xl" />

            {/* Minimal lavender geometric accents */}
            <div className="pointer-events-none absolute top-2 right-6 w-5 h-5 rounded-md rotate-12 border-2 border-[#B9A5E8] dark:border-[#9879D5]/70 opacity-80" />
            <div className="pointer-events-none absolute bottom-6 left-3 w-3.5 h-3.5 rounded-full bg-[#7C5CC4]/60 dark:bg-[#B9A5E8]/60" />

            {/* Smooth 5s vertical floating portrait with subtle <= 2deg rotation */}
            <motion.div
              animate={{ y: [0, -10, 0], rotate: [-1.2, 1.2, -1.2] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
              className="relative"
            >
              {/* Offset organic lavender ring */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-2.5 rounded-[42%_58%_54%_46%/46%_42%_58%_54%] border border-[#B9A5E8]/70 dark:border-[#9879D5]/50"
              />

              <div className="relative w-64 h-64 sm:w-80 sm:h-80 lg:w-[340px] lg:h-[340px] rounded-[42%_58%_54%_46%/46%_42%_58%_54%] p-1.5 bg-[#FFFFFF] dark:bg-[#282538] border-2 border-[#B9A5E8] dark:border-[#9879D5]/80 shadow-[0_20px_50px_rgba(124,92,196,0.2)] dark:shadow-[0_20px_50px_rgba(185,165,232,0.14)] overflow-hidden">
                <img
                  src={`${import.meta.env.BASE_URL}assets/portfolio%20image.jpeg`}
                  alt="Aritra Ghorai"
                  className="w-full h-full object-cover rounded-[40%_60%_55%_45%/45%_40%_60%_55%]"
                />
              </div>
            </motion.div>

            {/* Minimal floating labels */}
            <motion.div
              animate={{ y: [0, -5, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
              className="hidden sm:flex items-center gap-2 absolute top-6 left-0 px-3.5 py-1.5 rounded-full bg-[#FFFFFF]/95 dark:bg-[#282538]/95 border border-[#DAD8E5] dark:border-[#393448] shadow-[0_8px_24px_rgba(124,92,196,0.12)] text-xs font-semibold text-[#252536] dark:text-[#F5F3FA]"
            >
              <span className="w-2 h-2 rounded-full bg-[#7C5CC4] dark:bg-[#B9A5E8]" />
              Building &amp; Learning
            </motion.div>

            <motion.div
              animate={{ y: [0, 5, 0] }}
              transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut', delay: 0.8 }}
              className="hidden sm:flex items-center gap-2 absolute bottom-4 right-0 px-3.5 py-1.5 rounded-full bg-[#FFFFFF]/95 dark:bg-[#282538]/95 border border-[#DAD8E5] dark:border-[#393448] shadow-[0_8px_24px_rgba(124,92,196,0.12)] text-xs font-semibold text-[#7C5CC4] dark:text-[#B9A5E8]"
            >
              AI/ML + Full Stack
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

const ABOUT_HIGHLIGHTS = [
  { label: 'Education', value: 'Haldia Institute of Technology', icon: GraduationCap },
  { label: 'Graduation', value: '2029 (B.Tech CSE)', icon: Calendar },
  { label: 'First Semester CGPA', value: '8.86', icon: Award },
  { label: 'Current Focus', value: 'Full-Stack + Machine Learning', icon: Compass },
]

export function AboutSection() {
  return (
    <section
      id="about"
      className="py-20 bg-[#F4F3F8] dark:bg-[#211F30] border-y border-[#DAD8E5] dark:border-[#393448] transition-colors duration-300"
    >
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.45 }}
        className="max-w-7xl mx-auto px-4 sm:px-6 space-y-10"
      >
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-4 space-y-2">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#7C5CC4] dark:text-[#B9A5E8] inline-flex items-center gap-1.5">
              <BookOpen className="w-3.5 h-3.5" /> About Me
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#252536] dark:text-[#F5F3FA]">
              Who <span className="text-[#7C5CC4] dark:text-[#B9A5E8]">Am I?</span>
            </h2>
          </div>

          <div className="lg:col-span-8 text-[#777487] dark:text-[#AAA5BA] space-y-4 text-base sm:text-lg leading-relaxed">
            <p className="text-[#252536] dark:text-[#F5F3FA] font-medium">
              I&apos;m Aritra Ghorai, a B.Tech Computer Science and Engineering student at Haldia Institute of Technology.
            </p>
            <p>
              I&apos;m interested in Full-Stack Development and Machine Learning. I enjoy transforming ideas into functional applications, understanding how intelligent systems work, and improving my problem-solving abilities.
            </p>
            <p>
              Currently, I&apos;m strengthening my Python, Data Science, Machine Learning, and Web Development fundamentals while consistently practicing Data Structures and Algorithms.
            </p>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {ABOUT_HIGHLIGHTS.map((item) => {
            const Icon = item.icon
            return (
              <div
                key={item.label}
                className="glass-card rounded-2xl p-5 hover:border-[#7C5CC4]/60 dark:hover:border-[#B9A5E8]/60 hover:-translate-y-0.5 space-y-1.5"
              >
                <div className="flex items-center justify-between text-xs text-[#777487] dark:text-[#AAA5BA]">
                  <span>{item.label}</span>
                  <Icon className="w-4 h-4 text-[#7C5CC4] dark:text-[#B9A5E8]" />
                </div>
                <div className="font-bold text-sm sm:text-base text-[#252536] dark:text-[#F5F3FA]">
                  {item.value}
                </div>
              </div>
            )
          })}
        </div>
      </motion.div>
    </section>
  )
}
