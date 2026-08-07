/**
 * Animated light/dark theme toggle button.
 */
import { BsSun, BsMoonStars } from 'react-icons/bs'
import './ThemeToggle.css'

const ThemeToggle = ({ theme, onToggle }) => {
  const isDark = theme === 'dark'

  return (
    <button
      type="button"
      className={`theme-toggle${isDark ? ' theme-toggle--dark' : ''}`}
      onClick={onToggle}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      aria-pressed={isDark}
    >
      <span className="theme-toggle__track">
        <span className="theme-toggle__thumb" aria-hidden="true">
          {isDark ? <BsMoonStars /> : <BsSun />}
        </span>
      </span>
    </button>
  )
}

export default ThemeToggle