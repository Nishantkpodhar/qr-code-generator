/**
 * Input validation helpers.
 * Each validator returns either an error string (invalid) or null (valid).
 */

/** Check if a URL is valid. Accepts protocol-less input (auto-prepended later). */
export const isValidUrl = (value) => {
  const input = value.trim()
  if (!input) return 'URL is required'

  // Allow schemeless + schemed URLs
  const withScheme = /^[a-zA-Z][a-zA-Z\d+\-.]*:\/\//.test(input) ? input : `https://${input}`
  try {
    const url = new URL(withScheme)
    if (!['http:', 'https:'].includes(url.protocol)) return 'Only http/https URLs are allowed'
    if (!url.hostname.includes('.')) return 'URL hostname looks incomplete'
    return null
  } catch {
    return 'Please enter a valid URL (e.g. https://example.com)'
  }
}

/** Check if an email address is valid. */
export const isValidEmail = (value) => {
  const input = value.trim()
  if (!input) return 'Email is required'
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
  if (!emailRegex.test(input)) return 'Please enter a valid email address'
  return null
}

/** Check if a phone number is valid (digits, optional leading +, 7–15 digits). */
export const isValidPhone = (value) => {
  const input = value.trim()
  if (!input) return 'Phone number is required'
  const digits = input.replace(/\D/g, '')
  if (digits.length < 7 || digits.length > 15) return 'Phone number must be 7–15 digits'
  return null
}

/** Check if a latitude/longitude coordinate is within valid ranges. */
export const isValidCoordinate = (value, type) => {
  const num = Number(value)
  if (value === '' || Number.isNaN(num)) return `${type === 'lat' ? 'Latitude' : 'Longitude'} is required`
  if (type === 'lat' && (num < -90 || num > 90)) return 'Latitude must be between -90 and 90'
  if (type === 'lng' && (num < -180 || num > 180)) return 'Longitude must be between -180 and 180'
  return null
}

/** Generic non-empty check. */
export const isNotEmpty = (value) => {
  if (!value.trim()) return 'This field is required'
  return null
}