import { useMemo, useState } from 'react';
import { X } from 'lucide-react';
import { CATEGORIES, PRODUCTS } from '../data/catalog';
import ProductCard from './ProductCard';

const FILTER_OPTIONS = ['All', ...CATEGORIES.map((c) => c.id)];

export default function CatalogModal({
  initialCategory,
  wishlistIds,
  onClose,
  onToggleWishlist,
  onAddToCart,
  onInspectProduct,
}) {
  const [selectedCategory, setSelectedCategory] = useState(initialCategory || 'All');
  const [sortBy, setSortBy] = useState('featured');

  const filteredProducts = useMemo(() => {
    const base =
      selectedCategory === 'All'
        ? PRODUCTS
        : PRODUCTS.filter((item) => item.category === selectedCategory);

    if (sortBy === 'price-asc') {
      return [...base].sort((a, b) => a.price - b.price);
    }
    if (sortBy === 'price-desc') {
      return [...base].sort((a, b) => b.price - a.price);
    }
    return [...base].sort((a, b) => Number(b.featured) - Number(a.featured));
  }, [selectedCategory, sortBy]);

  return (
    <>
      <div className="overlay-backdrop" aria-hidden="true" onClick={onClose} />
      <div className="modal-shell" role="dialog" aria-modal="true" aria-labelledby="catalog-title">
        <div className="modal-card">
          <div className="modal-header">
            <div>
              <h2 id="catalog-title" className="modal-title">
                {selectedCategory === 'All' ? 'All Collections' : selectedCategory}
              </h2>
              <p className="drawer-subtitle">
                {filteredProducts.length} curated{' '}
                {filteredProducts.length === 1 ? 'object' : 'objects'}
              </p>
            </div>
            <button type="button" className="icon-btn" aria-label="Close catalog" onClick={onClose}>
              <X size={20} />
            </button>
          </div>

          <div className="modal-scroll">
            <div className="catalog-toolbar">
              <div className="filter-tabs" role="tablist" aria-label="Filter by category">
                {FILTER_OPTIONS.map((option) => (
                  <button
                    key={option}
                    type="button"
                    role="tab"
                    aria-selected={selectedCategory === option}
                    className={`filter-tab${selectedCategory === option ? ' active' : ''}`}
                    onClick={() => setSelectedCategory(option)}
                  >
                    {option}
                  </button>
                ))}
              </div>

              <label className="sr-only" htmlFor="catalog-sort">
                Sort products
              </label>
              <select
                id="catalog-sort"
                className="sort-select"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
              >
                <option value="featured">Sort: Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>

            <div className="catalog-grid">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  isSaved={wishlistIds.includes(product.id)}
                  onToggleWishlist={onToggleWishlist}
                  onAddToCart={onAddToCart}
                  onInspectProduct={onInspectProduct}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
