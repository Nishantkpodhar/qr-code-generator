/**
 * Home page — landing hero, generator workspace with live preview,
 * error alerts, feature grid, and how-it-works section.
 */
import { lazy, Suspense, useCallback } from 'react'
import ErrorCard from '../../components/ErrorCard/ErrorCard'
import FeatureCard from '../../components/FeatureCard/FeatureCard'
import { useQrGenerator } from '../../hooks/useQrGenerator'
import { useHistory } from '../../hooks/useHistory'
import { SITE } from '../../constants/messages'
import './Home.css'

// Federated remotes — lazy loaded microapps (module federation)
const QRCodeGenerator = lazy(() => import('generator/Generator'))
const QRCodeCard = lazy(() => import('preview/Preview'))
const HistorySidebar = lazy(() => import('history/History'))

/** Fallback while a remote microapp bundles. */
const RemoteFallback = () => (
  <div className="home__remote-loading" role="status" aria-label="Loading microfrontend">
    <div className="loader loader--block" />
  </div>
)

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
          <span className="home__badge">{SITE.hero.badge}</span>
          <h1 id="hero-title" className="home__title">
            {SITE.hero.title1}
            <span className="home__title-gradient">{SITE.hero.title2}</span>
            in seconds
          </h1>
          <p className="home__subtitle">{SITE.hero.subtitle}</p>
          <div className="home__hero-actions">
            <a href="#generator" className="home__cta">{SITE.hero.ctaPrimary}</a>
            <a href="#how-it-works" className="home__cta-secondary">{SITE.hero.ctaSecondary}</a>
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
            <Suspense fallback={<RemoteFallback />}>
              <QRCodeGenerator generator={generator} onGenerate={handleGenerated} />
            </Suspense>
          </div>

          <div className="home__preview-col">
            {errors && Object.keys(errors).length > 0 && (
              <ErrorCard errors={errors} />
            )}
            <Suspense fallback={<RemoteFallback />}>
              <QRCodeCard
                payload={livePayload}
                label={liveLabel}
                typeId={typeId}
                options={options}
                isGenerating={isGenerating}
                isFavorite={isFavorite}
                onToggleFavorite={handleToggleFavorite}
              />
            </Suspense>
          </div>

          <div className="home__history-col">
            <Suspense fallback={<RemoteFallback />}>
              <HistorySidebar
                history={history}
                favorites={favorites}
                onSelect={handleHistorySelect}
                onDelete={removeFromHistory}
                onClear={clearHistory}
                onToggleFavorite={toggleFavorite}
              />
            </Suspense>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="home__features" aria-labelledby="features-title">
        <h2 id="features-title" className="home__section-title">{SITE.featuresTitle}</h2>
        <p className="home__section-subtitle">{SITE.featuresSubtitle}</p>
        <div className="home__features-grid">
          {(SITE.features ?? []).map((feature, index) => (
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
        <h2 id="how-title" className="home__section-title">{SITE.stepsTitle}</h2>
        <div className="home__steps">
          {(SITE.steps ?? []).map((step) => (
            <div className="home__step" key={step.num}>
              <span className="home__step-num">{step.num}</span>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  )
}

export default Home