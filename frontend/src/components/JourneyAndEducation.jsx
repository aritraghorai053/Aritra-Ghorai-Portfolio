import React from 'react'
import { motion } from 'framer-motion'
import { Award, CheckCircle2, GraduationCap, Milestone } from 'lucide-react'

const JOURNEY_STEPS = [
  {
    phase: 'Stage 01',
    title: 'Programming Fundamentals',
    detail: 'Built a strong foundation in C, Java, and Python—focusing on clean syntax, logic, and object-oriented programming.',
  },
  {
    phase: 'Stage 02',
    title: 'Data Structures & Algorithms',
    detail: 'Practicing arrays, binary search, linked lists, trees, and problem-solving consistently on LeetCode and Take U Forward.',
  },
  {
    phase: 'Stage 03',
    title: 'Frontend Development',
    detail: 'Crafted responsive interfaces with HTML5, CSS3, and JavaScript, and currently learning React.js and Tailwind CSS.',
  },
  {
    phase: 'Stage 04',
    title: 'Python Development & Backend APIs',
    detail: 'Building modular backend services with Python, Flask, and REST APIs while learning Node.js.',
  },
  {
    phase: 'Stage 05',
    title: 'Data Analysis with NumPy & Pandas',
    detail: 'Working with tabular datasets, data cleaning, exploratory data analysis (EDA), and visualizations using Matplotlib.',
  },
  {
    phase: 'Stage 06',
    title: 'Machine Learning Fundamentals',
    detail: 'Exploring supervised learning, feature preprocessing, and Scikit-learn workflows for predictive modeling.',
  },
  {
    phase: 'Stage 07',
    title: 'Building Practical Projects',
    detail: 'Applying full-stack and data skills to real projects like Student Performance Analyzer, Weather Website, and Digital Banking Dashboard.',
  },
]

export function JourneyAndEducationSection() {
  return (
    <>
      {/* My Development Journey (open editorial timeline, not wrapped in heavy cards) */}
      <section id="journey" className="py-20 max-w-7xl mx-auto px-4 sm:px-6 space-y-10">
        <div>
          <span className="text-xs font-semibold uppercase tracking-widest text-[#7C5CC4] dark:text-[#B9A5E8] inline-flex items-center gap-1.5">
            <Milestone className="w-3.5 h-3.5" /> Learning Progression
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold mt-1 text-[#252536] dark:text-[#F5F3FA]">
            My Development <span className="text-[#7C5CC4] dark:text-[#B9A5E8]">Journey</span>
          </h2>
        </div>

        <div className="relative pl-6 sm:pl-8 border-l-2 border-[#DAD8E5] dark:border-[#393448] space-y-8 max-w-4xl">
          {JOURNEY_STEPS.map((step, idx) => (
            <motion.div
              key={step.phase}
              initial={{ opacity: 0, x: -12 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.35, delay: idx * 0.04 }}
              className="relative"
            >
              <span className="absolute -left-[33px] sm:-left-[41px] top-1.5 w-3.5 h-3.5 rounded-full bg-[#7C5CC4] dark:bg-[#B9A5E8] ring-4 ring-[#E8E8EF] dark:ring-[#191824]" />
              <span className="text-xs font-semibold uppercase tracking-wider text-[#7C5CC4] dark:text-[#B9A5E8]">
                {step.phase}
              </span>
              <h3 className="font-bold text-lg text-[#252536] dark:text-[#F5F3FA] mt-0.5">
                {step.title}
              </h3>
              <p className="text-sm sm:text-base text-[#777487] dark:text-[#AAA5BA] mt-1 leading-relaxed">
                {step.detail}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Education & Certifications */}
      <section
        id="education"
        className="py-20 bg-[#F4F3F8] dark:bg-[#211F30] border-y border-[#DAD8E5] dark:border-[#393448] transition-colors duration-300"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-8">
          <div>
            <span className="text-xs font-semibold uppercase tracking-widest text-[#7C5CC4] dark:text-[#B9A5E8]">
              Academic Background
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold mt-1 text-[#252536] dark:text-[#F5F3FA]">
              Education &amp; <span className="text-[#7C5CC4] dark:text-[#B9A5E8]">Certifications</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4 }}
              className="glass-card rounded-2xl p-6 sm:p-8 space-y-4 hover:border-[#7C5CC4]/60 dark:hover:border-[#B9A5E8]/60 hover:-translate-y-0.5"
            >
              <div className="flex items-center justify-between gap-3">
                <div className="w-11 h-11 rounded-xl bg-[#F4F3F8] dark:bg-[#211F30] text-[#7C5CC4] dark:text-[#B9A5E8] border border-[#DAD8E5] dark:border-[#393448] flex items-center justify-center">
                  <GraduationCap className="w-5 h-5" />
                </div>
                <span className="text-xs font-semibold px-3 py-1 rounded-full bg-[#7C5CC4]/10 dark:bg-[#B9A5E8]/15 text-[#7C5CC4] dark:text-[#B9A5E8]">
                  2025 – 2029
                </span>
              </div>

              <div>
                <h3 className="text-xl font-bold text-[#252536] dark:text-[#F5F3FA]">
                  B.Tech in Computer Science and Engineering
                </h3>
                <p className="text-sm text-[#777487] dark:text-[#AAA5BA] mt-1">
                  Haldia Institute of Technology
                </p>
              </div>

              <div className="pt-3 border-t border-[#DAD8E5] dark:border-[#393448] flex items-center justify-between text-sm">
                <span className="text-[#777487] dark:text-[#AAA5BA]">First Semester CGPA</span>
                <span className="font-extrabold text-lg text-[#7C5CC4] dark:text-[#B9A5E8]">8.86</span>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: 0.08 }}
              className="glass-card rounded-2xl p-6 sm:p-8 space-y-4 hover:border-[#7C5CC4]/60 dark:hover:border-[#B9A5E8]/60 hover:-translate-y-0.5"
            >
              <div className="flex items-center justify-between gap-3">
                <div className="w-11 h-11 rounded-xl bg-[#F4F3F8] dark:bg-[#211F30] text-[#7C5CC4] dark:text-[#B9A5E8] border border-[#DAD8E5] dark:border-[#393448] flex items-center justify-center">
                  <Award className="w-5 h-5" />
                </div>
                <span className="text-xs font-semibold px-3 py-1 rounded-full bg-[#7C5CC4]/10 dark:bg-[#B9A5E8]/15 text-[#7C5CC4] dark:text-[#B9A5E8]">
                  Elite + Top 5%
                </span>
              </div>

              <div>
                <h3 className="text-xl font-bold text-[#252536] dark:text-[#F5F3FA]">
                  NPTEL – Programming in Java
                </h3>
                <p className="text-sm text-[#777487] dark:text-[#AAA5BA] mt-1">
                  IIT Kharagpur · 12 Weeks
                </p>
              </div>

              <div className="pt-3 border-t border-[#DAD8E5] dark:border-[#393448] flex flex-wrap items-center justify-between gap-2 text-sm">
                <span className="inline-flex items-center gap-1.5 text-[#777487] dark:text-[#AAA5BA]">
                  <CheckCircle2 className="w-4 h-4 text-[#7C5CC4] dark:text-[#B9A5E8]" /> Verified Certification
                </span>
                <span className="font-extrabold text-lg text-[#7C5CC4] dark:text-[#B9A5E8]">Score: 97%</span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  )
}
