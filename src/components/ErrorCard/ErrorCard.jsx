/**
 * Beautiful glassmorphism error card shown when validation fails.
 */
import { FaExclamationTriangle } from 'react-icons/fa'
import './ErrorCard.css'

const ErrorCard = ({ title = 'Unable to generate QR code', errors = {} }) => {
  const errorList = Object.values(errors).filter(Boolean)

  if (errorList.length === 0) return null

  return (
    <div className="error-card" role="alert" aria-live="assertive">
      <div className="error-card__icon" aria-hidden="true">
        <FaExclamationTriangle />
      </div>
      <div className="error-card__content">
        <h4 className="error-card__title">{title}</h4>
        <ul className="error-card__list">
          {errorList.map((message, index) => (
            <li key={`${message}-${index}`}>{message}</li>
          ))}
        </ul>
      </div>
    </div>
  )
}

export default ErrorCard