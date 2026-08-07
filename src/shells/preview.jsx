/* eslint-disable react-refresh/only-export-components */
/**
 * Standalone shell entry for the Preview microapp (module federation).
 * Lets the remote run independently for isolated development/deployment.
 */
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Provider } from 'react-redux'
import { Toaster } from 'react-hot-toast'
import { store } from '../redux/store/index.js'
import QRCodeCard from '../components/QRCodeCard/QRCodeCard.jsx'
import '../styles/globals.css'

const Shell = () => (
  <div className="shell-app">
    <QRCodeCard
      payload="https://example.com"
      label="example.com"
      typeId="url"
      options={{ fgColor: '#10b981', bgColor: '#ffffff', size: 192, margin: 2, level: 'M' }}
      isGenerating={false}
      isFavorite={false}
      onToggleFavorite={() => {}}
    />
  </div>
)

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provider store={store}>
      <Shell />
      <Toaster position="top-right" toastOptions={{ style: { borderRadius: 12 } }} />
    </Provider>
  </StrictMode>,
)