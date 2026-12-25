import type { ProjectItem } from '../../types/portfolio'

const THEME_ACCENTS: Record<ProjectItem['previewTheme'], string> = {
  cyan: 'from-sky-500/25 via-cyan-500/10 to-slate-900/90 border-sky-400/25',
  violet: 'from-violet-500/25 via-indigo-500/10 to-slate-900/90 border-violet-400/25',
  emerald: 'from-emerald-500/25 via-teal-500/10 to-slate-900/90 border-emerald-400/25',
  amber: 'from-amber-500/25 via-orange-500/10 to-slate-900/90 border-amber-400/25',
  rose: 'from-rose-500/25 via-pink-500/10 to-slate-900/90 border-rose-400/25',
  slate: 'from-slate-500/25 via-slate-700/15 to-slate-900/90 border-slate-400/25',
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
        <span className="truncate max-w-[205px] sm:max-w-none rounded-full border border-white/10 bg-slate-950/60 px-2.5 py-0.5 font-mono text-[9.5px] uppercase tracking-wider text-slate-300 backdrop-blur-md">
          {project.previewLabel}
        </span>
      </div>

      {/* Illustrative 3D-layered UI architecture mockup */}
      <div className="mt-3.5 sm:mt-4 grid min-h-[7.75rem] sm:h-32 grid-cols-12 gap-2.5">
        <div className="hidden sm:flex sm:col-span-4 flex-col justify-between rounded-xl border border-white/10 bg-slate-950/65 p-2.5">
          <div className="space-y-1.5">
            <div className="h-2 w-12 rounded bg-white/25" />
            <div className="h-1.5 w-16 rounded bg-white/10" />
          </div>
          <div className="space-y-1.5">
            <div className="h-4 rounded-md border border-white/10 bg-white/5" />
            <div className="h-4 rounded-md border border-sky-400/25 bg-sky-400/10" />
            <div className="h-4 rounded-md border border-white/10 bg-white/5" />
          </div>
        </div>

        <div className="col-span-12 sm:col-span-8 flex flex-col justify-between gap-2.5 rounded-xl border border-white/10 bg-slate-950/70 p-3">
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <p className="font-mono text-[10px] uppercase tracking-widest text-sky-300">
                {project.code} // {project.kind === 'repository' ? 'GITHUB REPO' : 'CONCEPT'}
              </p>
              <p className="mt-0.5 truncate font-display text-sm font-bold text-white">
                {project.title}
              </p>
            </div>
            <span className="shrink-0 rounded-lg border border-white/15 bg-white/5 px-2 py-0.5 font-mono text-[10px] text-slate-200">
              {project.technologies[0]}
            </span>
          </div>

          {project.accentMetrics ? (
            <div className="grid grid-cols-3 gap-1.5 sm:gap-2">
              {project.accentMetrics.map((m) => (
                <div
                  key={m.label}
                  className="rounded-lg border border-white/10 bg-white/[0.03] p-1.5 text-center"
                >
                  <p className="truncate font-mono text-[8.5px] uppercase text-slate-400">
                    {m.label}
                  </p>
                  <p className="mt-0.5 truncate font-mono text-[10.5px] sm:text-[11px] font-semibold text-white">
                    {m.value}
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <div className="space-y-1.5">
              <div className="h-2.5 w-3/4 rounded bg-white/15" />
              <div className="h-2.5 w-1/2 rounded bg-white/10" />
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
