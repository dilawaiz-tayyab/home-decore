import { Heart, ShoppingBag, X } from 'lucide-react';
import SafeImage from './SafeImage';

export default function WishlistDrawer({
  products,
  onClose,
  onRemoveWishlist,
  onMoveToCart,
  onExploreShop,
}) {
  return (
    <>
      <div className="overlay-backdrop" aria-hidden="true" onClick={onClose} />
      <aside
        className="drawer-panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby="wishlist-title"
      >
        <div className="drawer-header">
          <div>
            <h2 id="wishlist-title" className="drawer-title">
              Saved Pieces
            </h2>
            <p className="drawer-subtitle">
              {products.length} {products.length === 1 ? 'item' : 'items'}
            </p>
          </div>
          <button
            type="button"
            className="icon-btn"
            aria-label="Close wishlist"
            onClick={onClose}
          >
            <X size={20} />
          </button>
        </div>

        <div className="drawer-body">
          {products.length === 0 ? (
            <div className="drawer-empty">
              <Heart size={36} strokeWidth={1.3} aria-hidden="true" />
              <p>No saved pieces yet. Tap the heart icon on any item to keep it here.</p>
              <button
                type="button"
                className="btn-primary"
                onClick={() => {
                  onClose();
                  onExploreShop();
                }}
              >
                Explore Collection
              </button>
            </div>
          ) : (
            products.map((product) => (
              <div key={product.id} className="drawer-item">
                <div className="drawer-item-img">
                  <SafeImage src={product.image} alt={product.imageAlt} />
                </div>
                <div className="drawer-item-info">
                  <div className="drawer-item-top">
                    <span className="drawer-item-name">{product.name}</span>
                    <span className="product-price">${product.price.toFixed(2)}</span>
                  </div>
                  <span className="drawer-item-cat">{product.category}</span>
                  <div className="drawer-item-controls">
                    <button
                      type="button"
                      className="btn-secondary"
                      style={{ padding: '0.45rem 0.85rem', fontSize: '0.8rem' }}
                      onClick={() => onMoveToCart(product)}
                    >
                      <ShoppingBag size={14} />
                      <span>Add to Bag</span>
                    </button>
                    <button
                      type="button"
                      className="remove-btn"
                      onClick={() => onRemoveWishlist(product.id)}
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </aside>
    </>
  );
}
