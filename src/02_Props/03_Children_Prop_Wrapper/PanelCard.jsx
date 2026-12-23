import React from 'react';

export default function PanelCard({ header, footer, children, muted = false }) {
  return (
    <div
      className={muted ? 'demo-card-muted' : 'demo-card'}
      style={{ padding: 0, overflow: 'hidden' }}
    >
      {/* Optional header slot */}
      {header && (
        <div
          style={{
            padding: '12px 18px',
            borderBottom: '1px solid #e2e8f0',
            backgroundColor: '#f8fafc',
          }}
        >
          {header}
        </div>
      )}

      {/* Main body passed between opening and closing tags */}
      <div style={{ padding: 18 }}>{children}</div>

      {/* Optional footer slot */}
      {footer && (
        <div
          style={{
            padding: '10px 18px',
            borderTop: '1px solid #e2e8f0',
            backgroundColor: '#f8fafc',
          }}
        >
          {footer}
        </div>
      )}
    </div>
  );
}
