import { ArrowUpRight, FileText, Github, Linkedin } from 'lucide-react'
import { Link } from 'react-router-dom'
import { siteConfig } from '../../config/siteConfig'

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-[var(--border-subtle)] py-10 no-print">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-sky-400/35 bg-sky-500/10 font-display text-sm font-bold text-[var(--text-primary)]">
            KC<span className="text-sky-400">.</span>
          </span>
          <div>
            <p className="font-display text-sm font-semibold text-[var(--text-primary)]">
              {siteConfig.brand.fullName}
            </p>
            <p className="font-mono text-[11px] text-[var(--text-muted)]">
              {siteConfig.brand.tagline}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-4 text-xs text-[var(--text-secondary)]">
          <a
            href={siteConfig.github.profileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 transition hover:text-sky-400"
          >
            <Github className="h-3.5 w-3.5" />
            GitHub
            <ArrowUpRight className="h-3 w-3" />
          </a>
          <a
            href={siteConfig.linkedin.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 transition hover:text-sky-400"
          >
            <Linkedin className="h-3.5 w-3.5" />
            LinkedIn
            <ArrowUpRight className="h-3 w-3" />
          </a>
          <Link
            to="/resume"
            className="inline-flex items-center gap-1.5 transition hover:text-sky-400"
          >
            <FileText className="h-3.5 w-3.5" />
            Resume
          </Link>
          <span className="font-mono text-[11px] text-[var(--text-muted)]">
            © {year} Krishna Chaurasiya
          </span>
        </div>
      </div>
    </footer>
  )
}
