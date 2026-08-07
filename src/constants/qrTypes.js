/**
 * QR code type definitions loaded from content/app.json,
 * enriched with payload build functions.
 */
import appData from '../content/app.json'

const builders = {
  url: (v) => {
    const url = v.url.trim()
    return /^[a-zA-Z][a-zA-Z\d+\-.]*:\/\//.test(url) ? url : `https://${url}`
  },
  text: (v) => v.text.trim(),
  email: (v) =>
    `mailto:${v.email.trim()}${v.subject ? `?subject=${encodeURIComponent(v.subject)}` : ''}${v.body ? `${v.subject ? '&' : '?'}body=${encodeURIComponent(v.body)}` : ''}`,
  phone: (v) => `tel:${v.phone.trim().replace(/\s+/g, '')}`,
  whatsapp: (v) => {
    const phone = v.phone.trim().replace(/\D/g, '')
    return `https://wa.me/${phone}${v.message ? `?text=${encodeURIComponent(v.message)}` : ''}`
  },
  sms: (v) => `sms:${v.phone.trim().replace(/\s+/g, '')}${v.message ? `?body=${encodeURIComponent(v.message)}` : ''}`,
  wifi: (v) => `WIFI:T:${v.encryption};S:${v.ssid};P:${v.password};${v.hidden ? 'H:true;' : ''}`,
  location: (v) => `geo:${v.lat},${v.lng}${v.label ? `?q=${encodeURIComponent(v.label)}` : ''}`,
  details: (v) => {
    const rows = Array.isArray(v.details) ? v.details : []
    return rows
      .filter((r) => r && String(r.key ?? '').trim() && String(r.value ?? '').trim())
      .map((r) => `${String(r.key).trim()}:${String(r.value).trim()}`)
      .join('\n')
  },
}

/** QR types merged from JSON content + builders. */
export const QR_TYPES = (appData.qrTypes ?? []).map((t) => ({
  ...t,
  build: (v) => (builders[t.id] ?? ((x) => (x.text ?? '').trim()))(v),
}))

/** Find a QR type definition by id. */
export const getQrTypeById = (id) => QR_TYPES.find((t) => t.id === id) ?? QR_TYPES[0]