/**
 * Global application constants
 * Centralizes app-wide config values for easy maintenance.
 */

export const APP_NAME = 'QRify'
export const APP_TAGLINE = 'Modern QR Code Generator'

/** localStorage keys */
export const STORAGE_KEYS = {
  THEME: 'qrifly-theme',
  HISTORY: 'qrifly-history',
  FAVORITES: 'qrifly-favorites',
  SETTINGS: 'qrifly-settings',
}

/** Default QR code generation options */
export const DEFAULT_QR_OPTIONS = {
  size: 256,
  fgColor: '#000000',
  bgColor: '#FFFFFF',
  level: 'M',
  margin: 2,
  logo: null,
}

/** Size limits for the QR size slider */
export const SIZE_LIMITS = {
  MIN: 128,
  MAX: 512,
  STEP: 16,
}

/** Toast durations (ms) */
export const TOAST_DURATION = 3000

/** Debounce delay for live QR generation (ms) */
export const DEBOUNCE_DELAY = 400

/** Feature cards shown on the landing page.
 * `icon` keys map to react-icons/fa via LazyIcon.
 */
export const FEATURES = [
  {
    icon: 'download',
    title: 'High-Res Downloads',
    description: 'Export your QR code as crisp PNG, vector SVG or JPEG — perfect for print and web.',
  },
  {
    icon: 'palette',
    title: 'Full Customization',
    description: 'Pick colors, sizes, error correction, margin — even place your logo at the center.',
  },
  {
    icon: 'shield',
    title: 'Private by Design',
    description: 'Everything stays on your device. No uploads, no tracking, no sign-up required.',
  },
  {
    icon: 'bolt',
    title: 'Lightning Fast',
    description: 'Live preview generates as you type, with instant download and copy actions.',
  },
  {
    icon: 'mobile',
    title: 'Fully Responsive',
    description: 'Beautiful on desktop, tablet and mobile with a buttery-smooth experience.',
  },
  {
    icon: 'heart',
    title: 'History & Favorites',
    description: 'Recent QR codes and favorites are saved locally — tap to restore anytime.',
  },
  {
    icon: 'share',
    title: 'Share Anywhere',
    description: 'Copy to clipboard, share with the native share sheet, or print a physical copy.',
  },
  {
    icon: 'hashtag',
    title: '8 QR Types',
    description: 'URL, text, email, phone, WhatsApp, SMS, WiFi and location — all built in.',
  },
]
