import { Suspense, lazy, useEffect, useRef, useState } from 'react'
import { motion } from 'motion/react'
import {
  Atom,
  Bot,
  Braces,
  BrainCircuit,
  Code,
  Code2,
  Coffee,
  Cpu,
  Database,
  FileCode2,
  GitBranch,
  Globe,
  Hand,
  Layout,
  MessageSquareCode,
  Palette,
  Rocket,
  Server,
  Smartphone,
  Sparkles,
  Table2,
  Terminal,
  Triangle,
  Webhook,
  Zap,
} from 'lucide-react'
import { skillsData } from '../../data/skills'
import { useDeviceCapabilities } from '../../hooks/useDeviceCapabilities'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import type { ThemeMode } from '../../hooks/useTheme'
import type { SkillCategory, SkillLevel } from '../../types/portfolio'
import { ErrorBoundary } from '../common/ErrorBoundary'
import { TiltCard3D } from '../animations/TiltCard3D'

const SkillsOrbit3D = lazy(() => import('./SkillsOrbit3D'))

const CATEGORIES: ('All' | SkillCategory)[] = [
  'All',
  'Programming',
  'Frontend',
  'Backend & Database',
  'AI & Emerging Technology',
  'Tools & Platforms',
]

const ICON_MAP: Record<string, typeof Code2> = {
  Atom,
  Bot,
  Braces,
  BrainCircuit,
  Code,
  Code2,
  Coffee,
  Cpu,
  Database,
  FileCode2,
  GitBranch,
  Globe,
  Layout,
  MessageSquareCode,
  Palette,
  Rocket,
  Server,
  Smartphone,
  Sparkles,
  Table2,
  Terminal,
  Triangle,
  Webhook,
  Zap,
}

const LEVEL_STYLES: Record<SkillLevel, string> = {
  'Working With':
    'border-emerald-400/35 bg-emerald-500/10 text-emerald-400',
  Learning: 'border-sky-400/35 bg-sky-500/10 text-sky-400',
  Exploring: 'border-violet-400/35 bg-violet-500/10 text-violet-400',
}

export function SkillsSection({ theme }: { theme: ThemeMode }) {
  const [selectedCategory, setSelectedCategory] = useState<'All' | SkillCategory>('All')
  const [touchInteractive, setTouchInteractive] = useState(false)
  const [orbitInView, setOrbitInView] = useState(false)
  const orbitRef = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()
  const { isTouch, isMobileViewport, isLowPower, supportsWebGL } =
    useDeviceCapabilities()

  useEffect(() => {
    const el = orbitRef.current
    if (!el || !('IntersectionObserver' in window)) {
      setOrbitInView(true)
      return
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]) setOrbitInView(entries[0].isIntersecting)
      },
      { rootMargin: '120px 0px', threshold: 0.01 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  const allowOrbitDrag = !isTouch || touchInteractive

  const visibleSkills =
    selectedCategory === 'All'
      ? skillsData
      : skillsData.filter((s) => s.category === selectedCategory)

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="relative py-16 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <p className="font-mono text-xs uppercase tracking-[0.24em] text-sky-400">
              02 / Technical Skills Dashboard
            </p>
            <h2
              id="skills-heading"
              className="mt-3 font-display text-3xl font-bold text-[var(--text-primary)] sm:text-5xl"
            >
              Capabilities with{' '}
              <span className="bg-gradient-to-r from-sky-400 to-violet-500 bg-clip-text text-transparent">
                Honest Context.
              </span>
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-[var(--text-secondary)]">
              Rather than fabricated skill percentages, every technology below is labeled by
              how I use it today: actively building with it, studying it systematically, or
              exploring it experimentally.
            </p>

            {/* Legend */}
            <div className="mt-6 flex flex-wrap gap-3 text-xs">
              {(['Working With', 'Learning', 'Exploring'] as SkillLevel[]).map((lvl) => (
                <span
                  key={lvl}
                  className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 font-mono font-medium ${LEVEL_STYLES[lvl]}`}
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-current" />
                  {lvl}
                </span>
              ))}
            </div>
          </div>

          {/* Interactive 3D Skill Constellation */}
          <div className="lg:col-span-5">
            <div
              ref={orbitRef}
              className="card-surface relative h-64 sm:h-72 overflow-hidden rounded-3xl"
            >
              <div className="pointer-events-none absolute top-3.5 left-4 z-10 flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-[var(--text-secondary)]">
                {allowOrbitDrag
                  ? 'Interactive 3D Tech Orbit · Drag to rotate'
                  : '3D Tech Orbit · Auto-rotating'}
              </div>

              {isTouch && !reduced && supportsWebGL && (
                <button
                  type="button"
                  onClick={() => setTouchInteractive((prev) => !prev)}
                  className="absolute bottom-3.5 right-3.5 z-20 inline-flex min-h-[36px] items-center gap-1.5 rounded-full border border-sky-400/40 bg-slate-950/85 px-3 py-1.5 font-mono text-[10px] font-semibold text-sky-300 backdrop-blur-md transition hover:border-sky-400"
                >
                  <Hand className="h-3.5 w-3.5" />
                  {touchInteractive ? 'Lock Scroll' : 'Touch 3D'}
                </button>
              )}

              {!reduced && supportsWebGL && orbitInView ? (
                <ErrorBoundary
                  fallback={
                    <div className="flex h-full items-center justify-center text-xs text-[var(--text-muted)]">
                      3D Orbit view unavailable
                    </div>
                  }
                >
                  <Suspense
                    fallback={
                      <div className="flex h-full items-center justify-center font-mono text-xs text-[var(--text-muted)]">
                        Loading 3D constellation...
                      </div>
                    }
                  >
                    <SkillsOrbit3D
                      theme={theme}
                      interactive={allowOrbitDrag}
                      compact={isMobileViewport || isLowPower || isTouch}
                    />
                  </Suspense>
                </ErrorBoundary>
              ) : (
                <div className="flex h-full flex-col items-center justify-center gap-2 px-6 text-center text-xs text-[var(--text-muted)]">
                  <span className="font-mono text-sky-400">
                    C++ · Python · React · TypeScript · Supabase · Next.js
                  </span>
                  <span>
                    {reduced
                      ? '3D Orbit animation paused (reduced motion active).'
                      : !supportsWebGL
                      ? 'WebGL is disabled on this browser.'
                      : '3D Orbit pauses when off-screen for battery efficiency.'}
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter skills by category"
          className="mt-10 flex flex-wrap gap-2"
        >
          {CATEGORIES.map((cat) => {
            const active = selectedCategory === cat
            return (
              <button
                key={cat}
                role="tab"
                aria-selected={active}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`relative rounded-xl px-4 py-2 text-xs font-semibold transition ${
                  active
                    ? 'text-white'
                    : 'border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-secondary)] hover:border-sky-400/40 hover:text-[var(--text-primary)]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="skillFilterPill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 -z-10 rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 shadow-md"
                  />
                )}
                {cat}
              </button>
            )
          })}
        </div>

        {/* Skill Cards Grid */}
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {visibleSkills.map((skill, idx) => {
            const Icon = ICON_MAP[skill.iconName] || Code2
            return (
              <motion.div
                key={skill.id}
                layout={!reduced}
                initial={reduced ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.35, delay: Math.min(idx * 0.03, 0.25) }}
              >
                <TiltCard3D maxTilt={7} className="h-full">
                  <div className="card-surface flex h-full flex-col justify-between rounded-2xl p-4 transition hover:border-sky-400/40">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-sky-400/25 bg-sky-500/10 text-sky-400">
                          <Icon className="h-5 w-5" />
                        </span>
                        <span
                          className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-medium ${LEVEL_STYLES[skill.level]}`}
                        >
                          {skill.level}
                        </span>
                      </div>
                      <h3 className="mt-3.5 font-display text-base font-bold text-[var(--text-primary)]">
                        {skill.name}
                      </h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                        {skill.note}
                      </p>
                    </div>
                    <p className="mt-3 pt-2.5 border-t border-[var(--border-subtle)] font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                      {skill.category}
                    </p>
                  </div>
                </TiltCard3D>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
