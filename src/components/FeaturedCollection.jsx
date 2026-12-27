import { ArrowRight } from 'lucide-react';
import { FEATURED_IMAGES, PRODUCTS } from '../data/catalog';
import ProductCard from './ProductCard';
import SafeImage from './SafeImage';

export default function FeaturedCollection({
  wishlistIds,
  onToggleWishlist,
  onAddToCart,
  onInspectProduct,
  onViewCollection,
}) {
  const featuredProducts = PRODUCTS.filter((product) => product.featured);

  return (
    <section id="featured" className="featured-section" aria-labelledby="featured-heading">
      <div className="container">
        <div className="featured-layout">
          <div className="featured-lifestyle">
            <SafeImage
              src={FEATURED_IMAGES.livingRoom}
              alt={FEATURED_IMAGES.livingRoomAlt}
            />
          </div>

          <div className="featured-center">
            <p className="featured-kicker">CURATED EDIT</p>
            <h2 id="featured-heading" className="section-heading">
              Featured Collection
            </h2>
            <p className="featured-desc">Timeless designs. Lasting impressions.</p>
            <button
              type="button"
              className="btn-primary"
              onClick={onViewCollection}
            >
              <span>View Collection</span>
              <ArrowRight size={17} strokeWidth={1.8} aria-hidden="true" />
            </button>
            <p className="featured-note">
              Composed with matte ivory stoneware, woven Belgian linen, and grounding burgundy
              velvet tones.
            </p>
          </div>

          <div className="featured-products">
            {featuredProducts.map((product) => (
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
    </section>
  );
}
