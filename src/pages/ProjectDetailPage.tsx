import { useEffect } from 'react'
import {
  AlertTriangle,
  ArrowLeft,
  CheckCircle2,
  ExternalLink,
  Github,
  Layers,
  Lightbulb,
  Target,
} from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import { projectsData } from '../data/projects'
import { useDocumentMeta } from '../hooks/useDocumentMeta'
import { ProjectPreviewArt } from '../components/projects/ProjectPreviewArt'
import { TiltCard3D } from '../components/animations/TiltCard3D'

export function ProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>()
  const project = projectsData.find((p) => p.slug === slug)

  useDocumentMeta({
    title: project
      ? `${project.title} — Krishna Chaurasiya`
      : 'Project Not Found — Krishna Chaurasiya',
    description: project
      ? `${project.subtitle}. ${project.summary}`
      : 'Requested project page was not found on Krishna Chaurasiya’s portfolio.',
    path: project ? `/projects/${project.slug}` : '/projects',
  })

  useEffect(() => {
    window.scrollTo({ top: 0 })
  }, [slug])

  if (!project) {
    return (
      <main className="mx-auto flex min-h-[70vh] max-w-3xl flex-col items-center justify-center px-4 pt-28 text-center">
        <p className="font-mono text-xs uppercase tracking-widest text-sky-400">
          Project Not Found
        </p>
        <h1 className="mt-3 font-display text-3xl font-bold text-[var(--text-primary)]">
          We couldn&apos;t locate that project.
        </h1>
        <Link
          to="/"
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-sky-500 px-5 py-2.5 text-sm font-semibold text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          Return to Portfolio
        </Link>
      </main>
    )
  }

  return (
    <main className="mx-auto max-w-5xl px-4 pt-28 pb-24 sm:px-6 lg:px-8">
      <Link
        to="/"
        state={{ scrollTo: 'projects' }}
        className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[var(--text-muted)] transition hover:text-sky-400"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        Back to Projects
      </Link>

      <div className="mt-6 flex flex-wrap items-center gap-2.5">
        <span className="rounded-full border border-sky-400/30 bg-sky-500/10 px-3 py-1 font-mono text-xs text-sky-400">
          {project.code} · {project.category.join(' · ')}
        </span>
        <span className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-1 font-mono text-xs text-[var(--text-secondary)]">
          {project.status}
        </span>
      </div>

      <h1 className="mt-4 font-display text-3xl font-bold text-[var(--text-primary)] sm:text-5xl">
        {project.title}
      </h1>
      <p className="mt-2 text-lg font-medium text-sky-400">{project.subtitle}</p>
      <p className="mt-4 text-base leading-relaxed text-[var(--text-secondary)]">
        {project.summary}
      </p>

      <div className="mt-8">
        <TiltCard3D maxTilt={4}>
          <ProjectPreviewArt project={project} />
        </TiltCard3D>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
        <div className="card-surface rounded-2xl p-5">
          <div className="flex items-center gap-2 text-xs font-semibold text-amber-400">
            <Target className="h-4 w-4" /> Problem
          </div>
          <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
            {project.problem}
          </p>
        </div>

        <div className="card-surface rounded-2xl p-5">
          <div className="flex items-center gap-2 text-xs font-semibold text-sky-400">
            <Layers className="h-4 w-4" /> Solution
          </div>
          <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
            {project.solution}
          </p>
        </div>

        <div className="card-surface rounded-2xl p-5">
          <div className="flex items-center gap-2 text-xs font-semibold text-emerald-400">
            <Lightbulb className="h-4 w-4" /> Learning Outcome
          </div>
          <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
            {project.learningOutcome}
          </p>
        </div>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="card-surface lg:col-span-7 rounded-2xl p-6">
          <h2 className="font-display text-lg font-bold text-[var(--text-primary)]">
            Verified Features &amp; Scope
          </h2>
          <ul className="mt-4 space-y-2.5">
            {project.features.map((feat) => (
              <li
                key={feat}
                className="flex items-start gap-2.5 text-sm text-[var(--text-secondary)]"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" />
                <span>{feat}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="card-surface lg:col-span-5 rounded-2xl p-6 flex flex-col justify-between">
          <div>
            <h2 className="font-display text-lg font-bold text-[var(--text-primary)]">
              Technologies
            </h2>
            <div className="mt-4 flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-1.5 font-mono text-xs text-[var(--text-primary)]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-6 space-y-3 border-t border-[var(--border-subtle)] pt-5">
            {project.deploymentNote && (
              <div className="flex items-start gap-2 text-xs text-[var(--text-muted)]">
                <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
                <span>{project.deploymentNote}</span>
              </div>
            )}

            {project.deploymentVerified && project.configuredDeploymentUrl && (
              <a
                href={project.configuredDeploymentUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 px-5 py-3 text-sm font-semibold text-white transition hover:brightness-110"
              >
                Visit Live Site
                <ExternalLink className="h-4 w-4" />
              </a>
            )}

            {project.repoUrl ? (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:brightness-110"
              >
                <Github className="h-4 w-4" />
                Open GitHub Repository
              </a>
            ) : (
              <p className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-4 py-3 text-center font-mono text-xs text-[var(--text-muted)]">
                Private / Local Project — No Public Repo Published
              </p>
            )}
          </div>
        </div>
      </div>
    </main>
  )
}
