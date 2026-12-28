import React from 'react'
import { motion } from 'framer-motion'
import { BrainCircuit, Code2, Cpu, Database, Layout, Server, Wrench } from 'lucide-react'

const SKILL_CATEGORIES = [
  {
    title: 'Programming Languages',
    icon: Code2,
    skills: [
      { name: 'Python', learning: false },
      { name: 'Java', learning: false },
      { name: 'C', learning: false },
    ],
  },
  {
    title: 'Frontend Development',
    icon: Layout,
    skills: [
      { name: 'HTML5', learning: false },
      { name: 'CSS3', learning: false },
      { name: 'JavaScript', learning: false },
      { name: 'React.js', learning: true },
      { name: 'Tailwind CSS', learning: true },
    ],
  },
  {
    title: 'Backend Development',
    icon: Server,
    skills: [
      { name: 'Python', learning: false },
      { name: 'Flask', learning: false },
      { name: 'REST APIs', learning: false },
      { name: 'Node.js', learning: true },
    ],
  },
  {
    title: 'Machine Learning & Data Science',
    icon: BrainCircuit,
    skills: [
      { name: 'NumPy', learning: false },
      { name: 'Pandas', learning: false },
      { name: 'Matplotlib', learning: false },
      { name: 'Scikit-learn', learning: true },
      { name: 'Data Preprocessing', learning: false },
      { name: 'Exploratory Data Analysis', learning: false },
    ],
  },
  {
    title: 'Database & Core CS',
    icon: Database,
    skills: [
      { name: 'DBMS', learning: false },
      { name: 'SQL', learning: true },
      { name: 'Object-Oriented Programming', learning: false },
      { name: 'Data Structures and Algorithms', learning: false },
    ],
  },
  {
    title: 'Developer Tools',
    icon: Wrench,
    skills: [
      { name: 'Git', learning: false },
      { name: 'GitHub', learning: false },
      { name: 'VS Code', learning: false },
      { name: 'Jupyter Notebook', learning: false },
      { name: 'Postman', learning: false },
    ],
  },
]

export function SkillsSection() {
  return (
    <section id="skills" className="py-20 max-w-7xl mx-auto px-4 sm:px-6 space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <span className="text-xs font-semibold uppercase tracking-widest text-[#7C5CC4] dark:text-[#B9A5E8]">
            Tech Stack
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold mt-1 text-[#252536] dark:text-[#F5F3FA]">
            Technical <span className="text-[#7C5CC4] dark:text-[#B9A5E8]">Skills</span>
          </h2>
        </div>

        <div className="flex items-center gap-4 text-xs text-[#777487] dark:text-[#AAA5BA]">
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#252536] dark:bg-[#F5F3FA]" /> Core / Practiced
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#7C5CC4] dark:bg-[#B9A5E8]" /> Currently Learning
          </span>
        </div>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
        {SKILL_CATEGORIES.map((category, idx) => {
          const Icon = category.icon
          return (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.35, delay: idx * 0.05 }}
              className="glass-card rounded-2xl p-6 hover:border-[#7C5CC4]/60 dark:hover:border-[#B9A5E8]/60 hover:-translate-y-0.5 space-y-4"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#F4F3F8] dark:bg-[#211F30] text-[#7C5CC4] dark:text-[#B9A5E8] border border-[#DAD8E5] dark:border-[#393448] flex items-center justify-center">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="font-bold text-lg text-[#252536] dark:text-[#F5F3FA]">
                  {category.title}
                </h3>
              </div>

              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <span
                    key={skill.name}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium border transition-colors ${
                      skill.learning
                        ? 'bg-[#7C5CC4]/10 dark:bg-[#B9A5E8]/10 text-[#7C5CC4] dark:text-[#B9A5E8] border-[#7C5CC4]/30 dark:border-[#B9A5E8]/30'
                        : 'bg-[#F4F3F8] dark:bg-[#211F30] text-[#252536] dark:text-[#F5F3FA] border-[#DAD8E5] dark:border-[#393448]'
                    }`}
                  >
                    <Cpu className="w-3 h-3 opacity-60" />
                    <span>{skill.name}</span>
                    {skill.learning && (
                      <span className="text-[10px] px-1.5 py-0.5 rounded bg-[#7C5CC4]/15 dark:bg-[#B9A5E8]/15 font-semibold">
                        Learning
                      </span>
                    )}
                  </span>
                ))}
              </div>
            </motion.div>
          )
        })}
      </div>
    </section>
  )
}
