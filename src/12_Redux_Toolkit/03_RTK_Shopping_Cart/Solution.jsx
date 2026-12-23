import React, { useMemo, useState } from 'react';
import { Provider, useDispatch, useSelector } from 'react-redux';
import {
  addItem,
  applyCoupon,
  clearCart,
  COUPONS,
  decrementQty,
  incrementQty,
  removeCoupon,
  removeItem,
} from './cartSlice';
import { createCartStore } from './store';

const PRODUCTS = [
  { id: 'hp', name: 'Studio Headphones', price: 120 },
  { id: 'wc', name: '4K Webcam', price: 85 },
  { id: 'mc', name: 'USB Condenser Mic', price: 70 },
  { id: 'dk', name: 'Desk Lamp Bar', price: 45 },
];

const TAX_RATE = 0.08;

function ShoppingCartApp() {
  const { items, appliedCoupon, couponError } = useSelector((state) => state.cart);
  const dispatch = useDispatch();
  const [couponInput, setCouponInput] = useState('');

  const subtotal = items.reduce((sum, i) => sum + i.price * i.qty, 0);
  const discountRate = appliedCoupon ? COUPONS[appliedCoupon].rate : 0;
  const discount = subtotal * discountRate;
  const taxable = Math.max(0, subtotal - discount);
  const tax = taxable * TAX_RATE;
  const grandTotal = taxable + tax;
  const totalQty = items.reduce((sum, i) => sum + i.qty, 0);

  const handleCouponSubmit = (e) => {
    e.preventDefault();
    dispatch(applyCoupon(couponInput));
  };

  return (
    <div className="demo-card demo-stack">
      <div className="demo-between">
        <div>
          <h3 className="demo-title">RTK Shopping Cart</h3>
          <p className="demo-subtitle" style={{ marginBottom: 0 }}>
            Add products, adjust quantities, and apply <code>SAVE10</code> or <code>REACT20</code>.
          </p>
        </div>
        <span className="demo-badge">{totalQty} item{totalQty === 1 ? '' : 's'}</span>
      </div>

      {/* Catalog */}
      <div className="demo-grid">
        {PRODUCTS.map((product) => (
          <div key={product.id} className="demo-card-muted demo-stack" style={{ gap: 8 }}>
            <div className="demo-between">
              <strong style={{ fontSize: 14 }}>{product.name}</strong>
              <span className="demo-badge demo-badge-slate">${product.price}</span>
            </div>
            <button
              type="button"
              className="demo-btn demo-btn-primary demo-btn-sm"
              onClick={() => dispatch(addItem(product))}
            >
              Add to Cart
            </button>
          </div>
        ))}
      </div>

      {/* Cart Items */}
      <div className="demo-card-muted demo-stack">
        <div className="demo-between">
          <strong>Cart Items</strong>
          <button
            type="button"
            className="demo-btn demo-btn-sm"
            disabled={items.length === 0}
            onClick={() => dispatch(clearCart())}
          >
            Clear Cart
          </button>
        </div>

        {items.length === 0 ? (
          <div className="demo-muted">Cart is empty. Select a product above.</div>
        ) : (
          <div className="demo-table-wrap">
            <table className="demo-table">
              <thead>
                <tr>
                  <th>Product</th>
                  <th>Qty</th>
                  <th>Amount</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {items.map((item) => (
                  <tr key={item.id}>
                    <td>{item.name}</td>
                    <td>
                      <div className="demo-row" style={{ gap: 6 }}>
                        <button
                          type="button"
                          className="demo-btn demo-btn-sm"
                          onClick={() => dispatch(decrementQty(item.id))}
                        >
                          −
                        </button>
                        <strong>{item.qty}</strong>
                        <button
                          type="button"
                          className="demo-btn demo-btn-sm"
                          onClick={() => dispatch(incrementQty(item.id))}
                        >
                          +
                        </button>
                      </div>
                    </td>
                    <td>${(item.price * item.qty).toFixed(2)}</td>
                    <td>
                      <button
                        type="button"
                        className="demo-btn demo-btn-danger demo-btn-sm"
                        onClick={() => dispatch(removeItem(item.id))}
                      >
                        Remove
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Coupon + Summary */}
      <div className="demo-grid">
        <form className="demo-card-muted demo-stack" onSubmit={handleCouponSubmit}>
          <label className="demo-label" htmlFor="coupon-input" style={{ margin: 0 }}>
            Promo Code
          </label>
          <div className="demo-row">
            <input
              id="coupon-input"
              className="demo-input"
              style={{ flex: 1, minWidth: 120 }}
              placeholder="SAVE10 or REACT20"
              value={couponInput}
              onChange={(e) => setCouponInput(e.target.value)}
            />
            <button type="submit" className="demo-btn demo-btn-success demo-btn-sm">
              Apply
            </button>
          </div>
          {couponError && <div className="demo-error">{couponError}</div>}
          {appliedCoupon && (
            <div className="demo-alert demo-alert-success demo-between">
              <span>
                <strong>{appliedCoupon}</strong> ({COUPONS[appliedCoupon].label})
              </span>
              <button type="button" className="demo-btn demo-btn-sm" onClick={() => dispatch(removeCoupon())}>
                Remove
              </button>
            </div>
          )}
        </form>

        <div className="demo-card-muted demo-stack" style={{ gap: 6 }}>
          <strong>Order Summary</strong>
          <div className="demo-between">
            <span className="demo-muted">Subtotal</span>
            <span>${subtotal.toFixed(2)}</span>
          </div>
          <div className="demo-between">
            <span className="demo-muted">Discount</span>
            <span style={{ color: '#059669' }}>−${discount.toFixed(2)}</span>
          </div>
          <div className="demo-between">
            <span className="demo-muted">Tax (8%)</span>
            <span>${tax.toFixed(2)}</span>
          </div>
          <div className="demo-between" style={{ paddingTop: 6, borderTop: '1px solid #cbd5e1' }}>
            <strong>Total</strong>
            <strong style={{ fontSize: 18 }}>${grandTotal.toFixed(2)}</strong>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Solution() {
  const store = useMemo(() => createCartStore(), []);
  return (
    <Provider store={store}>
      <ShoppingCartApp />
    </Provider>
  );
}
