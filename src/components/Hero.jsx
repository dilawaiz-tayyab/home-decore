import { useEffect, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { HERO_SLIDES } from '../data/catalog';
import SafeImage from './SafeImage';

export default function Hero({ onShopCollection }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const totalSlides = HERO_SLIDES.length;
  const current = HERO_SLIDES[activeIndex];

  useEffect(() => {
    if (isPaused) return undefined;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % totalSlides);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [isPaused, totalSlides]);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + totalSlides) % totalSlides);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % totalSlides);
  };

  return (
    <section
      id="top"
      className="hero-section"
      aria-label="Featured showcase"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="container hero-grid">
        <div className="hero-content" key={current.id}>
          <p className="hero-kicker">{current.kicker}</p>
          <h1 className="hero-title">
            {current.titleBefore}
            <span className="hero-title-accent">{current.titleAccent}</span>
          </h1>
          <p className="hero-description">{current.description}</p>

          <div className="hero-cta-row">
            <button
              type="button"
              className="btn-primary"
              onClick={() => onShopCollection(current.targetCategory)}
            >
              <span>{current.ctaLabel}</span>
              <ArrowRight size={17} strokeWidth={1.8} aria-hidden="true" />
            </button>
          </div>

          <div className="hero-controls" aria-label="Slider controls">
            <div className="hero-arrow-group">
              <button
                type="button"
                className="hero-arrow-btn"
                aria-label="Previous slide"
                onClick={handlePrev}
              >
                <ChevronLeft size={18} />
              </button>
              <button
                type="button"
                className="hero-arrow-btn"
                aria-label="Next slide"
                onClick={handleNext}
              >
                <ChevronRight size={18} />
              </button>
            </div>

            <div className="hero-dots" role="tablist" aria-label="Hero slides">
              {HERO_SLIDES.map((slide, index) => (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={index === activeIndex}
                  aria-label={`Show slide ${index + 1}: ${slide.kicker}`}
                  className={`hero-dot${index === activeIndex ? ' active' : ''}`}
                  onClick={() => setActiveIndex(index)}
                />
              ))}
            </div>

            <span className="hero-slide-counter">
              0{activeIndex + 1} / 0{totalSlides}
            </span>
          </div>
        </div>

        <div className="hero-media">
          <div className="hero-image-frame">
            <SafeImage
              key={current.image}
              src={current.image}
              alt={current.imageAlt}
              loading="eager"
            />
            <span className="hero-image-caption">{current.caption}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
