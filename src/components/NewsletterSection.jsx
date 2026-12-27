import { useState } from 'react';
import { ArrowRight } from 'lucide-react';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function FloralBranchDecoration({ className }) {
  return (
    <svg
      className={className}
      viewBox="0 0 260 320"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      preserveAspectRatio="xMinYMid slice"
    >
      <path
        d="M-12 318C38 258 64 198 112 142C142 106 168 62 198 24"
        stroke="#720E24"
        strokeWidth="2.2"
        strokeLinecap="round"
        opacity="0.72"
      />
      <path
        d="M44 252C82 238 118 232 152 204"
        stroke="#720E24"
        strokeWidth="1.5"
        strokeLinecap="round"
        opacity="0.58"
      />
      <path
        d="M92 170C124 168 158 152 188 128"
        stroke="#720E24"
        strokeWidth="1.4"
        strokeLinecap="round"
        opacity="0.52"
      />
      <path
        d="M140 100C114 84 96 58 88 26"
        stroke="#243D52"
        strokeWidth="1.4"
        strokeLinecap="round"
        opacity="0.45"
      />
      <ellipse
        cx="114"
        cy="218"
        rx="24"
        ry="11"
        transform="rotate(-24 114 218)"
        fill="#720E24"
        opacity="0.28"
      />
      <ellipse
        cx="154"
        cy="202"
        rx="20"
        ry="9"
        transform="rotate(-12 154 202)"
        fill="#720E24"
        opacity="0.4"
      />
      <ellipse
        cx="72"
        cy="182"
        rx="22"
        ry="10"
        transform="rotate(-52 72 182)"
        fill="#243D52"
        opacity="0.22"
      />
      <ellipse
        cx="154"
        cy="144"
        rx="24"
        ry="10"
        transform="rotate(-26 154 144)"
        fill="#720E24"
        opacity="0.34"
      />
      <ellipse
        cx="190"
        cy="126"
        rx="18"
        ry="8.5"
        transform="rotate(-16 190 126)"
        fill="#720E24"
        opacity="0.48"
      />
      <ellipse
        cx="104"
        cy="66"
        rx="21"
        ry="9.5"
        transform="rotate(42 104 66)"
        fill="#243D52"
        opacity="0.24"
      />
      <ellipse
        cx="176"
        cy="62"
        rx="22"
        ry="9.5"
        transform="rotate(-38 176 62)"
        fill="#720E24"
        opacity="0.32"
      />
      <circle cx="204" cy="24" r="6" fill="#720E24" opacity="0.58" />
      <circle cx="192" cy="40" r="4.5" fill="#720E24" opacity="0.42" />
      <circle cx="88" cy="26" r="5" fill="#720E24" opacity="0.46" />
      <circle cx="48" cy="212" r="5.5" fill="#720E24" opacity="0.48" />
    </svg>
  );
}

export default function NewsletterSection({ onNotify }) {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState({ type: '', message: '' });

  const handleSubmit = (event) => {
    event.preventDefault();
    const trimmed = email.trim();

    if (!trimmed) {
      setStatus({ type: 'error', message: 'Please enter your email address.' });
      return;
    }

    if (!EMAIL_PATTERN.test(trimmed)) {
      setStatus({
        type: 'error',
        message: 'Please enter a valid email address (for example, hello@example.com).',
      });
      return;
    }

    try {
      const existing = JSON.parse(localStorage.getItem('kinfolk_newsletter') || '[]');
      if (!existing.includes(trimmed)) {
        localStorage.setItem('kinfolk_newsletter', JSON.stringify([...existing, trimmed]));
      }
    } catch {
      // Ignore storage quota restrictions
    }

    setEmail('');
    setStatus({
      type: 'success',
      message: 'Thank you for subscribing. Seasonal edits and offers are on the way.',
    });
    onNotify('Subscribed to KINFOLK seasonal notes.');
  };

  return (
    <section id="newsletter" className="newsletter-section" aria-labelledby="newsletter-heading">
      <div className="container">
        <div className="newsletter-banner">
          <FloralBranchDecoration className="newsletter-floral-left" />
          <FloralBranchDecoration className="newsletter-floral-right" />

          <div className="newsletter-inner">
            <p className="newsletter-kicker">JOURNAL &amp; RELEASES</p>
            <h2 id="newsletter-heading" className="newsletter-title">
              Stay Inspired
            </h2>
            <p className="newsletter-copy">
              Get the latest decor trends, exclusive offers and more.
            </p>

            <form
              className={`newsletter-form${status.type === 'error' ? ' has-error' : ''}`}
              onSubmit={handleSubmit}
              noValidate
            >
              <label htmlFor="newsletter-email" className="sr-only">
                Email address
              </label>
              <input
                id="newsletter-email"
                type="email"
                className="newsletter-input"
                placeholder="Your email address"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (status.message) setStatus({ type: '', message: '' });
                }}
                aria-invalid={status.type === 'error'}
                aria-describedby="newsletter-feedback"
              />
              <button
                type="submit"
                className="newsletter-submit"
                aria-label="Subscribe to newsletter"
              >
                <ArrowRight size={19} strokeWidth={1.9} />
              </button>
            </form>

            <p
              id="newsletter-feedback"
              role="status"
              aria-live="polite"
              className={`newsletter-feedback${status.type ? ` ${status.type}` : ''}`}
            >
              {status.message}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
