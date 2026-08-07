/**
 * Glassmorphism header with logo and Redux-driven theme toggle.
 * All copy sourced from content/app.json.
 */
import { FaQrcode } from 'react-icons/fa'
import { useDispatch, useSelector } from 'react-redux'
import { SITE } from '../../constants/messages'
import { toggleTheme } from '../../redux/themeSlice'
import ThemeToggle from '../ThemeToggle/ThemeToggle'
import './Header.css'

const Header = () => {
  const mode = useSelector((s) => s.theme.mode)
  const dispatch = useDispatch()
  const name = SITE.name ?? 'QRify'

  return (
    <header className="header" role="banner">
      <div className="header__inner">
        <a href="#top" className="header__brand" aria-label={`${name} — home`}>
          <span className="header__logo" aria-hidden="true">
            <FaQrcode />
          </span>
          <span className="header__name">{name}</span>
        </a>

        <nav className="header__nav" aria-label="Main navigation">
          <a href="#generator" className="header__link">Generator</a>
          <a href="#features" className="header__link">Features</a>
          <a href="#how-it-works" className="header__link">How it works</a>
        </nav>

        <ThemeToggle theme={mode} onToggle={() => dispatch(toggleTheme())} />
      </div>
    </header>
  )
}

export default Header