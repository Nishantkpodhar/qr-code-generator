/**
 * Glassmorphism header with logo and theme toggle.
 */
import { APP_NAME } from '../../constants/app.constants'
import ThemeToggle from '../ThemeToggle/ThemeToggle'
import './Header.css'
import { FaQrcode } from 'react-icons/fa'

const Header = ({ theme, onToggleTheme }) => (
  <header className="header" role="banner">
    <div className="header__inner">
      <a href="#top" className="header__brand" aria-label={`${APP_NAME} — home`}>
        <span className="header__logo" aria-hidden="true">
          <FaQrcode />
        </span>
        <span className="header__name">{APP_NAME}</span>
      </a>

      <nav className="header__nav" aria-label="Main navigation">
        <a href="#generator" className="header__link">Generator</a>
        <a href="#features" className="header__link">Features</a>
        <a href="#how-it-works" className="header__link">How it works</a>
      </nav>

      <ThemeToggle theme={theme} onToggle={onToggleTheme} />
    </div>
  </header>
)

export default Header