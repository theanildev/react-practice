import React, { useRef, useState } from 'react';

const GRID_SIZE = 5;
const CENTER = { x: 2, y: 2 };

export default function Solution() {
  const [pos, setPos] = useState(CENTER);
  const [isFocused, setIsFocused] = useState(false);
  const [lastKey, setLastKey] = useState(null);
  const [shortcutNotice, setShortcutNotice] = useState('');
  const [history, setHistory] = useState([]);
  const nextIdRef = useRef(1);

  const pushHistory = (label, note) => {
    setHistory((prev) => [
      { id: nextIdRef.current++, label, note, time: new Date().toLocaleTimeString() },
      ...prev,
    ].slice(0, 6));
  };

  const handleKeyDown = (e) => {
    const key = e.key;
    const isSaveShortcut = (e.ctrlKey || e.metaKey) && key.toLowerCase() === 's';

    setLastKey({
      key: key === ' ' ? 'Space' : key,
      code: e.code,
      ctrl: e.ctrlKey,
      shift: e.shiftKey,
      alt: e.altKey,
      meta: e.metaKey,
    });

    if (isSaveShortcut) {
      e.preventDefault();
      setShortcutNotice('Intercepted Ctrl/Cmd + S — browser Save dialog prevented!');
      pushHistory('Ctrl/Cmd + S', 'Saved virtually');
      return;
    }

    if (key.startsWith('Arrow')) {
      e.preventDefault();
      setShortcutNotice(`Moved with ${key}`);
      setPos((prev) => {
        if (key === 'ArrowUp') return { ...prev, y: Math.max(0, prev.y - 1) };
        if (key === 'ArrowDown') return { ...prev, y: Math.min(GRID_SIZE - 1, prev.y + 1) };
        if (key === 'ArrowLeft') return { ...prev, x: Math.max(0, prev.x - 1) };
        if (key === 'ArrowRight') return { ...prev, x: Math.min(GRID_SIZE - 1, prev.x + 1) };
        return prev;
      });
      pushHistory(key, 'Grid move');
      return;
    }

    if (key === 'Enter') {
      e.preventDefault();
      setShortcutNotice(`Action confirmed at (${pos.x}, ${pos.y})`);
      pushHistory('Enter', `Confirmed (${pos.x}, ${pos.y})`);
      return;
    }

    if (key === ' ') {
      e.preventDefault();
      setShortcutNotice(`Space pressed — pinged cell (${pos.x}, ${pos.y})`);
      pushHistory('Space', `Pinged (${pos.x}, ${pos.y})`);
      return;
    }

    if (key === 'Escape') {
      e.preventDefault();
      setPos(CENTER);
      setShortcutNotice('Escape pressed — marker reset to center (2, 2)');
      pushHistory('Escape', 'Reset to center');
      return;
    }

    setShortcutNotice(`Key pressed: ${key}`);
  };

  return (
    <div className="demo-stack">
      <div className="demo-card">
        <div className="demo-between">
          <div>
            <h3 className="demo-title">Keyboard Shortcut Pad</h3>
            <p className="demo-subtitle">
              Click the pad below to focus it, then press Arrows, Enter, Space, Escape, or <code>Ctrl+S</code>.
            </p>
          </div>
          <span className={`demo-badge ${isFocused ? 'demo-badge-green' : 'demo-badge-amber'}`}>
            {isFocused ? 'Pad Focused' : 'Click Pad to Focus'}
          </span>
        </div>

        <div
          tabIndex={0}
          role="application"
          aria-label="Keyboard Shortcut Pad"
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          onKeyDown={handleKeyDown}
          style={{
            border: `2px solid ${isFocused ? 'var(--primary)' : 'var(--border-strong)'}`,
            borderRadius: 12,
            padding: 18,
            background: isFocused ? 'var(--primary-soft)' : 'var(--surface-muted)',
            outline: isFocused ? '3px solid #c7d2fe' : 'none',
            cursor: 'pointer',
            marginBottom: 14,
          }}
        >
          <div className="demo-between" style={{ gap: 20 }}>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: `repeat(${GRID_SIZE}, 38px)`,
                gap: 6,
              }}
            >
              {Array.from({ length: GRID_SIZE * GRID_SIZE }).map((_, index) => {
                const x = index % GRID_SIZE;
                const y = Math.floor(index / GRID_SIZE);
                const isActive = x === pos.x && y === pos.y;
                return (
                  <div
                    key={index}
                    style={{
                      width: 38,
                      height: 38,
                      borderRadius: 7,
                      display: 'grid',
                      placeItems: 'center',
                      fontSize: 11,
                      fontWeight: 700,
                      background: isActive ? 'var(--primary)' : '#fff',
                      color: isActive ? '#fff' : 'var(--text-subtle)',
                      border: '1px solid var(--border)',
                    }}
                  >
                    {isActive ? '●' : `${x},${y}`}
                  </div>
                );
              })}
            </div>

            <div style={{ flex: 1, minWidth: 220 }} className="demo-stack">
              <div className="demo-card" style={{ padding: 12 }}>
                <div className="demo-muted" style={{ fontSize: 12 }}>Last Key Readout</div>
                {lastKey ? (
                  <div style={{ marginTop: 6, fontFamily: 'var(--font-mono)', fontSize: 13 }}>
                    <div><strong>e.key:</strong> {lastKey.key}</div>
                    <div><strong>e.code:</strong> {lastKey.code}</div>
                    <div className="demo-row" style={{ marginTop: 6, gap: 4 }}>
                      <span className={`demo-badge ${lastKey.ctrl ? 'demo-badge-green' : 'demo-badge-slate'}`}>Ctrl</span>
                      <span className={`demo-badge ${lastKey.shift ? 'demo-badge-green' : 'demo-badge-slate'}`}>Shift</span>
                      <span className={`demo-badge ${lastKey.alt ? 'demo-badge-green' : 'demo-badge-slate'}`}>Alt</span>
                      <span className={`demo-badge ${lastKey.meta ? 'demo-badge-green' : 'demo-badge-slate'}`}>Meta</span>
                    </div>
                  </div>
                ) : (
                  <div className="demo-muted" style={{ marginTop: 4 }}>Waiting for a keypress...</div>
                )}
              </div>

              {shortcutNotice && (
                <div className="demo-alert demo-alert-info">{shortcutNotice}</div>
              )}
            </div>
          </div>
        </div>

        <h4 className="demo-title" style={{ fontSize: 15, marginBottom: 8 }}>Recent Shortcuts</h4>
        {history.length === 0 ? (
          <p className="demo-muted" style={{ margin: 0 }}>No shortcuts triggered yet.</p>
        ) : (
          <div className="demo-row">
            {history.map((item) => (
              <span key={item.id} className="demo-badge demo-badge-slate">
                {item.label} — {item.note}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
