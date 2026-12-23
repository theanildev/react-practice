import React, { useState } from 'react';
import ProductCard from './ProductCard';

const PRODUCTS = [
  {
    id: 'p1',
    name: 'Wireless Headphones',
    category: 'Audio',
    pricing: { original: 120, discountPercent: 25 },
    rating: { score: 4.8, count: 312 },
    inStock: true,
  },
  {
    id: 'p2',
    name: 'Mechanical Keyboard',
    category: 'Peripherals',
    pricing: { original: 95, discountPercent: 10 },
    rating: { score: 4.3, count: 148 },
    inStock: true,
  },
  {
    id: 'p3',
    name: 'USB-C Desk Lamp',
    category: 'Workspace',
    pricing: { original: 45, discountPercent: 0 },
    rating: { score: 4.6, count: 89 },
    inStock: true,
  },
  {
    id: 'p4',
    name: '4K Webcam Pro',
    category: 'Video',
    pricing: { original: 150, discountPercent: 20 },
    rating: { score: 3.4, count: 52 },
    inStock: false,
  },
];

export default function Solution() {
  const [cart, setCart] = useState([]);

  const handleAddToCart = (item) => {
    setCart((prev) => [...prev, item]);
  };

  const cartTotal = cart.reduce((sum, item) => sum + item.finalPrice, 0);

  return (
    <div className="demo-stack">
      {/* Live Mini Cart Header */}
      <div className="demo-card-muted demo-between">
        <div>
          <h3 className="demo-title" style={{ marginBottom: 2 }}>
            Product Storefront
          </h3>
          <span className="demo-muted">
            Nested <code>pricing</code> and <code>rating</code> props + live cart callback
          </span>
        </div>
        <div className="demo-row">
          <span className="demo-badge demo-badge-green">
            Cart: {cart.length} {cart.length === 1 ? 'item' : 'items'}
          </span>
          <strong>${cartTotal.toFixed(2)}</strong>
          <button
            type="button"
            className="demo-btn demo-btn-sm"
            disabled={cart.length === 0}
            onClick={() => setCart([])}
          >
            Clear Cart
          </button>
        </div>
      </div>

      {/* Product Grid */}
      <div className="demo-grid">
        {PRODUCTS.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onAddToCart={handleAddToCart}
          />
        ))}
      </div>
    </div>
  );
}
