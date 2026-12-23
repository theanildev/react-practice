import React, { useState, useMemo, useEffect } from 'react';
import { PRODUCTS, CATEGORIES } from './products';
import ProductModal from './ProductModal';
import CartDrawer from './CartDrawer';

const CART_STORAGE_KEY = 'rp_15_cart';

function loadCart() {
  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export default function Solution() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [sortBy, setSortBy] = useState('featured');
  const [cart, setCart] = useState(loadCart);
  const [coupon, setCoupon] = useState('');
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const [receipt, setReceipt] = useState(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage quota issues
    }
  }, [cart]);

  const filteredProducts = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = PRODUCTS.filter((p) => {
      const matchCat = category === 'All' || p.category === category;
      const matchQuery =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q);
      return matchCat && matchQuery;
    });

    if (sortBy === 'price-asc') return [...list].sort((a, b) => a.price - b.price);
    if (sortBy === 'price-desc') return [...list].sort((a, b) => b.price - a.price);
    if (sortBy === 'rating') return [...list].sort((a, b) => b.rating - a.rating);
    return list;
  }, [search, category, sortBy]);

  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);

  const addToCart = (product) => {
    setReceipt(null);
    setCart((prev) => {
      const existing = prev.find((i) => i.id === product.id);
      if (existing) {
        return prev.map((i) => (i.id === product.id ? { ...i, qty: i.qty + 1 } : i));
      }
      return [...prev, { ...product, qty: 1 }];
    });
  };

  const updateQty = (productId, nextQty) => {
    if (nextQty <= 0) {
      setCart((prev) => prev.filter((i) => i.id !== productId));
      return;
    }
    setCart((prev) => prev.map((i) => (i.id === productId ? { ...i, qty: nextQty } : i)));
  };

  const removeItem = (productId) => {
    setCart((prev) => prev.filter((i) => i.id !== productId));
  };

  const handleCheckout = (totals) => {
    setReceipt({
      orderId: `ORD-${Math.floor(100000 + Math.random() * 900000)}`,
      date: new Date().toLocaleString(),
      items: [...cart],
      ...totals,
    });
    setCart([]);
    setCoupon('');
    setIsCartOpen(false);
  };

  return (
    <div className="demo-stack">
      {/* Store Header & Toolbar */}
      <div className="demo-card">
        <div className="demo-between">
          <div>
            <h3 className="demo-title">DeskCraft Mini Store</h3>
            <p className="demo-subtitle" style={{ marginBottom: 0 }}>
              Use coupon <code>SAVE10</code> for 10% off. Free shipping on orders $100+.
            </p>
          </div>
          <button
            className="demo-btn demo-btn-primary"
            onClick={() => setIsCartOpen(true)}
          >
            🛒 Cart ({totalItems})
          </button>
        </div>

        <div className="demo-row" style={{ marginTop: 14 }}>
          <input
            className="demo-input"
            style={{ flex: 1, minWidth: 200 }}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search headphones, keyboard, desk..."
          />
          <select
            className="demo-select"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            aria-label="Sort products"
          >
            <option value="featured">Sort: Featured</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="rating">Top Rated</option>
          </select>
        </div>

        <div className="demo-row" style={{ marginTop: 10 }}>
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              className={`demo-pill-btn ${category === cat ? 'active' : ''}`}
              onClick={() => setCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Checkout Confirmation Receipt */}
      {receipt && (
        <div className="demo-alert demo-alert-success">
          <div className="demo-between" style={{ marginBottom: 8 }}>
            <strong>Order Confirmed — {receipt.orderId}</strong>
            <button className="demo-btn demo-btn-sm" onClick={() => setReceipt(null)}>
              Dismiss
            </button>
          </div>
          <div style={{ fontSize: 13 }}>
            <div>Date: {receipt.date}</div>
            <div>Items: {receipt.items.map((i) => `${i.name} ×${i.qty}`).join(', ')}</div>
            <div style={{ marginTop: 4 }}>
              Subtotal: ${receipt.subtotal.toFixed(2)}
              {receipt.discount > 0 ? ` · Discount: −$${receipt.discount.toFixed(2)}` : ''}
              {' · '}Shipping: {receipt.shipping === 0 ? 'FREE' : `$${receipt.shipping.toFixed(2)}`}
              {' · '}Tax: ${receipt.tax.toFixed(2)}
              {' · '}<strong>Total Paid: ${receipt.total.toFixed(2)}</strong>
            </div>
          </div>
        </div>
      )}

      {/* Product Grid */}
      {filteredProducts.length === 0 ? (
        <div className="demo-alert demo-alert-info">
          No products match your search criteria. Try clearing filters.
        </div>
      ) : (
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))',
            gap: 14,
          }}
        >
          {filteredProducts.map((product) => {
            const inCart = cart.find((i) => i.id === product.id);
            return (
              <div key={product.id} className="demo-card" style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                <div
                  style={{
                    background: product.accent,
                    borderRadius: 8,
                    padding: '22px 12px',
                    textAlign: 'center',
                    fontSize: 40,
                    cursor: 'pointer',
                  }}
                  onClick={() => setQuickViewProduct(product)}
                >
                  {product.icon}
                </div>

                <div className="demo-between">
                  <span className="demo-badge demo-badge-slate">{product.category}</span>
                  <span style={{ fontSize: 12, color: '#d97706', fontWeight: 700 }}>★ {product.rating}</span>
                </div>

                <strong style={{ fontSize: 15 }}>{product.name}</strong>
                <div style={{ fontSize: 18, fontWeight: 700, color: 'var(--primary)' }}>
                  ${product.price.toFixed(2)}
                </div>

                <div className="demo-row" style={{ marginTop: 'auto' }}>
                  <button
                    className="demo-btn demo-btn-sm"
                    style={{ flex: 1 }}
                    onClick={() => setQuickViewProduct(product)}
                  >
                    Quick View
                  </button>
                  <button
                    className="demo-btn demo-btn-primary demo-btn-sm"
                    style={{ flex: 1 }}
                    onClick={() => addToCart(product)}
                  >
                    {inCart ? `Add (${inCart.qty})` : 'Add'}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      <ProductModal
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
        onAddToCart={addToCart}
      />

      <CartDrawer
        isOpen={isCartOpen}
        items={cart}
        appliedCoupon={coupon}
        onApplyCoupon={setCoupon}
        onRemoveCoupon={() => setCoupon('')}
        onUpdateQty={updateQty}
        onRemoveItem={removeItem}
        onClearCart={() => {
          setCart([]);
          setCoupon('');
        }}
        onCheckout={handleCheckout}
        onClose={() => setIsCartOpen(false)}
      />
    </div>
  );
}
