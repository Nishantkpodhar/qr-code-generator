/**
 * Glassmorphism feature card for the landing page grid.
 */
import { LazyLoadIcon } from '../LazyIcon/LazyIcon'
import './FeatureCard.css'

const FeatureCard = ({ iconName, title, description, delay = 0 }) => (
  <article
    className="feature-card"
    style={{ animationDelay: `${delay}ms` }}
  >
    <div className="feature-card__icon" aria-hidden="true">
      <LazyLoadIcon name={iconName} />
    </div>
    <h3 className="feature-card__title">{title}</h3>
    <p className="feature-card__desc">{description}</p>
  </article>
)

export default FeatureCard