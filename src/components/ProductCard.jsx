import { Heart, ShoppingBag } from 'lucide-react';
import SafeImage from './SafeImage';

export default function ProductCard({
  product,
  isSaved,
  onToggleWishlist,
  onAddToCart,
  onInspectProduct,
}) {
  return (
    <article className="product-card">
      <div className="product-image-area">
        <button
          type="button"
          className="product-image-trigger"
          aria-label={`View details for ${product.name}`}
          onClick={() => onInspectProduct(product)}
        >
          <SafeImage src={product.image} alt={product.imageAlt} />
        </button>

        <button
          type="button"
          className={`product-wishlist-btn${isSaved ? ' saved' : ''}`}
          aria-label={
            isSaved ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`
          }
          aria-pressed={isSaved}
          onClick={() => onToggleWishlist(product.id)}
        >
          <Heart
            size={16}
            strokeWidth={1.8}
            fill={isSaved ? 'currentColor' : 'none'}
          />
        </button>
      </div>

      <div className="product-card-body">
        <span className="product-category-label">{product.category}</span>
        <button
          type="button"
          className="product-title-btn"
          onClick={() => onInspectProduct(product)}
        >
          {product.name}
        </button>

        <div className="product-footer-row">
          <span className="product-price">${product.price.toFixed(2)}</span>
          <button
            type="button"
            className="product-cart-btn"
            aria-label={`Add ${product.name} to shopping bag`}
            onClick={() => onAddToCart(product)}
          >
            <ShoppingBag size={16} strokeWidth={1.8} />
          </button>
        </div>
      </div>
    </article>
  );
}
