import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Heart, Menu, Search, ShoppingBag, X } from 'lucide-react';
import { CATEGORIES } from '../data/catalog';

export default function Navbar({
  cartCount,
  wishlistCount,
  onOpenSearch,
  onOpenWishlist,
  onOpenCart,
  onSelectCategory,
  onOpenModal,
}) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isShopOpen, setIsShopOpen] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [isMobileShopOpen, setIsMobileShopOpen] = useState(true);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 18);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsShopOpen(false);
      }
    };
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setIsShopOpen(false);
        setIsMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const handleCategoryClick = (categoryId) => {
    setIsShopOpen(false);
    setIsMobileOpen(false);
    onSelectCategory(categoryId);
  };

  const handleNavHome = () => {
    setIsMobileOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleModalLink = (type) => {
    setIsMobileOpen(false);
    onOpenModal(type);
  };

  return (
    <>
      <header className={`site-header${isScrolled ? ' scrolled' : ''}`}>
        <div className="container header-inner">
          <a
            href="#top"
            className="brand-link"
            aria-label="KINFOLK Home Decor"
            onClick={(e) => {
              e.preventDefault();
              handleNavHome();
            }}
          >
            <span className="brand-wordmark">KINFOLK</span>
            <span className="brand-subtitle">HOME DECOR</span>
          </a>

          <nav className="main-nav" aria-label="Primary navigation">
            <a
              href="#top"
              className="nav-link"
              onClick={(e) => {
                e.preventDefault();
                handleNavHome();
              }}
            >
              Home
            </a>

            <div
              className="nav-item"
              ref={dropdownRef}
              onMouseEnter={() => setIsShopOpen(true)}
              onMouseLeave={() => setIsShopOpen(false)}
            >
              <button
                type="button"
                className="nav-link"
                aria-expanded={isShopOpen}
                aria-haspopup="menu"
                onClick={() => setIsShopOpen((prev) => !prev)}
              >
                Shop
                <ChevronDown size={15} className="chevron-icon" aria-hidden="true" />
              </button>

              {isShopOpen && (
                <div className="shop-dropdown" role="menu">
                  <button
                    type="button"
                    className="dropdown-link"
                    role="menuitem"
                    onClick={() => handleCategoryClick('All')}
                  >
                    <span>All Collections</span>
                    <span className="dropdown-count">8</span>
                  </button>
                  <div className="dropdown-divider" />
                  {CATEGORIES.map((category) => (
                    <button
                      key={category.id}
                      type="button"
                      className="dropdown-link"
                      role="menuitem"
                      onClick={() => handleCategoryClick(category.id)}
                    >
                      <span>{category.name}</span>
                      <span className="dropdown-count">{category.itemCount}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            <button
              type="button"
              className="nav-link"
              onClick={() => handleModalLink('inspiration')}
            >
              Inspiration
            </button>

            <button
              type="button"
              className="nav-link"
              onClick={() => handleModalLink('story')}
            >
              Our Story
            </button>

            <button
              type="button"
              className="nav-link"
              onClick={() => handleModalLink('contact')}
            >
              Contact
            </button>
          </nav>

          <div className="header-actions">
            <button
              type="button"
              className="icon-btn"
              aria-label="Search products"
              onClick={onOpenSearch}
            >
              <Search size={19} strokeWidth={1.7} />
            </button>

            <button
              type="button"
              className="icon-btn"
              aria-label={`Wishlist (${wishlistCount} saved items)`}
              onClick={onOpenWishlist}
            >
              <Heart size={19} strokeWidth={1.7} />
              {wishlistCount > 0 && (
                <span className="count-badge wishlist-badge">{wishlistCount}</span>
              )}
            </button>

            <button
              type="button"
              className="icon-btn"
              aria-label={`Shopping bag (${cartCount} items)`}
              onClick={onOpenCart}
            >
              <ShoppingBag size={19} strokeWidth={1.7} />
              {cartCount > 0 && <span className="count-badge">{cartCount}</span>}
            </button>

            <button
              type="button"
              className="icon-btn mobile-menu-toggle"
              aria-label="Open navigation menu"
              aria-expanded={isMobileOpen}
              onClick={() => setIsMobileOpen(true)}
            >
              <Menu size={22} strokeWidth={1.7} />
            </button>
          </div>
        </div>
      </header>

      {isMobileOpen && (
        <>
          <div
            className="mobile-backdrop"
            aria-hidden="true"
            onClick={() => setIsMobileOpen(false)}
          />
          <aside className="mobile-drawer" aria-label="Mobile menu">
            <div className="mobile-drawer-head">
              <span className="brand-wordmark">KINFOLK</span>
              <button
                type="button"
                className="icon-btn"
                aria-label="Close navigation menu"
                onClick={() => setIsMobileOpen(false)}
              >
                <X size={20} />
              </button>
            </div>

            <nav className="mobile-nav-list">
              <button type="button" className="mobile-nav-link" onClick={handleNavHome}>
                Home
              </button>

              <div>
                <button
                  type="button"
                  className="mobile-nav-link"
                  aria-expanded={isMobileShopOpen}
                  onClick={() => setIsMobileShopOpen((prev) => !prev)}
                >
                  <span>Shop</span>
                  <ChevronDown
                    size={16}
                    style={{
                      transform: isMobileShopOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                      transition: 'transform 180ms ease',
                    }}
                  />
                </button>
                {isMobileShopOpen && (
                  <div className="mobile-sublinks">
                    <button
                      type="button"
                      className="mobile-sublink"
                      onClick={() => handleCategoryClick('All')}
                    >
                      All Collections
                    </button>
                    {CATEGORIES.map((category) => (
                      <button
                        key={category.id}
                        type="button"
                        className="mobile-sublink"
                        onClick={() => handleCategoryClick(category.id)}
                      >
                        {category.name}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <button
                type="button"
                className="mobile-nav-link"
                onClick={() => handleModalLink('inspiration')}
              >
                Inspiration
              </button>

              <button
                type="button"
                className="mobile-nav-link"
                onClick={() => handleModalLink('story')}
              >
                Our Story
              </button>

              <button
                type="button"
                className="mobile-nav-link"
                onClick={() => handleModalLink('contact')}
              >
                Contact
              </button>
            </nav>

            <div className="mobile-drawer-footer">
              <button
                type="button"
                className="btn-primary"
                onClick={() => handleCategoryClick('All')}
              >
                Shop Collection
              </button>
            </div>
          </aside>
        </>
      )}
    </>
  );
}
