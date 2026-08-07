/**
 * Reusable form input with support for text, email, tel, password,
 * select, checkbox, and textarea types. Displays validation errors.
 */
import { useId } from 'react'
import './Input.css'

const Input = ({
  label,
  type = 'text',
  value,
  onChange,
  placeholder,
  error,
  required = false,
  multiline = false,
  options,
  step,
  hint,
  autoComplete,
  'aria-label': ariaLabel,
}) => {
  const id = useId()
  const errorId = `${id}-error`
  const hintId = `${id}-hint`
  const describedBy = [error ? errorId : null, hint ? hintId : null].filter(Boolean).join(' ') || undefined

  const containerClass = [
    'form-field',
    error ? 'form-field--error' : '',
  ].filter(Boolean).join(' ')

  const inputProps = {
    id,
    type,
    value,
    onChange,
    placeholder,
    required,
    step,
    autoComplete,
    'aria-label': ariaLabel ?? label,
    'aria-invalid': error ? true : undefined,
    'aria-describedby': describedBy,
  }

  let control
  if (type === 'select') {
    control = (
      <select className="form-input form-input--select" {...inputProps}>
        {options?.map((opt) => (
          <option key={opt} value={opt}>
            {opt}
          </option>
        ))}
      </select>
    )
  } else if (type === 'checkbox') {
    control = (
      <input className="form-checkbox" type="checkbox" checked={!!value} onChange={onChange} id={id} />
    )
  } else if (multiline) {
    control = <textarea className="form-input form-input--textarea" rows={4} {...inputProps} />
  } else {
    control = <input className="form-input" {...inputProps} />
  }

  return (
    <div className={containerClass}>
      <label className={`form-label ${type === 'checkbox' ? 'form-label--checkbox' : ''}`} htmlFor={id}>
        {label}
        {required && type !== 'checkbox' && <span className="form-label__required" aria-hidden="true">*</span>}
        {type === 'checkbox' && control}
        {type !== 'checkbox' && !multiline && control}
        {type === 'checkbox' && <span className="form-checkbox__box" aria-hidden="true" />}
      </label>
      {multiline && control}
      {error && (
        <p className="form-field__error" id={errorId} role="alert">
          {error}
        </p>
      )}
      {hint && !error && (
        <p className="form-field__hint" id={hintId}>
          {hint}
        </p>
      )}
    </div>
  )
}

export default Input