import { useState, type FormEvent } from 'react'
import {
  ArrowUpRight,
  Check,
  Copy,
  Github,
  Instagram,
  Linkedin,
  Mail,
  Send,
  Twitter,
} from 'lucide-react'
import { siteConfig } from '../../config/siteConfig'
import { buildMailtoHref, submitContactMessage } from '../../services/contactService'
import { useToast } from '../common/Toast'
import { MagneticButton } from '../animations/MagneticButton'
import { TiltCard3D } from '../animations/TiltCard3D'

export function ContactSection() {
  const { showToast } = useToast()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [subject, setSubject] = useState('')
  const [message, setMessage] = useState('')
  const [website, setWebsite] = useState('') // honeypot
  const [submitting, setSubmitting] = useState(false)
  const [statusMessage, setStatusMessage] = useState<string | null>(null)
  const [errorMessage, setErrorMessage] = useState<string | null>(null)
  const [copied, setCopied] = useState(false)

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(siteConfig.contact.email)
      setCopied(true)
      showToast('Email copied', siteConfig.contact.email, 'success')
      window.setTimeout(() => setCopied(false), 2500)
    } catch {
      showToast('Copy manually', siteConfig.contact.email, 'info')
    }
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setErrorMessage(null)
    setStatusMessage(null)
    setSubmitting(true)

    try {
      const result = await submitContactMessage({
        name,
        email,
        subject,
        message,
        website,
      })

      if (result.delivered) {
        setStatusMessage(result.message)
        showToast('Message delivered', result.message, 'success')
        setName('')
        setEmail('')
        setSubject('')
        setMessage('')
      }
    } catch (err) {
      const msg =
        err instanceof Error ? err.message : 'Unable to deliver your message right now.'
      setErrorMessage(msg)
      showToast('Delivery failed', msg, 'warning')
    } finally {
      setSubmitting(false)
    }
  }

  const socialIcons = {
    github: Github,
    linkedin: Linkedin,
    instagram: Instagram,
    x: Twitter,
    email: Mail,
  }

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative py-16 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Left info column */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.24em] text-sky-400">
                09 / Contact
              </p>
              <h2
                id="contact-heading"
                className="mt-3 font-display text-3xl font-bold text-[var(--text-primary)] sm:text-5xl"
              >
                Have an Idea?{' '}
                <span className="bg-gradient-to-r from-sky-400 to-violet-500 bg-clip-text text-transparent">
                  Let&apos;s Build Something.
                </span>
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[var(--text-secondary)]">
                I&apos;m always interested in connecting with developers, founders,
                recruiters, and people building meaningful technology.
              </p>
            </div>

            <div className="card-surface rounded-2xl p-5 space-y-3">
              <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                Direct Email
              </p>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="font-mono text-sm font-medium text-[var(--text-primary)] transition hover:text-sky-400 break-all"
                >
                  {siteConfig.contact.email}
                </a>
                <button
                  type="button"
                  onClick={() => void copyEmail()}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-1.5 text-xs font-medium text-[var(--text-secondary)] transition hover:border-sky-400/50 hover:text-[var(--text-primary)]"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-400" /> Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" /> Copy
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="space-y-2.5">
              <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                Social Channels
              </p>
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {siteConfig.socials
                  .filter((s) => s.verified && s.id !== 'email')
                  .map((social) => {
                    const Icon = socialIcons[social.id]
                    return (
                      <a
                        key={social.id}
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="card-surface group flex items-center justify-between rounded-xl px-4 py-3 text-xs transition hover:border-sky-400/45"
                      >
                        <span className="flex items-center gap-2.5">
                          <Icon className="h-4 w-4 text-sky-400" />
                          <span>
                            <strong className="block text-[var(--text-primary)]">
                              {social.label}
                            </strong>
                            <span className="font-mono text-[10px] text-[var(--text-muted)]">
                              {social.handle}
                            </span>
                          </span>
                        </span>
                        <ArrowUpRight className="h-3.5 w-3.5 text-[var(--text-muted)] group-hover:text-sky-400" />
                      </a>
                    )
                  })}
              </div>
            </div>
          </div>

          {/* Right Form */}
          <div className="lg:col-span-7">
            <TiltCard3D maxTilt={3}>
              <form
                onSubmit={(e) => void handleSubmit(e)}
                noValidate
                className="card-surface rounded-3xl p-6 sm:p-8 space-y-5"
              >
                {/* Honeypot anti-spam field */}
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="contact-website">Leave empty</label>
                  <input
                    id="contact-website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={website}
                    onChange={(e) => setWebsite(e.target.value)}
                  />
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block font-mono text-xs uppercase tracking-wider text-[var(--text-secondary)]"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      maxLength={100}
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Recruiter, founder, or developer name"
                      className="mt-2 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-4 py-3 text-base sm:text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-sky-400 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block font-mono text-xs uppercase tracking-wider text-[var(--text-secondary)]"
                    >
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      maxLength={254}
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@company.com"
                      className="mt-2 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-4 py-3 text-base sm:text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-sky-400 focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block font-mono text-xs uppercase tracking-wider text-[var(--text-secondary)]"
                  >
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    required
                    maxLength={160}
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="Internship opportunity, collaboration, or project inquiry"
                    className="mt-2 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-4 py-3 text-base sm:text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-sky-400 focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block font-mono text-xs uppercase tracking-wider text-[var(--text-secondary)]"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    required
                    maxLength={3000}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell me about the role, idea, or project..."
                    className="mt-2 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-4 py-3 text-base sm:text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-sky-400 focus:outline-none"
                  />
                </div>

                {errorMessage && (
                  <p
                    role="alert"
                    className="rounded-xl border border-rose-500/35 bg-rose-500/10 px-4 py-2.5 text-xs font-medium text-rose-600 dark:text-rose-300"
                  >
                    {errorMessage}
                  </p>
                )}

                {statusMessage && (
                  <p
                    role="status"
                    className="rounded-xl border border-emerald-500/35 bg-emerald-500/10 px-4 py-2.5 text-xs font-medium text-emerald-600 dark:text-emerald-300"
                  >
                    {statusMessage}
                  </p>
                )}

                <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center justify-between gap-4 pt-1">
                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                    <MagneticButton className="w-full sm:w-auto">
                      <button
                        type="submit"
                        disabled={submitting}
                        className="inline-flex w-full sm:w-auto min-h-[44px] items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-sky-500 via-blue-600 to-violet-600 px-6 py-3 text-sm font-semibold text-white shadow-lg transition hover:brightness-110 disabled:opacity-60"
                      >
                        <Send className="h-4 w-4" />
                        {submitting ? 'Sending...' : 'Send Message'}
                      </button>
                    </MagneticButton>

                    {errorMessage && (
                      <a
                        href={buildMailtoHref({ name, email, subject, message })}
                        className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-4 py-2.5 text-xs font-medium text-[var(--text-secondary)] transition hover:border-sky-400/50 hover:text-[var(--text-primary)]"
                      >
                        <Mail className="h-3.5 w-3.5 text-sky-500 dark:text-sky-400" />
                        Use email app instead
                      </a>
                    )}
                  </div>

                  <p className="text-[11px] text-[var(--text-muted)] max-w-xs">
                    Sends directly to my inbox via <span className="font-mono">/api/contact</span> without redirecting you away from this page.
                  </p>
                </div>
              </form>
            </TiltCard3D>
          </div>
        </div>
      </div>
    </section>
  )
}
