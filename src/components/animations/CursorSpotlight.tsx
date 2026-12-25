import { useEffect, useState } from 'react'
import { useReducedMotion } from '../../hooks/useReducedMotion'

export function CursorSpotlight() {
  const reduced = useReducedMotion()
  const [pos, setPos] = useState({ x: -500, y: -500, visible: false })

  useEffect(() => {
    if (reduced) return
    if (
      typeof window === 'undefined' ||
      !window.matchMedia('(hover: hover) and (pointer: fine)').matches
    ) {
      return
    }

    let raf = 0
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return
      if (raf) return
      raf = window.requestAnimationFrame(() => {
        setPos({ x: e.clientX, y: e.clientY, visible: true })
        raf = 0
      })
    }
    const onLeave = () => setPos((prev) => ({ ...prev, visible: false }))

    window.addEventListener('pointermove', onMove, { passive: true })
    document.documentElement.addEventListener('pointerleave', onLeave)
    return () => {
      window.removeEventListener('pointermove', onMove)
      document.documentElement.removeEventListener('pointerleave', onLeave)
      if (raf) window.cancelAnimationFrame(raf)
    }
  }, [reduced])

  if (reduced || !pos.visible) return null

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-30 transition-opacity duration-300"
      style={{
        background: `radial-gradient(480px circle at ${pos.x}px ${pos.y}px, rgba(56, 189, 248, 0.075), rgba(139, 92, 246, 0.03) 40%, transparent 72%)`,
      }}
    />
  )
}
