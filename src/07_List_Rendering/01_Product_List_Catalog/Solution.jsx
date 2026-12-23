import React, { useState } from 'react';
import { PRODUCTS, formatPrice, CATEGORY_BADGE_CLASS } from './productsData';

export default function Solution() {
  const [viewMode, setViewMode] = useState('cards');

  const inStockCount = PRODUCTS.filter((p) => p.stock > 0).length;
  const outOfStockCount = PRODUCTS.length - inStockCount;

  const renderStockBadge = (stock) => {
    if (stock === 0) {
      return <span className="demo-badge demo-badge-red">Out of Stock</span>;
    }
    if (stock <= 8) {
      return <span className="demo-badge demo-badge-amber">Low Stock ({stock})</span>;
    }
    return <span className="demo-badge demo-badge-green">In Stock ({stock})</span>;
  };

  return (
    <div className="demo-stack">
      <div className="demo-between">
        <div>
          <h3 className="demo-title">Product Catalog</h3>
          <p className="demo-subtitle">
            Rendering {PRODUCTS.length} items using <code>.map()</code> with unique{' '}
            <code>key={'{product.id}'}</code> props.
          </p>
        </div>

        <div className="demo-row">
          <button
            type="button"
            className={`demo-pill-btn ${viewMode === 'cards' ? 'active' : ''}`}
            onClick={() => setViewMode('cards')}
          >
            Cards View
          </button>
          <button
            type="button"
            className={`demo-pill-btn ${viewMode === 'table' ? 'active' : ''}`}
            onClick={() => setViewMode('table')}
          >
            Table View
          </button>
        </div>
      </div>

      {/* Summary bar */}
      <div className="demo-card-muted demo-row">
        <span className="demo-badge">Total: {PRODUCTS.length}</span>
        <span className="demo-badge demo-badge-green">Available: {inStockCount}</span>
        <span className="demo-badge demo-badge-red">Out of Stock: {outOfStockCount}</span>
      </div>

      {viewMode === 'cards' ? (
        <div className="demo-grid">
          {PRODUCTS.map((product) => (
            <div key={product.id} className="demo-card demo-stack">
              <div className="demo-between">
                <span className={CATEGORY_BADGE_CLASS[product.category] || 'demo-badge'}>
                  {product.category}
                </span>
                <span className="demo-muted">★ {product.rating.toFixed(1)}</span>
              </div>

              <div>
                <div style={{ fontWeight: 700, fontSize: 15 }}>{product.name}</div>
                <div className="demo-muted">SKU #{product.id}</div>
              </div>

              <div className="demo-between">
                <span style={{ fontSize: 18, fontWeight: 700 }}>
                  {formatPrice(product.price)}
                </span>
                {renderStockBadge(product.stock)}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="demo-card">
          <div className="demo-table-wrap">
            <table className="demo-table">
              <thead>
                <tr>
                  <th>SKU</th>
                  <th>Product</th>
                  <th>Category</th>
                  <th>Price</th>
                  <th>Rating</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {PRODUCTS.map((product) => (
                  <tr key={product.id}>
                    <td className="demo-muted">#{product.id}</td>
                    <td style={{ fontWeight: 600 }}>{product.name}</td>
                    <td>
                      <span className={CATEGORY_BADGE_CLASS[product.category] || 'demo-badge'}>
                        {product.category}
                      </span>
                    </td>
                    <td style={{ fontWeight: 600 }}>{formatPrice(product.price)}</td>
                    <td>★ {product.rating.toFixed(1)}</td>
                    <td>{renderStockBadge(product.stock)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
