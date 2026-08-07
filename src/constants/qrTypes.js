/**
 * QR code type definitions.
 * Each type defines its label, icon, placeholder, input fields and
 * how to convert user input into the QR payload string.
 */

export const QR_TYPES = [
  {
    id: 'url',
    label: 'Website URL',
    icon: '🌐',
    placeholder: 'https://example.com',
    hint: 'Link to any website or landing page',
    fields: [{ key: 'url', label: 'Website URL', type: 'url', placeholder: 'https://example.com', required: true }],
    build: (v) => {
      const url = v.url.trim()
      // Auto-prepend https:// if no protocol is present
      return /^[a-zA-Z][a-zA-Z\d+\-.]*:\/\//.test(url) ? url : `https://${url}`
    },
  },
  {
    id: 'text',
    label: 'Plain Text',
    icon: '📝',
    placeholder: 'Type your text here…',
    hint: 'Share any text, note or message',
    fields: [{ key: 'text', label: 'Text content', type: 'text', placeholder: 'Type any text…', required: true, multiline: true }],
    build: (v) => v.text.trim(),
  },
  {
    id: 'email',
    label: 'Email',
    icon: '✉️',
    placeholder: 'name@example.com',
    hint: 'Open a pre-filled email draft',
    fields: [
      { key: 'email', label: 'Email address', type: 'email', placeholder: 'name@example.com', required: true },
      { key: 'subject', label: 'Subject (optional)', type: 'text', placeholder: 'Email subject', required: false },
      { key: 'body', label: 'Body (optional)', type: 'text', placeholder: 'Email message…', required: false },
    ],
    build: (v) => `mailto:${v.email.trim()}${v.subject ? `?subject=${encodeURIComponent(v.subject)}` : ''}${v.body ? `${v.subject ? '&' : '?'}body=${encodeURIComponent(v.body)}` : ''}`,
  },
  {
    id: 'phone',
    label: 'Phone',
    icon: '📞',
    placeholder: '+91 98765 43210',
    hint: 'Scan to call a phone number',
    fields: [{ key: 'phone', label: 'Phone number', type: 'tel', placeholder: '+91 98765 43210', required: true }],
    build: (v) => `tel:${v.phone.trim().replace(/\s+/g, '')}`,
  },
  {
    id: 'whatsapp',
    label: 'WhatsApp',
    icon: '💬',
    placeholder: '+91 98765 43210',
    hint: 'Start a WhatsApp chat instantly',
    fields: [
      { key: 'phone', label: 'WhatsApp number', type: 'tel', placeholder: '+91 98765 43210', required: true },
      { key: 'message', label: 'Pre-filled message (optional)', type: 'text', placeholder: 'Hi! I scanned your QR code 👋', required: false },
    ],
    build: (v) => {
      const phone = v.phone.trim().replace(/\D/g, '')
      const msg = v.message ? `?text=${encodeURIComponent(v.message)}` : ''
      return `https://wa.me/${phone}${msg}`
    },
  },
  {
    id: 'sms',
    label: 'SMS',
    icon: '📱',
    placeholder: '+91 98765 43210',
    hint: 'Send a pre-written text message',
    fields: [
      { key: 'phone', label: 'Phone number', type: 'tel', placeholder: '+91 98765 43210', required: true },
      { key: 'message', label: 'Message (optional)', type: 'text', placeholder: 'Your message…', required: false },
    ],
    build: (v) => `sms:${v.phone.trim().replace(/\s+/g, '')}${v.message ? `?body=${encodeURIComponent(v.message)}` : ''}`,
  },
  {
    id: 'wifi',
    label: 'WiFi',
    icon: '📶',
    placeholder: 'Network name',
    hint: 'Share WiFi credentials securely',
    fields: [
      { key: 'ssid', label: 'Network name (SSID)', type: 'text', placeholder: 'MyWiFi', required: true },
      { key: 'password', label: 'Password', type: 'password', placeholder: '••••••••', required: true },
      { key: 'encryption', label: 'Encryption', type: 'select', required: true, options: ['WPA', 'WEP', 'nopass'] },
      { key: 'hidden', label: 'Hidden network', type: 'checkbox', required: false },
    ],
    build: (v) => `WIFI:T:${v.encryption};S:${v.ssid};P:${v.password};${v.hidden ? 'H:true;' : ''}`,
  },
  {
    id: 'location',
    label: 'Location',
    icon: '📍',
    placeholder: '28.6139, 77.2090',
    hint: 'Open a map at coordinates',
    fields: [
      { key: 'lat', label: 'Latitude', type: 'number', placeholder: '28.6139', required: true, step: 'any' },
      { key: 'lng', label: 'Longitude', type: 'number', placeholder: '77.2090', required: true, step: 'any' },
      { key: 'label', label: 'Label (optional)', type: 'text', placeholder: 'Connaught Place, Delhi', required: false },
    ],
    build: (v) => `geo:${v.lat},${v.lng}${v.label ? `?q=${encodeURIComponent(v.label)}` : ''}`,
  },
  {
    id: 'details',
    label: 'Details',
    icon: '📇',
    placeholder: 'Name, URL, Address…',
    hint: 'Create dynamic labeled fields — name, URL, address and more',
    dynamic: true,
    fields: [{ key: 'details', label: 'Detail fields', type: 'dynamic', required: true }],
    /** Encode dynamic key-value rows as multi-line pairs. */
    build: (v) => {
      const rows = Array.isArray(v.details) ? v.details : []
      return rows
        .filter((row) => row && String(row.key ?? '').trim() && String(row.value ?? '').trim())
        .map((row) => `${String(row.key).trim()}:${String(row.value).trim()}`)
        .join('\n')
    },
  },
]

/** Find a QR type definition by id */
export const getQrTypeById = (id) => QR_TYPES.find((t) => t.id === id) ?? QR_TYPES[0]