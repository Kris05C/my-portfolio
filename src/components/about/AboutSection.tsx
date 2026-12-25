import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowUpRight, Code2, Cpu, Layers } from 'lucide-react'
import { siteConfig } from '../../config/siteConfig'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { TiltCard3D } from '../animations/TiltCard3D'

gsap.registerPlugin(ScrollTrigger)

const IDENTITY_PILLARS = [
  {
    icon: Code2,
    number: '01',
    title: 'Developer',
    description:
      'Building applications and exploring software engineering across TypeScript, React, Next.js, Java, and Supabase.',
    accent: 'from-sky-500/20 to-blue-500/5 border-sky-400/25 text-sky-400',
  },
  {
    icon: Cpu,
    number: '02',
    title: 'Problem Solver',
    description:
      'Strengthening logical thinking, C++ Data Structures & Algorithms, recursion, and systematic debugging.',
    accent: 'from-violet-500/20 to-purple-500/5 border-violet-400/25 text-violet-400',
  },
  {
    icon: Layers,
    number: '03',
    title: 'Product Builder',
    description:
      'Exploring real-world ideas and transforming them into usable digital products and business solutions.',
    accent: 'from-emerald-500/20 to-teal-500/5 border-emerald-400/25 text-emerald-400',
  },
]

export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const reduced = useReducedMotion()

  useEffect(() => {
    if (reduced || !sectionRef.current) return
    const ctx = gsap.context(() => {
      gsap.from('.about-reveal', {
        y: 36,
        opacity: 0,
        duration: 0.75,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 78%',
          once: true,
        },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [reduced])

  return (
    <section
      ref={sectionRef}
      id="about"
      aria-labelledby="about-heading"
      className="relative py-16 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="about-reveal max-w-3xl">
          <p className="font-mono text-xs uppercase tracking-[0.24em] text-sky-400">
            01 / About Me
          </p>
          <h2
            id="about-heading"
            className="mt-3 font-display text-3xl font-bold text-[var(--text-primary)] sm:text-5xl"
          >
            More Than Just{' '}
            <span className="bg-gradient-to-r from-sky-400 to-violet-500 bg-clip-text text-transparent">
              Writing Code.
            </span>
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="about-reveal lg:col-span-6 space-y-5 text-base leading-relaxed text-[var(--text-secondary)]">
            <p className="text-lg font-medium text-[var(--text-primary)]">
              {siteConfig.brand.altHeadline}
            </p>
            <p>
              I&apos;m a Computer Science undergraduate at{' '}
              <strong className="font-semibold text-[var(--text-primary)]">
                {siteConfig.education.university}
              </strong>{' '}
              ({siteConfig.education.college}) with a growing interest in software
              engineering, full-stack development, artificial intelligence, and cloud
              technologies.
            </p>
            <p>
              My journey is driven by curiosity and a desire to transform ideas into useful
              digital products. I enjoy exploring technologies, understanding how systems
              work, and building applications that solve practical problems.
            </p>
            <p>
              Alongside technical learning, I&apos;m also interested in entrepreneurship,
              product strategy, business operations, and how technology can create
              measurable value.
            </p>

            <div className="pt-2">
              <a
                href={siteConfig.linkedin.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-sky-400 transition hover:text-sky-300"
              >
                Connect on LinkedIn
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div className="about-reveal lg:col-span-6 grid grid-cols-1 gap-4">
            {IDENTITY_PILLARS.map((pillar) => {
              const Icon = pillar.icon
              return (
                <TiltCard3D key={pillar.title} maxTilt={7}>
                  <div className="card-surface rounded-2xl p-5 transition hover:border-sky-400/40">
                    <div className="flex items-start gap-4">
                      <div
                        className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border bg-gradient-to-br ${pillar.accent}`}
                      >
                        <Icon className="h-5 w-5" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between">
                          <h3 className="font-display text-lg font-bold text-[var(--text-primary)]">
                            {pillar.title}
                          </h3>
                          <span className="font-mono text-xs text-[var(--text-muted)]">
                            {pillar.number}
                          </span>
                        </div>
                        <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                          {pillar.description}
                        </p>
                      </div>
                    </div>
                  </div>
                </TiltCard3D>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
