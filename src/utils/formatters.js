/**
 * Small display formatting helpers.
 */

/** Format a timestamp as a short relative/absolute string. */
export const formatTime = (timestamp) => {
  const date = new Date(timestamp)
  const now = Date.now()
  const diff = now - timestamp

  if (diff < 60_000) return 'Just now'
  if (diff < 3_600_000) return `${Math.floor(diff / 60_000)}m ago`
  if (diff < 86_400_000) return `${Math.floor(diff / 3_600_000)}h ago`
  if (diff < 604_800_000) return `${Math.floor(diff / 86_400_000)}d ago`

  return date.toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })
}

/** Truncate a string to maxChars and append an ellipsis. */
export const truncate = (str, maxChars = 48) => {
  if (!str || str.length <= maxChars) return str
  return `${str.slice(0, maxChars - 1)}…`
}

/** Convert a hex color to rgba with an alpha channel. */
export const hexToRgba = (hex, alpha) => {
  const clean = hex.replace('#', '')
  const full = clean.length === 3 ? clean.split('').map((c) => c + c).join('') : clean
  const num = parseInt(full, 16)
  const r = (num >> 16) & 255
  const g = (num >> 8) & 255
  const b = num & 255
  return `rgba(${r}, ${g}, ${b}, ${alpha})`
}