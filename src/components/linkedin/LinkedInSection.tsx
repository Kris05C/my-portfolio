import { ArrowUpRight, Briefcase, GraduationCap, Linkedin, Sparkles } from 'lucide-react'
import { siteConfig } from '../../config/siteConfig'
import { TiltCard3D } from '../animations/TiltCard3D'

export function LinkedInSection() {
  return (
    <section
      id="linkedin"
      aria-labelledby="linkedin-heading"
      className="relative py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <TiltCard3D maxTilt={4}>
          <div className="card-surface relative overflow-hidden rounded-3xl p-6 sm:p-10">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-blue-600/15 blur-3xl"
            />

            <div className="relative z-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-8 space-y-4">
                <div className="inline-flex items-center gap-2 rounded-full border border-blue-400/30 bg-blue-500/10 px-3.5 py-1 font-mono text-xs text-blue-400">
                  <Linkedin className="h-3.5 w-3.5" />
                  08 / LinkedIn Network
                </div>

                <h2
                  id="linkedin-heading"
                  className="font-display text-2xl font-bold text-[var(--text-primary)] sm:text-4xl"
                >
                  Professional Profile &amp;{' '}
                  <span className="text-sky-400">Learning Updates.</span>
                </h2>

                <p className="text-sm font-medium text-[var(--text-primary)]">
                  {siteConfig.linkedin.headline}
                </p>

                <p className="max-w-2xl text-sm leading-relaxed text-[var(--text-secondary)]">
                  {siteConfig.linkedin.summary} LinkedIn does not expose private profile feeds
                  via an unauthenticated public API, so this card connects directly to my
                  verified LinkedIn profile without scraping or fabricating posts.
                </p>

                <div className="flex flex-wrap gap-3 pt-1 text-xs text-[var(--text-secondary)]">
                  <span className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-1.5">
                    <GraduationCap className="h-3.5 w-3.5 text-sky-400" />
                    B.Tech CSE · AKTU (2025–2029)
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-1.5">
                    <Briefcase className="h-3.5 w-3.5 text-emerald-400" />
                    Open to Software &amp; AI Internships
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-1.5">
                    <Sparkles className="h-3.5 w-3.5 text-violet-400" />
                    Full-Stack · Python · DSA
                  </span>
                </div>
              </div>

              <div className="lg:col-span-4 flex flex-col items-start lg:items-end justify-center gap-3">
                <a
                  href={siteConfig.linkedin.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 rounded-2xl bg-[#0A66C2] px-6 py-3.5 text-sm font-semibold text-white shadow-lg transition hover:brightness-110"
                >
                  <Linkedin className="h-4 w-4" />
                  Connect With Me on LinkedIn
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                <span className="font-mono text-[11px] text-[var(--text-muted)]">
                  linkedin.com/in/krishna-chaurasiya-2a2540383
                </span>
              </div>
            </div>
          </div>
        </TiltCard3D>
      </div>
    </section>
  )
}
