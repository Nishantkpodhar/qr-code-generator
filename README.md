<div align="center">

# ✨ QRify — Modern QR Code Generator

**Create beautiful, customizable QR codes in seconds.**

React 19 · Vite · Pure CSS Glassmorphism · Zero external UI frameworks

</div>

---

## 📖 Project Overview

QRify is a premium, production-ready QR Code Generator built with **React 19 + Vite**. It offers a stunning glassmorphism interface with light/dark themes, supports 8 QR types (URL, Text, Email, Phone, WhatsApp, SMS, WiFi, Location), full customization (colors, size, error correction, margin, center logo), and multiple export options (PNG, SVG, JPEG, Print, Share).

No backend required — 100% client-side with localStorage persistence for history & favorites. An **Axios service layer** is pre-wired for future API integration.

---

## ✨ Features

### 🎨 Generator
- **8 QR types** — Website URL, Text, Email, Phone, WhatsApp, SMS, WiFi, Location
- **Live preview** — QR updates instantly as you type (debounced)
- **QR color pickers** — foreground & background colors
- **Size slider** — 128–512 px
- **Error correction** — L (7%), M (15%), Q (25%), H (30%)
- **Margin control** — 0–4 modules
- **Center logo upload** — embedded with quiet zone excavation

### 📦 Export & Share
- Download as **PNG** (4× high-res)
- Download as **SVG** (vector)
- Download as **JPEG**
- **Copy QR image** to clipboard
- **Copy QR content/link**
- **Print** QR code
- **Native Share API** (Web Share)
- **Fullscreen preview**

### 💾 History & Favorites
- Recent QR codes persisted to `localStorage`
- Favorite QR codes (❤️) with one-tap restore
- Clear history, delete individual entries

### 🖥 Experience
- **Light / Dark theme** — persisted, animated transitions
- **Glassmorphism UI** — Apple/Stripe/Vercel/Linear-inspired
- **Smooth animations** & hover effects
- **Fully responsive** — desktop, laptop, tablet, mobile
- **Beautiful loader** during generation
- **Inline validation** — URLs, emails, phones, coordinates with friendly errors
- **Keyboard support** & ARIA labels throughout

---

## 🚀 Getting Started

### Prerequisites
- **Node.js** ≥ 18
- **npm** ≥ 9

### Installation

```bash
# 1. Create the project
npm create vite@latest qr-code-generator -- --template react

# 2. Navigate into the project
cd qr-code-generator

# 3. Install base dependencies
npm install

# 4. Install additional packages
npm install axios react-qr-code html-to-image react-hot-toast react-icons
```

### Development

```bash
npm run dev
```

Open http://localhost:5173 in your browser.

### Production

```bash
npm run build     # Build for production
npm run preview   # Preview the production build
npm run lint      # Run ESLint
```

---

## 📁 Folder Structure

```
qr-code-generator/
├── index.html                     # Vite entry HTML (fonts, meta, favicon)
├── package.json
├── vite.config.js
├── eslint.config.js
├── public/
│   └── favicon.svg               # QR favicon
└── src/
    ├── main.jsx                  # React entry (StrictMode)
    ├── App.jsx                   # Theme provider, lazy Home, toasts
    ├── assets/
    ├── styles/
    │   └── globals.css           # CSS vars, light/dark themes, reset
    ├── constants/
    │   ├── app.constants.js      # App name, storage keys, size limits
    │   ├── qrTypes.js            # QR type definitions + payload builders
    │   └── errorLevels.js        # Error correction levels
    ├── utils/
    │   ├── validators.js         # URL/email/phone/coordinate checks
    │   ├── qrBuilder.js          # Field validation + payload building
    │   ├── download.js           # PNG/SVG/JPEG export, print helpers
    │   ├── formatters.js         # Time/truncate/color helpers
    │   └── storage.js            # localStorage safe wrapper
    ├── services/
    │   ├── axios.js              # Axios instance (future API)
    │   └── qrApi.js              # QR API service methods
    ├── hooks/
    │   ├── useTheme.js           # Theme state + localStorage
    │   ├── useLocalStorage.js    # Generic persisted state
    │   ├── useDebounce.js        # Debounce helper
    │   ├── useQrGenerator.js     # Core generator state machine
    │   └── useHistory.js         # History + favorites persistence
    ├── components/
    │   ├── Header/               # Sticky glass navbar
    │   ├── Footer/               # Site footer
    │   ├── ThemeToggle/          # Light/dark switch
    │   ├── Button/               # Animated button
    │   ├── Input/                # Labeled input w/ errors
    │   ├── Loader/               # Spinner loader
    │   ├── ErrorCard/            # Error summary card
    │   ├── FeatureCard/          # Feature grid card
    │   ├── LazyIcon/             # Lazy-loaded icon wrapper
    │   ├── QRCodeCard/           # Preview + export actions
    │   ├── QRCodeGenerator/      # Type selector + form + customizer
    │   └── HistorySidebar/       # Recent/favorites library
    └── pages/
        └── Home/
            ├── Home.jsx          # Hero, workspace, features, how-it-works
            └── Home.css
```

---

## 📸 Screenshots

> Add screenshots here:

```
📸 Light mode — landing page
📸 Dark mode — generator workspace
📸 Mobile responsive view
```

---

## 🧰 Technologies

| Layer        | Tech                               |
| ------------ | ---------------------------------- |
| Framework    | React 19                            |
| Build tool   | Vite 6                              |
| Language     | JavaScript (ES6+)                   |
| QR rendering | `react-qr-code`                     |
| Export       | `html-to-image` (PNG/JPEG) + native SVG |
| HTTP         | Axios (future API)                  |
| Toasts       | `react-hot-toast`                   |
| Icons        | `react-icons` (Font Awesome)        |
| Styling      | Pure CSS (CSS Modules style BEM)    |
| Persistence  | localStorage                        |

---

## 🗺 Roadmap / Future Improvements

- [ ] Backend API integration (QR analytics, dynamic QR codes)
- [ ] QR code scanning (camera decode)
- [ ] Bulk / batch QR generation from CSV
- [ ] Custom patterns & embedded images (not just center logos)
- [ ] Generate gradient QR codes
- [ ] User accounts & cloud sync
- [ ] PWA + offline support
- [ ] More QR types (vCard, Event, Crypto, YouTube)
- [ ] Short URL service integration
- [ ] Multi-language support (i18n)

---

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

1. Fork the repo
2. Create your branch: `git checkout -b feature/amazing-feature`
3. Commit: `git commit -m 'feat: add amazing feature'`
4. Push: `git push origin feature/amazing-feature`
5. Open a Pull Request

---

## 📄 License

MIT © [Nishant Kumar](https://github.com/)

---

<div align="center">

Made with 💜 and React

</div>