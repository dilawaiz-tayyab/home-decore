import { useState } from 'react';
import { Check, Minus, Plus, ShoppingBag, X } from 'lucide-react';
import { FREE_SHIPPING_THRESHOLD } from '../data/catalog';
import SafeImage from './SafeImage';

export default function CartDrawer({
  items,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
  onExploreShop,
}) {
  const [orderSummary, setOrderSummary] = useState(null);

  const totalCount = items.reduce((sum, entry) => sum + entry.qty, 0);
  const subtotal = items.reduce((sum, entry) => sum + entry.product.price * entry.qty, 0);
  const shippingCost = subtotal >= FREE_SHIPPING_THRESHOLD || subtotal === 0 ? 0 : 12;
  const orderTotal = subtotal + shippingCost;
  const remainingForFree = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const progressPct = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100);

  const handleCheckout = () => {
    const orderNumber = Math.floor(1040 + Math.random() * 8900);
    setOrderSummary({
      orderNumber,
      itemCount: totalCount,
      total: orderTotal,
    });
    onClearCart();
  };

  return (
    <>
      <div className="overlay-backdrop" aria-hidden="true" onClick={onClose} />
      <aside className="drawer-panel" role="dialog" aria-modal="true" aria-labelledby="cart-title">
        <div className="drawer-header">
          <div>
            <h2 id="cart-title" className="drawer-title">
              Shopping Bag
            </h2>
            <p className="drawer-subtitle">
              {totalCount} {totalCount === 1 ? 'item' : 'items'}
            </p>
          </div>
          <button
            type="button"
            className="icon-btn"
            aria-label="Close shopping bag"
            onClick={onClose}
          >
            <X size={20} />
          </button>
        </div>

        {items.length > 0 && !orderSummary && (
          <div className="shipping-notice">
            <p className="shipping-text">
              {remainingForFree === 0
                ? 'You have unlocked complimentary standard shipping.'
                : `Add $${remainingForFree.toFixed(2)} more for complimentary shipping.`}
            </p>
            <div className="shipping-track" aria-hidden="true">
              <div className="shipping-fill" style={{ width: `${progressPct}%` }} />
            </div>
          </div>
        )}

        <div className="drawer-body">
          {orderSummary ? (
            <div className="order-confirmation">
              <span className="order-check-circle" aria-hidden="true">
                <Check size={26} strokeWidth={2} />
              </span>
              <h3 className="drawer-title">Order #{orderSummary.orderNumber} Confirmed</h3>
              <p className="section-copy">
                This static preview confirms {orderSummary.itemCount}{' '}
                {orderSummary.itemCount === 1 ? 'item' : 'items'} totaling{' '}
                <strong className="tabular-nums">${orderSummary.total.toFixed(2)}</strong>. No
                payment was charged.
              </p>
              <button
                type="button"
                className="btn-primary"
                onClick={() => {
                  setOrderSummary(null);
                  onClose();
                }}
              >
                Continue Browsing
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="drawer-empty">
              <ShoppingBag size={36} strokeWidth={1.3} aria-hidden="true" />
              <p>Your shopping bag is currently empty.</p>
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
            items.map(({ product, qty }) => (
              <div key={product.id} className="drawer-item">
                <div className="drawer-item-img">
                  <SafeImage src={product.image} alt={product.imageAlt} />
                </div>
                <div className="drawer-item-info">
                  <div className="drawer-item-top">
                    <span className="drawer-item-name">{product.name}</span>
                    <span className="product-price">
                      ${(product.price * qty).toFixed(2)}
                    </span>
                  </div>
                  <span className="drawer-item-cat">{product.category}</span>
                  <div className="drawer-item-controls">
                    <div className="qty-stepper">
                      <button
                        type="button"
                        className="qty-btn"
                        aria-label={`Decrease quantity of ${product.name}`}
                        onClick={() => onUpdateQty(product.id, qty - 1)}
                      >
                        <Minus size={13} />
                      </button>
                      <span className="qty-value">{qty}</span>
                      <button
                        type="button"
                        className="qty-btn"
                        aria-label={`Increase quantity of ${product.name}`}
                        onClick={() => onUpdateQty(product.id, qty + 1)}
                      >
                        <Plus size={13} />
                      </button>
                    </div>
                    <button
                      type="button"
                      className="remove-btn"
                      onClick={() => onRemoveItem(product.id)}
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {items.length > 0 && !orderSummary && (
          <div className="drawer-footer">
            <div className="summary-row">
              <span>Subtotal</span>
              <span className="tabular-nums">${subtotal.toFixed(2)}</span>
            </div>
            <div className="summary-row">
              <span>Shipping</span>
              <span className="tabular-nums">
                {shippingCost === 0 ? 'Complimentary' : `$${shippingCost.toFixed(2)}`}
              </span>
            </div>
            <div className="summary-row total">
              <span>Total</span>
              <span className="tabular-nums">${orderTotal.toFixed(2)}</span>
            </div>
            <button
              type="button"
              className="btn-primary drawer-checkout-btn"
              onClick={handleCheckout}
            >
              Place Demo Order
            </button>
          </div>
        )}
      </aside>
    </>
  );
}
