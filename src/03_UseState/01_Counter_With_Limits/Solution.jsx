import React, { useState } from 'react';

export default function Solution() {
  const [min, setMin] = useState(0);
  const [max, setMax] = useState(10);
  const [step, setStep] = useState(1);
  const [count, setCount] = useState(0);

  const safeStep = Math.max(1, Number(step) || 1);
  const atMin = count <= min;
  const atMax = count >= max;

  const clamp = (value, lo = min, hi = max) => Math.min(hi, Math.max(lo, value));

  const handleDecrement = () => {
    setCount((prev) => clamp(prev - safeStep));
  };

  const handleIncrement = () => {
    setCount((prev) => clamp(prev + safeStep));
  };

  const handleReset = () => {
    setCount(clamp(0));
  };

  const handleMinChange = (value) => {
    const nextMin = Number(value);
    if (Number.isNaN(nextMin) || nextMin >= max) return;
    setMin(nextMin);
    setCount((prev) => Math.max(nextMin, prev));
  };

  const handleMaxChange = (value) => {
    const nextMax = Number(value);
    if (Number.isNaN(nextMax) || nextMax <= min) return;
    setMax(nextMax);
    setCount((prev) => Math.min(nextMax, prev));
  };

  return (
    <div className="demo-stack">
      <div className="demo-card demo-stack" style={{ textAlign: 'center' }}>
        <span className="demo-muted">Current Value (Range: {min} to {max})</span>
        <div style={{ fontSize: 48, fontWeight: 800, color: '#0f172a' }}>{count}</div>

        <div className="demo-row" style={{ justifyContent: 'center' }}>
          <button
            type="button"
            className="demo-btn"
            disabled={atMin}
            onClick={handleDecrement}
          >
            -{safeStep}
          </button>
          <button
            type="button"
            className="demo-btn demo-btn-primary"
            disabled={atMax}
            onClick={handleIncrement}
          >
            +{safeStep}
          </button>
          <button type="button" className="demo-btn" onClick={handleReset}>
            Reset
          </button>
        </div>

        {atMax && (
          <div className="demo-alert demo-alert-warning">
            Maximum limit (<strong>{max}</strong>) reached. Increment button is disabled.
          </div>
        )}
        {atMin && (
          <div className="demo-alert demo-alert-warning">
            Minimum limit (<strong>{min}</strong>) reached. Decrement button is disabled.
          </div>
        )}
      </div>

      {/* Configuration Controls */}
      <div className="demo-card-muted">
        <div className="demo-grid">
          <div>
            <label className="demo-label" htmlFor="cnt-min">
              Min Limit
            </label>
            <input
              id="cnt-min"
              type="number"
              className="demo-input"
              style={{ width: '100%' }}
              value={min}
              onChange={(e) => handleMinChange(e.target.value)}
            />
          </div>
          <div>
            <label className="demo-label" htmlFor="cnt-max">
              Max Limit
            </label>
            <input
              id="cnt-max"
              type="number"
              className="demo-input"
              style={{ width: '100%' }}
              value={max}
              onChange={(e) => handleMaxChange(e.target.value)}
            />
          </div>
          <div>
            <label className="demo-label" htmlFor="cnt-step">
              Step Size
            </label>
            <input
              id="cnt-step"
              type="number"
              min={1}
              className="demo-input"
              style={{ width: '100%' }}
              value={step}
              onChange={(e) => setStep(e.target.value)}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
