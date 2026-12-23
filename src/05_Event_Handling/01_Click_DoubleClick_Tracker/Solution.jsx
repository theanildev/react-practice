import React, { useRef, useState } from 'react';

const BADGE_BY_TYPE = {
  click: 'demo-badge',
  dblclick: 'demo-badge-green',
  contextmenu: 'demo-badge-amber',
};

export default function Solution() {
  const [counts, setCounts] = useState({ click: 0, dblclick: 0, contextmenu: 0 });
  const [lastEvent, setLastEvent] = useState('No interaction yet');
  const [log, setLog] = useState([]);
  const nextIdRef = useRef(1);

  const recordEvent = (eventType, e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.round(e.clientX - rect.left);
    const y = Math.round(e.clientY - rect.top);
    const modifiers = [
      e.ctrlKey ? 'Ctrl' : '',
      e.shiftKey ? 'Shift' : '',
      e.altKey ? 'Alt' : '',
    ].filter(Boolean);

    const entry = {
      id: nextIdRef.current++,
      type: eventType,
      coords: `(${x}, ${y})`,
      modifiers: modifiers.length ? modifiers.join('+') : 'None',
      time: new Date().toLocaleTimeString(),
    };

    setCounts((prev) => ({
      ...prev,
      [eventType]: prev[eventType] + 1,
    }));
    setLastEvent(`${eventType} at ${entry.coords}`);
    setLog((prev) => [entry, ...prev].slice(0, 8));
  };

  const handleClick = (e) => {
    recordEvent('click', e);
  };

  const handleDoubleClick = (e) => {
    recordEvent('dblclick', e);
  };

  const handleContextMenu = (e) => {
    // Prevent the native browser context menu from opening over the pad.
    e.preventDefault();
    recordEvent('contextmenu', e);
  };

  const handleReset = () => {
    setCounts({ click: 0, dblclick: 0, contextmenu: 0 });
    setLastEvent('No interaction yet');
    setLog([]);
  };

  return (
    <div className="demo-stack">
      <div className="demo-card">
        <div className="demo-between">
          <div>
            <h3 className="demo-title">Click &amp; Double-Click Tracker</h3>
            <p className="demo-subtitle">
              Try left-click, double-click, and right-click inside the interactive target box.
            </p>
          </div>
          <button type="button" className="demo-btn demo-btn-sm" onClick={handleReset}>
            Reset Stats
          </button>
        </div>

        <div
          role="button"
          tabIndex={0}
          onClick={handleClick}
          onDoubleClick={handleDoubleClick}
          onContextMenu={handleContextMenu}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              setCounts((prev) => ({ ...prev, click: prev.click + 1 }));
              setLastEvent(`keyboard (${e.key})`);
            }
          }}
          style={{
            border: '2px dashed var(--primary)',
            borderRadius: 12,
            background: 'var(--primary-soft)',
            padding: '38px 20px',
            textAlign: 'center',
            cursor: 'pointer',
            userSelect: 'none',
            marginBottom: 16,
          }}
        >
          <div style={{ fontSize: 18, fontWeight: 700, color: 'var(--primary)' }}>
            Interactive Target Box
          </div>
          <div className="demo-muted" style={{ marginTop: 6 }}>
            Left-click, double-click, or right-click anywhere here
          </div>
          <div style={{ marginTop: 10 }}>
            <span className="demo-badge demo-badge-slate">Last: {lastEvent}</span>
          </div>
        </div>

        <div className="demo-grid">
          <div className="demo-card-muted">
            <div className="demo-muted">Single Clicks</div>
            <div style={{ fontSize: 28, fontWeight: 700, color: 'var(--primary)' }}>{counts.click}</div>
          </div>
          <div className="demo-card-muted">
            <div className="demo-muted">Double Clicks</div>
            <div style={{ fontSize: 28, fontWeight: 700, color: 'var(--success)' }}>{counts.dblclick}</div>
          </div>
          <div className="demo-card-muted">
            <div className="demo-muted">Right Clicks</div>
            <div style={{ fontSize: 28, fontWeight: 700, color: 'var(--warning)' }}>{counts.contextmenu}</div>
          </div>
        </div>
      </div>

      <div className="demo-card">
        <h4 className="demo-title" style={{ fontSize: 15, marginBottom: 10 }}>
          Recent Event Log (last 8)
        </h4>
        {log.length === 0 ? (
          <p className="demo-muted" style={{ margin: 0 }}>
            Interact with the target box above to see events recorded in order.
          </p>
        ) : (
          <div className="demo-table-wrap">
            <table className="demo-table">
              <thead>
                <tr>
                  <th>Event</th>
                  <th>Position</th>
                  <th>Modifiers</th>
                  <th>Time</th>
                </tr>
              </thead>
              <tbody>
                {log.map((item) => (
                  <tr key={item.id}>
                    <td>
                      <span className={`demo-badge ${BADGE_BY_TYPE[item.type]}`}>{item.type}</span>
                    </td>
                    <td style={{ fontFamily: 'var(--font-mono)' }}>{item.coords}</td>
                    <td>{item.modifiers}</td>
                    <td className="demo-muted">{item.time}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
