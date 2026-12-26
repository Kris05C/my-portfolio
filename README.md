# Krishna Chaurasiya — 3D Developer Portfolio

A production-quality, interactive 3D developer portfolio for **Krishna Chaurasiya** (`developer • learner • builder`), built with **Vite, React 19, TypeScript, Tailwind CSS v4, Three.js / React Three Fiber, GSAP, Motion, and Lenis**.

Every project, academic credential, social link, and technical capability in this portfolio is strictly grounded in verified public records (`github.com/Kris05C`, `linkedin.com/in/krishna-chaurasiya-2a2540383`) and explicit configuration—with clear separation between active GitHub repositories and early-stage concepts.

---

## Tech Stack

- **Core:** Vite, React 19, TypeScript, React Router 7
- **Styling:** Tailwind CSS v4, CSS custom properties (Dark default + Light theme)
- **3D & Spatial Visuals:** Three.js, React Three Fiber (`@react-three/fiber`), Drei (`@react-three/drei`)
- **Motion & Scroll:** Motion (`motion/react`), GSAP + ScrollTrigger, Lenis smooth scroll
- **Icons:** Lucide React
- **Integrations:** GitHub Public REST API (`api.github.com/users/Kris05C`), configurable contact endpoint or `mailto:` handoff

---

## Folder Structure

```text
c:\Portfolio
├── public/
│   ├── favicon/favicon.svg
│   ├── images/profile.jpg
│   ├── robots.txt
│   └── sitemap.xml
├── src/
│   ├── components/
│   │   ├── animations/    # Preloader, TiltCard3D, MagneticButton, CursorSpotlight
│   │   ├── common/        # Footer, ErrorBoundary, Toast
│   │   ├── contact/       # ContactSection (validated form + honeypot + socials)
│   │   ├── github/        # Live GitHub REST API integration + caching
│   │   ├── hero/          # HeroSection + lazy-loaded HeroScene3D (R3F)
│   │   ├── linkedin/      # LinkedIn editorial profile card
│   │   ├── navigation/    # Sticky Navbar + ScrollProgressBar
│   │   ├── projects/      # Filterable showcase, conceptual previews, ProjectModal
│   │   ├── sections/      # Journey (GSAP spine), Education, Current Focus
│   │   └── skills/        # Categorized skills + interactive SkillsOrbit3D
│   ├── config/            # siteConfig.ts (centralized verified links & bio)
│   ├── data/              # projects.ts, skills.ts, journey.ts
│   ├── hooks/             # useTheme, useReducedMotion, useLenisGsap
│   ├── pages/             # HomePage, ProjectDetailPage, ResumePage, NotFoundPage
│   ├── services/          # githubService.ts, contactService.ts
│   ├── styles/            # index.css
│   └── types/             # portfolio.ts
├── .env.example
├── index.html
├── package.json
├── tsconfig.json
├── vercel.json
└── vite.config.ts
```

---

## Local Development

```powershell
npm install
npm run dev
```

Run type-checking and a production build:

```powershell
npm run typecheck
npm run build
npm run preview
```

---

## Environment Variables (`.env.example`)

Copy `.env.example` to `.env.local` for local testing, and add the server-side email variables in **Vercel → Project Settings → Environment Variables** so visitors can send messages directly from the contact form without being redirected to Gmail:

### Direct Email Delivery (Server-Side — Never prefix with `VITE_`)
Configure **one** of these providers:
- **Gmail SMTP (recommended):** `CONTACT_TO_EMAIL=chaurasiyakrishn05@gmail.com`, `GMAIL_USER=chaurasiyakrishn05@gmail.com`, `GMAIL_APP_PASSWORD=<16-char Google App Password>`
- **Resend API:** `RESEND_API_KEY=<key>`
- **Web3Forms:** `WEB3FORMS_ACCESS_KEY=<key>`

### Public Client Variables (`VITE_*`)
- `VITE_GITHUB_USERNAME` (default: `Kris05C`)
- `VITE_LINKEDIN_URL`
- `VITE_INSTAGRAM_URL`
- `VITE_X_URL`
- `VITE_CONTACT_EMAIL`
- `VITE_PORTFOLIO_URL`
- `VITE_CONTACT_ENDPOINT` *(optional override — leave blank to use built-in `/api/contact`)*

> **Security:** Never place `GMAIL_APP_PASSWORD`, `RESEND_API_KEY`, or any secret token in `VITE_*` variables.

---

## Deploying to Vercel

1. Push the repository to GitHub (`Kris05C/my-portfolio`).
2. Import the project in **Vercel** (`Framework Preset: Vite`, `Build Command: npm run build`, `Output Directory: dist`).
3. `vercel.json` is preconfigured with SPA rewrites (`/* -> /index.html`) and strict security headers (`CSP`, `Referrer-Policy`, `X-Content-Type-Options`, `X-Frame-Options`).
4. Add any optional `VITE_*` environment variables in Vercel Project Settings, deploy, and test the live routes (`/`, `/projects/genzn`, `/resume`, and 404 handling).
