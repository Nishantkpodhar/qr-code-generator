/**
 * Site footer with brand, link columns, and attribution.
 */
import { FaQrcode, FaGithub, FaHeart } from 'react-icons/fa'
import { SITE } from '../../constants/messages'
import './Footer.css'

const Footer = () => (
  <footer className="footer" role="contentinfo">
    <div className="footer__inner">
      <div className="footer__brand">
        <span className="footer__logo" aria-hidden="true">
          <FaQrcode />
        </span>
        <span className="footer__name">{SITE.name}</span>
        <p className="footer__tagline">{SITE.hero.subtitle}</p>
      </div>

      <div className="footer__links" aria-label="Footer navigation">
        <div className="footer__col">
          <h4 className="footer__heading">Product</h4>
          <a href="#generator" className="footer__link">Generator</a>
          <a href="#features" className="footer__link">Features</a>
          <a href="#how-it-works" className="footer__link">How it works</a>
        </div>
        <div className="footer__col">
          <h4 className="footer__heading">Resources</h4>
          <a href="#top" className="footer__link">Back to top</a>
          <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="footer__link">
            <FaGithub aria-hidden="true" /> GitHub
          </a>
        </div>
      </div>
    </div>
    <div className="footer__bottom">
      <p>
        © {new Date().getFullYear()} {SITE.name} — {SITE.footer.madeWith} <FaHeart className="footer__heart" aria-label="love" /> {SITE.footer.by}
      </p>
    </div>
  </footer>
)

export default Footer