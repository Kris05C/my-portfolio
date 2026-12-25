import { useCallback, useEffect, useState } from 'react'
import {
  ArrowUpRight,
  GitFork,
  Github,
  RefreshCw,
  Star,
  Users,
} from 'lucide-react'
import { siteConfig } from '../../config/siteConfig'
import { fetchGitHubProfile, type GitHubBundle } from '../../services/githubService'
import { TiltCard3D } from '../animations/TiltCard3D'

function formatRelativeDate(iso: string): string {
  try {
    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    }).format(new Date(iso))
  } catch {
    return iso.slice(0, 10)
  }
}

export function GitHubSection() {
  const [bundle, setBundle] = useState<GitHubBundle | null>(null)
  const [loading, setLoading] = useState(true)
  const [refreshing, setRefreshing] = useState(false)

  const load = useCallback(async (force = false) => {
    if (force) setRefreshing(true)
    else setLoading(true)
    const data = await fetchGitHubProfile(force)
    setBundle(data)
    setLoading(false)
    setRefreshing(false)
  }, [])

  useEffect(() => {
    void load(false)
  }, [load])

  return (
    <section
      id="github"
      aria-labelledby="github-heading"
      className="relative py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.24em] text-sky-400">
              07 / Live GitHub Integration
            </p>
            <h2
              id="github-heading"
              className="mt-3 font-display text-3xl font-bold text-[var(--text-primary)] sm:text-5xl"
            >
              Public Code &amp;{' '}
              <span className="bg-gradient-to-r from-sky-400 to-violet-500 bg-clip-text text-transparent">
                Repository Activity.
              </span>
            </h2>
            <p className="mt-3 text-sm sm:text-base leading-relaxed text-[var(--text-secondary)]">
              Connected to GitHub&apos;s public REST API for{' '}
              <span className="font-mono text-sky-400">@{siteConfig.github.username}</span>.
              Responses are cached locally to respect public rate limits, and zero
              contribution counts are fabricated.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => void load(true)}
              disabled={refreshing}
              className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3.5 py-2.5 text-xs font-semibold text-[var(--text-primary)] transition hover:border-sky-400/50 disabled:opacity-60"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${refreshing ? 'animate-spin' : ''}`} />
              Refresh GitHub
            </button>
            <a
              href={siteConfig.github.profileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 px-4 py-2.5 text-xs font-semibold text-white transition hover:brightness-110"
            >
              <Github className="h-4 w-4" />
              View GitHub Profile
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        {/* Loading skeleton */}
        {loading && (
          <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <div
                key={n}
                className="card-surface h-44 animate-pulse rounded-2xl p-5"
              />
            ))}
          </div>
        )}

        {!loading && bundle && (
          <>
            {/* Profile summary bar */}
            <div className="mt-10 card-surface flex flex-col gap-5 rounded-3xl p-6 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-4">
                <img
                  src={bundle.user.avatar_url || '/images/profile.jpg'}
                  alt={bundle.user.login}
                  width={56}
                  height={56}
                  className="h-14 w-14 rounded-2xl border border-[var(--border-subtle)] object-cover"
                />
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-display text-lg font-bold text-[var(--text-primary)]">
                      {bundle.user.name || bundle.user.login}
                    </h3>
                    <span className="rounded-full border border-sky-400/30 bg-sky-500/10 px-2.5 py-0.5 font-mono text-[10px] text-sky-400">
                      @{bundle.user.login}
                    </span>
                    <span className="rounded-full border border-[var(--border-subtle)] px-2.5 py-0.5 font-mono text-[10px] text-[var(--text-muted)]">
                      Source:{' '}
                      {bundle.source === 'live'
                        ? 'Live API'
                        : bundle.source === 'cache'
                        ? 'Cached API'
                        : bundle.rateLimited
                        ? 'Verified Snapshot (API Rate-Limited)'
                        : 'Verified Snapshot'}
                    </span>
                  </div>
                  {bundle.user.bio && (
                    <p className="mt-1 text-xs sm:text-sm text-[var(--text-secondary)]">
                      {bundle.user.bio}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-2 sm:flex sm:flex-wrap gap-3 w-full sm:w-auto">
                <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-4 py-2 text-center">
                  <p className="font-mono text-[10px] uppercase text-[var(--text-muted)]">
                    Public Repos
                  </p>
                  <p className="mt-0.5 font-display text-lg font-bold text-[var(--text-primary)]">
                    {bundle.user.public_repos}
                  </p>
                </div>
                <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-4 py-2 text-center">
                  <p className="font-mono text-[10px] uppercase text-[var(--text-muted)]">
                    Followers
                  </p>
                  <p className="mt-0.5 flex items-center justify-center gap-1 font-display text-lg font-bold text-[var(--text-primary)]">
                    <Users className="h-3.5 w-3.5 text-sky-400" />
                    {bundle.user.followers}
                  </p>
                </div>
              </div>
            </div>

            {/* Repository cards */}
            <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
              {bundle.repos.map((repo) => (
                <TiltCard3D key={repo.name} maxTilt={6} className="h-full">
                  <a
                    href={repo.html_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="card-surface group flex h-full flex-col justify-between rounded-2xl p-5 transition hover:border-sky-400/45"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <h4 className="font-display text-base font-bold text-[var(--text-primary)] group-hover:text-sky-400 transition-colors">
                          {repo.name}
                        </h4>
                        <ArrowUpRight className="h-4 w-4 shrink-0 text-[var(--text-muted)] transition group-hover:text-sky-400" />
                      </div>
                      <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                        {repo.description || 'Public repository on GitHub.'}
                      </p>
                    </div>

                    <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-subtle)] pt-3 text-[11px] font-mono text-[var(--text-muted)]">
                      <div className="flex items-center gap-3">
                        <span className="inline-flex items-center gap-1.5 text-[var(--text-secondary)]">
                          <span className="h-2 w-2 rounded-full bg-sky-400" />
                          {repo.language || 'Docs / Setup'}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <Star className="h-3.5 w-3.5" />
                          {repo.stargazers_count}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <GitFork className="h-3.5 w-3.5" />
                          {repo.forks_count}
                        </span>
                      </div>
                      <span>{formatRelativeDate(repo.pushed_at)}</span>
                    </div>
                  </a>
                </TiltCard3D>
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  )
}
