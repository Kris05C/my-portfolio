import type { SocialLinkConfig } from '../types/portfolio'

const env = import.meta.env

export const siteConfig = {
  brand: {
    monogram: 'KC.',
    fullName: 'Krishna Chaurasiya',
    roleLine: 'Full-Stack Developer | AI Enthusiast | Product Builder',
    identityPill: 'developer • learner • builder',
    heroHeadline: 'Building the Future, One Project at a Time.',
    tagline: 'Turning Ideas Into Intelligent Digital Experiences.',
    altHeadline:
      "I don't just learn technology. I use it to build things that solve real problems.",
    heroSupport:
      "I'm Krishna Chaurasiya — a Computer Science student, developer, and technology enthusiast exploring the intersection of software engineering, artificial intelligence, and real-world problem solving.",
    rotatingLines: [
      'Building intelligent applications.',
      'Exploring Artificial Intelligence.',
      'Developing full-stack products.',
      'Turning ideas into working solutions.',
    ],
    availability: {
      active: true,
      label: 'Open to Internships & Collaborations',
    },
  },
  education: {
    degree: 'B.Tech — Computer Science and Engineering',
    university: 'Dr. A.P.J. Abdul Kalam Technical University (AKTU)',
    college: 'RR Group of Institutions, Lucknow',
    period: '2025–2029',
    location: 'Lucknow, Uttar Pradesh, India',
    highlights: [
      'Core Computer Science fundamentals, C/C++ programming, and Data Structures & Algorithms',
      'Applied full-stack web engineering using React, TypeScript, Next.js, and Supabase',
      'Exploring Python scripting, automation workflows, and AI/ML foundations',
    ],
  },
  contact: {
    email: env.VITE_CONTACT_EMAIL || 'chaurasiyakrishn05@gmail.com',
    endpoint: env.VITE_CONTACT_ENDPOINT || '',
    web3FormsKey: env.VITE_WEB3FORMS_ACCESS_KEY || '',
    portfolioUrl: env.VITE_PORTFOLIO_URL || 'https://krishna-chaurasiya.vercel.app',
  },
  github: {
    username: env.VITE_GITHUB_USERNAME || 'Kris05C',
    profileUrl: `https://github.com/${env.VITE_GITHUB_USERNAME || 'Kris05C'}`,
  },
  linkedin: {
    url:
      env.VITE_LINKEDIN_URL ||
      'https://www.linkedin.com/in/krishna-chaurasiya-2a2540383',
    headline:
      'B.Tech CSE Undergraduate (AKTU) • Full-Stack Developer • Aspiring AI Engineer',
    summary:
      'Sharing my engineering learning journey, full-stack software experiments, and product-building explorations in AI, web development, and C++ DSA.',
  },
  socials: [
    {
      id: 'github',
      label: 'GitHub',
      handle: '@Kris05C',
      url: `https://github.com/${env.VITE_GITHUB_USERNAME || 'Kris05C'}`,
      verified: true,
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      handle: 'krishna-chaurasiya-2a2540383',
      url:
        env.VITE_LINKEDIN_URL ||
        'https://www.linkedin.com/in/krishna-chaurasiya-2a2540383',
      verified: true,
    },
    {
      id: 'instagram',
      label: 'Instagram',
      handle: '@unique.fixr',
      url: env.VITE_INSTAGRAM_URL || 'https://www.instagram.com/unique.fixr/',
      verified: true,
      note: 'Linked from repository profile records; public post feed is not scraped.',
    },
    {
      id: 'x',
      label: 'X (Twitter)',
      handle: '@KrishnauChamp',
      url: env.VITE_X_URL || 'https://x.com/KrishnauChamp',
      verified: true,
      note: 'Linked from repository profile records.',
    },
    {
      id: 'email',
      label: 'Email',
      handle: env.VITE_CONTACT_EMAIL || 'chaurasiyakrishn05@gmail.com',
      url: `mailto:${env.VITE_CONTACT_EMAIL || 'chaurasiyakrishn05@gmail.com'}`,
      verified: true,
    },
  ] satisfies SocialLinkConfig[],
} as const
