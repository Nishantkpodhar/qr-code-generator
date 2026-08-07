import { useEffect } from 'react'
import { useSelector } from 'react-redux'
import Header from './components/Header/Header.jsx'
import Footer from './components/Footer/Footer.jsx'
import Home from './pages/Home/Home.jsx'

/** App root — applies the Redux theme to <html>, renders shell + landing page. */
export default function App() {
  const mode = useSelector((s) => s.theme.mode)

  useEffect(() => {
    document.documentElement.dataset.theme = mode
  }, [mode])

  return (
    <>
      <Header />
      <Home />
      <Footer />
    </>
  )
}
