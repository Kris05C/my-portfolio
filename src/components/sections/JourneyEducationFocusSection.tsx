import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Calendar, CheckCircle2, Compass, GraduationCap, MapPin } from 'lucide-react'
import { siteConfig } from '../../config/siteConfig'
import { currentFocusItems, journeyMilestones } from '../../data/journey'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { TiltCard3D } from '../animations/TiltCard3D'

gsap.registerPlugin(ScrollTrigger)

const STATE_BADGE: Record<string, string> = {
  Foundation: 'border-slate-400/30 bg-slate-500/10 text-slate-300',
  Building: 'border-sky-400/30 bg-sky-500/10 text-sky-400',
  Current: 'border-emerald-400/35 bg-emerald-500/10 text-emerald-400',
  Next: 'border-violet-400/30 bg-violet-500/10 text-violet-400',
}

export function JourneyEducationFocusSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const spineRef = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()

  useEffect(() => {
    if (reduced || !sectionRef.current) return
    const ctx = gsap.context(() => {
      if (spineRef.current) {
        gsap.fromTo(
          spineRef.current,
          { scaleY: 0, transformOrigin: 'top center' },
          {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: '.journey-list',
              start: 'top 75%',
              end: 'bottom 70%',
              scrub: 0.6,
            },
          }
        )
      }

      gsap.from('.journey-card', {
        x: -24,
        opacity: 0,
        duration: 0.65,
        stagger: 0.14,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.journey-list',
          start: 'top 80%',
          once: true,
        },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [reduced])

  return (
    <section
      ref={sectionRef}
      id="journey"
      aria-labelledby="journey-heading"
      className="relative py-16 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-16 sm:space-y-24">
        {/* Development Journey */}
        <div>
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.24em] text-sky-400">
              04 / Development Journey
            </p>
            <h2
              id="journey-heading"
              className="mt-3 font-display text-3xl font-bold text-[var(--text-primary)] sm:text-5xl"
            >
              Learning. Building.{' '}
              <span className="bg-gradient-to-r from-sky-400 to-violet-500 bg-clip-text text-transparent">
                Improving.
              </span>
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[var(--text-secondary)]">
              An honest timeline of my undergraduate growth from core programming syntax to
              full-stack architectures and AI experimentation.
            </p>
          </div>

          <div className="journey-list relative mt-10 sm:mt-12 pl-7 sm:pl-10">
            <div
              aria-hidden="true"
              className="absolute top-2 bottom-2 left-2.5 sm:left-3.5 w-[2px] bg-[var(--border-subtle)]"
            />
            <div
              ref={spineRef}
              aria-hidden="true"
              className="absolute top-2 bottom-2 left-2.5 sm:left-3.5 w-[2px] bg-gradient-to-b from-sky-400 via-blue-500 to-violet-500"
            />

            <div className="space-y-6">
              {journeyMilestones.map((item) => (
                <div key={item.period} className="journey-card relative">
                  <span
                    aria-hidden="true"
                    className="absolute -left-[25px] sm:-left-[33px] top-6 flex h-4 w-4 items-center justify-center rounded-full border-2 border-sky-400 bg-[var(--bg-primary)] shadow-[0_0_14px_rgba(56,189,248,0.5)]"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-sky-400" />
                  </span>

                  <TiltCard3D maxTilt={4}>
                    <div className="card-surface rounded-2xl p-5 sm:p-6">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-mono text-xs font-semibold uppercase tracking-wider text-sky-400">
                          {item.period}
                        </span>
                        <span
                          className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-medium ${
                            STATE_BADGE[item.state] || ''
                          }`}
                        >
                          {item.state}
                        </span>
                      </div>
                      <h3 className="mt-2 font-display text-xl font-bold text-[var(--text-primary)]">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                        {item.description}
                      </p>
                      <ul className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
                        {item.highlights.map((hl) => (
                          <li
                            key={hl}
                            className="flex items-start gap-2 text-xs text-[var(--text-secondary)]"
                          >
                            <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-sky-400" />
                            <span>{hl}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </TiltCard3D>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Education Card */}
        <div id="education" aria-labelledby="education-heading">
          <div className="mb-6">
            <p className="font-mono text-xs uppercase tracking-[0.24em] text-sky-400">
              05 / Education
            </p>
            <h2
              id="education-heading"
              className="mt-2 font-display text-2xl font-bold text-[var(--text-primary)] sm:text-4xl"
            >
              Academic Foundation
            </h2>
          </div>

          <TiltCard3D maxTilt={4}>
            <div className="card-surface relative overflow-hidden rounded-3xl p-6 sm:p-8">
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-7 space-y-3">
                  <div className="inline-flex items-center gap-2 rounded-full border border-sky-400/30 bg-sky-500/10 px-3 py-1 font-mono text-xs text-sky-400">
                    <GraduationCap className="h-4 w-4" />
                    Undergraduate Degree
                  </div>
                  <h3 className="font-display text-2xl font-bold text-[var(--text-primary)] sm:text-3xl">
                    {siteConfig.education.degree}
                  </h3>
                  <p className="text-base font-medium text-[var(--text-secondary)]">
                    {siteConfig.education.university}
                  </p>
                  <p className="text-sm text-[var(--text-muted)]">
                    Campus: {siteConfig.education.college}
                  </p>
                  <div className="flex flex-wrap gap-4 pt-1 text-xs text-[var(--text-secondary)]">
                    <span className="inline-flex items-center gap-1.5 font-mono">
                      <Calendar className="h-3.5 w-3.5 text-sky-400" />
                      {siteConfig.education.period}
                    </span>
                    <span className="inline-flex items-center gap-1.5 font-mono">
                      <MapPin className="h-3.5 w-3.5 text-sky-400" />
                      {siteConfig.education.location}
                    </span>
                  </div>
                </div>

                <div className="lg:col-span-5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-5">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                    Core Technical Learning
                  </p>
                  <ul className="mt-3 space-y-2.5">
                    {siteConfig.education.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-xs sm:text-sm text-[var(--text-secondary)]"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </TiltCard3D>
        </div>

        {/* Current Focus: What I'm Working On */}
        <div aria-labelledby="focus-heading">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.24em] text-sky-400">
                06 / Current Focus
              </p>
              <h2
                id="focus-heading"
                className="mt-2 font-display text-3xl font-bold text-[var(--text-primary)] sm:text-4xl"
              >
                What I&apos;m Working On.
              </h2>
            </div>
            <span className="inline-flex items-center gap-2 font-mono text-xs text-[var(--text-muted)]">
              <Compass className="h-4 w-4 text-sky-400" />
              Updated from active learning roadmap
            </span>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {currentFocusItems.map((item) => (
              <TiltCard3D key={item.id} maxTilt={6} className="h-full">
                <div className="card-surface flex h-full flex-col justify-between rounded-2xl p-5 transition hover:border-sky-400/40">
                  <div>
                    <span className="font-mono text-xs font-semibold text-sky-400">
                      {item.index}
                    </span>
                    <h3 className="mt-2 font-display text-lg font-bold text-[var(--text-primary)]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {item.description}
                    </p>
                  </div>
                  <div className="mt-4 flex flex-wrap gap-1.5 pt-3 border-t border-[var(--border-subtle)]">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2 py-0.5 font-mono text-[10px] text-[var(--text-secondary)]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </TiltCard3D>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
