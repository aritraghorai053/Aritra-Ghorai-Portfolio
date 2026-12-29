
import React from 'react'
import { motion } from 'framer-motion'
import { BarChart3, BrainCircuit, ExternalLink } from 'lucide-react'
import { GitHubLogo } from './PlatformIcons'

const PROJECTS = [
  {
    id: 'weather-website',
    title: 'Weather Website',
    category: 'Web Application',
    description:
      'Modern, responsive weather application providing real-time weather conditions, forecasts, weather-based backgrounds, and air quality insights.',
    image: `${import.meta.env.BASE_URL}assets/weather_website.jpg`,
    fallbackIcon: null,
    tags: ['HTML', 'CSS', 'JavaScript'],
    githubUrl: 'https://github.com/aritraghorai053/Weather-Website',
    liveUrl: 'https://weather-website-rho-tan.vercel.app/',
    layout: 'featured',
  },
  {
    id: 'restaurant-booking',
    title: 'Restaurant Table Booking System',
    category: 'Interactive UI',
    description:
      'Responsive table reservation system where guests can view available tables by capacity, choose booking date and time, and generate a booking ID.',
    image: `${import.meta.env.BASE_URL}assets/restaurant_booking.png`,
    fallbackIcon: null,
    tags: ['HTML', 'CSS', 'JavaScript'],
    githubUrl:
      'https://github.com/aritraghorai053/Resturent-Table-Booking-System-website',
    liveUrl:
      'https://aritraghorai053.github.io/Resturent-Table-Booking-System-website/',
    layout: 'standard',
  },
  {
    id: 'digital-banking',
    title: 'Digital Banking Dashboard',
    category: 'FinTech UI',
    description:
      'Interactive banking simulation where users can manage their balance, deposit, withdraw, transfer money, and view transactions dynamically.',
    image: `${import.meta.env.BASE_URL}assets/digital_banking.jpg`,
    fallbackIcon: null,
    tags: ['HTML', 'CSS', 'JavaScript'],
    githubUrl:
      'https://github.com/aritraghorai053/Digital-Banking-Dashboard',
    liveUrl:
      'https://aritraghorai053.github.io/Digital-Banking-Dashboard/',
    layout: 'standard',
  },
  {
    id: 'student-analyzer',
    title: 'Student Performance Analyzer',
    category: 'Data Analytics',
    description:
      'Python-based analytics dashboard that analyzes student academic performance, generates department-wise statistics, identifies top performers, and visualizes insights.',
    image: `${import.meta.env.BASE_URL}assets/student-analyzer.jpg`,
    fallbackIcon: BarChart3,
    tags: ['Python', 'Streamlit', 'Pandas', 'NumPy', 'Plotly'],
    githubUrl:
      'https://github.com/aritraghorai053/Student-Analyzer-Dashboard-Using-Python',
    liveUrl:
      'https://student-analyzer-dashboard-using-python-jndm95imjdxzss3784563c.streamlit.app/',
    layout: 'wide',
  },
  {
    id: 'quiz-app',
    title: 'Quiz Application',
    category: 'EdTech App',
    description:
      'Java Quiz Application allowing users to test their Java knowledge and view scores, complete with an Admin Panel for managing questions and results.',
    image: `${import.meta.env.BASE_URL}assets/quiz_applicaton.jpg`,
    fallbackIcon: BrainCircuit,
    tags: ['HTML', 'CSS', 'JavaScript'],
    githubUrl:
      'https://github.com/aritraghorai053/Quiz-Applicatiion',
    liveUrl:
      'https://aritraghorai053.github.io/Quiz-Applicatiion/',
    layout: 'standard',
  },
  {
    id: 'tic-tac-toe',
    title: 'Tic-Tac-Toe Game',
    category: 'Browser Game',
    description:
      'Interactive two-player Tic Tac Toe game (Player O & Player X) featuring automatic winner and draw detection, Reset Game, and New Game controls.',
    image: `${import.meta.env.BASE_URL}assets/tic_tac_toe.jpg`,
    fallbackIcon: null,
    tags: ['HTML', 'CSS', 'JavaScript'],
    githubUrl:
      'https://github.com/aritraghorai053/Tic-Tac-Toe-Game',
    liveUrl:
      'https://aritraghorai053.github.io/Tic-Tac-Toe-Game/',
    layout: 'standard',
  },
]

function ProjectMedia({ project, tall = false }) {
  const FallbackIcon = project.fallbackIcon

  return (
    <div
      className={`relative overflow-hidden bg-[#E8E8EF] dark:bg-[#191824] ${
        tall ? 'h-56 lg:h-full min-h-[240px]' : 'h-48'
      }`}
    >
      {project.image ? (
        <img
          src={project.image}
          alt={`${project.title} preview`}
          loading="lazy"
          onError={(e) => {
            e.currentTarget.style.display = 'none'
          }}
          className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
        />
      ) : (
        <div className="w-full h-full bg-gradient-to-br from-[#B9A5E8]/25 via-[#F4F3F8] to-[#DAD8E5]/50 dark:from-[#393448]/70 dark:via-[#211F30] dark:to-[#191824] flex flex-col items-center justify-center gap-2.5 text-[#7C5CC4] dark:text-[#B9A5E8] p-6">
          {FallbackIcon && (
            <FallbackIcon className="w-11 h-11 opacity-85" />
          )}
          <span className="text-xs font-semibold tracking-wide uppercase text-[#777487] dark:text-[#AAA5BA]">
            {project.category}
          </span>
        </div>
      )}

      <span className="absolute top-3 left-3 text-[11px] font-semibold px-2.5 py-1 rounded-full bg-[#FFFFFF]/90 dark:bg-[#282538]/90 text-[#7C5CC4] dark:text-[#B9A5E8] border border-[#DAD8E5] dark:border-[#393448] backdrop-blur-sm">
        {project.category}
      </span>
    </div>
  )
}

function ProjectFooter({ project }) {
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-1.5">
        {project.tags.map((tag) => (
          <span
            key={tag}
            className="text-[11px] px-2.5 py-1 rounded-lg bg-[#F4F3F8] dark:bg-[#211F30] text-[#252536] dark:text-[#F5F3FA] border border-[#DAD8E5] dark:border-[#393448] font-medium"
          >
            {tag}
          </span>
        ))}
      </div>

      <div className="flex items-center gap-3 pt-3 border-t border-[#DAD8E5] dark:border-[#393448]">
        <a
          href={project.githubUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#252536] dark:text-[#F5F3FA] hover:text-[#7C5CC4] dark:hover:text-[#B9A5E8] transition-colors"
        >
          <GitHubLogo className="w-4 h-4" />
          GitHub
        </a>

        {project.liveUrl && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noreferrer"
            className="ml-auto inline-flex items-center gap-1 text-xs font-semibold text-[#7C5CC4] dark:text-[#B9A5E8] hover:underline"
          >
            Live Demo
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        )}
      </div>
    </div>
  )
}

export function ProjectsSection() {
  return (
    <section
      id="projects"
      className="py-20 bg-[#F4F3F8] dark:bg-[#211F30] border-y border-[#DAD8E5] dark:border-[#393448] transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span className="text-xs font-semibold uppercase tracking-widest text-[#7C5CC4] dark:text-[#B9A5E8]">
              Selected Work
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold mt-1 text-[#252536] dark:text-[#F5F3FA]">
              Featured{' '}
              <span className="text-[#7C5CC4] dark:text-[#B9A5E8]">
                Projects
              </span>
            </h2>
          </div>

          <p className="text-sm text-[#777487] dark:text-[#AAA5BA] max-w-md">
            Practical web applications, interactive UIs, and Python analytics
            dashboards built across my learning journey.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6">
          {PROJECTS.map((project, idx) => {
            if (project.layout === 'featured') {
              return (
                <motion.article
                  key={project.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.35, delay: idx * 0.04 }}
                  className="md:col-span-2 lg:col-span-12 glass-card rounded-2xl overflow-hidden grid lg:grid-cols-12 group hover:border-[#7C5CC4]/60 dark:hover:border-[#B9A5E8]/60 hover:-translate-y-0.5"
                >
                  <div className="lg:col-span-7 border-b lg:border-b-0 lg:border-r border-[#DAD8E5] dark:border-[#393448]">
                    <ProjectMedia project={project} tall />
                  </div>

                  <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between space-y-6">
                    <div className="space-y-3">
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-[#7C5CC4] dark:text-[#B9A5E8]">
                        Featured Live Project
                      </span>

                      <h3 className="text-2xl font-bold text-[#252536] dark:text-[#F5F3FA]">
                        {project.title}
                      </h3>

                      <p className="text-sm sm:text-base text-[#777487] dark:text-[#AAA5BA] leading-relaxed">
                        {project.description}
                      </p>
                    </div>

                    <ProjectFooter project={project} />
                  </div>
                </motion.article>
              )
            }

            const spanClass =
              project.layout === 'wide'
                ? 'md:col-span-2 lg:col-span-8'
                : 'md:col-span-1 lg:col-span-4'

            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.35, delay: idx * 0.04 }}
                className={`${spanClass} glass-card rounded-2xl overflow-hidden flex flex-col group hover:border-[#7C5CC4]/60 dark:hover:border-[#B9A5E8]/60 hover:-translate-y-0.5`}
              >
                <div className="border-b border-[#DAD8E5] dark:border-[#393448]">
                  <ProjectMedia project={project} />
                </div>

                <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between space-y-5">
                  <div className="space-y-2">
                    <h3 className="font-bold text-lg text-[#252536] dark:text-[#F5F3FA]">
                      {project.title}
                    </h3>

                    <p className="text-sm text-[#777487] dark:text-[#AAA5BA] leading-relaxed">
                      {project.description}
                    </p>
                  </div>

                  <ProjectFooter project={project} />
                </div>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
