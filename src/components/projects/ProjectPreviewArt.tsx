import { Bot, Cpu, Globe, ShieldCheck, Sparkles, Store, Terminal, Users } from 'lucide-react'
import type { ProjectItem } from '../../types/portfolio'

const THEME_ACCENTS: Record<ProjectItem['previewTheme'], string> = {
  cyan: 'from-sky-500/25 via-cyan-500/10 to-slate-950/95 border-sky-400/30',
  violet: 'from-violet-500/25 via-indigo-500/10 to-slate-950/95 border-violet-400/30',
  emerald: 'from-emerald-500/25 via-teal-500/10 to-slate-950/95 border-emerald-400/30',
  amber: 'from-amber-500/25 via-orange-500/10 to-slate-950/95 border-amber-400/30',
  rose: 'from-rose-500/25 via-pink-500/10 to-slate-950/95 border-rose-400/30',
  slate: 'from-slate-500/25 via-slate-700/15 to-slate-950/95 border-slate-400/30',
}

function BespokeBody({ project }: { project: ProjectItem }) {
  switch (project.slug) {
    case 'genzn':
      return (
        <div className="grid grid-cols-12 gap-2.5 h-full">
          <div className="hidden sm:flex sm:col-span-4 flex-col justify-between rounded-xl border border-white/10 bg-slate-950/70 p-2.5">
            <div className="flex items-center gap-1.5 text-[10px] font-mono text-sky-300">
              <ShieldCheck className="h-3.5 w-3.5" />
              <span>RLS · 11 Tables</span>
            </div>
            <div className="space-y-1.5 font-mono text-[9.5px] text-slate-300">
              <div className="rounded-md bg-sky-500/20 border border-sky-400/30 px-2 py-1 text-sky-200">
                Admin Portal
              </div>
              <div className="rounded-md bg-white/5 px-2 py-1">Teacher Portal</div>
              <div className="rounded-md bg-white/5 px-2 py-1">Student Portal</div>
            </div>
          </div>
          <div className="col-span-12 sm:col-span-8 flex flex-col justify-between rounded-xl border border-white/10 bg-slate-950/75 p-3">
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-[10px] text-sky-300 truncate">
                tenant: /t/&lt;INSTITUTE_CODE&gt;
              </span>
              <span className="rounded-md border border-emerald-400/30 bg-emerald-500/15 px-2 py-0.5 font-mono text-[9px] text-emerald-300">
                Java 17 + Supabase
              </span>
            </div>
            <div className="grid grid-cols-3 gap-1.5">
              {project.accentMetrics?.map((m) => (
                <div
                  key={m.label}
                  className="rounded-lg border border-white/10 bg-white/[0.04] p-1.5 text-center"
                >
                  <p className="font-mono text-[8.5px] uppercase text-slate-400">{m.label}</p>
                  <p className="mt-0.5 font-mono text-[11px] font-semibold text-white">
                    {m.value}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )

    case 'fi':
      return (
        <div className="grid grid-cols-12 gap-2.5 h-full">
          <div className="hidden sm:flex sm:col-span-4 flex-col justify-between rounded-xl border border-white/10 bg-slate-950/70 p-2.5">
            <div className="flex items-center gap-1.5 text-[10px] font-mono text-violet-300">
              <Sparkles className="h-3.5 w-3.5" />
              <span>AI Quota Engine</span>
            </div>
            <div className="space-y-1.5">
              <div className="h-2 w-full overflow-hidden rounded-full bg-white/10">
                <div className="h-full w-3/4 rounded-full bg-gradient-to-r from-violet-400 to-sky-400" />
              </div>
              <p className="font-mono text-[9px] text-slate-400">
                /api/ai/chat · Prisma
              </p>
            </div>
          </div>
          <div className="col-span-12 sm:col-span-8 flex flex-col justify-between rounded-xl border border-white/10 bg-slate-950/75 p-3">
            <div className="flex items-center justify-between gap-2">
              <p className="font-display text-sm font-bold text-white truncate">
                FI Learning &amp; AI Console
              </p>
              <span className="rounded-md border border-violet-400/30 bg-violet-500/15 px-2 py-0.5 font-mono text-[9px] text-violet-200">
                Next.js 15 · INR
              </span>
            </div>
            <div className="grid grid-cols-3 gap-1.5">
              {project.accentMetrics?.map((m) => (
                <div
                  key={m.label}
                  className="rounded-lg border border-white/10 bg-white/[0.04] p-1.5 text-center"
                >
                  <p className="font-mono text-[8.5px] uppercase text-slate-400">{m.label}</p>
                  <p className="mt-0.5 font-mono text-[11px] font-semibold text-white">
                    {m.value}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )

    case 'hireflow':
      return (
        <div className="grid grid-cols-12 gap-2.5 h-full">
          <div className="hidden sm:flex sm:col-span-4 flex-col justify-between rounded-xl border border-white/10 bg-slate-950/70 p-2.5">
            <div className="flex items-center gap-1.5 text-[10px] font-mono text-emerald-300">
              <Users className="h-3.5 w-3.5" />
              <span>Match Scoring</span>
            </div>
            <div className="space-y-1 font-mono text-[9px] text-slate-300">
              <div className="flex justify-between"><span>Skills</span><span className="text-emerald-300">70%</span></div>
              <div className="flex justify-between"><span>Role</span><span className="text-sky-300">20%</span></div>
              <div className="flex justify-between"><span>Location</span><span className="text-violet-300">10%</span></div>
            </div>
          </div>
          <div className="col-span-12 sm:col-span-8 flex flex-col justify-between rounded-xl border border-white/10 bg-slate-950/75 p-3">
            <div className="flex items-center justify-between gap-2">
              <p className="font-display text-sm font-bold text-white">
                Recruitment Workspace
              </p>
              <span className="rounded-md border border-emerald-400/30 bg-emerald-500/15 px-2 py-0.5 font-mono text-[9px] text-emerald-200">
                7 Routes · Vite
              </span>
            </div>
            <div className="grid grid-cols-3 gap-1.5">
              {project.accentMetrics?.map((m) => (
                <div
                  key={m.label}
                  className="rounded-lg border border-white/10 bg-white/[0.04] p-1.5 text-center"
                >
                  <p className="font-mono text-[8.5px] uppercase text-slate-400">{m.label}</p>
                  <p className="mt-0.5 font-mono text-[11px] font-semibold text-white">
                    {m.value}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )

    case 'dude':
      return (
        <div className="flex h-full flex-col justify-between rounded-xl border border-white/10 bg-slate-950/75 p-3">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 font-mono text-[10px] text-amber-300">
              <Bot className="h-3.5 w-3.5" />
              BEN → Dude Assistant Concept
            </span>
            <span className="font-mono text-[9px] text-slate-400">Voice · Tools</span>
          </div>
          <div className="flex items-center justify-center gap-1.5 py-2">
            {[16, 28, 40, 22, 46, 30, 18, 36, 24, 14].map((h, i) => (
              <span
                key={i}
                style={{ height: `${h}px` }}
                className="w-1.5 rounded-full bg-gradient-to-t from-amber-500 to-sky-400 opacity-85"
              />
            ))}
          </div>
          <div className="flex items-center justify-between font-mono text-[9.5px] text-slate-300">
            <span>Context Boundaries</span>
            <span className="text-amber-300">Local-First Exploration</span>
          </div>
        </div>
      )

    case 'shiv-sagar-furniture':
      return (
        <div className="flex h-full flex-col justify-between rounded-xl border border-white/10 bg-slate-950/75 p-3">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 font-mono text-[10px] text-rose-300">
              <Store className="h-3.5 w-3.5" />
              Digital Showroom Blueprint
            </span>
            <span className="font-mono text-[9px] text-slate-300">10:30 AM – 8:30 PM</span>
          </div>
          <div className="grid grid-cols-3 gap-2">
            {['Catalog UI', 'WhatsApp Flow', 'Store Info'].map((item) => (
              <div
                key={item}
                className="rounded-lg border border-white/10 bg-white/[0.04] p-2 text-center font-mono text-[9.5px] text-slate-200"
              >
                {item}
              </div>
            ))}
          </div>
          <p className="font-mono text-[9.5px] text-slate-400">
            Operations &amp; Customer Enquiry Digitalization
          </p>
        </div>
      )

    case 'cyberguard':
      return (
        <div className="flex h-full flex-col justify-between rounded-xl border border-white/10 bg-slate-950/75 p-3">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 font-mono text-[10px] text-slate-200">
              <Cpu className="h-3.5 w-3.5 text-sky-400" />
              Java Swing Security GUI
            </span>
            <span className="font-mono text-[9px] text-slate-400">Desktop Concept</span>
          </div>
          <div className="space-y-1.5 font-mono text-[10px] text-slate-300">
            <div className="rounded-md border border-white/10 bg-white/[0.03] px-2.5 py-1.5">
              javax.swing · Event-Driven Utility Panels
            </div>
            <div className="rounded-md border border-white/10 bg-white/[0.03] px-2.5 py-1.5 text-slate-400">
              Local Project · Not Published on GitHub
            </div>
          </div>
        </div>
      )

    case 'fixur':
      return (
        <div className="flex h-full flex-col justify-between rounded-xl border border-white/10 bg-slate-950/75 p-3">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 font-mono text-[10px] text-amber-300">
              <Globe className="h-3.5 w-3.5" />
              India-First Ecosystem Concept
            </span>
            <span className="font-mono text-[9px] text-slate-400">Strategy</span>
          </div>
          <div className="flex items-center justify-between gap-2 text-center font-mono text-[9.5px] text-slate-200">
            <span className="flex-1 rounded-lg border border-white/10 bg-white/[0.04] py-2">
              Makers
            </span>
            <span className="text-amber-400">→</span>
            <span className="flex-1 rounded-lg border border-amber-400/30 bg-amber-500/10 py-2 text-amber-200">
              Fixur
            </span>
            <span className="text-amber-400">→</span>
            <span className="flex-1 rounded-lg border border-white/10 bg-white/[0.04] py-2">
              Dealers
            </span>
          </div>
          <p className="font-mono text-[9.5px] text-slate-400">
            Furniture Dealer &amp; Manufacturing Network Planning
          </p>
        </div>
      )

    default:
      return (
        <div className="flex h-full flex-col justify-between rounded-xl border border-white/10 bg-slate-950/75 p-3">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 font-mono text-[10px] text-sky-300">
              <Terminal className="h-3.5 w-3.5" />
              Kris05C/Ai-eng
            </span>
            <span className="font-mono text-[9px] text-slate-400">Initialized Repo</span>
          </div>
          <div className="rounded-lg border border-white/10 bg-black/40 p-2.5 font-mono text-[10px] text-slate-300">
            <span className="text-sky-400">$</span> git status — empty roadmap space ready
            for Python &amp; AI modules
          </div>
        </div>
      )
  }
}

export function ProjectPreviewArt({ project }: { project: ProjectItem }) {
  return (
    <div
      className={`relative min-h-[11.5rem] sm:h-52 w-full overflow-hidden rounded-2xl border bg-gradient-to-br p-3.5 sm:p-4 ${
        THEME_ACCENTS[project.previewTheme]
      }`}
    >
      {/* Top window bar */}
      <div className="flex items-center justify-between gap-2">
        <div className="flex shrink-0 items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-rose-400/80" />
          <span className="h-2 w-2 rounded-full bg-amber-400/80" />
          <span className="h-2 w-2 rounded-full bg-emerald-400/80" />
        </div>
        <span className="truncate max-w-[205px] sm:max-w-none rounded-full border border-white/10 bg-slate-950/70 px-2.5 py-0.5 font-mono text-[9.5px] uppercase tracking-wider text-slate-300 backdrop-blur-md">
          {project.previewLabel}
        </span>
      </div>

      <div className="mt-3.5 sm:mt-4 h-[7.75rem] sm:h-32">
        <BespokeBody project={project} />
      </div>
    </div>
  )
}
