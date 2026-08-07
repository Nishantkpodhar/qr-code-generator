/* eslint-disable react-refresh/only-export-components */
/**
 * Standalone shell entry for the History microapp (module federation).
 * Lets the remote run independently for isolated development/deployment.
 */
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Provider } from 'react-redux'
import { Toaster } from 'react-hot-toast'
import { store } from '../redux/store/index.js'
import HistorySidebar from '../components/HistorySidebar/HistorySidebar.jsx'
import { useHistory } from '../hooks/useHistory.js'
import '../styles/globals.css'

const Shell = () => {
  const { history, favorites, removeFromHistory, clearHistory, toggleFavorite } = useHistory()

  return (
    <div className="shell-app">
      <HistorySidebar
        history={history}
        favorites={favorites}
        onSelect={() => {}}
        onDelete={removeFromHistory}
        onClear={clearHistory}
        onToggleFavorite={toggleFavorite}
      />
    </div>
  )
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provider store={store}>
      <Shell />
      <Toaster position="top-right" toastOptions={{ style: { borderRadius: 12 } }} />
    </Provider>
  </StrictMode>,
)