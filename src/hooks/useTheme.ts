import { useEffect, useState } from 'react'

export type ThemeMode = 'dark' | 'light'

const THEME_STORAGE_KEY = 'kc_portfolio_theme'

export function useTheme() {
  const [theme, setTheme] = useState<ThemeMode>(() => {
    try {
      const saved = localStorage.getItem(THEME_STORAGE_KEY)
      if (saved === 'light' || saved === 'dark') return saved
    } catch {
      // Ignore storage errors
    }
    return 'dark'
  })

  useEffect(() => {
    const root = document.documentElement
    const themeMeta = document.querySelector('meta[name="theme-color"]')

    if (theme === 'dark') {
      root.classList.add('dark')
      root.style.colorScheme = 'dark'
      if (themeMeta) themeMeta.setAttribute('content', '#05070e')
    } else {
      root.classList.remove('dark')
      root.style.colorScheme = 'light'
      if (themeMeta) themeMeta.setAttribute('content', '#f6f8fc')
    }
    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme)
    } catch {
      // Ignore storage errors
    }
  }, [theme])

  const toggleTheme = () => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))

  return { theme, setTheme, toggleTheme }
}
