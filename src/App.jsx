/**
 * Root application component.
 * Wires up the lazy-loaded Home page, theme persistence,
 * and the global toast provider.
 */
import { Suspense, lazy, useEffect } from 'react'
import { Toaster } from 'react-hot-toast'
import Header from './components/Header/Header'
import Footer from './components/Footer/Footer'
import Loader from './components/Loader/Loader'
import { useTheme } from './hooks/useTheme'

// Lazy-load the Home page for a faster initial paint
const Home = lazy(() => import('./pages/Home/Home'))

const App = () => {
  const { theme, toggleTheme } = useTheme()

  // Sync theme attribute on <html> for CSS variable switching
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
  }, [theme])

  const toastStyle = {
    background: theme === 'dark' ? 'rgba(30, 41, 59, 0.92)' : 'rgba(255, 255, 255, 0.92)',
    color: theme === 'dark' ? '#f1f5f9' : '#1e293b',
    borderRadius: '12px',
    border: '1px solid rgba(148, 163, 184, 0.25)',
    boxShadow: '0 8px 30px rgba(0, 0, 0, 0.12)',
    backdropFilter: 'blur(12px)',
    fontSize: '0.9rem',
    fontWeight: 500,
    maxWidth: '380px',
  }

  return (
    <div className="app">
      <Header theme={theme} onToggleTheme={toggleTheme} />

      <main className="app__main">
        <Suspense
          fallback={
            <div className="app__loader">
              <Loader size="lg" label="Loading QR Studio…" />
            </div>
          }
        >
          <Home />
        </Suspense>
      </main>

      <Footer />

      <Toaster
        position="bottom-right"
        toastOptions={{
          style: toastStyle,
          success: { iconTheme: { primary: '#22c55e', secondary: '#fff' } },
          error: { iconTheme: { primary: '#ef4444', secondary: '#fff' } },
          duration: 3000,
        }}
      />
    </div>
  )
}

export default App