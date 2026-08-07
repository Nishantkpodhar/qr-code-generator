/**
 * Animated loading spinner.
 * Supports multiple sizes and can overlay a container.
 */
import './Loader.css'

const Loader = ({ size = 'md', label = 'Loading…' }) => (
  <div className={`loader loader--${size}`} role="status" aria-label={label}>
    <div className="loader__spinner" aria-hidden="true">
      <span />
      <span />
      <span />
      <span />
    </div>
    {size !== 'sm' && <span className="loader__label">{label}</span>}
  </div>
)

export default Loader