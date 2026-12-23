import React, { useState } from 'react';

const FREE_SHIPPING_THRESHOLD = 100;
const SHIPPING_FEE = 7.99;
const TAX_RATE = 0.08;

export default function CartDrawer({
  isOpen,
  items,
  appliedCoupon,
  onApplyCoupon,
  onRemoveCoupon,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
  onCheckout,
  onClose,
}) {
  const [couponInput, setCouponInput] = useState('');
  const [couponError, setCouponError] = useState('');

  if (!isOpen) return null;

  const subtotal = items.reduce((sum, item) => sum + item.price * item.qty, 0);
  const discount = appliedCoupon === 'SAVE10' ? subtotal * 0.1 : 0;
  const taxable = Math.max(0, subtotal - discount);
  const shipping = items.length === 0 || subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_FEE;
  const tax = taxable * TAX_RATE;
  const total = taxable + shipping + tax;

  const handleCouponSubmit = (e) => {
    e.preventDefault();
    const code = couponInput.trim().toUpperCase();
    if (code === 'SAVE10') {
      onApplyCoupon('SAVE10');
      setCouponError('');
      setCouponInput('');
    } else {
      setCouponError('Invalid code. Try SAVE10 for 10% off.');
    }
  };

  return (
    <div
      onClick={onClose}
      style={{
        position: 'fixed',
        inset: 0,
        background: 'rgba(15, 23, 42, 0.45)',
        display: 'flex',
        justifyContent: 'flex-end',
        zIndex: 1100,
      }}
    >
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Shopping Cart"
        onClick={(e) => e.stopPropagation()}
        style={{
          width: '100%',
          maxWidth: 400,
          background: '#fff',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          boxShadow: '-8px 0 28px rgba(15, 23, 42, 0.18)',
        }}
      >
        <div
          className="demo-between"
          style={{ padding: '16px 18px', borderBottom: '1px solid var(--border)' }}
        >
          <strong>Your Cart ({items.reduce((s, i) => s + i.qty, 0)})</strong>
          <button className="demo-btn demo-btn-sm" onClick={onClose}>✕</button>
        </div>

        <div style={{ flex: 1, overflowY: 'auto', padding: 16 }}>
          {items.length === 0 ? (
            <div className="demo-alert demo-alert-info">
              Your cart is empty. Add products from the catalog to get started.
            </div>
          ) : (
            <div className="demo-stack" style={{ gap: 10 }}>
              {items.map((item) => (
                <div key={item.id} className="demo-card-muted" style={{ padding: 12 }}>
                  <div className="demo-between" style={{ marginBottom: 6 }}>
                    <div className="demo-row" style={{ gap: 8 }}>
                      <span style={{ fontSize: 22 }}>{item.icon}</span>
                      <div>
                        <div style={{ fontWeight: 600, fontSize: 13 }}>{item.name}</div>
                        <div className="demo-muted" style={{ fontSize: 12 }}>
                          ${item.price.toFixed(2)} each
                        </div>
                      </div>
                    </div>
                    <button
                      className="demo-btn demo-btn-sm"
                      style={{ color: 'var(--danger)', padding: '2px 7px' }}
                      onClick={() => onRemoveItem(item.id)}
                      aria-label={`Remove ${item.name}`}
                    >
                      ✕
                    </button>
                  </div>
                  <div className="demo-between">
                    <div className="demo-row" style={{ gap: 6 }}>
                      <button
                        className="demo-btn demo-btn-sm"
                        onClick={() => onUpdateQty(item.id, item.qty - 1)}
                      >
                        −
                      </button>
                      <strong style={{ minWidth: 20, textAlign: 'center' }}>{item.qty}</strong>
                      <button
                        className="demo-btn demo-btn-sm"
                        onClick={() => onUpdateQty(item.id, item.qty + 1)}
                      >
                        +
                      </button>
                    </div>
                    <strong>${(item.price * item.qty).toFixed(2)}</strong>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {items.length > 0 && (
          <div style={{ borderTop: '1px solid var(--border)', padding: 16, background: 'var(--surface-muted)' }}>
            {/* Coupon field */}
            <form onSubmit={handleCouponSubmit} className="demo-row" style={{ marginBottom: 6 }}>
              <input
                className="demo-input"
                style={{ flex: 1, minWidth: 140, padding: '6px 10px', fontSize: 13 }}
                value={couponInput}
                onChange={(e) => setCouponInput(e.target.value)}
                placeholder="Coupon code (SAVE10)"
              />
              <button type="submit" className="demo-btn demo-btn-sm">Apply</button>
            </form>
            {couponError && <div className="demo-error" style={{ marginBottom: 6 }}>{couponError}</div>}
            {appliedCoupon && (
              <div className="demo-between" style={{ marginBottom: 8 }}>
                <span className="demo-badge demo-badge-green">Coupon {appliedCoupon} applied (10% off)</span>
                <button className="demo-btn demo-btn-sm" onClick={onRemoveCoupon}>Remove</button>
              </div>
            )}

            {/* Totals breakdown */}
            <div className="demo-stack" style={{ gap: 4, fontSize: 13, marginBottom: 12 }}>
              <div className="demo-between">
                <span>Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              {discount > 0 && (
                <div className="demo-between" style={{ color: 'var(--success)' }}>
                  <span>Discount (SAVE10)</span>
                  <span>−${discount.toFixed(2)}</span>
                </div>
              )}
              <div className="demo-between">
                <span>Shipping {subtotal < FREE_SHIPPING_THRESHOLD && `($${(FREE_SHIPPING_THRESHOLD - subtotal).toFixed(2)} away from free)`}</span>
                <span>{shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}</span>
              </div>
              <div className="demo-between">
                <span>Estimated Tax (8%)</span>
                <span>${tax.toFixed(2)}</span>
              </div>
              <div
                className="demo-between"
                style={{
                  borderTop: '1px solid var(--border-strong)',
                  paddingTop: 6,
                  marginTop: 4,
                  fontSize: 16,
                  fontWeight: 700,
                }}
              >
                <span>Total</span>
                <span>${total.toFixed(2)}</span>
              </div>
            </div>

            <div className="demo-row">
              <button className="demo-btn demo-btn-sm" onClick={onClearCart}>Clear</button>
              <button
                className="demo-btn demo-btn-success"
                style={{ flex: 1 }}
                onClick={() => onCheckout({ subtotal, discount, shipping, tax, total, coupon: appliedCoupon })}
              >
                Checkout (${total.toFixed(2)})
              </button>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}
