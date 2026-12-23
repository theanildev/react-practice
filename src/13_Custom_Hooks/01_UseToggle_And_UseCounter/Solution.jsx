import React from 'react';
import { useToggle } from './useToggle';
import { useCounter } from './useCounter';

export default function Solution() {
  // Two independent instances of useToggle
  const [isModalOpen, toggleModal, openModal, closeModal] = useToggle(false);
  const [isDarkPanel, toggleDarkPanel] = useToggle(false);
  const [showDetails, toggleDetails] = useToggle(true);

  // Two independent instances of useCounter with different bounds & steps
  const quantity = useCounter({ initial: 1, min: 1, max: 10, step: 1 });
  const volume = useCounter({ initial: 50, min: 0, max: 100, step: 10 });

  const unitPrice = 24.5;
  const darkPanelStyle = isDarkPanel
    ? { background: '#0f172a', color: '#f8fafc', borderColor: '#334155' }
    : undefined;

  return (
    <div className="demo-stack">
      <div className="demo-card">
        <h3 className="demo-title">useToggle &amp; useCounter Demo</h3>
        <p className="demo-subtitle">
          Each hook call creates its own isolated state, letting you reuse clean logic across unrelated widgets.
        </p>

        <div className="demo-grid">
          {/* Widget 1: Dark panel toggle */}
          <div className="demo-card-muted" style={darkPanelStyle}>
            <div className="demo-between" style={{ marginBottom: 8 }}>
              <strong>Theme Panel</strong>
              <span className={`demo-badge ${isDarkPanel ? 'demo-badge-amber' : 'demo-badge-slate'}`}>
                {isDarkPanel ? 'Dark Mode' : 'Light Mode'}
              </span>
            </div>
            <p className="demo-muted" style={{ color: isDarkPanel ? '#cbd5e1' : undefined, marginTop: 0 }}>
              Powered by <code>useToggle(false)</code>.
            </p>
            <div className="demo-row">
              <button className="demo-btn demo-btn-primary demo-btn-sm" onClick={toggleDarkPanel}>
                Toggle Dark Panel
              </button>
              <button className="demo-btn demo-btn-sm" onClick={toggleDetails}>
                {showDetails ? 'Hide Tip' : 'Show Tip'}
              </button>
            </div>
            {showDetails && (
              <p style={{ fontSize: 12, marginTop: 10, marginBottom: 0, opacity: 0.85 }}>
                Tip: Returning a tuple lets callers name each state variable freely.
              </p>
            )}
          </div>

          {/* Widget 2: Modal trigger toggle */}
          <div className="demo-card-muted">
            <div className="demo-between" style={{ marginBottom: 8 }}>
              <strong>Modal Dialog</strong>
              <span className={`demo-badge ${isModalOpen ? 'demo-badge-green' : 'demo-badge-slate'}`}>
                {isModalOpen ? 'Open' : 'Closed'}
              </span>
            </div>
            <p className="demo-muted" style={{ marginTop: 0 }}>
              Uses explicit <code>openModal</code>, <code>closeModal</code>, and <code>toggleModal</code> helpers.
            </p>
            <div className="demo-row">
              <button className="demo-btn demo-btn-primary demo-btn-sm" onClick={openModal}>
                Open Modal
              </button>
              <button className="demo-btn demo-btn-sm" onClick={toggleModal}>
                Toggle
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Quantity & Volume widgets using useCounter */}
      <div className="demo-grid">
        <div className="demo-card">
          <div className="demo-between" style={{ marginBottom: 8 }}>
            <h4 style={{ margin: 0 }}>Product Quantity</h4>
            <span className="demo-badge">min 1 · max 10 · step 1</span>
          </div>
          <div className="demo-row" style={{ margin: '12px 0' }}>
            <button
              className="demo-btn demo-btn-sm"
              onClick={quantity.decrement}
              disabled={quantity.isAtMin}
              aria-label="Decrease quantity"
            >
              −
            </button>
            <strong style={{ fontSize: 22, minWidth: 36, textAlign: 'center' }}>{quantity.count}</strong>
            <button
              className="demo-btn demo-btn-sm"
              onClick={quantity.increment}
              disabled={quantity.isAtMax}
              aria-label="Increase quantity"
            >
              +
            </button>
            <button className="demo-btn demo-btn-sm" onClick={quantity.reset}>
              Reset
            </button>
          </div>
          <div className="demo-muted">
            Unit: ${unitPrice.toFixed(2)} · Subtotal: <strong>${(quantity.count * unitPrice).toFixed(2)}</strong>
          </div>
        </div>

        <div className="demo-card">
          <div className="demo-between" style={{ marginBottom: 8 }}>
            <h4 style={{ margin: 0 }}>Volume Level</h4>
            <span className="demo-badge demo-badge-green">min 0 · max 100 · step 10</span>
          </div>
          <div style={{ height: 10, background: '#e2e8f0', borderRadius: 999, overflow: 'hidden', margin: '12px 0' }}>
            <div
              style={{
                width: `${volume.count}%`,
                height: '100%',
                background: volume.count > 80 ? '#d97706' : '#059669',
                transition: 'width 0.15s ease',
              }}
            />
          </div>
          <div className="demo-between">
            <div className="demo-row">
              <button className="demo-btn demo-btn-sm" onClick={volume.decrement} disabled={volume.isAtMin}>
                −10
              </button>
              <strong>{volume.count}%</strong>
              <button className="demo-btn demo-btn-sm" onClick={volume.increment} disabled={volume.isAtMax}>
                +10
              </button>
            </div>
            <button className="demo-btn demo-btn-sm" onClick={() => volume.setCount(100)}>
              Max
            </button>
          </div>
        </div>
      </div>

      {/* Simple inline modal overlay */}
      {isModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={closeModal}
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(15, 23, 42, 0.5)',
            display: 'grid',
            placeItems: 'center',
            padding: 20,
            zIndex: 1000,
          }}
        >
          <div className="demo-card" style={{ maxWidth: 420, width: '100%' }} onClick={(e) => e.stopPropagation()}>
            <div className="demo-between" style={{ marginBottom: 10 }}>
              <h3 className="demo-title" style={{ margin: 0 }}>Reusable Modal</h3>
              <button className="demo-btn demo-btn-sm" onClick={closeModal}>✕</button>
            </div>
            <p className="demo-muted" style={{ marginTop: 0 }}>
              This modal is controlled by <code>useToggle(false)</code>. Your current cart quantity is{' '}
              <strong>{quantity.count}</strong> and volume is <strong>{volume.count}%</strong>.
            </p>
            <div className="demo-row" style={{ justifyContent: 'flex-end' }}>
              <button className="demo-btn demo-btn-primary demo-btn-sm" onClick={closeModal}>
                Got it
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
