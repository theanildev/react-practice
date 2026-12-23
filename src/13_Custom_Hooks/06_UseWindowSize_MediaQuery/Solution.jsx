import React, { useState } from 'react';
import { useWindowSize } from './useWindowSize';
import { useMediaQuery } from './useMediaQuery';

const PREVIEW_ITEMS = [
  { id: 1, title: 'Analytics Card', value: '12.4k visits' },
  { id: 2, title: 'Conversion Rate', value: '4.82%' },
  { id: 3, title: 'Active Sessions', value: '318 online' },
  { id: 4, title: 'Latency (p95)', value: '142 ms' },
];

export default function Solution() {
  const { width, height } = useWindowSize();
  const isMobile = useMediaQuery('(max-width: 639px)');
  const isTablet = useMediaQuery('(min-width: 640px) and (max-width: 1023px)');
  const isDesktop = useMediaQuery('(min-width: 1024px) and (max-width: 1279px)');
  const isWide = useMediaQuery('(min-width: 1280px)');
  const prefersDark = useMediaQuery('(prefers-color-scheme: dark)');
  const prefersReducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)');

  const [overrideBreakpoint, setOverrideBreakpoint] = useState('auto');

  const liveBreakpoint = isWide ? 'Wide' : isDesktop ? 'Desktop' : isTablet ? 'Tablet' : 'Mobile';
  const activeBreakpoint = overrideBreakpoint === 'auto' ? liveBreakpoint : overrideBreakpoint;

  const columnCount =
    activeBreakpoint === 'Wide'
      ? 4
      : activeBreakpoint === 'Desktop'
      ? 3
      : activeBreakpoint === 'Tablet'
      ? 2
      : 1;

  const queryRows = [
    { label: 'Mobile', query: '(max-width: 639px)', match: isMobile },
    { label: 'Tablet', query: '(min-width: 640px) and (max-width: 1023px)', match: isTablet },
    { label: 'Desktop', query: '(min-width: 1024px) and (max-width: 1279px)', match: isDesktop },
    { label: 'Wide', query: '(min-width: 1280px)', match: isWide },
    { label: 'Prefers Dark', query: '(prefers-color-scheme: dark)', match: prefersDark },
    { label: 'Reduced Motion', query: '(prefers-reduced-motion: reduce)', match: prefersReducedMotion },
  ];

  return (
    <div className="demo-stack">
      <div className="demo-card">
        <div className="demo-between">
          <div>
            <h3 className="demo-title">useWindowSize &amp; useMediaQuery</h3>
            <p className="demo-subtitle" style={{ marginBottom: 0 }}>
              Resize your browser window or use the preview pills below to test adaptive layouts.
            </p>
          </div>
          <span className="demo-badge demo-badge-green">Live: {liveBreakpoint}</span>
        </div>

        <div className="demo-grid" style={{ marginTop: 14 }}>
          <div className="demo-card-muted">
            <div className="demo-muted">Viewport Dimensions</div>
            <div style={{ fontSize: 22, fontWeight: 700, fontFamily: 'var(--font-mono)' }}>
              {width} × {height}px
            </div>
          </div>
          <div className="demo-card-muted">
            <div className="demo-muted">Orientation</div>
            <div style={{ fontSize: 20, fontWeight: 700 }}>
              {width >= height ? 'Landscape' : 'Portrait'}
            </div>
          </div>
          <div className="demo-card-muted">
            <div className="demo-muted">Active Grid Columns</div>
            <div style={{ fontSize: 20, fontWeight: 700, color: 'var(--primary)' }}>
              {columnCount} {columnCount === 1 ? 'column' : 'columns'}
            </div>
          </div>
        </div>
      </div>

      <div className="demo-card">
        <div className="demo-between" style={{ marginBottom: 12 }}>
          <strong>Adaptive Grid Preview</strong>
          <div className="demo-row">
            {['auto', 'Mobile', 'Tablet', 'Desktop', 'Wide'].map((bp) => (
              <button
                key={bp}
                className={`demo-pill-btn ${overrideBreakpoint === bp ? 'active' : ''}`}
                onClick={() => setOverrideBreakpoint(bp)}
              >
                {bp === 'auto' ? `Auto (${liveBreakpoint})` : bp}
              </button>
            ))}
          </div>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: `repeat(${columnCount}, minmax(0, 1fr))`,
            gap: 12,
          }}
        >
          {PREVIEW_ITEMS.map((item) => (
            <div key={item.id} className="demo-card-muted">
              <div className="demo-muted">{item.title}</div>
              <div style={{ fontSize: 18, fontWeight: 700, marginTop: 4 }}>{item.value}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="demo-card">
        <strong style={{ display: 'block', marginBottom: 10 }}>Evaluated Media Queries</strong>
        <div className="demo-table-wrap">
          <table className="demo-table">
            <thead>
              <tr>
                <th>Label</th>
                <th>CSS Media Query</th>
                <th>Matches</th>
              </tr>
            </thead>
            <tbody>
              {queryRows.map((row) => (
                <tr key={row.label}>
                  <td><strong>{row.label}</strong></td>
                  <td><code>{row.query}</code></td>
                  <td>
                    <span className={`demo-badge ${row.match ? 'demo-badge-green' : 'demo-badge-slate'}`}>
                      {row.match ? 'true' : 'false'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
