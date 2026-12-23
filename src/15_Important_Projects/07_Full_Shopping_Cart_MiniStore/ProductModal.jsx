import React from 'react';

export default function ProductModal({ product, onClose, onAddToCart }) {
  if (!product) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={product.name}
      onClick={onClose}
      style={{
        position: 'fixed',
        inset: 0,
        background: 'rgba(15, 23, 42, 0.52)',
        display: 'grid',
        placeItems: 'center',
        padding: 20,
        zIndex: 1100,
      }}
    >
      <div
        className="demo-card"
        style={{ maxWidth: 460, width: '100%' }}
        onClick={(e) => e.stopPropagation()}
      >
        <div
          style={{
            background: product.accent,
            borderRadius: 8,
            padding: 24,
            textAlign: 'center',
            fontSize: 56,
            marginBottom: 14,
          }}
        >
          {product.icon}
        </div>

        <div className="demo-between" style={{ marginBottom: 6 }}>
          <span className="demo-badge">{product.category}</span>
          <span className="demo-badge demo-badge-amber">★ {product.rating}</span>
        </div>

        <h3 className="demo-title" style={{ marginBottom: 4 }}>{product.name}</h3>
        <div style={{ fontSize: 22, fontWeight: 700, color: 'var(--primary)', marginBottom: 10 }}>
          ${product.price.toFixed(2)}
        </div>
        <p className="demo-muted" style={{ marginTop: 0 }}>{product.description}</p>

        <div className="demo-row" style={{ marginBottom: 16 }}>
          {product.specs.map((spec) => (
            <span key={spec} className="demo-badge demo-badge-slate">
              {spec}
            </span>
          ))}
        </div>

        <div className="demo-row" style={{ justifyContent: 'flex-end' }}>
          <button className="demo-btn demo-btn-sm" onClick={onClose}>
            Close
          </button>
          <button
            className="demo-btn demo-btn-primary demo-btn-sm"
            onClick={() => {
              onAddToCart(product);
              onClose();
            }}
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}
