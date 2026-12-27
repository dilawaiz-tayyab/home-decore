import { ArrowRight } from 'lucide-react';
import { CATEGORIES } from '../data/catalog';
import SafeImage from './SafeImage';

export default function CategorySection({ onSelectCategory }) {
  return (
    <section id="categories" className="category-section" aria-labelledby="categories-heading">
      <div className="container">
        <div className="category-header">
          <div className="category-intro">
            <h2 id="categories-heading" className="section-heading">
              Shop by Category
            </h2>
            <p className="section-copy">
              Quietly crafted objects across ceramic vessels, woven textiles, botanical candles,
              and sculptural accents.
            </p>
          </div>

          <button
            type="button"
            className="link-arrow"
            onClick={() => onSelectCategory('All')}
          >
            <span>Explore All</span>
            <ArrowRight size={16} aria-hidden="true" />
          </button>
        </div>

        <div className="category-grid">
          {CATEGORIES.map((category) => (
            <button
              key={category.id}
              type="button"
              className="category-card"
              onClick={() => onSelectCategory(category.id)}
              aria-label={`Browse ${category.name}`}
            >
              <div className="category-image-wrap">
                <SafeImage src={category.image} alt={category.imageAlt} />
              </div>
              <div className="category-card-body">
                <div className="category-card-text">
                  <span className="category-name">{category.name}</span>
                  <span className="category-meta">{category.subtitle}</span>
                </div>
                <span className="category-circle-arrow" aria-hidden="true">
                  <ArrowRight size={16} strokeWidth={1.8} />
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
