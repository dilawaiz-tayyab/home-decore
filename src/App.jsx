import { useEffect, useMemo, useRef, useState } from 'react';
import { PRODUCTS } from './data/catalog';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import CategorySection from './components/CategorySection';
import FeaturedCollection from './components/FeaturedCollection';
import NewsletterSection from './components/NewsletterSection';
import Footer from './components/Footer';
import CatalogModal from './components/CatalogModal';
import ProductDetailModal from './components/ProductDetailModal';
import CartDrawer from './components/CartDrawer';
import WishlistDrawer from './components/WishlistDrawer';
import SearchOverlay from './components/SearchOverlay';
import EditorialModal from './components/EditorialModal';

const CART_STORAGE_KEY = 'kinfolk_cart_v1';
const WISHLIST_STORAGE_KEY = 'kinfolk_wishlist_v1';

function readStoredJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [cart, setCart] = useState(() => readStoredJson(CART_STORAGE_KEY, []));
  const [wishlistIds, setWishlistIds] = useState(() => readStoredJson(WISHLIST_STORAGE_KEY, []));
  const [catalogCategory, setCatalogCategory] = useState(null);
  const [inspectedProduct, setInspectedProduct] = useState(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [editorialModal, setEditorialModal] = useState(null);
  const [toastMessage, setToastMessage] = useState('');
  const toastTimerRef = useRef(null);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage restrictions
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(wishlistIds));
    } catch {
      // Ignore storage restrictions
    }
  }, [wishlistIds]);

  const isAnyOverlayOpen = Boolean(
    catalogCategory ||
      inspectedProduct ||
      isCartOpen ||
      isWishlistOpen ||
      isSearchOpen ||
      editorialModal
  );

  useEffect(() => {
    document.body.classList.toggle('scroll-locked', isAnyOverlayOpen);
    return () => document.body.classList.remove('scroll-locked');
  }, [isAnyOverlayOpen]);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key !== 'Escape') return;
      if (inspectedProduct) setInspectedProduct(null);
      else if (isSearchOpen) setIsSearchOpen(false);
      else if (isCartOpen) setIsCartOpen(false);
      else if (isWishlistOpen) setIsWishlistOpen(false);
      else if (editorialModal) setEditorialModal(null);
      else if (catalogCategory) setCatalogCategory(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [
    catalogCategory,
    editorialModal,
    inspectedProduct,
    isCartOpen,
    isSearchOpen,
    isWishlistOpen,
  ]);

  const showToast = (message) => {
    setToastMessage(message);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage('');
    }, 2600);
  };

  const cartItems = useMemo(
    () =>
      cart
        .map((entry) => {
          const product = PRODUCTS.find((item) => item.id === entry.id);
          return product ? { product, qty: entry.qty } : null;
        })
        .filter(Boolean),
    [cart]
  );

  const wishlistProducts = useMemo(
    () => PRODUCTS.filter((product) => wishlistIds.includes(product.id)),
    [wishlistIds]
  );

  const cartCount = useMemo(() => cartItems.reduce((sum, entry) => sum + entry.qty, 0), [cartItems]);

  const handleAddToCart = (product, quantity = 1) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + quantity } : item
        );
      }
      return [...prev, { id: product.id, qty: quantity }];
    });
    showToast(`Added ${product.name} to your bag.`);
  };

  const handleUpdateQty = (productId, nextQty) => {
    if (nextQty <= 0) {
      setCart((prev) => prev.filter((item) => item.id !== productId));
      return;
    }
    setCart((prev) =>
      prev.map((item) => (item.id === productId ? { ...item, qty: nextQty } : item))
    );
  };

  const handleRemoveCartItem = (productId) => {
    setCart((prev) => prev.filter((item) => item.id !== productId));
  };

  const handleClearCart = () => setCart([]);

  const handleToggleWishlist = (productId) => {
    const product = PRODUCTS.find((item) => item.id === productId);
    setWishlistIds((prev) => {
      const exists = prev.includes(productId);
      if (product) {
        showToast(
          exists ? `Removed ${product.name} from saved pieces.` : `Saved ${product.name}.`
        );
      }
      return exists ? prev.filter((id) => id !== productId) : [...prev, productId];
    });
  };

  const handleMoveWishlistToCart = (product) => {
    handleAddToCart(product, 1);
    setWishlistIds((prev) => prev.filter((id) => id !== product.id));
  };

  return (
    <div className="app-shell">
      <Navbar
        cartCount={cartCount}
        wishlistCount={wishlistIds.length}
        onOpenSearch={() => setIsSearchOpen(true)}
        onOpenWishlist={() => setIsWishlistOpen(true)}
        onOpenCart={() => setIsCartOpen(true)}
        onSelectCategory={(categoryId) => setCatalogCategory(categoryId)}
        onOpenModal={(type) => setEditorialModal(type)}
      />

      <main>
        <Hero onShopCollection={(categoryId) => setCatalogCategory(categoryId || 'All')} />

        <CategorySection onSelectCategory={(categoryId) => setCatalogCategory(categoryId)} />

        <FeaturedCollection
          wishlistIds={wishlistIds}
          onToggleWishlist={handleToggleWishlist}
          onAddToCart={handleAddToCart}
          onInspectProduct={(product) => setInspectedProduct(product)}
          onViewCollection={() => setCatalogCategory('All')}
        />

        <NewsletterSection onNotify={showToast} />
      </main>

      <Footer
        onSelectCategory={(categoryId) => setCatalogCategory(categoryId)}
        onOpenModal={(type) => setEditorialModal(type)}
      />

      {catalogCategory && (
        <CatalogModal
          initialCategory={catalogCategory}
          wishlistIds={wishlistIds}
          onClose={() => setCatalogCategory(null)}
          onToggleWishlist={handleToggleWishlist}
          onAddToCart={handleAddToCart}
          onInspectProduct={(product) => {
            setCatalogCategory(null);
            setInspectedProduct(product);
          }}
        />
      )}

      {inspectedProduct && (
        <ProductDetailModal
          product={inspectedProduct}
          isSaved={wishlistIds.includes(inspectedProduct.id)}
          onClose={() => setInspectedProduct(null)}
          onToggleWishlist={handleToggleWishlist}
          onAddToCart={handleAddToCart}
        />
      )}

      {isCartOpen && (
        <CartDrawer
          items={cartItems}
          onClose={() => setIsCartOpen(false)}
          onUpdateQty={handleUpdateQty}
          onRemoveItem={handleRemoveCartItem}
          onClearCart={handleClearCart}
          onExploreShop={() => setCatalogCategory('All')}
        />
      )}

      {isWishlistOpen && (
        <WishlistDrawer
          products={wishlistProducts}
          onClose={() => setIsWishlistOpen(false)}
          onRemoveWishlist={handleToggleWishlist}
          onMoveToCart={handleMoveWishlistToCart}
          onExploreShop={() => setCatalogCategory('All')}
        />
      )}

      {isSearchOpen && (
        <SearchOverlay
          onClose={() => setIsSearchOpen(false)}
          onInspectProduct={(product) => setInspectedProduct(product)}
        />
      )}

      {editorialModal && (
        <EditorialModal
          type={editorialModal}
          onClose={() => setEditorialModal(null)}
          onNotify={showToast}
        />
      )}

      {toastMessage && (
        <div className="toast-banner" role="status" aria-live="polite">
          {toastMessage}
        </div>
      )}
    </div>
  );
}
