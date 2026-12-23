import React from 'react';
import RatingBadge from './RatingBadge';

export default function ProductCard({ product, onAddToCart }) {
  const { name, category, pricing, rating, inStock } = product;
  const finalPrice = pricing.original * (1 - pricing.discountPercent / 100);

  return (
    <div className="demo-card demo-stack" style={{ justifyContent: 'space-between' }}>
      <div className="demo-stack">
        <div className="demo-between">
          <span className="demo-badge demo-badge-slate">{category}</span>
          <RatingBadge score={rating.score} count={rating.count} />
        </div>

        <h4 className="demo-title" style={{ marginBottom: 0 }}>
          {name}
        </h4>

        <div className="demo-row">
          <strong style={{ fontSize: 18 }}>${finalPrice.toFixed(2)}</strong>
          {pricing.discountPercent > 0 && (
            <>
              <span
                className="demo-muted"
                style={{ textDecoration: 'line-through' }}
              >
                ${pricing.original.toFixed(2)}
              </span>
              <span className="demo-badge demo-badge-amber">
                -{pricing.discountPercent}%
              </span>
            </>
          )}
        </div>
      </div>

      <button
        type="button"
        className="demo-btn demo-btn-primary"
        disabled={!inStock}
        onClick={() => onAddToCart({ ...product, finalPrice })}
      >
        {inStock ? 'Add to Cart' : 'Out of Stock'}
      </button>
    </div>
  );
}
