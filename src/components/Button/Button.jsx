/**
 * Reusable animated button with multiple variants and a loading state.
 */
import Loader from '../Loader/Loader'
import './Button.css'

const Button = ({
  children,
  onClick,
  variant = 'primary',
  size = 'md',
  type = 'button',
  disabled = false,
  loading = false,
  icon: Icon,
  fullWidth = false,
  className = '',
  'aria-label': ariaLabel,
  ...rest
}) => {
  const classes = [
    'btn',
    `btn--${variant}`,
    `btn--${size}`,
    fullWidth ? 'btn--full' : '',
    className,
  ].filter(Boolean).join(' ')

  return (
    <button
      type={type}
      className={classes}
      onClick={onClick}
      disabled={disabled || loading}
      aria-label={ariaLabel}
      aria-busy={loading}
      {...rest}
    >
      {loading ? (
        <>
          <Loader size="sm" />
          <span>Generating…</span>
        </>
      ) : (
        <>
          {Icon && <Icon className="btn__icon" aria-hidden="true" />}
          <span>{children}</span>
        </>
      )}
    </button>
  )
}

export default Button