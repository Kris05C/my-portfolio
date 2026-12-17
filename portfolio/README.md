# Krishna Chaurasiya — portfolio

A futuristic dark, single-page personal portfolio built with plain HTML, CSS, and JavaScript. No build system, framework, or dependency installation is required. The portrait is served locally from `assets/profile.jpg`; the site links to Krishna's public GitHub repositories and social profiles.

The page includes a skippable, short preloader, responsive navigation and scroll indicator, a lightweight canvas particle field, project detail dialogs, learning/skills sections, and an accessible contact form. The contact form validates in the browser and hands a prefilled message to the visitor's email application using `mailto:`; it does not transmit or store messages. GitHub activity and testimonials are clearly marked as unavailable rather than showing invented data.

The page respects reduced-motion preferences, provides keyboard focus states and skip navigation, reserves the portrait's dimensions to prevent layout shift, and remains usable without JavaScript (the preloader and custom interactions are progressive enhancements). Social profile icons and highlighted headings use subtle motion, while the platform connection animation is disabled for visitors who prefer reduced motion.

## Preview locally

Open `index.html` in a browser, or serve this folder with a static file server. For example:

```powershell
python -m http.server 8000 --directory C:\Portfolio\portfolio
```

Then visit `http://localhost:8000`. Google Fonts load from the web; system fallback fonts are used offline.

## Deploy to Vercel

Import this repository into Vercel and set **Root Directory** to the folder containing `index.html` (use `portfolio` if the repository contains this site inside that subfolder). Use the **Other** framework preset, leave the build command empty, and set the output directory to `.`. The site is plain static HTML, CSS, and JavaScript; no build or install command is needed. The included `vercel.json` adds browser security headers. After assigning a domain, update the Open Graph image URL in `index.html` to use that domain if you want link previews to show the portrait.

## Privacy and deployment safety

This is a static public website: anything included in its HTML, CSS, JavaScript, or assets can be viewed and downloaded by visitors. Only publish information and images you are comfortable making public. The contact form opens the visitor's email application and does not send or store submissions on this site.

There is no backend, database, or secret required to deploy this portfolio. Never put passwords, API keys, private certificates, or `.env` files in this folder; browser-side code and Vercel static assets cannot keep secrets private. `.gitignore` excludes common local secret and Vercel development files to reduce accidental uploads, but it does not replace checking the files selected for deployment. If a credential was ever committed or deployed, revoke and rotate it.
