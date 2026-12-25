import { useEffect } from 'react'
import { ArrowLeft, Download, Printer } from 'lucide-react'
import { Link } from 'react-router-dom'
import { siteConfig } from '../config/siteConfig'
import { projectsData } from '../data/projects'
import { skillsData } from '../data/skills'
import { useDocumentMeta } from '../hooks/useDocumentMeta'

export function ResumePage() {
  useDocumentMeta({
    title: 'Resume — Krishna Chaurasiya | Developer & AI Enthusiast',
    description:
      'Printable academic and technical resume of Krishna Chaurasiya (B.Tech CSE at AKTU, Full-Stack Developer & AI Enthusiast).',
    path: '/resume',
  })
  useEffect(() => {
    window.scrollTo({ top: 0 })
  }, [])

  const downloadTextResume = () => {
    const lines = [
      `${siteConfig.brand.fullName.toUpperCase()}`,
      `${siteConfig.brand.roleLine}`,
      `${siteConfig.education.location} | ${siteConfig.contact.email}`,
      `GitHub: ${siteConfig.github.profileUrl} | LinkedIn: ${siteConfig.linkedin.url}`,
      '',
      'EDUCATION',
      `${siteConfig.education.degree}`,
      `${siteConfig.education.university} (${siteConfig.education.college}) — ${siteConfig.education.period}`,
      '',
      'TECHNICAL SKILLS (Honest Status)',
      ...skillsData.map((s) => `- ${s.name} [${s.category}] (${s.level})`),
      '',
      'PUBLIC GITHUB PROJECTS',
      ...projectsData
        .filter((p) => p.kind === 'repository')
        .map(
          (p) =>
            `- ${p.title}: ${p.subtitle} | Stack: ${p.technologies.join(', ')} | ${
              p.repoUrl || ''
            }`
        ),
      '',
      'OTHER INITIATIVES & CONCEPTS',
      ...projectsData
        .filter((p) => p.kind === 'concept')
        .map((p) => `- ${p.title} (${p.status}): ${p.subtitle}`),
      '',
      'EXPERIENCE & CERTIFICATIONS',
      '- Currently seeking first Software Engineering / AI Internship (no prior formal corporate employment claimed).',
    ]

    const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = 'Krishna_Chaurasiya_Resume.txt'
    document.body.appendChild(link)
    link.click()
    link.remove()
    URL.revokeObjectURL(url)
  }

  return (
    <main className="mx-auto max-w-4xl px-4 pt-28 pb-24 sm:px-6 lg:px-8">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3 no-print">
        <Link
          to="/"
          className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[var(--text-muted)] transition hover:text-sky-400"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Portfolio
        </Link>

        <div className="flex flex-wrap gap-2.5">
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 px-4 py-2 text-xs font-semibold text-white transition hover:brightness-110"
          >
            <Printer className="h-4 w-4" />
            Print / Save as PDF
          </button>
          <button
            type="button"
            onClick={downloadTextResume}
            className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-4 py-2 text-xs font-semibold text-[var(--text-primary)] transition hover:border-sky-400/50"
          >
            <Download className="h-4 w-4 text-sky-400" />
            Download TXT
          </button>
        </div>
      </div>

      {/* Resume Sheet */}
      <article className="card-surface print-only-sheet rounded-3xl p-8 sm:p-10 space-y-8 shadow-2xl">
        <header className="border-b border-[var(--border-subtle)] pb-6">
          <h1 className="font-display text-3xl font-bold text-[var(--text-primary)]">
            {siteConfig.brand.fullName}
          </h1>
          <p className="mt-1 text-sm font-medium text-sky-400">
            {siteConfig.brand.roleLine}
          </p>
          <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-xs text-[var(--text-secondary)] font-mono">
            <span>{siteConfig.education.location}</span>
            <span>{siteConfig.contact.email}</span>
            <span>github.com/Kris05C</span>
            <span>linkedin.com/in/krishna-chaurasiya-2a2540383</span>
          </div>
        </header>

        <section>
          <h2 className="font-mono text-xs font-semibold uppercase tracking-widest text-sky-400">
            Summary
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
            {siteConfig.brand.heroSupport} Focused on building practical full-stack
            applications, strengthening C++ Data Structures &amp; Algorithms, and exploring
            Python automation and AI systems.
          </p>
        </section>

        <section>
          <h2 className="font-mono text-xs font-semibold uppercase tracking-widest text-sky-400">
            Education
          </h2>
          <div className="mt-2 flex flex-wrap items-baseline justify-between gap-2">
            <div>
              <h3 className="font-display text-base font-bold text-[var(--text-primary)]">
                {siteConfig.education.degree}
              </h3>
              <p className="text-sm text-[var(--text-secondary)]">
                {siteConfig.education.university} · {siteConfig.education.college}
              </p>
            </div>
            <span className="font-mono text-xs text-[var(--text-muted)]">
              {siteConfig.education.period}
            </span>
          </div>
        </section>

        <section>
          <h2 className="font-mono text-xs font-semibold uppercase tracking-widest text-sky-400">
            Public Projects &amp; Technical Work
          </h2>
          <div className="mt-3 space-y-4">
            {projectsData
              .filter((p) => p.kind === 'repository' && p.slug !== 'ai-eng')
              .map((project) => (
                <div key={project.slug}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-display text-base font-bold text-[var(--text-primary)]">
                      {project.title} —{' '}
                      <span className="font-normal text-[var(--text-secondary)]">
                        {project.subtitle}
                      </span>
                    </h3>
                    <span className="font-mono text-[11px] text-[var(--text-muted)]">
                      {project.technologies.slice(0, 4).join(' · ')}
                    </span>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                    {project.summary}
                  </p>
                </div>
              ))}
          </div>
        </section>

        <section>
          <h2 className="font-mono text-xs font-semibold uppercase tracking-widest text-sky-400">
            Technical Skills
          </h2>
          <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2 text-xs text-[var(--text-secondary)]">
            <p>
              <strong className="text-[var(--text-primary)]">Working With:</strong> C++,
              C, JavaScript (ES6+), TypeScript, Java 17, HTML5/CSS3, React, Vite,
              Tailwind CSS, Supabase, REST APIs, Git/GitHub, Vercel
            </p>
            <p>
              <strong className="text-[var(--text-primary)]">Learning &amp; Exploring:</strong>{' '}
              Python, Data Structures &amp; Algorithms (Recursion), Next.js 15, SQL /
              PostgreSQL, Node.js, AI/ML Fundamentals, Prompt Engineering
            </p>
          </div>
        </section>

        <section className="rounded-2xl border border-dashed border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-4">
          <h2 className="font-mono text-xs font-semibold uppercase tracking-widest text-[var(--text-muted)]">
            Experience / Certifications (Editable Template Slot)
          </h2>
          <p className="mt-1.5 text-xs text-[var(--text-muted)]">
            No formal corporate employment or external certifications are fabricated here.
            Open to Software Engineering &amp; AI/ML Internships; verified roles,
            internships, or certificates can be added as earned.
          </p>
        </section>
      </article>
    </main>
  )
}
