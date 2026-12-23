import React, { useState } from 'react';
import { usePrevious } from './usePrevious';
import { useHover } from './useHover';

const INFO_CARDS = [
  {
    title: 'useRef Memory',
    tag: 'Refs',
    summary: 'Refs persist across renders without triggering a re-render when mutated.',
    detail: 'Ideal for storing previous values, timers, or direct DOM element references.',
  },
  {
    title: 'Event Symmetry',
    tag: 'Cleanup',
    summary: 'Every addEventListener needs a matching removeEventListener in cleanup.',
    detail: 'Prevents duplicate listeners and memory leaks when components unmount.',
  },
  {
    title: 'JS-Driven Hover',
    tag: 'Interaction',
    summary: 'Tracking hover in React state lets you conditionally mount tooltips or load previews.',
    detail: 'Combine with keyboard focus events when building fully accessible widgets.',
  },
];

function HoverCard({ card }) {
  const [cardRef, isHovered] = useHover();

  return (
    <div
      ref={cardRef}
      className="demo-card-muted"
      style={{
        transition: 'transform 0.15s ease, border-color 0.15s ease, background 0.15s ease',
        transform: isHovered ? 'translateY(-3px)' : 'none',
        borderColor: isHovered ? 'var(--primary)' : undefined,
        background: isHovered ? 'var(--primary-soft)' : undefined,
        cursor: 'pointer',
      }}
    >
      <div className="demo-between" style={{ marginBottom: 6 }}>
        <strong>{card.title}</strong>
        <span className={`demo-badge ${isHovered ? 'demo-badge-green' : 'demo-badge-slate'}`}>
          {isHovered ? 'Hovering' : card.tag}
        </span>
      </div>
      <p className="demo-muted" style={{ margin: 0 }}>{card.summary}</p>
      {isHovered && (
        <div
          style={{
            marginTop: 10,
            paddingTop: 8,
            borderTop: '1px solid #c7d2fe',
            fontSize: 12,
            color: '#312e81',
          }}
        >
          {card.detail}
        </div>
      )}
    </div>
  );
}

export default function Solution() {
  const [price, setPrice] = useState(185.0);
  const prevPrice = usePrevious(price);

  const hasPrevious = typeof prevPrice === 'number';
  const delta = hasPrevious ? price - prevPrice : 0;
  const pct = hasPrevious && prevPrice !== 0 ? (delta / prevPrice) * 100 : 0;

  const adjustPrice = (amount) => {
    setPrice((p) => Math.max(1, Number((p + amount).toFixed(2))));
  };

  const simulateRandomTick = () => {
    const move = Number(((Math.random() - 0.48) * 12).toFixed(2));
    adjustPrice(move === 0 ? 1.25 : move);
  };

  return (
    <div className="demo-stack">
      <div className="demo-card">
        <div className="demo-between">
          <div>
            <h3 className="demo-title">Stock Price Delta Tracker (usePrevious)</h3>
            <p className="demo-subtitle" style={{ marginBottom: 0 }}>
              Update the stock price to compare the current render against the previous value stored via <code>useRef</code>.
            </p>
          </div>
          <span className="demo-badge">AAPL · Demo</span>
        </div>

        <div className="demo-grid" style={{ marginTop: 14 }}>
          <div className="demo-card-muted">
            <div className="demo-muted">Previous Price</div>
            <div style={{ fontSize: 22, fontWeight: 700, color: 'var(--text-muted)' }}>
              {hasPrevious ? `$${prevPrice.toFixed(2)}` : '—'}
            </div>
          </div>

          <div className="demo-card-muted">
            <div className="demo-muted">Current Price</div>
            <div style={{ fontSize: 22, fontWeight: 700 }}>${price.toFixed(2)}</div>
          </div>

          <div className="demo-card-muted">
            <div className="demo-muted">Change (Delta)</div>
            <div style={{ marginTop: 4 }}>
              {!hasPrevious ? (
                <span className="demo-badge demo-badge-slate">Initial Render</span>
              ) : delta > 0 ? (
                <span className="demo-badge demo-badge-green">
                  ▲ +${delta.toFixed(2)} (+{pct.toFixed(2)}%)
                </span>
              ) : delta < 0 ? (
                <span className="demo-badge demo-badge-red">
                  ▼ -${Math.abs(delta).toFixed(2)} ({pct.toFixed(2)}%)
                </span>
              ) : (
                <span className="demo-badge demo-badge-slate">No Change</span>
              )}
            </div>
          </div>
        </div>

        <div className="demo-row" style={{ marginTop: 14 }}>
          <button className="demo-btn demo-btn-success demo-btn-sm" onClick={() => adjustPrice(3.5)}>
            +$3.50
          </button>
          <button className="demo-btn demo-btn-danger demo-btn-sm" onClick={() => adjustPrice(-5.0)}>
            −$5.00
          </button>
          <button className="demo-btn demo-btn-primary demo-btn-sm" onClick={simulateRandomTick}>
            Random Tick
          </button>
          <button className="demo-btn demo-btn-sm" onClick={() => setPrice(185.0)}>
            Reset to $185
          </button>
        </div>
      </div>

      <div className="demo-card">
        <h3 className="demo-title">Hoverable Info Cards (useHover)</h3>
        <p className="demo-subtitle">
          Move your pointer over any card to trigger its isolated <code>useHover</code> state and reveal extra notes.
        </p>
        <div className="demo-grid">
          {INFO_CARDS.map((card) => (
            <HoverCard key={card.title} card={card} />
          ))}
        </div>
      </div>
    </div>
  );
}
