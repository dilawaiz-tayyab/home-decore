import { Instagram, Mail, MapPin, Phone, Share2 } from 'lucide-react';
import { CATEGORIES } from '../data/catalog';

export default function Footer({ onSelectCategory, onOpenModal }) {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <div>
              <span className="footer-wordmark">KINFOLK</span>
              <span className="footer-submark">HOME DECOR</span>
            </div>
            <p className="footer-tagline">
              Thoughtfully curated home objects in quiet tones, natural textures, and timeless
              silhouettes for calm everyday living.
            </p>
            <div className="footer-social">
              <button
                type="button"
                className="social-btn"
                aria-label="Contact us on Instagram"
                onClick={() => onOpenModal('inspiration')}
              >
                <Instagram size={17} />
              </button>
              <button
                type="button"
                className="social-btn"
                aria-label="Email KINFOLK studio"
                onClick={() => onOpenModal('contact')}
              >
                <Mail size={17} />
              </button>
              <button
                type="button"
                className="social-btn"
                aria-label="Explore our journal"
                onClick={() => onOpenModal('story')}
              >
                <Share2 size={17} />
              </button>
            </div>
          </div>

          <div>
            <h3 className="footer-heading">Shop</h3>
            <ul className="footer-list">
              <li>
                <button
                  type="button"
                  className="footer-link"
                  onClick={() => onSelectCategory('All')}
                >
                  All Collections
                </button>
              </li>
              {CATEGORIES.map((category) => (
                <li key={category.id}>
                  <button
                    type="button"
                    className="footer-link"
                    onClick={() => onSelectCategory(category.id)}
                  >
                    {category.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="footer-heading">Studio</h3>
            <ul className="footer-list">
              <li>
                <button
                  type="button"
                  className="footer-link"
                  onClick={() => onOpenModal('story')}
                >
                  Our Story
                </button>
              </li>
              <li>
                <button
                  type="button"
                  className="footer-link"
                  onClick={() => onOpenModal('inspiration')}
                >
                  Inspiration Journal
                </button>
              </li>
              <li>
                <button
                  type="button"
                  className="footer-link"
                  onClick={() => onOpenModal('contact')}
                >
                  Contact Studio
                </button>
              </li>
              <li>
                <button
                  type="button"
                  className="footer-link"
                  onClick={() => onOpenModal('shipping')}
                >
                  Shipping &amp; Care
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="footer-heading">Visit &amp; Contact</h3>
            <ul className="footer-list">
              <li className="footer-contact-item">
                <MapPin size={16} aria-hidden="true" />
                <span>142 Alder Street, Portland, OR 97209</span>
              </li>
              <li className="footer-contact-item">
                <Mail size={16} aria-hidden="true" />
                <span>hello@kinfolkhomedecor.com</span>
              </li>
              <li className="footer-contact-item">
                <Phone size={16} aria-hidden="true" />
                <span>+1 (503) 555-0194</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {year} KINFOLK Home Decor. All rights reserved.</p>
          <div className="footer-bottom-links">
            <button
              type="button"
              className="footer-link"
              onClick={() => onOpenModal('shipping')}
            >
              Care Guide
            </button>
            <button
              type="button"
              className="footer-link"
              onClick={() => onOpenModal('contact')}
            >
              Privacy &amp; Terms
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
