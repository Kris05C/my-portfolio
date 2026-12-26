export type SkillLevel = 'Working With' | 'Learning' | 'Exploring'

export type SkillCategory =
  | 'Programming'
  | 'Frontend'
  | 'Backend & Database'
  | 'AI & Emerging Technology'
  | 'Tools & Platforms'

export interface SkillItem {
  id: string
  name: string
  category: SkillCategory
  level: SkillLevel
  note: string
  iconName: string
}

export type ProjectCategory =
  | 'All'
  | 'Web Development'
  | 'AI Projects'
  | 'SaaS'
  | 'Business Technology'

export type ProjectStatus =
  | 'Live SaaS Deployment · Active Repo'
  | 'Live Web App · Active Repo'
  | 'Repository Active · In Development'
  | 'Frontend Prototype'
  | 'Active Exploration · Private Concept'
  | 'Business Digitalization'
  | 'Concept · Local Java Project'
  | 'Business Concept · Planning'
  | 'Learning Roadmap · Empty Repo'

export type ProjectKind = 'repository' | 'concept'

export interface ProjectItem {
  slug: string
  code: string
  title: string
  subtitle: string
  category: Exclude<ProjectCategory, 'All'>[]
  kind: ProjectKind
  status: ProjectStatus
  summary: string
  problem: string
  solution: string
  learningOutcome: string
  technologies: string[]
  features: string[]
  repoUrl?: string
  configuredDeploymentUrl?: string
  deploymentVerified: boolean
  deploymentNote?: string
  previewTheme: 'cyan' | 'violet' | 'emerald' | 'amber' | 'rose' | 'slate'
  previewLabel: string
  accentMetrics?: { label: string; value: string }[]
}

export interface JourneyMilestone {
  period: string
  title: string
  state: 'Foundation' | 'Building' | 'Current' | 'Next'
  description: string
  highlights: string[]
}

export interface FocusItem {
  id: string
  index: string
  title: string
  description: string
  tags: string[]
}

export interface GitHubUser {
  login: string
  name: string | null
  avatar_url: string
  html_url: string
  bio: string | null
  public_repos: number
  followers: number
  following: number
  created_at: string
  updated_at: string
}

export interface GitHubRepo {
  id: number
  name: string
  full_name: string
  html_url: string
  homepage: string | null
  description: string | null
  language: string | null
  stargazers_count: number
  forks_count: number
  fork: boolean
  pushed_at: string
  updated_at: string
  topics?: string[]
}

export interface SocialLinkConfig {
  id: 'github' | 'linkedin' | 'instagram' | 'x' | 'email'
  label: string
  handle: string
  url: string
  verified: boolean
  note?: string
}
