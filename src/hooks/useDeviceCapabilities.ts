import { useEffect, useState } from 'react'

export interface DeviceCapabilities {
  isTouch: boolean
  isMobileViewport: boolean
  isLowPower: boolean
  supportsWebGL: boolean
}

function detectWebGL(): boolean {
  if (typeof document === 'undefined') return false
  try {
    const canvas = document.createElement('canvas')
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext('webgl2') ||
          canvas.getContext('webgl') ||
          canvas.getContext('experimental-webgl'))
    )
  } catch {
    return false
  }
}

export function useDeviceCapabilities(): DeviceCapabilities {
  const [caps, setCaps] = useState<DeviceCapabilities>(() => {
    if (typeof window === 'undefined') {
      return {
        isTouch: false,
        isMobileViewport: false,
        isLowPower: false,
        supportsWebGL: true,
      }
    }

    const isTouch =
      window.matchMedia?.('(pointer: coarse)').matches ||
      'ontouchstart' in window ||
      navigator.maxTouchPoints > 0
    const isMobileViewport = window.innerWidth < 768
    const cores = navigator.hardwareConcurrency || 4
    const mem = (navigator as Navigator & { deviceMemory?: number }).deviceMemory
    const isLowPower = cores <= 4 || (typeof mem === 'number' && mem <= 4)

    return {
      isTouch,
      isMobileViewport,
      isLowPower,
      supportsWebGL: detectWebGL(),
    }
  })

  useEffect(() => {
    const onResize = () => {
      const isTouch =
        window.matchMedia?.('(pointer: coarse)').matches ||
        'ontouchstart' in window ||
        navigator.maxTouchPoints > 0
      const isMobileViewport = window.innerWidth < 768
      setCaps((prev) =>
        prev.isTouch === isTouch && prev.isMobileViewport === isMobileViewport
          ? prev
          : { ...prev, isTouch, isMobileViewport }
      )
    }

    window.addEventListener('resize', onResize, { passive: true })
    return () => window.removeEventListener('resize', onResize)
  }, [])

  return caps
}

