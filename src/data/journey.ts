import type { FocusItem, JourneyMilestone } from '../types/portfolio'

export const journeyMilestones: JourneyMilestone[] = [
  {
    period: '2025',
    title: 'Started B.Tech in Computer Science & Engineering',
    state: 'Foundation',
    description:
      'Began my undergraduate CSE degree under Dr. A.P.J. Abdul Kalam Technical University (AKTU) at RR Group of Institutions, Lucknow, focusing on core computing principles.',
    highlights: [
      'Built foundations in C programming and logical problem solving',
      'Created GitHub profile (Kris05C) to learn and build in public',
    ],
  },
  {
    period: '2025–2026',
    title: 'Programming Fundamentals & Full-Stack Exploration',
    state: 'Building',
    description:
      'Transitioned from syntax to building complete web interfaces and multi-layer software systems, exploring Java, JavaScript, React, Next.js, and Supabase.',
    highlights: [
      'Built HireFlow frontend recruitment prototype in React + Vite + Bootstrap 5',
      'Developed GenZn multi-tenant academic SaaS architecture with Java 17 & Supabase RLS',
      'Started digital operations & web modernization for Shiv Sagar Furniture',
    ],
  },
  {
    period: '2026 — Present',
    title: 'C++ DSA, Python, AI Engineering & Product Systems',
    state: 'Current',
    description:
      'Actively strengthening Data Structures & Algorithms (currently practicing Recursion in C++), developing FI with Next.js 15 & Prisma, and exploring personal AI assistants (Dude).',
    highlights: [
      'Daily C++ DSA practice with focus on recursion trees and complexity analysis',
      'Building FI (Next.js 15, TypeScript, Prisma, AI adapters & Razorpay workflows)',
      'Exploring Python automation and LLM-powered assistant workflows',
    ],
  },
  {
    period: 'Future Direction',
    title: 'AI Engineering, Cloud Systems & Product Craft',
    state: 'Next',
    description:
      'Aiming to bridge strong software engineering fundamentals with applied Machine Learning, cloud infrastructure, and real-world product execution.',
    highlights: [
      'Trees, Graphs & Dynamic Programming in C++',
      'Applied Python ML pipelines with rigorous evaluation',
      'Production-hardened full-stack SaaS & AI internships',
    ],
  },
]

export const currentFocusItems: FocusItem[] = [
  {
    id: 'dsa',
    index: '01',
    title: 'Data Structures & Algorithms',
    description:
      'Practicing C++ DSA systematically — mastering recursion, base cases, and time/space complexity before moving into trees, graphs, and DP.',
    tags: ['C++', 'Recursion', 'Problem Solving'],
  },
  {
    id: 'fullstack',
    index: '02',
    title: 'Full-Stack Web Development',
    description:
      'Building clean, responsive React, TypeScript, and Next.js applications backed by PostgreSQL, Prisma, and Supabase Row Level Security.',
    tags: ['React', 'TypeScript', 'Supabase'],
  },
  {
    id: 'python-ai',
    index: '03',
    title: 'Python & AI Fundamentals',
    description:
      'Strengthening Python scripting and data handling foundations to build practical automation scripts and well-evaluated ML applications.',
    tags: ['Python', 'Automation', 'ML Basics'],
  },
  {
    id: 'real-apps',
    index: '04',
    title: 'Building Real-World Applications',
    description:
      'Iterating on GenZn, FI, and HireFlow — turning concepts into structured codebases with tests, documentation, and real deployment workflows.',
    tags: ['GenZn', 'FI', 'HireFlow'],
  },
  {
    id: 'ai-assistants',
    index: '05',
    title: 'Exploring AI Assistants',
    description:
      'Designing personal AI assistant concepts (Dude) around natural instructions, tool connectors, and reliable context management.',
    tags: ['Dude', 'LLMs', 'Tool Use'],
  },
  {
    id: 'product-dev',
    index: '06',
    title: 'Understanding Product Development',
    description:
      'Connecting engineering with business reality through Shiv Sagar Furniture digitalization and Fixur ecosystem planning.',
    tags: ['Product Strategy', 'Business Tech', 'UX'],
  },
]
