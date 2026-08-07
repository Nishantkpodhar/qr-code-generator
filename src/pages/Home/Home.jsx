/**
 * Home page — landing hero, generator workspace with live preview,
 * error alerts, feature grid, and how-it-works section.
 */
import { useCallback } from 'react'
import QRCodeGenerator from '../../components/QRCodeGenerator/QRCodeGenerator'
import QRCodeCard from '../../components/QRCodeCard/QRCodeCard'
import ErrorCard from '../../components/ErrorCard/ErrorCard'
import FeatureCard from '../../components/FeatureCard/FeatureCard'
import HistorySidebar from '../../components/HistorySidebar/HistorySidebar'
import { useQrGenerator } from '../../hooks/useQrGenerator'
import { useHistory } from '../../hooks/useHistory'
import { FEATURES } from '../../constants/app.constants'
import './Home.css'

const Home = () => {
  const generator = useQrGenerator()
  const { history, favorites, addToHistory, removeFromHistory, clearHistory, toggleFavorite } = useHistory()

  const {
    errors,
    isGenerating,
    livePayload,
    liveLabel,
    typeId,
    options,
    loadFromHistory,
  } = generator

  const isFavorite = livePayload
    ? favorites.some((f) => f.payload === livePayload)
    : false

  /**
   * Called when the user hits Generate.
   * Persists valid results into localStorage history.
   */
  const handleGenerated = useCallback(
    (result) => {
      if (result.valid) {
        addToHistory({
          payload: result.payload,
          label: result.label,
          typeId,
          details: result.details,
        })
      }
    },
    [addToHistory, typeId],
  )

  /** Regenerate an item from history. */
  const handleHistorySelect = useCallback(
    (item) => {
      loadFromHistory(item)
    },
    [loadFromHistory],
  )

  /** Favorite the current QR with its dynamic details (if any). */
  const handleToggleFavorite = useCallback(
    (item) => {
      toggleFavorite({
        ...item,
        typeId: item.typeId ?? typeId,
        details:
          generator.values?.details && Array.isArray(generator.values.details)
            ? generator.values.details
            : undefined,
      })
    },
    [toggleFavorite, typeId, generator],
  )

  return (
    <main id="top" className="home">
      {/* Hero */}
      <section className="home__hero" aria-labelledby="hero-title">
        <div className="home__hero-content">
          <span className="home__badge">✨ No sign-up · Free forever</span>
          <h1 id="hero-title" className="home__title">
            Create beautiful
            <span className="home__title-gradient"> QR codes</span>
            in seconds
          </h1>
          <p className="home__subtitle">
            URLs, text, email, WhatsApp, Wi-Fi and more. Custom colors, logos & error
            correction — download in PNG, SVG or JPEG.
          </p>
          <div className="home__hero-actions">
            <a href="#generator" className="home__cta">Start Generating</a>
            <a href="#how-it-works" className="home__cta-secondary">How it works</a>
          </div>
        </div>
        <div className="home__hero-art" aria-hidden="true">
          <div className="home__orb home__orb--1" />
          <div className="home__orb home__orb--2" />
          <div className="home__orb home__orb--3" />
        </div>
      </section>

      {/* Generator workspace */}
      <section id="generator" className="home__workspace" aria-label="QR code generator">
        <div className="home__workspace-grid">
          <div className="home__gen-col">
            <QRCodeGenerator generator={generator} onGenerate={handleGenerated} />
          </div>

          <div className="home__preview-col">
            {errors && Object.keys(errors).length > 0 && (
              <ErrorCard errors={errors} />
            )}
            <QRCodeCard
              payload={livePayload}
              label={liveLabel}
              typeId={typeId}
              options={options}
              isGenerating={isGenerating}
              isFavorite={isFavorite}
              onToggleFavorite={handleToggleFavorite}
            />
          </div>

          <div className="home__history-col">
            <HistorySidebar
              history={history}
              favorites={favorites}
              onSelect={handleHistorySelect}
              onDelete={removeFromHistory}
              onClear={clearHistory}
              onToggleFavorite={toggleFavorite}
            />
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="home__features" aria-labelledby="features-title">
        <h2 id="features-title" className="home__section-title">Everything you need</h2>
        <p className="home__section-subtitle">Powerful, privacy-friendly QR tools with a premium experience.</p>
        <div className="home__features-grid">
          {FEATURES.map((feature, index) => (
            <FeatureCard
              key={feature.title}
              iconName={feature.icon}
              title={feature.title}
              description={feature.description}
              delay={index * 80}
            />
          ))}
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="home__how" aria-labelledby="how-title">
        <h2 id="how-title" className="home__section-title">How it works</h2>
        <div className="home__steps">
          <div className="home__step">
            <span className="home__step-num">1</span>
            <h3>Choose a type</h3>
            <p>Pick from URL, text, email, WhatsApp, Wi-Fi and more.</p>
          </div>
          <div className="home__step">
            <span className="home__step-num">2</span>
            <h3>Customize</h3>
            <p>Adjust colors, size, error correction, margin, or add a logo.</p>
          </div>
          <div className="home__step">
            <span className="home__step-num">3</span>
            <h3>Download & share</h3>
            <p>Export as PNG, SVG or JPEG, copy, print or share instantly.</p>
          </div>
        </div>
      </section>
    </main>
  )
}

export default Home