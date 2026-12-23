import React, { useEffect, useState } from 'react';

const BREAKPOINTS = [
  { key: 'xs', label: 'XS (< 640px)', min: 0, badge: 'demo-badge-red' },
  { key: 'sm', label: 'SM (640–767px)', min: 640, badge: 'demo-badge-amber' },
  { key: 'md', label: 'MD (768–1023px)', min: 768, badge: 'demo-badge' },
  { key: 'lg', label: 'LG (1024–1279px)', min: 1024, badge: 'demo-badge-green' },
  { key: 'xl', label: 'XL (1280px+)', min: 1280, badge: 'demo-badge-green' },
];

function getBreakpoint(width) {
  if (width >= 1280) return BREAKPOINTS[4];
  if (width >= 1024) return BREAKPOINTS[3];
  if (width >= 768) return BREAKPOINTS[2];
  if (width >= 640) return BREAKPOINTS[1];
  return BREAKPOINTS[0];
}

export default function Solution() {
  const [viewport, setViewport] = useState(() => ({
    width: window.innerWidth,
    height: window.innerHeight,
  }));
  const [resizeCount, setResizeCount] = useState(0);

  useEffect(() => {
    const handleResize = () => {
      setViewport({
        width: window.innerWidth,
        height: window.innerHeight,
      });
      setResizeCount((prev) => prev + 1);
    };

    window.addEventListener('resize', handleResize);

    // Must pass the exact same handleResize reference to remove it cleanly.
    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  const activeBp = getBreakpoint(viewport.width);
  const orientation = viewport.width >= viewport.height ? 'Landscape' : 'Portrait';
  const aspectRatio = viewport.height > 0 ? (viewport.width / viewport.height).toFixed(2) : '0.00';

  return (
    <div className="demo-stack">
      <div className="demo-card">
        <div className="demo-between">
          <div>
            <h3 className="demo-title">Window Resize Tracker</h3>
            <p className="demo-subtitle">
              Resize your browser window to watch live dimensions and breakpoint changes.
            </p>
          </div>
          <span className={`demo-badge ${activeBp.badge}`}>
            Breakpoint: {activeBp.key.toUpperCase()}
          </span>
        </div>

        <div className="demo-grid" style={{ marginBottom: 16 }}>
          <div className="demo-card-muted">
            <div className="demo-muted">Width</div>
            <div style={{ fontSize: 28, fontWeight: 700, fontFamily: 'var(--font-mono)' }}>
              {viewport.width}px
            </div>
          </div>
          <div className="demo-card-muted">
            <div className="demo-muted">Height</div>
            <div style={{ fontSize: 28, fontWeight: 700, fontFamily: 'var(--font-mono)' }}>
              {viewport.height}px
            </div>
          </div>
          <div className="demo-card-muted">
            <div className="demo-muted">Orientation</div>
            <div style={{ fontSize: 22, fontWeight: 700 }}>{orientation}</div>
            <div className="demo-muted">Ratio: {aspectRatio}:1</div>
          </div>
          <div className="demo-card-muted">
            <div className="demo-muted">Resize Events</div>
            <div style={{ fontSize: 28, fontWeight: 700, fontFamily: 'var(--font-mono)' }}>
              {resizeCount}
            </div>
          </div>
        </div>

        <h4 className="demo-label">Breakpoint Scale</h4>
        <div className="demo-row">
          {BREAKPOINTS.map((bp) => {
            const isActive = bp.key === activeBp.key;
            return (
              <span
                key={bp.key}
                className={`demo-badge ${isActive ? bp.badge : 'demo-badge-slate'}`}
                style={{
                  padding: '6px 12px',
                  opacity: isActive ? 1 : 0.55,
                  outline: isActive ? '2px solid currentColor' : 'none',
                }}
              >
                {bp.label}
              </span>
            );
          })}
        </div>
      </div>

      <div className="demo-alert demo-alert-info">
        <strong>Why cleanup matters:</strong> Without <code>removeEventListener</code>, every mount/unmount cycle leaves a ghost listener that still calls <code>setState</code> whenever the user resizes the window.
      </div>
    </div>
  );
}
