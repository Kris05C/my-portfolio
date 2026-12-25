import { ArrowLeft } from 'lucide-react'
import { Link } from 'react-router-dom'

export function NotFoundPage() {
  return (
    <main className="mx-auto flex min-h-[76vh] max-w-2xl flex-col items-center justify-center px-4 pt-24 text-center">
      <div className="rounded-2xl border border-sky-400/30 bg-sky-500/10 px-4 py-1.5 font-mono text-xs uppercase tracking-widest text-sky-400">
        404 · Route Not Found
      </div>
      <h1 className="mt-5 font-display text-4xl font-bold text-[var(--text-primary)] sm:text-5xl">
        Page outside the grid.
      </h1>
      <p className="mt-3 text-sm sm:text-base text-[var(--text-secondary)]">
        The route you requested does not exist on Krishna Chaurasiya&apos;s portfolio.
      </p>
      <Link
        to="/"
        className="mt-7 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:brightness-110"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Home
      </Link>
    </main>
  )
}
