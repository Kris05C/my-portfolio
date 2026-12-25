import type { ProjectItem } from '../types/portfolio'

export const projectsData: ProjectItem[] = [
  {
    slug: 'genzn',
    code: '01',
    title: 'GenZn (G-N-Z-N)',
    subtitle: 'Multi-Tenant Education Management SaaS Platform',
    category: ['SaaS', 'Web Development'],
    kind: 'repository',
    status: 'Repository Active · In Development',
    summary:
      'An academic and institution management platform built to help colleges, schools, and coaching institutes manage notices, exams, attendance, and student results digitally through isolated tenant portals.',
    problem:
      'Many smaller colleges and coaching institutes still publish exam schedules, notices, and student results manually across scattered PDFs and notice boards without role-isolated digital access.',
    solution:
      'Designed a multi-tenant architecture combining a Node.js 20+ serverless API, Supabase PostgreSQL with Row Level Security across 11 tables, branded tenant routes (/t/<CODE>), and an original dependency-free Java 17 local console & embedded web server.',
    learningOutcome:
      'Deepened practical understanding of multi-tenant data isolation, HMAC-SHA256 HttpOnly cookie sessions, CSRF protection, and migrating a Java prototype toward a web/Supabase stack.',
    technologies: [
      'Java 17',
      'JavaScript (ES Modules)',
      'Node.js 20+',
      'Supabase PostgreSQL',
      'HTML5 / CSS3',
      'Vercel',
    ],
    features: [
      'Role-separated portals for Super Admin, Institution Admin, Teacher, and Student',
      '11-table Supabase schema with tenant-scoped Row Level Security (RLS) policies',
      'Branded tenant workspace routing (/t/<CODE>) and automated Node.js & Java tests',
      'Stateless HMAC-SHA256 session cookies, CSRF checks, and brute-force rate limiting',
      'Retained dependency-free Java 17 local console and embedded web server mode',
    ],
    repoUrl: 'https://github.com/Kris05C/GenZn',
    configuredDeploymentUrl: 'https://paperpulse-teal.vercel.app',
    deploymentVerified: false,
    deploymentNote:
      'Configured deployment URL in repository metadata currently returns 404; full codebase and architecture docs (63 files) are public on GitHub.',
    previewTheme: 'cyan',
    previewLabel: 'Conceptual Architecture Preview · Multi-Tenant Portals',
    accentMetrics: [
      { label: 'Repo Files', value: '63' },
      { label: 'RLS Tables', value: '11' },
      { label: 'Primary Langs', value: 'Java / JS' },
    ],
  },
  {
    slug: 'fi',
    code: '02',
    title: 'FI',
    subtitle: 'AI Learning & Technology Courses Platform',
    category: ['SaaS', 'AI Projects', 'Web Development'],
    kind: 'repository',
    status: 'Repository Active · In Development',
    summary:
      'A technology-learning and AI subscription platform built with Next.js 15, TypeScript, Prisma, and PostgreSQL — featuring a course catalog, curriculum management, AI chat quota metering, and Razorpay billing workflows.',
    problem:
      'Learners adapting to fast-moving AI tools need structured technical courses paired with metered AI experimentation in a single organized learning environment.',
    solution:
      'Built a full-stack Next.js 15 + Prisma codebase with role-based admin & learner dashboards, AI provider adapters (/api/ai/chat) with server-side subscription quota tracking, and Razorpay recurring billing & refund review workflows.',
    learningOutcome:
      'Practiced TypeScript full-stack architecture, Prisma database migrations, integer-paise payment state modeling, and clean documentation for environment setup and go-live readiness.',
    technologies: [
      'Next.js 15',
      'React 19',
      'TypeScript',
      'Prisma ORM',
      'PostgreSQL',
      'Tailwind CSS',
      'Razorpay',
    ],
    features: [
      'Course catalog, module/lesson curriculum editor, and learner progress views',
      'Server-side AI chat endpoint with subscription quota metering',
      'Razorpay payment & recurring subscription migrations stored in integer paise',
      'Admin console for users, plans, orders, refund reviews, support tickets, and audit logs',
    ],
    repoUrl: 'https://github.com/Kris05C/FI',
    configuredDeploymentUrl: 'https://fi-fixr2.vercel.app',
    deploymentVerified: false,
    deploymentNote:
      'Configured deployment URL in repository metadata currently returns 404; full Next.js/Prisma source (149 files) is public on GitHub.',
    previewTheme: 'violet',
    previewLabel: 'Conceptual Architecture Preview · Learning & AI Console',
    accentMetrics: [
      { label: 'Repo Files', value: '149' },
      { label: 'Migrations', value: '3' },
      { label: 'Stack', value: 'TS / Next 15' },
    ],
  },
  {
    slug: 'hireflow',
    code: '03',
    title: 'HireFlow',
    subtitle: 'Recruitment Workflow Frontend Prototype',
    category: ['Web Development', 'SaaS'],
    kind: 'repository',
    status: 'Frontend Prototype',
    summary:
      'A responsive recruitment management frontend prototype built with React, Vite, Bootstrap 5, and React Router — featuring job pipelines, explainable candidate match scoring, simulated outreach campaigns, and follow-up tracking.',
    problem:
      'Recruiters and HR teams often struggle to filter candidates transparently and track outreach follow-ups across multiple open roles.',
    solution:
      'Implemented a multi-route React workspace (Dashboard, Jobs, Candidates, Campaigns, Interested, Follow-ups, Settings) with rule-based candidate match scoring (70% skill overlap, 20% role keyword, 10% location fit) and browser localStorage persistence.',
    learningOutcome:
      'Strengthened React Router state management, component composition, and honest prototype scoping (explicitly separating simulated UI state from backend email delivery).',
    technologies: [
      'React 19',
      'Vite 8',
      'JavaScript',
      'React Router 7',
      'Bootstrap 5',
    ],
    features: [
      'Dashboard, Jobs, Candidate Discovery, Campaigns, Interested, Follow-ups & Settings',
      'Explainable rule-based match scoring (70% skills, 20% role keyword, 10% location)',
      'Simulated campaign previews and follow-up status tracking via localStorage',
      'Standalone frontend demo (no backend, database, or live email sending claimed)',
    ],
    repoUrl: 'https://github.com/Kris05C/HireFlow',
    deploymentVerified: false,
    previewTheme: 'emerald',
    previewLabel: 'Conceptual UI Preview · Recruitment Pipeline',
    accentMetrics: [
      { label: 'Repo Files', value: '22' },
      { label: 'Routes', value: '7' },
      { label: 'Persistence', value: 'localStorage' },
    ],
  },
  {
    slug: 'dude',
    code: '04',
    title: 'Dude',
    subtitle: 'Personal AI Assistant Exploration (formerly BEN)',
    category: ['AI Projects'],
    kind: 'concept',
    status: 'Active Exploration · Private Concept',
    summary:
      'An ongoing personal AI assistant exploration focused on natural task assistance, voice-first interaction ideas, personal context memory, and modular tool connectors.',
    problem:
      'Everyday computer workflows involve switching across disconnected tools, files, and repetitive instructions without a customizable personal assistant.',
    solution:
      'Exploring a local-first, modular assistant design (evolving from earlier BEN experiments into Dude) centered on clear instruction parsing, personal context boundaries, and connected tool execution.',
    learningOutcome:
      'Building intuition around assistant ergonomics, prompt structure, tool-calling reliability, and privacy-conscious local context handling.',
    technologies: ['Python', 'LLM APIs', 'Prompt Engineering', 'AI Assistant Design'],
    features: [
      'Customizable personal assistant architecture (evolved from earlier BEN identity)',
      'Exploration of voice interaction, task assistance, and personal context',
      'Modular tool-connector workflow experiments',
    ],
    deploymentVerified: false,
    deploymentNote:
      'Private concept & active exploration — no public GitHub repository or live deployment URL is published yet.',
    previewTheme: 'amber',
    previewLabel: 'Conceptual Preview · Assistant Architecture',
    accentMetrics: [
      { label: 'Stage', value: 'R&D Concept' },
      { label: 'Lineage', value: 'BEN → Dude' },
      { label: 'Focus', value: 'AI Tools' },
    ],
  },
  {
    slug: 'shiv-sagar-furniture',
    code: '05',
    title: 'Shiv Sagar Furniture',
    subtitle: 'Business Digitalization & E-Commerce Transformation',
    category: ['Business Technology', 'Web Development'],
    kind: 'concept',
    status: 'Business Digitalization',
    summary:
      'A family furniture business digital transformation initiative focused on establishing a credible online storefront, product showcase, customer enquiry workflows, and digital operations.',
    problem:
      'Traditional local furniture businesses rely mostly on walk-in discovery, limiting visibility for regional buyers looking to browse collections and inquire online.',
    solution:
      'Coordinating website architecture, digital product catalog planning, enquiry & WhatsApp routing design, branch hours visibility (10:30 AM – 8:30 PM), and future online payment integration.',
    learningOutcome:
      'Applying software engineering thinking to real family business operations, customer acquisition funnels, and practical digital presence without exposing sensitive internal data.',
    technologies: [
      'Web Development',
      'Digital Operations',
      'Product Showcase UI',
      'Enquiry Workflows',
    ],
    features: [
      'Structured furniture product catalog and showcase layout planning',
      'Online enquiry flow and WhatsApp customer contact integration strategy',
      'Published store hours (10:30 AM – 8:30 PM) and branch presentation',
      'Foundation for future online payments and e-commerce expansion',
    ],
    deploymentVerified: false,
    deploymentNote:
      'Ongoing family business digitalization initiative — private operational contact details are intentionally omitted.',
    previewTheme: 'rose',
    previewLabel: 'Conceptual Preview · Digital Storefront',
    accentMetrics: [
      { label: 'Hours', value: '10:30–20:30' },
      { label: 'Scope', value: 'Digital Ops' },
      { label: 'Stage', value: 'In Progress' },
    ],
  },
  {
    slug: 'cyberguard',
    code: '06',
    title: 'Cyberguard',
    subtitle: 'Java Swing Cybersecurity Desktop Concept',
    category: ['Web Development'],
    kind: 'concept',
    status: 'Concept · Local Java Project',
    summary:
      'A Java Swing desktop application concept exploring practical cybersecurity utilities and structured GUI architecture in Java.',
    problem:
      'Understanding desktop security tooling requires hands-on practice with Java GUI state, input validation, and clean separation between UI panels and utility logic.',
    solution:
      'Structured as a local Java Swing learning project exploring desktop interfaces and foundational security checks without claiming enterprise production readiness.',
    learningOutcome:
      'Practiced Java Swing component layout, event handling, and clear scoping of desktop utility software.',
    technologies: ['Java', 'Java Swing', 'Desktop UI'],
    features: [
      'Java Swing desktop interface exploration',
      'Local academic/learning project — source repository not published on GitHub',
    ],
    deploymentVerified: false,
    deploymentNote:
      'Local Java Swing project — not published as a public GitHub repository.',
    previewTheme: 'slate',
    previewLabel: 'Conceptual Preview · Java Swing Workspace',
  },
  {
    slug: 'fixur',
    code: '07',
    title: 'Fixur',
    subtitle: 'Furniture Technology & Ecosystem Venture Concept',
    category: ['Business Technology'],
    kind: 'concept',
    status: 'Business Concept · Planning',
    summary:
      'A parent-brand and India-first furniture technology venture concept exploring how dealers, workshops, and manufacturers can connect digitally.',
    problem:
      'The regional furniture dealer and manufacturing ecosystem remains fragmented across manual catalogs, dealer coordination, and disconnected customer discovery.',
    solution:
      'Mapping an India-first digital platform concept linking furniture manufacturers, dealers, and storefronts under a unified technology brand.',
    learningOutcome:
      'Strengthening product strategy, market mapping, and long-term technical architecture planning alongside undergraduate CS studies.',
    technologies: ['Product Strategy', 'Business Architecture', 'Web Ecosystem'],
    features: [
      'India-first furniture dealer & manufacturing ecosystem vision',
      'Parent-brand framing connecting digital storefront operations and scale',
    ],
    deploymentVerified: false,
    deploymentNote:
      'Early-stage business & product strategy concept; no production platform or public repo claimed.',
    previewTheme: 'amber',
    previewLabel: 'Conceptual Preview · Ecosystem Strategy',
  },
  {
    slug: 'ai-eng',
    code: '08',
    title: 'Ai-eng',
    subtitle: 'AI Engineering Study & Roadmap Repository',
    category: ['AI Projects'],
    kind: 'repository',
    status: 'Learning Roadmap · Empty Repo',
    summary:
      'A public GitHub repository initialized as a dedicated home for upcoming AI engineering notes, Python experiments, and applied ML implementations.',
    problem:
      'Keeping AI/ML study experiments structured alongside C++ DSA and full-stack work requires a clean dedicated repository.',
    solution:
      'Initialized on GitHub (`Kris05C/Ai-eng`) as an open learning space; currently empty and awaiting first committed modules.',
    learningOutcome:
      'Establishes an honest public roadmap for upcoming Python, ML fundamentals, and applied AI builds.',
    technologies: ['AI Engineering', 'Python (Planned)', 'ML Roadmap'],
    features: [
      'Verified public GitHub repository initialized on Oct 30, 2026',
      'Transparently marked as an empty starting point — zero fabricated code claimed',
    ],
    repoUrl: 'https://github.com/Kris05C/Ai-eng',
    deploymentVerified: false,
    previewTheme: 'cyan',
    previewLabel: 'Conceptual Preview · Open Learning Space',
  },
]
