import React, { useState } from 'react'
import { ArrowUp, CheckCircle2, Loader2, Mail, Send } from 'lucide-react'
import { FaInstagram, FaLinkedinIn } from 'react-icons/fa'
import { GitHubLogo, LeetCodeLogo, TakeUForwardLogo } from './PlatformIcons'

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || 'https://portfoliobackend-bay.vercel.app'

const SOCIAL_LINKS = [
  { name: 'GitHub', href: 'https://github.com/aritraghorai053', icon: GitHubLogo },
  { name: 'LinkedIn', href: 'https://linkedin.com/in/aritra-ghorai/', icon: FaLinkedinIn },
  { name: 'Instagram', href: 'https://instagram.com/aritra.io', icon: FaInstagram },
  { name: 'LeetCode', href: 'https://leetcode.com/u/wOQEfpQGef/', icon: LeetCodeLogo },
  { name: 'Take U Forward', href: 'https://takeuforward.org/profile/aritrax', icon: TakeUForwardLogo },
]

export function ContactAndFooter() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
    website: '', // Honeypot field for spam protection
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [feedback, setFeedback] = useState(null)

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
    if (feedback) setFeedback(null)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (isSubmitting) return

    const name = form.name.trim()
    const email = form.email.trim()
    const subject = form.subject.trim()
    const message = form.message.trim()

    if (!name || !email || !subject || !message) {
      setFeedback({ type: 'error', text: 'Please fill in all required fields before submitting.' })
      return
    }
    if (name.length < 2) {
      setFeedback({ type: 'error', text: 'Please enter your full name (at least 2 characters).' })
      return
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setFeedback({ type: 'error', text: 'Please enter a valid email address.' })
      return
    }
    if (message.length < 5) {
      setFeedback({ type: 'error', text: 'Please write a slightly longer message (at least 5 characters).' })
      return
    }

    setIsSubmitting(true)
    setFeedback(null)

    try {
      const res = await fetch(`${API_BASE_URL}/api/contact`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name,
          email,
          subject,
          message,
          website: form.website,
        }),
      })

      const data = await res.json().catch(() => ({}))

      if (!res.ok) {
        const detail =
          typeof data?.detail === 'string'
            ? data.detail
            : Array.isArray(data?.detail)
              ? data.detail.map((d) => d.msg).join(', ')
              : `Request failed (HTTP ${res.status})`
        throw new Error(detail)
      }

      setFeedback({
        type: 'success',
        text: data?.message || 'Your message has been delivered successfully. I will get back to you soon!',
      })
      setForm({ name: '', email: '', subject: '', message: '', website: '' })
    } catch (err) {
      setFeedback({
        type: 'error',
        text: err.message || 'Unable to send message right now. Please try again later.',
      })
    } finally {
      setIsSubmitting(false)
    }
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
              {/* Honeypot field hidden from users */}
              <input
                type="text"
                name="website"
                value={form.website}
                onChange={handleChange}
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                className="hidden"
              />

              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label htmlFor="contact-name" className="text-xs font-semibold text-[#777487] dark:text-[#AAA5BA]">
                    Full Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    disabled={isSubmitting}
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Your full name"
                    className="w-full px-4 py-2.5 rounded-xl bg-[#F4F3F8] dark:bg-[#211F30] border border-[#DAD8E5] dark:border-[#393448] text-[#252536] dark:text-[#F5F3FA] placeholder:text-[#777487]/70 dark:placeholder:text-[#AAA5BA]/60 focus:outline-none focus:border-[#7C5CC4] dark:focus:border-[#B9A5E8] text-sm disabled:opacity-60"
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="contact-email" className="text-xs font-semibold text-[#777487] dark:text-[#AAA5BA]">
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    disabled={isSubmitting}
                    value={form.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    className="w-full px-4 py-2.5 rounded-xl bg-[#F4F3F8] dark:bg-[#211F30] border border-[#DAD8E5] dark:border-[#393448] text-[#252536] dark:text-[#F5F3FA] placeholder:text-[#777487]/70 dark:placeholder:text-[#AAA5BA]/60 focus:outline-none focus:border-[#7C5CC4] dark:focus:border-[#B9A5E8] text-sm disabled:opacity-60"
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
                  required
                  disabled={isSubmitting}
                  value={form.subject}
                  onChange={handleChange}
                  placeholder="Project collaboration, question, etc."
                  className="w-full px-4 py-2.5 rounded-xl bg-[#F4F3F8] dark:bg-[#211F30] border border-[#DAD8E5] dark:border-[#393448] text-[#252536] dark:text-[#F5F3FA] placeholder:text-[#777487]/70 dark:placeholder:text-[#AAA5BA]/60 focus:outline-none focus:border-[#7C5CC4] dark:focus:border-[#B9A5E8] text-sm disabled:opacity-60"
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
                  required
                  disabled={isSubmitting}
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Write your message here..."
                  className="w-full px-4 py-2.5 rounded-xl bg-[#F4F3F8] dark:bg-[#211F30] border border-[#DAD8E5] dark:border-[#393448] text-[#252536] dark:text-[#F5F3FA] placeholder:text-[#777487]/70 dark:placeholder:text-[#AAA5BA]/60 focus:outline-none focus:border-[#7C5CC4] dark:focus:border-[#B9A5E8] text-sm resize-y disabled:opacity-60"
                />
              </div>

              {feedback && (
                <div
                  role="status"
                  className={`flex items-start gap-2.5 p-3.5 rounded-xl text-xs border ${
                    feedback.type === 'error'
                      ? 'bg-rose-500/10 border-rose-500/30 text-rose-600 dark:text-rose-300'
                      : 'bg-emerald-500/10 border-emerald-500/30 text-emerald-700 dark:text-emerald-300'
                  }`}
                >
                  {feedback.type === 'error' ? (
                    <Mail className="w-4 h-4 shrink-0 mt-0.5" />
                  ) : (
                    <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                  )}
                  <span>{feedback.text}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="btn-primary text-sm px-6 py-3 disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" /> Sending...
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" /> Send Message
                  </>
                )}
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
