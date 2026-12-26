import { siteConfig } from '../config/siteConfig'
import type { GitHubRepo, GitHubUser } from '../types/portfolio'

const CACHE_KEY = `kc_github_cache_${siteConfig.github.username}_v2`
const CACHE_TTL_MS = 1000 * 60 * 20 // 20 minutes

export interface GitHubBundle {
  user: GitHubUser
  repos: GitHubRepo[]
  source: 'live' | 'cache' | 'snapshot'
  fetchedAt: string
  rateLimited?: boolean
}

// Verified public snapshot observed directly from api.github.com/users/Kris05C
// Used ONLY as a graceful fallback if the public API rate-limits or is offline.
const VERIFIED_FALLBACK: GitHubBundle = {
  user: {
    login: 'Kris05C',
    name: 'Krishna Chaurasiya',
    avatar_url: '/images/profile.jpg',
    html_url: 'https://github.com/Kris05C',
    bio: 'Aspiring AI/ML Engineer | C++ DSA | Python | Automation | Open to internships',
    public_repos: 6,
    followers: 1,
    following: 3,
    created_at: '2025-05-09T10:33:18Z',
    updated_at: '2026-12-05T08:44:35Z',
  },
  repos: [
    {
      id: 1,
      name: 'FI',
      full_name: 'Kris05C/FI',
      html_url: 'https://github.com/Kris05C/FI',
      homepage: 'https://fi-rho-six.vercel.app/',
      description: 'Learning And Innovative Platform',
      language: 'TypeScript',
      stargazers_count: 1,
      forks_count: 0,
      fork: false,
      pushed_at: '2026-12-18T17:12:38Z',
      updated_at: '2026-12-17T04:59:43Z',
    },
    {
      id: 2,
      name: 'my-portfolio',
      full_name: 'Kris05C/my-portfolio',
      html_url: 'https://github.com/Kris05C/my-portfolio',
      homepage: 'https://my-work-murex.vercel.app',
      description:
        'My personal developer portfolio featuring projects, skills, and professional experience.',
      language: 'HTML',
      stargazers_count: 0,
      forks_count: 0,
      fork: false,
      pushed_at: '2026-12-17T07:00:31Z',
      updated_at: '2026-12-17T06:41:10Z',
    },
    {
      id: 3,
      name: 'GenZn',
      full_name: 'Kris05C/GenZn',
      html_url: 'https://github.com/Kris05C/GenZn',
      homepage: 'https://genzn.vercel.app/',
      description: 'Smart Workflow Project',
      language: 'Java',
      stargazers_count: 0,
      forks_count: 0,
      fork: false,
      pushed_at: '2026-12-09T11:26:35Z',
      updated_at: '2026-12-05T13:41:15Z',
    },
    {
      id: 4,
      name: 'HireFlow',
      full_name: 'Kris05C/HireFlow',
      html_url: 'https://github.com/Kris05C/HireFlow',
      homepage: null,
      description: 'Smart Recruitment Workflow Automation Project',
      language: 'JavaScript',
      stargazers_count: 0,
      forks_count: 0,
      fork: false,
      pushed_at: '2026-11-03T13:10:56Z',
      updated_at: '2026-12-02T15:15:15Z',
    },
    {
      id: 5,
      name: 'Kris05C',
      full_name: 'Kris05C/Kris05C',
      html_url: 'https://github.com/Kris05C/Kris05C',
      homepage: null,
      description: 'GitHub Profile README & Engineering Roadmap',
      language: null,
      stargazers_count: 1,
      forks_count: 1,
      fork: false,
      pushed_at: '2026-12-02T12:01:29Z',
      updated_at: '2026-10-16T08:29:22Z',
    },
    {
      id: 6,
      name: 'Ai-eng',
      full_name: 'Kris05C/Ai-eng',
      html_url: 'https://github.com/Kris05C/Ai-eng',
      homepage: null,
      description: 'All About AI Engineering',
      language: null,
      stargazers_count: 0,
      forks_count: 0,
      fork: false,
      pushed_at: '2026-10-30T15:01:30Z',
      updated_at: '2026-10-30T15:01:30Z',
    },
  ],
  source: 'snapshot',
  fetchedAt: '2026-12-20T13:31:00Z',
}

export async function fetchGitHubProfile(forceRefresh = false): Promise<GitHubBundle> {
  const username = siteConfig.github.username

  if (!forceRefresh) {
    try {
      const cachedRaw = localStorage.getItem(CACHE_KEY)
      if (cachedRaw) {
        const cached = JSON.parse(cachedRaw) as GitHubBundle & { expiresAt: number }
        if (Date.now() < cached.expiresAt && cached.user && Array.isArray(cached.repos)) {
          return { ...cached, source: 'cache' }
        }
      }
    } catch {
      // Ignore storage errors
    }
  }

  try {
    const headers: HeadersInit = {
      Accept: 'application/vnd.github+json',
    }

    const [userRes, reposRes] = await Promise.all([
      fetch(`https://api.github.com/users/${encodeURIComponent(username)}`, { headers }),
      fetch(
        `https://api.github.com/users/${encodeURIComponent(username)}/repos?sort=pushed&per_page=12`,
        { headers }
      ),
    ])

    if (userRes.status === 403 || reposRes.status === 403) {
      return { ...VERIFIED_FALLBACK, rateLimited: true }
    }

    if (!userRes.ok || !reposRes.ok) {
      throw new Error(`GitHub API responded with ${userRes.status}/${reposRes.status}`)
    }

    const user = (await userRes.json()) as GitHubUser
    const repos = (await reposRes.json()) as GitHubRepo[]

    const bundle: GitHubBundle = {
      user,
      repos,
      source: 'live',
      fetchedAt: new Date().toISOString(),
    }

    try {
      localStorage.setItem(
        CACHE_KEY,
        JSON.stringify({ ...bundle, expiresAt: Date.now() + CACHE_TTL_MS })
      )
    } catch {
      // Ignore quota errors
    }

    return bundle
  } catch {
    return VERIFIED_FALLBACK
  }
}
