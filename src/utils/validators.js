/**
 * Input validation helpers.
 * Each validator returns either an error string (invalid) or null (valid).
 * All messages are loaded from content/app.json.
 */
import { MSG } from '../constants/messages'

/** Check if a URL is valid. Accepts protocol-less input (auto-prepended later). */
export const isValidUrl = (value) => {
  const input = value.trim()
  if (!input) return MSG.required.replace('{field}', 'URL')

  const withScheme = /^[a-zA-Z][a-zA-Z\d+\-.]*:\/\//.test(input) ? input : `https://${input}`
  try {
    const url = new URL(withScheme)
    if (!['http:', 'https:'].includes(url.protocol)) return MSG.invalidUrl
    if (!url.hostname.includes('.')) return MSG.invalidUrl
    return null
  } catch {
    return MSG.invalidUrl
  }
}

/** Check if an email address is valid. */
export const isValidEmail = (value) => {
  const input = value.trim()
  if (!input) return MSG.required.replace('{field}', 'Email')
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
  return emailRegex.test(input) ? null : MSG.invalidEmail
}

/** Check if a phone number is valid (digits, optional leading +, 7–15 digits). */
export const isValidPhone = (value) => {
  const input = value.trim()
  if (!input) return MSG.required.replace('{field}', 'Phone')
  const digits = input.replace(/\D/g, '')
  return digits.length >= 7 && digits.length <= 15 ? null : MSG.invalidPhone
}

/** Check if a latitude/longitude coordinate is within valid ranges. */
export const isValidCoordinate = (value, type) => {
  const num = Number(value)
  if (value === '' || Number.isNaN(num)) {
    return MSG.required.replace('{field}', type === 'lat' ? 'Latitude' : 'Longitude')
  }
  if (type === 'lat' && (num < -90 || num > 90)) return MSG.invalidLat
  if (type === 'lng' && (num < -180 || num > 180)) return MSG.invalidLng
  return null
}

/** Generic non-empty check. */
export const isNotEmpty = (value) => {
  if (!value.trim()) return MSG.required.replace('{field}', 'This field')
  return null
}