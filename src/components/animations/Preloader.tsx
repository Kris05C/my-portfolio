import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowUpRight } from 'lucide-react'
import { useReducedMotion } from '../../hooks/useReducedMotion'

interface PreloaderProps {
  onDone?: () => void
}

export function Preloader({ onDone }: PreloaderProps) {
  const reduced = useReducedMotion()
  const [visible, setVisible] = useState(() => !reduced)

  useEffect(() => {
    if (reduced) {
      setVisible(false)
      onDone?.()
      return
    }
    const timer = window.setTimeout(() => {
      setVisible(false)
      onDone?.()
    }, 950)
    return () => window.clearTimeout(timer)
  }, [reduced, onDone])

  const skip = () => {
    setVisible(false)
    onDone?.()
  }

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -16 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#06080f] text-slate-50 px-6"
          role="dialog"
          aria-label="Loading portfolio"
        >
          <div className="relative flex flex-col items-center gap-6">
            <motion.div
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="relative flex h-20 w-20 items-center justify-center rounded-2xl border border-sky-400/30 bg-slate-900/70 shadow-[0_0_50px_rgba(56,189,248,0.18)]"
            >
              <span className="font-display text-3xl font-bold tracking-tight text-white">
                KC<span className="text-sky-400">.</span>
              </span>
              <span className="absolute inset-0 rounded-2xl border border-sky-400/30 animate-pulse-ring" />
            </motion.div>

            <div className="w-56 overflow-hidden rounded-full bg-slate-800/80 h-1">
              <motion.div
                initial={{ x: '-100%' }}
                animate={{ x: '0%' }}
                transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
                className="h-full w-full bg-gradient-to-r from-sky-400 via-blue-500 to-violet-500"
              />
            </div>

            <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-slate-400">
              INITIALIZING / KRISHNA.DEV
            </p>

            <button
              type="button"
              onClick={skip}
              className="inline-flex items-center gap-1.5 rounded-full border border-slate-700/80 bg-slate-900/70 px-3.5 py-1.5 text-xs font-medium text-slate-300 transition hover:border-sky-400/60 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
            >
              Skip intro <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
