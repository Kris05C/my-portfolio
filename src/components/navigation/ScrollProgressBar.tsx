import { useEffect, useState } from 'react'
import { ArrowUp } from 'lucide-react'

export function ScrollProgressBar() {
  const [progress, setProgress] = useState(0)
  const [showTop, setShowTop] = useState(false)

  useEffect(() => {
    let raf = 0
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      const pct = max > 0 ? Math.min(100, Math.max(0, (window.scrollY / max) * 100)) : 0
      setProgress(pct)
      setShowTop(window.scrollY > 480)
      raf = 0
    }
    const onScroll = () => {
      if (!raf) raf = window.requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      if (raf) window.cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <>
      <div
        aria-hidden="true"
        className="fixed top-0 left-0 right-0 z-[60] h-[2.5px] bg-transparent no-print"
      >
        <div
          className="h-full bg-gradient-to-r from-sky-400 via-blue-500 to-violet-500 transition-[width] duration-75"
          style={{ width: `${progress}%` }}
        />
      </div>

      {showTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Back to top"
          className="fixed bottom-[max(1rem,env(safe-area-inset-bottom))] left-4 sm:left-6 z-40 inline-flex h-11 w-11 items-center justify-center rounded-full glass-surface text-[var(--text-primary)] shadow-lg transition hover:-translate-y-0.5 hover:border-sky-400/50 no-print"
        >
          <ArrowUp className="h-4 w-4" />
        </button>
      )}
    </>
  )
}
