import { Suspense, lazy, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import {
  ArrowDown,
  ArrowUpRight,
  ChevronRight,
  FileText,
  Github,
  Linkedin,
  MapPin,
  Sparkles,
  Terminal,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { siteConfig } from '../../config/siteConfig'
import { useDeviceCapabilities } from '../../hooks/useDeviceCapabilities'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import type { ThemeMode } from '../../hooks/useTheme'
import { ErrorBoundary } from '../common/ErrorBoundary'
import { MagneticButton } from '../animations/MagneticButton'
import { TiltCard3D } from '../animations/TiltCard3D'

const HeroScene3D = lazy(() => import('./HeroScene3D'))

const MARQUEE_ITEMS = [
  'FULL-STACK SYSTEMS',
  'C++ DATA STRUCTURES',
  'NEXT.JS & TYPESCRIPT',
  'SUPABASE & POSTGRESQL',
  'PYTHON AUTOMATION',
  'AI ASSISTANT R&D',
  'PRODUCT ARCHITECTURE',
]

interface HeroSectionProps {
  theme: ThemeMode
}

export function HeroSection({ theme }: HeroSectionProps) {
  const reduced = useReducedMotion()
  const { isMobileViewport, isLowPower, isTouch, supportsWebGL } =
    useDeviceCapabilities()
  const [lineIndex, setLineIndex] = useState(0)
  const [inView, setInView] = useState(true)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const el = sectionRef.current
    if (!el || !('IntersectionObserver' in window)) return
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]) setInView(entries[0].isIntersecting)
      },
      { threshold: 0.02 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (reduced) return
    const interval = window.setInterval(() => {
      setLineIndex((prev) => (prev + 1) % siteConfig.brand.rotatingLines.length)
    }, 3000)
    return () => window.clearInterval(interval)
  }, [reduced])

  const scrollTo = (id: string) => {
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <section
      ref={sectionRef}
      id="home"
      aria-labelledby="hero-heading"
      className="relative min-h-dvh flex flex-col justify-between overflow-hidden pt-24 pb-0 sm:pt-28"
    >
      {/* Subtle architectural grid & ambient depth glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-grid-architect opacity-70"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 h-[540px] w-[760px] -translate-x-1/2 rounded-full bg-gradient-to-tr from-sky-500/18 via-blue-600/10 to-violet-600/18 blur-3xl"
      />

      {/* Interactive 3D WebGL Spatial Scene (never blocks touch scroll on mobile) */}
      {!reduced && supportsWebGL && inView && (
        <div
          aria-hidden="true"
          className="pointer-events-none lg:pointer-events-auto absolute inset-y-0 right-0 w-full lg:w-[58%] opacity-55 sm:opacity-75 lg:opacity-95"
        >
          <ErrorBoundary fallback={null}>
            <Suspense fallback={null}>
              <HeroScene3D
                theme={theme}
                compact={isMobileViewport || isLowPower || isTouch}
              />
            </Suspense>
          </ErrorBoundary>
        </div>
      )}

      <div className="relative z-10 mx-auto my-auto w-full max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Hero Copy */}
          <div className="lg:col-span-7 space-y-5 sm:space-y-6">
            <motion.div
              initial={reduced ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55 }}
              className="flex flex-wrap items-center gap-2.5"
            >
              {siteConfig.brand.availability.active && (
                <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/35 bg-emerald-500/10 px-3.5 py-1.5 text-xs font-medium text-emerald-600 dark:text-emerald-400">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500 dark:bg-emerald-400" />
                  </span>
                  {siteConfig.brand.availability.label}
                </span>
              )}
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider text-[var(--text-secondary)] backdrop-blur-md">
                <MapPin className="h-3.5 w-3.5 text-sky-500 dark:text-sky-400" />
                Lucknow, India · AKTU CSE
              </span>
            </motion.div>

            <motion.div
              initial={reduced ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.08 }}
            >
              <div className="mb-3 flex items-center gap-2 font-mono text-xs uppercase tracking-[0.22em] text-sky-600 dark:text-sky-400">
                <Terminal className="h-3.5 w-3.5" />
                <span>{siteConfig.brand.identityPill}</span>
              </div>
              <h1
                id="hero-heading"
                className="font-display text-[2.15rem] font-bold leading-[1.06] text-[var(--text-primary)] sm:text-5xl lg:text-[3.75rem]"
              >
                Building the Future,{' '}
                <span className="bg-gradient-to-r from-sky-500 via-blue-600 to-violet-600 dark:from-sky-400 dark:via-blue-500 dark:to-violet-500 bg-clip-text text-transparent">
                  One Project at a Time.
                </span>
              </h1>
            </motion.div>

            {/* Animated rotating focus line */}
            <motion.div
              initial={reduced ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.16 }}
              className="flex items-center gap-2.5 text-sm sm:text-base font-medium text-[var(--text-secondary)]"
            >
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-sky-500/25 bg-sky-500/10 text-sky-500 dark:text-sky-400">
                <Sparkles className="h-3.5 w-3.5" />
              </span>
              <div className="relative h-6 flex-1 overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={lineIndex}
                    initial={reduced ? false : { opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reduced ? undefined : { opacity: 0, y: -14 }}
                    transition={{ duration: 0.35 }}
                    className="block truncate font-mono text-sky-600 dark:text-sky-400"
                  >
                    {siteConfig.brand.rotatingLines[lineIndex]}
                  </motion.span>
                </AnimatePresence>
              </div>
            </motion.div>

            <motion.p
              initial={reduced ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.22 }}
              className="max-w-2xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg"
            >
              {siteConfig.brand.heroSupport}
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={reduced ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 pt-1"
            >
              <MagneticButton className="w-full sm:w-auto">
                <button
                  type="button"
                  onClick={() => scrollTo('projects')}
                  className="inline-flex w-full sm:w-auto min-h-[46px] items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-sky-500 via-blue-600 to-violet-600 px-6 py-3 text-sm font-semibold text-white shadow-[0_12px_32px_rgba(37,99,235,0.32)] transition hover:brightness-110"
                >
                  Explore My Work
                  <ArrowDown className="h-4 w-4" />
                </button>
              </MagneticButton>

              <MagneticButton className="w-full sm:w-auto">
                <button
                  type="button"
                  onClick={() => scrollTo('contact')}
                  className="inline-flex w-full sm:w-auto min-h-[46px] items-center justify-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] px-5 py-3 text-sm font-semibold text-[var(--text-primary)] backdrop-blur-md transition hover:border-sky-400/50"
                >
                  Let&apos;s Connect
                  <ChevronRight className="h-4 w-4 text-sky-500 dark:text-sky-400" />
                </button>
              </MagneticButton>

              <Link
                to="/resume"
                className="inline-flex w-full sm:w-auto min-h-[46px] items-center justify-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-4 py-3 text-sm font-medium text-[var(--text-secondary)] transition hover:border-sky-400/40 hover:text-[var(--text-primary)]"
              >
                <FileText className="h-4 w-4 text-sky-500 dark:text-sky-400" />
                Resume
              </Link>
            </motion.div>

            {/* Verified quick social & telemetry strip */}
            <motion.div
              initial={reduced ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.38 }}
              className="flex flex-wrap items-center gap-x-5 gap-y-2.5 pt-2 text-xs text-[var(--text-muted)]"
            >
              <a
                href={siteConfig.github.profileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-medium text-[var(--text-secondary)] transition hover:text-sky-500 dark:hover:text-sky-400"
              >
                <Github className="h-4 w-4" />
                github.com/Kris05C
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <a
                href={siteConfig.linkedin.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-medium text-[var(--text-secondary)] transition hover:text-sky-500 dark:hover:text-sky-400"
              >
                <Linkedin className="h-4 w-4" />
                LinkedIn Profile
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <span className="hidden sm:inline-block font-mono text-[10px] uppercase tracking-widest text-[var(--text-muted)]">
                · 26.8467° N, 80.9462° E
              </span>
            </motion.div>
          </div>

          {/* Right 3D Interactive Identity Card */}
          <motion.div
            initial={reduced ? false : { opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="lg:col-span-5 flex justify-center lg:justify-end"
          >
            <TiltCard3D maxTilt={10} className="w-full max-w-[340px] sm:max-w-sm">
              <div className="card-surface relative overflow-hidden rounded-3xl p-4 sm:p-5">
                {/* Architectural corner accents */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-3 left-3 h-3 w-3 border-t-2 border-l-2 border-sky-400/60 rounded-tl"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-3 right-3 h-3 w-3 border-t-2 border-r-2 border-violet-400/60 rounded-tr"
                />

                <div className="relative overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-slate-900">
                  <img
                    src="/images/profile.jpg"
                    alt="Portrait of Krishna Chaurasiya"
                    width={768}
                    height={768}
                    className="aspect-square w-full object-cover object-top transition duration-700 hover:scale-[1.03]"
                    loading="eager"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/95 via-slate-950/60 to-transparent p-4">
                    <div className="flex items-end justify-between gap-2">
                      <div className="min-w-0">
                        <p className="truncate font-display text-base font-bold text-white">
                          {siteConfig.brand.fullName}
                        </p>
                        <p className="truncate font-mono text-[10.5px] text-sky-300">
                          {siteConfig.brand.roleLine}
                        </p>
                      </div>
                      <span className="shrink-0 rounded-lg border border-sky-400/40 bg-sky-500/20 px-2 py-1 font-mono text-[10px] font-semibold text-sky-200 backdrop-blur-md">
                        KC / 01
                      </span>
                    </div>
                  </div>
                </div>

                {/* Live honest snapshot strip */}
                <div className="mt-3.5 grid grid-cols-3 gap-2 text-center">
                  <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-2.5">
                    <p className="font-mono text-[9.5px] uppercase text-[var(--text-muted)]">
                      Degree
                    </p>
                    <p className="mt-0.5 text-[11px] sm:text-xs font-semibold text-[var(--text-primary)]">
                      B.Tech CSE
                    </p>
                  </div>
                  <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-2.5">
                    <p className="font-mono text-[9.5px] uppercase text-[var(--text-muted)]">
                      Track
                    </p>
                    <p className="mt-0.5 text-[11px] sm:text-xs font-semibold text-sky-500 dark:text-sky-400">
                      2025–2029
                    </p>
                  </div>
                  <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-2.5">
                    <p className="font-mono text-[9.5px] uppercase text-[var(--text-muted)]">
                      Focus
                    </p>
                    <p className="mt-0.5 text-[11px] sm:text-xs font-semibold text-violet-500 dark:text-violet-400">
                      Full-Stack &amp; AI
                    </p>
                  </div>
                </div>
              </div>
            </TiltCard3D>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <div className="mt-8 sm:mt-10 flex justify-center lg:justify-start">
          <button
            type="button"
            onClick={() => scrollTo('about')}
            className="group inline-flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.22em] text-[var(--text-muted)] transition hover:text-sky-500 dark:hover:text-sky-400"
          >
            <span className="flex h-7 w-4 items-start justify-center rounded-full border border-[var(--border-subtle)] p-1">
              <span className="h-1.5 w-1 rounded-full bg-sky-400 animate-bounce" />
            </span>
            Scroll to explore
          </button>
        </div>
      </div>

      {/* Bottom Kinetic Capability Marquee */}
      <div
        aria-hidden="true"
        className="relative z-10 mt-6 border-y border-[var(--border-subtle)] bg-[var(--bg-elevated)] py-3 overflow-hidden backdrop-blur-md"
      >
        <div className="animate-marquee items-center gap-8 font-mono text-[11px] font-medium uppercase tracking-[0.24em] text-[var(--text-muted)]">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <span key={`${item}-${idx}`} className="inline-flex items-center gap-8 whitespace-nowrap">
              <span className="text-[var(--text-secondary)]">{item}</span>
              <span className="text-sky-500 dark:text-sky-400">✦</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
