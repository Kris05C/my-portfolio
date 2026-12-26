import { useState } from 'react'
import { motion } from 'motion/react'
import { ArrowUpRight, FolderGit2, Github, Layers } from 'lucide-react'
import { Link } from 'react-router-dom'
import { projectsData } from '../../data/projects'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import type { ProjectCategory, ProjectItem } from '../../types/portfolio'
import { TiltCard3D } from '../animations/TiltCard3D'
import { ProjectModal } from './ProjectModal'
import { ProjectPreviewArt } from './ProjectPreviewArt'

const FILTERS: ProjectCategory[] = [
  'All',
  'Web Development',
  'AI Projects',
  'SaaS',
  'Business Technology',
]

export function ProjectsSection() {
  const [filter, setFilter] = useState<ProjectCategory>('All')
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null)
  const reduced = useReducedMotion()

  const filtered =
    filter === 'All'
      ? projectsData
      : projectsData.filter((p) => p.category.includes(filter))

  const repoProjects = filtered.filter((p) => p.kind === 'repository')
  const conceptProjects = filtered.filter((p) => p.kind === 'concept')

  const renderCard = (project: ProjectItem, index: number) => (
    <motion.article
      key={project.slug}
      layout={!reduced}
      initial={reduced ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.4, delay: Math.min(index * 0.05, 0.25) }}
    >
      <TiltCard3D maxTilt={6} className="h-full">
        <div className="card-surface group flex h-full flex-col justify-between rounded-3xl p-5 transition hover:border-sky-400/45">
          <div>
            <ProjectPreviewArt project={project} />

            <div className="mt-5 flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono text-[11px] font-medium uppercase tracking-wider text-sky-400">
                {project.category.join(' · ')}
              </span>
              <span
                className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] ${
                  project.kind === 'repository'
                    ? 'border-emerald-400/30 bg-emerald-500/10 text-emerald-400'
                    : 'border-amber-400/30 bg-amber-500/10 text-amber-400'
                }`}
              >
                {project.status}
              </span>
            </div>

            <h3 className="mt-3 font-display text-xl font-bold text-[var(--text-primary)] group-hover:text-sky-400 transition-colors">
              {project.title}
            </h3>
            <p className="mt-1 text-xs font-medium text-[var(--text-muted)]">
              {project.subtitle}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
              {project.summary}
            </p>

            <div className="mt-4 flex flex-wrap gap-1.5">
              {project.technologies.slice(0, 5).map((tech) => (
                <span
                  key={tech}
                  className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2.5 py-1 font-mono text-[11px] text-[var(--text-secondary)]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-subtle)] pt-4">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setActiveProject(project)}
                className="inline-flex items-center gap-1.5 rounded-xl bg-sky-500/15 border border-sky-400/30 px-3.5 py-2 text-xs font-semibold text-sky-400 transition hover:bg-sky-500/25"
              >
                Inspect Details
              </button>
              <Link
                to={`/projects/${project.slug}`}
                className="inline-flex items-center gap-1 rounded-xl border border-[var(--border-subtle)] px-3 py-2 text-xs font-medium text-[var(--text-secondary)] transition hover:border-sky-400/40 hover:text-[var(--text-primary)]"
              >
                Full Page
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="flex items-center gap-3">
              {project.deploymentVerified && project.configuredDeploymentUrl && (
                <a
                  href={project.configuredDeploymentUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-400 transition hover:text-emerald-300"
                >
                  Live
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              )}
              {project.repoUrl ? (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--text-primary)] transition hover:text-sky-400"
                >
                  <Github className="h-4 w-4" />
                  Repo
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              ) : (
                <span className="font-mono text-[10px] uppercase text-[var(--text-muted)]">
                  Private / Concept
                </span>
              )}
            </div>
          </div>
        </div>
      </TiltCard3D>
    </motion.article>
  )

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="relative py-16 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.24em] text-sky-400">
              03 / Featured Projects &amp; Concepts
            </p>
            <h2
              id="projects-heading"
              className="mt-3 font-display text-3xl font-bold text-[var(--text-primary)] sm:text-5xl"
            >
              Real Repositories &amp;{' '}
              <span className="bg-gradient-to-r from-sky-400 to-violet-500 bg-clip-text text-transparent">
                Product Exploration.
              </span>
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[var(--text-secondary)]">
              Every project below clearly separates verified public GitHub repositories
              from early-stage concepts and business digitalization initiatives. Preview cards
              are labeled conceptual architecture views — no fake screenshots or broken demo
              claims.
            </p>
          </div>

          {/* Filter pills */}
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-wrap gap-2"
          >
            {FILTERS.map((cat) => {
              const active = filter === cat
              return (
                <button
                  key={cat}
                  role="tab"
                  aria-selected={active}
                  type="button"
                  onClick={() => setFilter(cat)}
                  className={`relative rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
                    active
                      ? 'text-white'
                      : 'border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-secondary)] hover:border-sky-400/40 hover:text-[var(--text-primary)]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="projectFilterPill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 -z-10 rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 shadow-md"
                    />
                  )}
                  {cat}
                </button>
              )
            })}
          </div>
        </div>

        {/* Public GitHub Repositories Group */}
        {repoProjects.length > 0 && (
          <div className="mt-12">
            <div className="mb-5 flex items-center gap-2.5">
              <FolderGit2 className="h-4 w-4 text-emerald-400" />
              <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[var(--text-secondary)]">
                Public GitHub Repositories ({repoProjects.length})
              </h3>
            </div>
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
              {repoProjects.map((project, i) => renderCard(project, i))}
            </div>
          </div>
        )}

        {/* Concepts & Business Digitalization Group */}
        {conceptProjects.length > 0 && (
          <div className="mt-14">
            <div className="mb-5 flex items-center gap-2.5">
              <Layers className="h-4 w-4 text-amber-400" />
              <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[var(--text-secondary)]">
                AI Explorations, Local Projects &amp; Business Concepts ({conceptProjects.length})
              </h3>
            </div>
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
              {conceptProjects.map((project, i) => renderCard(project, i))}
            </div>
          </div>
        )}
      </div>

      <ProjectModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
      />
    </section>
  )
}
