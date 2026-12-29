import React, { useState } from 'react'
import { ArrowUp, Info, Mail, Send } from "lucide-react";
import { FaInstagram, FaLinkedinIn } from "react-icons/fa";
import { GitHubLogo, LeetCodeLogo, TakeUForwardLogo } from './PlatformIcons'

const SOCIAL_LINKS = [
  { name: 'GitHub', href: 'https://github.com/aritraghorai053', icon: GitHubLogo },
  { name: 'LinkedIn', href: 'https://linkedin.com/in/aritra-ghorai/', icon: FaLinkedinIn },
  { name: 'Instagram', href: 'https://instagram.com/aritra.io', icon: FaInstagram },
  { name: 'LeetCode', href: 'https://leetcode.com/u/wOQEfpQGef/', icon: LeetCodeLogo },
  { name: 'Take U Forward', href: 'https://takeuforward.org/profile/aritrax', icon: TakeUForwardLogo },
]

export function ContactAndFooter() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [feedback, setFeedback] = useState(null)

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const name = form.name.trim()
    const email = form.email.trim()
    const subject = form.subject.trim()
    const message = form.message.trim()

    if (!name || !email || !subject || !message) {
      setFeedback({ type: 'error', text: 'Please fill in all fields before submitting.' })
      return
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setFeedback({ type: 'error', text: 'Please enter a valid email address.' })
      return
    }

    const mailtoBody = `From: ${name} (${email})\n\n${message}`
    const mailtoUrl = `mailto:?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(mailtoBody)}`
    window.open(mailtoUrl, '_blank', 'noopener,noreferrer')

    setFeedback({
      type: 'info',
      text: 'Validation passed! No automated email server is configured on this portfolio, so your default email client was opened with your message pre-filled. You can also reach out directly via LinkedIn or GitHub.',
    })
  }

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <>
      <section
        id="contact"
        className="py-20 bg-[#F4F3F8] dark:bg-[#211F30] border-t border-[#DAD8E5] dark:border-[#393448] transition-colors duration-300"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="glass-card rounded-2xl p-6 sm:p-10 grid lg:grid-cols-12 gap-8">
            <div className="lg:col-span-5 space-y-5">
              <div>
                <span className="text-xs font-semibold uppercase tracking-widest text-[#7C5CC4] dark:text-[#B9A5E8]">
                  Get In Touch
                </span>
                <h2 className="text-3xl sm:text-4xl font-extrabold mt-1 text-[#252536] dark:text-[#F5F3FA]">
                  Have a Project in Mind?{' '}
                  <span className="text-[#7C5CC4] dark:text-[#B9A5E8]">Let&apos;s Connect.</span>
                </h2>
              </div>

              <p className="text-sm text-[#777487] dark:text-[#AAA5BA] leading-relaxed">
                Whether you want to collaborate on a web or machine learning project, discuss DSA, or connect professionally, feel free to send a message or reach out on my social profiles.
              </p>

              <div className="space-y-3 pt-2">
                <a
                  href="https://github.com/aritraghorai053"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-3 p-3 rounded-xl bg-[#F4F3F8] dark:bg-[#211F30] border border-[#DAD8E5] dark:border-[#393448] hover:border-[#7C5CC4]/60 dark:hover:border-[#B9A5E8]/60 transition-all text-sm text-[#252536] dark:text-[#F5F3FA]"
                >
                  <GitHubLogo className="w-5 h-5 text-[#7C5CC4] dark:text-[#B9A5E8]" />
                  <span>github.com/aritraghorai053</span>
                </a>
                <a
                  href="https://linkedin.com/in/aritra-ghorai/"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-3 p-3 rounded-xl bg-[#F4F3F8] dark:bg-[#211F30] border border-[#DAD8E5] dark:border-[#393448] hover:border-[#7C5CC4]/60 dark:hover:border-[#B9A5E8]/60 transition-all text-sm text-[#252536] dark:text-[#F5F3FA]"
                >
                  <FaLinkedinIn className="w-5 h-5 text-[#7C5CC4] dark:text-[#B9A5E8]" />
                  <span>linkedin.com/in/aritra-ghorai/</span>
                </a>
                <a
                  href="https://instagram.com/aritra.io"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-3 p-3 rounded-xl bg-[#F4F3F8] dark:bg-[#211F30] border border-[#DAD8E5] dark:border-[#393448] hover:border-[#7C5CC4]/60 dark:hover:border-[#B9A5E8]/60 transition-all text-sm text-[#252536] dark:text-[#F5F3FA]"
                >
                  <FaInstagram className="w-5 h-5 text-[#7C5CC4] dark:text-[#B9A5E8]" />
                  <span>instagram.com/aritra.io</span>
                </a>
              </div>
            </div>

            <form onSubmit={handleSubmit} noValidate className="lg:col-span-7 space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label htmlFor="contact-name" className="text-xs font-semibold text-[#777487] dark:text-[#AAA5BA]">
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    className="w-full px-4 py-2.5 rounded-xl bg-[#F4F3F8] dark:bg-[#211F30] border border-[#DAD8E5] dark:border-[#393448] text-[#252536] dark:text-[#F5F3FA] placeholder:text-[#777487]/70 dark:placeholder:text-[#AAA5BA]/60 focus:outline-none focus:border-[#7C5CC4] dark:focus:border-[#B9A5E8] text-sm"
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="contact-email" className="text-xs font-semibold text-[#777487] dark:text-[#AAA5BA]">
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    className="w-full px-4 py-2.5 rounded-xl bg-[#F4F3F8] dark:bg-[#211F30] border border-[#DAD8E5] dark:border-[#393448] text-[#252536] dark:text-[#F5F3FA] placeholder:text-[#777487]/70 dark:placeholder:text-[#AAA5BA]/60 focus:outline-none focus:border-[#7C5CC4] dark:focus:border-[#B9A5E8] text-sm"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="contact-subject" className="text-xs font-semibold text-[#777487] dark:text-[#AAA5BA]">
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  value={form.subject}
                  onChange={handleChange}
                  placeholder="Project collaboration, question, etc."
                  className="w-full px-4 py-2.5 rounded-xl bg-[#F4F3F8] dark:bg-[#211F30] border border-[#DAD8E5] dark:border-[#393448] text-[#252536] dark:text-[#F5F3FA] placeholder:text-[#777487]/70 dark:placeholder:text-[#AAA5BA]/60 focus:outline-none focus:border-[#7C5CC4] dark:focus:border-[#B9A5E8] text-sm"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="contact-message" className="text-xs font-semibold text-[#777487] dark:text-[#AAA5BA]">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Write your message here..."
                  className="w-full px-4 py-2.5 rounded-xl bg-[#F4F3F8] dark:bg-[#211F30] border border-[#DAD8E5] dark:border-[#393448] text-[#252536] dark:text-[#F5F3FA] placeholder:text-[#777487]/70 dark:placeholder:text-[#AAA5BA]/60 focus:outline-none focus:border-[#7C5CC4] dark:focus:border-[#B9A5E8] text-sm resize-y"
                />
              </div>

              {feedback && (
                <div
                  className={`flex items-start gap-2.5 p-3.5 rounded-xl text-xs border ${
                    feedback.type === 'error'
                      ? 'bg-rose-500/10 border-rose-500/30 text-rose-600 dark:text-rose-300'
                      : 'bg-[#7C5CC4]/10 dark:bg-[#B9A5E8]/10 border-[#7C5CC4]/30 dark:border-[#B9A5E8]/30 text-[#252536] dark:text-[#F5F3FA]'
                  }`}
                >
                  {feedback.type === 'error' ? (
                    <Mail className="w-4 h-4 shrink-0 mt-0.5" />
                  ) : (
                    <Info className="w-4 h-4 text-[#7C5CC4] dark:text-[#B9A5E8] shrink-0 mt-0.5" />
                  )}
                  <span>{feedback.text}</span>
                </div>
              )}

              <button type="submit" className="btn-primary text-sm px-6 py-3">
                <Send className="w-4 h-4" /> Prepare Message
              </button>
            </form>
          </div>
        </div>
      </section>

      <footer className="border-t border-[#DAD8E5] dark:border-[#393448] bg-[#E8E8EF] dark:bg-[#191824] py-10 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <span className="w-9 h-9 rounded-xl bg-[#7C5CC4] dark:bg-[#9879D5] text-white dark:text-[#191824] font-extrabold text-sm flex items-center justify-center">
              AG
            </span>
            <div className="text-sm">
              <div className="font-bold text-[#252536] dark:text-[#F5F3FA]">Aritra Ghorai</div>
              <div className="text-xs text-[#777487] dark:text-[#AAA5BA]">
                © 2026–2027 Aritra Ghorai. All rights reserved.
              </div>
            </div>
          </div>

          <nav className="flex flex-wrap justify-center gap-5 text-xs font-medium text-[#777487] dark:text-[#AAA5BA]">
            <a href="#home" className="hover:text-[#7C5CC4] dark:hover:text-[#B9A5E8]">Home</a>
            <a href="#about" className="hover:text-[#7C5CC4] dark:hover:text-[#B9A5E8]">About</a>
            <a href="#skills" className="hover:text-[#7C5CC4] dark:hover:text-[#B9A5E8]">Skills</a>
            <a href="#projects" className="hover:text-[#7C5CC4] dark:hover:text-[#B9A5E8]">Projects</a>
            <a href="#journey" className="hover:text-[#7C5CC4] dark:hover:text-[#B9A5E8]">Journey</a>
            <a href="#education" className="hover:text-[#7C5CC4] dark:hover:text-[#B9A5E8]">Education</a>
            <a href="#coding-activity" className="hover:text-[#7C5CC4] dark:hover:text-[#B9A5E8]">Coding Activity</a>
            <a href="#contact" className="hover:text-[#7C5CC4] dark:hover:text-[#B9A5E8]">Contact</a>
          </nav>

          <div className="flex items-center gap-2.5">
            {SOCIAL_LINKS.map((s) => {
              const Icon = s.icon
              return (
                <a
                  key={s.name}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={s.name}
                  className="p-2 rounded-xl bg-[#FFFFFF] dark:bg-[#282538] border border-[#DAD8E5] dark:border-[#393448] text-[#777487] dark:text-[#AAA5BA] hover:text-[#7C5CC4] dark:hover:text-[#B9A5E8] hover:border-[#7C5CC4]/50 dark:hover:border-[#B9A5E8]/50 transition-colors"
                >
                  <Icon className="w-4 h-4" />
                </a>
              )
            })}
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="p-2 rounded-xl bg-[#7C5CC4] hover:bg-[#6A4AB2] dark:bg-[#9879D5] dark:hover:bg-[#B9A5E8] text-white dark:text-[#191824] transition-colors"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>
      </footer>
    </>
  )
}
