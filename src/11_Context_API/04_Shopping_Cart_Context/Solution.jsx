import React from 'react';
import { CartProvider, useCart } from './CartContext';

const CATALOG = [
  { id: 'kb', name: 'Mechanical Keyboard', price: 89, category: 'Peripherals' },
  { id: 'ms', name: 'Wireless Mouse', price: 45, category: 'Peripherals' },
  { id: 'st', name: 'Laptop Stand', price: 39, category: 'Ergonomics' },
  { id: 'hb', name: 'USB-C Hub', price: 54, category: 'Accessories' },
];

function ProductCatalog() {
  const { addItem } = useCart();

  return (
    <div className="demo-stack">
      <h4 className="demo-title" style={{ margin: 0, fontSize: 16 }}>
        Product Catalog
      </h4>
      <div className="demo-grid">
        {CATALOG.map((product) => (
          <div key={product.id} className="demo-card-muted demo-stack" style={{ gap: 8 }}>
            <div className="demo-between">
              <span className="demo-badge demo-badge-slate">{product.category}</span>
              <strong>${product.price.toFixed(2)}</strong>
            </div>
            <div style={{ fontWeight: 600 }}>{product.name}</div>
            <button type="button" className="demo-btn demo-btn-primary demo-btn-sm" onClick={() => addItem(product)}>
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

function CartSummary() {
  const { items, incrementQty, decrementQty, removeItem, clearCart, totalCount, subtotal } = useCart();

  return (
    <div className="demo-card-muted demo-stack">
      <div className="demo-between">
        <div className="demo-row">
          <h4 className="demo-title" style={{ margin: 0, fontSize: 16 }}>
            Cart Summary
          </h4>
          <span className="demo-badge">{totalCount} item{totalCount === 1 ? '' : 's'}</span>
        </div>
        <button type="button" className="demo-btn demo-btn-sm" onClick={clearCart} disabled={items.length === 0}>
          Clear Cart
        </button>
      </div>

      {items.length === 0 ? (
        <div className="demo-muted">Your cart is empty. Add a product above to begin.</div>
      ) : (
        <div className="demo-table-wrap">
          <table className="demo-table">
            <thead>
              <tr>
                <th>Item</th>
                <th>Qty</th>
                <th>Line Total</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {items.map((item) => (
                <tr key={item.id}>
                  <td>
                    <strong>{item.name}</strong>
                    <div className="demo-muted" style={{ fontSize: 12 }}>
                      ${item.price.toFixed(2)} each
                    </div>
                  </td>
                  <td>
                    <div className="demo-row" style={{ gap: 6 }}>
                      <button
                        type="button"
                        className="demo-btn demo-btn-sm"
                        onClick={() => decrementQty(item.id)}
                        aria-label={`Decrease quantity of ${item.name}`}
                      >
                        −
                      </button>
                      <strong>{item.qty}</strong>
                      <button
                        type="button"
                        className="demo-btn demo-btn-sm"
                        onClick={() => incrementQty(item.id)}
                        aria-label={`Increase quantity of ${item.name}`}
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
                      onClick={() => removeItem(item.id)}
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

      <div className="demo-between" style={{ paddingTop: 6 }}>
        <span className="demo-muted">Derived Subtotal</span>
        <strong style={{ fontSize: 18 }}>${subtotal.toFixed(2)}</strong>
      </div>
    </div>
  );
}

export default function Solution() {
  return (
    <div className="demo-card demo-stack">
      <div>
        <h3 className="demo-title">Shopping Cart Context</h3>
        <p className="demo-subtitle" style={{ marginBottom: 0 }}>
          Catalog and summary stay synchronized via <code>CartContext</code> with derived totals.
        </p>
      </div>
      <CartProvider>
        <div className="demo-stack">
          <ProductCatalog />
          <CartSummary />
        </div>
      </CartProvider>
    </div>
  );
}
