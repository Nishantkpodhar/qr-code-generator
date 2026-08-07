/* eslint-disable react-refresh/only-export-components */
/**
 * Standalone shell entry for the Generator microapp (module federation).
 * Lets the remote run independently for isolated development/deployment.
 */
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Provider } from 'react-redux'
import { Toaster } from 'react-hot-toast'
import { store } from '../redux/store/index.js'
import QRCodeGenerator from '../components/QRCodeGenerator/QRCodeGenerator.jsx'
import { useQrGenerator } from '../hooks/useQrGenerator.js'
import '../styles/globals.css'

const Shell = () => {
  const generator = useQrGenerator()
  return (
    <div className="shell-app">
      <QRCodeGenerator generator={generator} onGenerate={() => {}} />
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