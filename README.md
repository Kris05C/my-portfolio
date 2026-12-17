# Krishna Chaurasiya — portfolio

A futuristic dark, single-page personal portfolio built with plain HTML, CSS, and JavaScript. No build system, framework, or dependency installation is required. The portrait is served locally from `assets/profile.jpg`; the site links to Krishna's public GitHub repositories and social profiles.

The page includes a skippable, short preloader, responsive navigation and scroll indicator, a lightweight canvas particle field, project detail dialogs, learning/skills sections, and an accessible contact form. The contact form validates in the browser and hands a prefilled message to the visitor's email application using `mailto:`; it does not transmit or store messages. GitHub activity and testimonials are clearly marked as unavailable rather than showing invented data.

The page respects reduced-motion preferences, provides keyboard focus states and skip navigation, reserves the portrait's dimensions to prevent layout shift, and remains usable without JavaScript (the preloader and custom interactions are progressive enhancements). Social profile icons and highlighted headings use subtle motion, while the platform connection animation is disabled for visitors who prefer reduced motion. A separate creator studio provides verified-email signup, private drafts, and publishable portfolio pages backed by Supabase.

## Preview locally

Open `index.html` in a browser, or serve this folder with a static file server. For example:

```powershell
python -m http.server 8000 --directory C:\Portfolio
```

Then visit `http://localhost:8000`. Google Fonts load from the web; system fallback fonts are used offline.

## Enable the portfolio creator

1. Create a Supabase project at [supabase.com/dashboard](https://supabase.com/dashboard). Keep its database password private.
2. In the new project's **SQL Editor**, paste and run [`supabase-schema.sql`](./supabase-schema.sql). It creates the portfolio table and owner/public row-level security policies.
3. In **Project Settings → API Keys** (or **Connect**), copy the **Project URL** and the **publishable key** (or legacy `anon` key). Put those values in [`supabase-config.js`](./supabase-config.js). This key is intentionally public in a browser app; **never** use a `service_role` or secret key here.
4. In **Authentication → URL Configuration**, set the Site URL to your Vercel production URL and allow the exact production `/studio.html` URL plus `http://localhost:8000/studio.html` for local tests. Keep email confirmation enabled.
5. Test signup and confirmation locally using the preview command below, then deploy. In Vercel, set **Root Directory** to the folder containing `index.html`, use **Other**, leave the build command empty, and set output to `.`. No build/install command is needed. A project may require an SMTP provider for reliable production confirmation email; configure it in Supabase Auth rather than exposing SMTP credentials in this repository.

The studio stores creator profile and project details in your Supabase project's `portfolios` table. Draft rows are visible only to their signed-in owner. Published pages are public, so users must only add information they consent to share. Supabase Auth stores credentials; this site never sees or stores users' passwords itself. The database RLS policies are essential—do not disable RLS or add permissive policies.

The supplied static app is a functional MVP, not a fully operated commercial SaaS: it has no billing, custom domains, uploaded images, moderation, analytics, or service-level guarantees. Review privacy, terms, support, backups, and your Supabase region/retention settings before inviting real users.

After assigning a domain, update the Open Graph image URL in `index.html` to use that domain if you want link previews to show the portrait.

## Privacy and deployment safety

This is a static public website: anything included in its HTML, CSS, JavaScript, or assets can be viewed and downloaded by visitors. Only publish information and images you are comfortable making public. The contact form opens the visitor's email application and does not send or store submissions on this site.

The personal portfolio works without a database; the creator studio requires the Supabase project configured above. Never put passwords, service-role keys, private certificates, or `.env` files in this folder; browser-side code and Vercel static assets cannot keep secrets private. The Supabase publishable/anon key in `supabase-config.js` is designed to be public and is safe only when RLS is enabled and correctly configured. `.gitignore` excludes common local secret and Vercel development files to reduce accidental uploads, but does not replace checking the files selected for deployment. If a secret credential was ever committed or deployed, revoke and rotate it.
