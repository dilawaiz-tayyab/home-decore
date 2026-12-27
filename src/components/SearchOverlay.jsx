import { useEffect, useMemo, useRef, useState } from 'react';
import { Search, X } from 'lucide-react';
import { PRODUCTS } from '../data/catalog';
import SafeImage from './SafeImage';

export default function SearchOverlay({ onClose, onInspectProduct }) {
  const [query, setQuery] = useState('');
  const inputRef = useRef(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const results = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) return PRODUCTS.slice(0, 5);
    return PRODUCTS.filter(
      (item) =>
        item.name.toLowerCase().includes(trimmed) ||
        item.category.toLowerCase().includes(trimmed) ||
        item.material.toLowerCase().includes(trimmed) ||
        item.description.toLowerCase().includes(trimmed)
    );
  }, [query]);

  return (
    <>
      <div className="overlay-backdrop" aria-hidden="true" onClick={onClose} />
      <div className="modal-shell" role="dialog" aria-modal="true" aria-labelledby="search-title">
        <div className="modal-card narrow">
          <div className="modal-header">
            <h2 id="search-title" className="modal-title">
              Search Collection
            </h2>
            <button type="button" className="icon-btn" aria-label="Close search" onClick={onClose}>
              <X size={20} />
            </button>
          </div>

          <div className="modal-scroll">
            <div className="search-input-wrap">
              <Search size={18} strokeWidth={1.7} aria-hidden="true" />
              <label htmlFor="store-search" className="sr-only">
                Search vases, cushions, candles, or materials
              </label>
              <input
                ref={inputRef}
                id="store-search"
                type="search"
                className="search-input"
                placeholder="Search vases, cushions, candles, or materials..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </div>

            {results.length === 0 ? (
              <p className="section-copy">
                No pieces matched “{query}”. Try searching for “vase”, “linen”, “candle”, or
                “burgundy”.
              </p>
            ) : (
              <div className="search-results">
                {results.map((product) => (
                  <button
                    key={product.id}
                    type="button"
                    className="search-result-row"
                    onClick={() => {
                      onClose();
                      onInspectProduct(product);
                    }}
                  >
                    <div className="search-thumb">
                      <SafeImage src={product.image} alt={product.imageAlt} />
                    </div>
                    <div>
                      <div className="drawer-item-name">{product.name}</div>
                      <div className="drawer-item-cat">
                        {product.category} · {product.material}
                      </div>
                    </div>
                    <span className="product-price">${product.price.toFixed(2)}</span>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
