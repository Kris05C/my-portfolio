import { useState } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { Preloader } from './components/animations/Preloader'
import { CursorSpotlight } from './components/animations/CursorSpotlight'
import { ErrorBoundary } from './components/common/ErrorBoundary'
import { Footer } from './components/common/Footer'
import { ToastProvider } from './components/common/Toast'
import { Navbar } from './components/navigation/Navbar'
import { ScrollProgressBar } from './components/navigation/ScrollProgressBar'
import { useLenisGsap } from './hooks/useLenisGsap'
import { useReducedMotion } from './hooks/useReducedMotion'
import { useTheme } from './hooks/useTheme'
import { HomePage } from './pages/HomePage'
import { NotFoundPage } from './pages/NotFoundPage'
import { ProjectDetailPage } from './pages/ProjectDetailPage'
import { ResumePage } from './pages/ResumePage'

export function App() {
  const { theme, toggleTheme } = useTheme()
  const reduced = useReducedMotion()
  const [activeSection, setActiveSection] = useState('home')

  useLenisGsap(!reduced)

  return (
    <ErrorBoundary>
      <ToastProvider>
        <BrowserRouter>
          <div className="relative min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)] selection:bg-sky-500/30 selection:text-sky-200">
            <a
              href="#main-content"
              className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[120] focus:rounded-xl focus:bg-sky-500 focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-white"
            >
              Skip to content
            </a>

            <Preloader />
            <CursorSpotlight />
            <ScrollProgressBar />

            <Navbar
              theme={theme}
              onToggleTheme={toggleTheme}
              activeSection={activeSection}
            />

            <Routes>
              <Route
                path="/"
                element={
                  <HomePage
                    theme={theme}
                    onActiveSectionChange={setActiveSection}
                  />
                }
              />
              <Route path="/projects/:slug" element={<ProjectDetailPage />} />
              <Route path="/resume" element={<ResumePage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>

            <Footer />
          </div>
        </BrowserRouter>
      </ToastProvider>
    </ErrorBoundary>
  )
}

export default App
