import React, { useEffect, useState } from 'react'
import { Navbar } from './components/Navbar'
import { HeroSection, AboutSection } from './components/HeroAndAbout'
import { SkillsSection } from './components/SkillsSection'
import { ProjectsSection } from './components/ProjectsSection'
import { JourneyAndEducationSection } from './components/JourneyAndEducation'
import { CodingActivityDashboard } from './components/CodingActivityDashboard'
import { ContactAndFooter } from './components/ContactAndFooter'

function getInitialTheme() {
  try {
    const saved = localStorage.getItem('theme')
    if (saved === 'dark') return true
    if (saved === 'light') return false
    return window.matchMedia?.('(prefers-color-scheme: dark)').matches ?? true
  } catch {
    return true
  }
}

export default function App() {
  const [darkMode, setDarkMode] = useState(getInitialTheme)

  useEffect(() => {
    const root = document.documentElement
    if (darkMode) {
      root.classList.add('dark')
      localStorage.setItem('theme', 'dark')
    } else {
      root.classList.remove('dark')
      localStorage.setItem('theme', 'light')
    }
  }, [darkMode])

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#E8E8EF] text-[#252536] dark:bg-[#191824] dark:text-[#F5F3FA] transition-colors duration-300">
      <Navbar darkMode={darkMode} onToggleTheme={() => setDarkMode((d) => !d)} />
      <main>
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <JourneyAndEducationSection />
        <CodingActivityDashboard />
        <ContactAndFooter />
      </main>
    </div>
  )
}
