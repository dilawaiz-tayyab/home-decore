import { useState } from 'react';
import { Check, X } from 'lucide-react';
import { INSPIRATION_STORIES } from '../data/catalog';
import SafeImage from './SafeImage';

export default function EditorialModal({ type, onClose, onNotify }) {
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (!type) return null;

  const titles = {
    inspiration: 'Inspiration Journal',
    story: 'Our Story',
    contact: 'Contact Studio',
    shipping: 'Shipping & Care Guide',
  };

  const handleContactSubmit = (event) => {
    event.preventDefault();
    if (!formState.name.trim() || !formState.email.trim() || !formState.message.trim()) {
      setError('Please complete your name, email address, and message.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formState.email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    setSubmitted(true);
    onNotify('Your message has been sent to our studio.');
  };

  return (
    <>
      <div className="overlay-backdrop" aria-hidden="true" onClick={onClose} />
      <div className="modal-shell" role="dialog" aria-modal="true" aria-labelledby="editorial-title">
        <div className={`modal-card${type === 'inspiration' ? '' : ' narrow'}`}>
          <div className="modal-header">
            <h2 id="editorial-title" className="modal-title">
              {titles[type]}
            </h2>
            <button type="button" className="icon-btn" aria-label="Close modal" onClick={onClose}>
              <X size={20} />
            </button>
          </div>

          <div className="modal-scroll">
            {type === 'inspiration' && (
              <div className="story-grid">
                {INSPIRATION_STORIES.map((story) => (
                  <article key={story.id} className="story-card">
                    <div className="story-card-img">
                      <SafeImage src={story.image} alt={story.imageAlt} />
                    </div>
                    <div className="story-card-body">
                      <span className="story-label">{story.label}</span>
                      <h3 className="story-title">{story.title}</h3>
                      <p className="story-excerpt">{story.excerpt}</p>
                    </div>
                  </article>
                ))}
              </div>
            )}

            {type === 'story' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.1rem' }}>
                <p className="section-copy">
                  Founded with a belief in slower interiors, KINFOLK Home Decor partners with
                  small-batch ceramicists, family-run European textile mills, and independent
                  wax workshops to create objects that age with grace.
                </p>
                <p className="section-copy">
                  Every seasonal release balances calm atmospheric blues and pale plaster neutrals
                  with grounding notes of burgundy and brushed brass—pieces designed to move
                  effortlessly from room to room across decades.
                </p>
                <div className="pdp-specs">
                  <div className="pdp-spec-row">
                    <span className="pdp-spec-label">Materials</span>
                    <span>Unbleached stoneware, Belgian flax, Roman travertine</span>
                  </div>
                  <div className="pdp-spec-row">
                    <span className="pdp-spec-label">Production</span>
                    <span>Small-batch workshops with transparent provenance</span>
                  </div>
                  <div className="pdp-spec-row">
                    <span className="pdp-spec-label">Packaging</span>
                    <span>100% recyclable kraft &amp; molded pulp protection</span>
                  </div>
                </div>
              </div>
            )}

            {type === 'shipping' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <p className="section-copy">
                  Orders over $120 qualify for complimentary carbon-neutral standard shipping. All
                  fragile ceramic and glass vessels are double-boxed and insured in transit.
                </p>
                <div className="pdp-specs">
                  <div className="pdp-spec-row">
                    <span className="pdp-spec-label">Processing</span>
                    <span>1–2 business days from our Portland studio</span>
                  </div>
                  <div className="pdp-spec-row">
                    <span className="pdp-spec-label">Standard Shipping</span>
                    <span>$12 flat rate · Free over $120</span>
                  </div>
                  <div className="pdp-spec-row">
                    <span className="pdp-spec-label">Returns</span>
                    <span>30-day calm returns in original packaging</span>
                  </div>
                </div>
              </div>
            )}

            {type === 'contact' &&
              (submitted ? (
                <div className="order-confirmation">
                  <span className="order-check-circle" aria-hidden="true">
                    <Check size={26} strokeWidth={2} />
                  </span>
                  <h3 className="drawer-title">Message Received</h3>
                  <p className="section-copy">
                    Thank you, {formState.name}. Our studio team typically replies within one
                    business day.
                  </p>
                  <button type="button" className="btn-primary" onClick={onClose}>
                    Return to Store
                  </button>
                </div>
              ) : (
                <form className="contact-form" onSubmit={handleContactSubmit} noValidate>
                  <p className="section-copy">
                    Questions about sizing, styling advice, or trade orders? Write to our studio
                    team below.
                  </p>
                  <div className="form-row">
                    <div className="form-field">
                      <label htmlFor="contact-name" className="form-label">
                        Full Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        className="form-input"
                        value={formState.name}
                        onChange={(e) =>
                          setFormState((prev) => ({ ...prev, name: e.target.value }))
                        }
                        placeholder="Clara Bennett"
                      />
                    </div>
                    <div className="form-field">
                      <label htmlFor="contact-email" className="form-label">
                        Email Address
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        className="form-input"
                        value={formState.email}
                        onChange={(e) =>
                          setFormState((prev) => ({ ...prev, email: e.target.value }))
                        }
                        placeholder="clara@example.com"
                      />
                    </div>
                  </div>
                  <div className="form-field">
                    <label htmlFor="contact-message" className="form-label">
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      className="form-textarea"
                      value={formState.message}
                      onChange={(e) =>
                        setFormState((prev) => ({ ...prev, message: e.target.value }))
                      }
                      placeholder="How can we help curate your space?"
                    />
                  </div>
                  {error && (
                    <p className="newsletter-feedback error" style={{ marginTop: 0 }}>
                      {error}
                    </p>
                  )}
                  <div>
                    <button type="submit" className="btn-primary">
                      Send Message
                    </button>
                  </div>
                </form>
              ))}
          </div>
        </div>
      </div>
    </>
  );
}
