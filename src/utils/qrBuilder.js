/**
 * Builds the QR payload string from raw form values,
 * applying type-specific validation.
 * Message copy is loaded from content/app.json.
 */
import { getQrTypeById } from '../constants/qrTypes'
import { MSG } from '../constants/messages'
import { isValidUrl, isValidEmail, isValidPhone, isValidCoordinate, isNotEmpty } from './validators'

/** Maps a field type to its validator. */
const fieldValidators = {
  url: (v) => isValidUrl(v),
  email: (v) => isValidEmail(v),
  tel: (v) => isValidPhone(v),
  text: (v) => isNotEmpty(v),
  password: (v) => isNotEmpty(v),
}

/**
 * Validate all fields for a given QR type.
 * @returns {{ valid: boolean, errors: object }} — errors keyed by field key
 */
export const validateQrFields = (typeId, values) => {
  const type = getQrTypeById(typeId)
  const errors = {}

  // Dynamic detail fields (key-value rows)
  if (type.dynamic) {
    const rows = Array.isArray(values.details) ? values.details : []
    const filled = rows.filter((r) => r && (String(r.key ?? '').trim() || String(r.value ?? '').trim()))
    if (filled.length === 0) {
      errors.details = MSG.detailsEmpty
    }
    return { valid: Object.keys(errors).length === 0, errors }
  }

  type.fields.forEach((field) => {
    const value = String(values[field.key] ?? '')

    if (field.type === 'checkbox') return // checkboxes are optional by design

    // Special coordinate validation
    if (field.key === 'lat' || field.key === 'lng') {
      const err = isValidCoordinate(value, field.key)
      if (err) errors[field.key] = err
      return
    }

    // Required check
    if (field.required && !value.trim()) {
      errors[field.key] = MSG.required.replace('{field}', field.label)
      return
    }

    // Type-specific validation
    const validator = fieldValidators[field.type]
    if (validator && value.trim()) {
      const err = validator(value)
      if (err) errors[field.key] = err
    }
  })

  return { valid: Object.keys(errors).length === 0, errors }
}

/**
 * Build the final QR payload from validated values.
 */
export const buildQrPayload = (typeId, values) => {
  const type = getQrTypeById(typeId)
  const payload = type.build(values)

  // Don't return raw WiFi passwords in exposure-prone strings — handled by type.build
  return payload
}

/**
 * Create a sanitized label for history items.
 */
export const createQrLabel = (typeId, values) => {
  const type = getQrTypeById(typeId)

  switch (typeId) {
    case 'url':
      return values.url.replace(/^https?:\/\//, '')
    case 'email':
      return values.email
    case 'phone':
    case 'whatsapp':
    case 'sms':
      return type.label
    case 'wifi':
      return `WiFi · ${values.ssid}`
    case 'location':
      return `${values.lat}, ${values.lng}`
    case 'details': {
      const rows = Array.isArray(values.details) ? values.details : []
      const filled = rows.filter((r) => r && String(r.key ?? '').trim() && String(r.value ?? '').trim())
      return filled.length ? `Details · ${filled.length} fields` : 'Details'
    }
    default:
      return (values.text ?? '').slice(0, 32) || type.label
  }
}
