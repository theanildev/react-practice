import React, { useRef, useState } from 'react';

export default function Solution() {
  const inputRef = useRef(null);
  const boxRef = useRef(null);

  const [metrics, setMetrics] = useState(null);
  const [lastAction, setLastAction] = useState('Ready — click any DOM action button.');
  const [classActive, setClassActive] = useState(false);

  const handleFocus = () => {
    if (!inputRef.current) return;
    inputRef.current.focus();
    inputRef.current.select();
    setLastAction('Called inputRef.current.focus() and .select()');
  };

  const handleScrollToBox = () => {
    if (!boxRef.current) return;
    boxRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
    setLastAction('Called boxRef.current.scrollIntoView({ behavior: "smooth", block: "center" })');
  };

  const handleMeasure = () => {
    if (!boxRef.current) return;
    const rect = boxRef.current.getBoundingClientRect();
    setMetrics({
      width: Math.round(rect.width),
      height: Math.round(rect.height),
      top: Math.round(rect.top),
      left: Math.round(rect.left),
    });
    setLastAction('Measured target box using getBoundingClientRect()');
  };

  const handleToggleClass = () => {
    if (!boxRef.current) return;
    const toggled = boxRef.current.classList.toggle('demo-alert-success');
    setClassActive(toggled);
    setLastAction(`classList.toggle("demo-alert-success") -> ${toggled}`);
  };

  const handlePulseStyle = () => {
    const el = boxRef.current;
    if (!el) return;
    const isExpanded = el.dataset.styled === 'true';
    if (isExpanded) {
      el.style.transform = 'scale(1) rotate(0deg)';
      el.style.borderWidth = '2px';
      el.style.borderColor = '#cbd5e1';
      el.dataset.styled = 'false';
      setLastAction('Reset inline style directly on boxRef.current.style');
    } else {
      el.style.transform = 'scale(1.02) rotate(-1deg)';
      el.style.borderWidth = '3px';
      el.style.borderColor = '#4f46e5';
      el.dataset.styled = 'true';
      setLastAction('Applied inline transform & border via boxRef.current.style');
    }
  };

  const handleReset = () => {
    const el = boxRef.current;
    if (el) {
      el.classList.remove('demo-alert-success');
      el.style.transform = '';
      el.style.borderWidth = '2px';
      el.style.borderColor = '#cbd5e1';
      el.dataset.styled = 'false';
    }
    setClassActive(false);
    setMetrics(null);
    setLastAction('Target box restored to default state.');
  };

  return (
    <div className="demo-stack">
      <div className="demo-card">
        <h3 className="demo-title">Safe DOM Manipulation Lab (<code>useRef</code>)</h3>
        <p className="demo-subtitle">
          All imperative operations stay safely scoped to React refs — zero global DOM queries and zero HTML injection.
        </p>

        <div className="demo-row" style={{ marginBottom: 14 }}>
          <input
            ref={inputRef}
            className="demo-input"
            defaultValue="Focus & select me via ref!"
            style={{ minWidth: 240, flex: 1 }}
          />
          <button className="demo-btn demo-btn-primary demo-btn-sm" onClick={handleFocus}>
            Focus Input
          </button>
        </div>

        <div className="demo-row">
          <button className="demo-btn demo-btn-sm" onClick={handleScrollToBox}>
            Scroll Into View
          </button>
          <button className="demo-btn demo-btn-sm" onClick={handleMeasure}>
            Measure Rect
          </button>
          <button className="demo-btn demo-btn-success demo-btn-sm" onClick={handleToggleClass}>
            Toggle classList
          </button>
          <button className="demo-btn demo-btn-warning demo-btn-sm" onClick={handlePulseStyle}>
            Update Inline Style
          </button>
          <button className="demo-btn demo-btn-sm" onClick={handleReset}>
            Reset Box
          </button>
        </div>

        <div className="demo-alert demo-alert-info" style={{ marginTop: 12 }}>
          <strong>Last Action:</strong> {lastAction}
        </div>
      </div>

      {/* Target DOM element controlled safely via boxRef */}
      <div
        ref={boxRef}
        className="demo-card-muted"
        style={{
          borderStyle: 'dashed',
          borderWidth: 2,
          borderColor: '#cbd5e1',
          padding: 28,
          transition: 'transform 0.25s ease, border-color 0.25s ease, background 0.25s ease',
        }}
      >
        <div className="demo-between">
          <div>
            <h4 style={{ margin: '0 0 6px' }}>Target Ref Element</h4>
            <p className="demo-muted" style={{ margin: 0 }}>
              Attached to <code>boxRef</code>. Try toggling <code>classList</code>, updating inline style, or measuring geometry.
            </p>
          </div>
          <span className={`demo-badge ${classActive ? 'demo-badge-green' : 'demo-badge-slate'}`}>
            classList: {classActive ? 'ON' : 'OFF'}
          </span>
        </div>

        {metrics && (
          <div className="demo-grid" style={{ marginTop: 16 }}>
            <div className="demo-card">
              <div className="demo-muted">Width × Height</div>
              <strong>{metrics.width}px × {metrics.height}px</strong>
            </div>
            <div className="demo-card">
              <div className="demo-muted">Top Offset</div>
              <strong>{metrics.top}px</strong>
            </div>
            <div className="demo-card">
              <div className="demo-muted">Left Offset</div>
              <strong>{metrics.left}px</strong>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
