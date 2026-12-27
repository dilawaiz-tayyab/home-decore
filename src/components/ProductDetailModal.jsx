import { useState } from 'react';
import { Heart, Minus, Plus, ShoppingBag, X } from 'lucide-react';
import SafeImage from './SafeImage';

export default function ProductDetailModal({
  product,
  isSaved,
  onClose,
  onToggleWishlist,
  onAddToCart,
}) {
  const [quantity, setQuantity] = useState(1);

  if (!product) return null;

  const handleAdd = () => {
    onAddToCart(product, quantity);
    onClose();
  };

  return (
    <>
      <div className="overlay-backdrop" aria-hidden="true" onClick={onClose} />
      <div className="modal-shell" role="dialog" aria-modal="true" aria-labelledby="pdp-title">
        <div className="modal-card pdp">
          <div className="modal-header">
            <span className="product-category-label">{product.category}</span>
            <button
              type="button"
              className="icon-btn"
              aria-label="Close product details"
              onClick={onClose}
            >
              <X size={20} />
            </button>
          </div>

          <div className="modal-scroll">
            <div className="pdp-grid">
              <div className="pdp-image">
                <SafeImage src={product.image} alt={product.imageAlt} loading="eager" />
              </div>

              <div className="pdp-details">
                <h2 id="pdp-title" className="modal-title">
                  {product.name}
                </h2>
                <p className="pdp-price">${product.price.toFixed(2)}</p>
                <p className="pdp-description">{product.description}</p>

                <div className="pdp-specs">
                  <div className="pdp-spec-row">
                    <span className="pdp-spec-label">Material</span>
                    <span>{product.material}</span>
                  </div>
                  <div className="pdp-spec-row">
                    <span className="pdp-spec-label">Dimensions</span>
                    <span>{product.dimensions}</span>
                  </div>
                  <div className="pdp-spec-row">
                    <span className="pdp-spec-label">Origin</span>
                    <span>{product.origin}</span>
                  </div>
                  <div className="pdp-spec-row">
                    <span className="pdp-spec-label">Care</span>
                    <span>{product.care}</span>
                  </div>
                </div>

                <div className="pdp-actions">
                  <div className="qty-stepper" aria-label="Quantity selector">
                    <button
                      type="button"
                      className="qty-btn"
                      aria-label="Decrease quantity"
                      onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    >
                      <Minus size={14} />
                    </button>
                    <span className="qty-value">{quantity}</span>
                    <button
                      type="button"
                      className="qty-btn"
                      aria-label="Increase quantity"
                      onClick={() => setQuantity((q) => q + 1)}
                    >
                      <Plus size={14} />
                    </button>
                  </div>

                  <button type="button" className="btn-primary" onClick={handleAdd}>
                    <ShoppingBag size={16} />
                    <span>Add to Bag · ${(product.price * quantity).toFixed(2)}</span>
                  </button>

                  <button
                    type="button"
                    className="btn-secondary"
                    aria-pressed={isSaved}
                    onClick={() => onToggleWishlist(product.id)}
                  >
                    <Heart size={16} fill={isSaved ? 'currentColor' : 'none'} />
                    <span>{isSaved ? 'Saved' : 'Save'}</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
