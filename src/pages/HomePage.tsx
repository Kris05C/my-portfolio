import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { useDocumentMeta } from '../hooks/useDocumentMeta'
import { HeroSection } from '../components/hero/HeroSection'
import { AboutSection } from '../components/about/AboutSection'
import { SkillsSection } from '../components/skills/SkillsSection'
import { ProjectsSection } from '../components/projects/ProjectsSection'
import { JourneyEducationFocusSection } from '../components/sections/JourneyEducationFocusSection'
import { GitHubSection } from '../components/github/GitHubSection'
import { LinkedInSection } from '../components/linkedin/LinkedInSection'
import { ContactSection } from '../components/contact/ContactSection'
import type { ThemeMode } from '../hooks/useTheme'

interface HomePageProps {
  theme: ThemeMode
  onActiveSectionChange: (id: string) => void
}

const SECTION_IDS = ['home', 'about', 'skills', 'projects', 'journey', 'github', 'contact']

export function HomePage({ theme, onActiveSectionChange }: HomePageProps) {
  const location = useLocation()

  useDocumentMeta({
    title: 'Krishna Chaurasiya | Developer & AI Enthusiast',
    description:
      'Portfolio of Krishna Chaurasiya — B.Tech CSE student at AKTU (RR Group of Institutions, Lucknow), Full-Stack Developer, AI Enthusiast, and Product Builder.',
    path: '/',
  })

  useEffect(() => {
    const state = location.state as { scrollTo?: string } | null
    if (state?.scrollTo) {
      const target = document.getElementById(state.scrollTo)
      if (target) {
        window.setTimeout(() => {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' })
        }, 80)
      }
    }
  }, [location.state])

  useEffect(() => {
    if (!('IntersectionObserver' in window)) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]

        if (visible?.target.id) {
          onActiveSectionChange(visible.target.id)
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.35, 0.65] }
    )

    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })

    return () => observer.disconnect()
  }, [onActiveSectionChange])

  return (
    <main id="main-content">
      <HeroSection theme={theme} />
      <AboutSection />
      <div className="section-divider mx-auto max-w-6xl opacity-70" />
      <SkillsSection theme={theme} />
      <div className="section-divider mx-auto max-w-6xl opacity-70" />
      <ProjectsSection />
      <div className="section-divider mx-auto max-w-6xl opacity-70" />
      <JourneyEducationFocusSection />
      <div className="section-divider mx-auto max-w-6xl opacity-70" />
      <GitHubSection />
      <LinkedInSection />
      <div className="section-divider mx-auto max-w-6xl opacity-70" />
      <ContactSection />
    </main>
  )
}
