import React, { useState } from 'react';
import { GALLERY_ITEMS } from './galleryItems';

export default function Solution() {
  const [activeId, setActiveId] = useState(null);
  const [hoverCount, setHoverCount] = useState(0);

  const activeItem = GALLERY_ITEMS.find((item) => item.id === activeId) || null;

  const handleEnter = (id) => {
    setActiveId(id);
    setHoverCount((prev) => prev + 1);
  };

  const handleLeave = () => {
    setActiveId(null);
  };

  return (
    <div className="demo-stack">
      <div className="demo-card">
        <div className="demo-between">
          <div>
            <h3 className="demo-title">Hover Tooltip Gallery</h3>
            <p className="demo-subtitle">
              Hover (or Tab-focus) any card to highlight it and reveal its rich tooltip.
            </p>
          </div>
          <span className="demo-badge demo-badge-slate">Tooltips viewed: {hoverCount}</span>
        </div>

        <div className="demo-grid" style={{ marginTop: 14 }}>
          {GALLERY_ITEMS.map((item) => {
            const isActive = item.id === activeId;
            return (
              <div
                key={item.id}
                tabIndex={0}
                onMouseEnter={() => handleEnter(item.id)}
                onMouseLeave={handleLeave}
                onFocus={() => handleEnter(item.id)}
                onBlur={handleLeave}
                style={{
                  position: 'relative',
                  padding: 16,
                  borderRadius: 10,
                  background: isActive ? '#f8fafc' : '#fff',
                  border: `2px solid ${isActive ? item.color : 'var(--border)'}`,
                  boxShadow: isActive ? 'var(--shadow)' : 'var(--shadow-sm)',
                  transform: isActive ? 'translateY(-2px)' : 'none',
                  transition: 'all 0.15s ease',
                  cursor: 'pointer',
                  outline: 'none',
                }}
              >
                <div className="demo-between" style={{ marginBottom: 8 }}>
                  <strong style={{ color: isActive ? item.color : 'var(--text)' }}>
                    {item.title}
                  </strong>
                  <span className="demo-badge demo-badge-slate">{item.tag}</span>
                </div>
                <p className="demo-muted" style={{ margin: 0 }}>
                  {item.shortDesc}
                </p>

                {isActive && (
                  <div
                    role="tooltip"
                    style={{
                      position: 'absolute',
                      left: 10,
                      right: 10,
                      bottom: 'calc(100% + 8px)',
                      background: '#0f172a',
                      color: '#f8fafc',
                      padding: '10px 12px',
                      borderRadius: 8,
                      fontSize: 12,
                      boxShadow: '0 8px 24px rgba(15, 23, 42, 0.25)',
                      zIndex: 20,
                      pointerEvents: 'none',
                    }}
                  >
                    <div style={{ fontWeight: 700, marginBottom: 3 }}>{item.title}</div>
                    <div>{item.tooltip}</div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      <div className="demo-card-muted">
        <div className="demo-muted" style={{ fontSize: 12, marginBottom: 4 }}>
          Active Inspector Panel
        </div>
        {activeItem ? (
          <div>
            <strong>{activeItem.title}:</strong> {activeItem.tip}
          </div>
        ) : (
          <div className="demo-muted">
            Hover or focus any hook card above to inspect its best-practice tip here.
          </div>
        )}
      </div>
    </div>
  );
}
