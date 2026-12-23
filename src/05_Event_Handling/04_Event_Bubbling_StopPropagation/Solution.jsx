import React, { useRef, useState } from 'react';

export default function Solution() {
  const [stopInner, setStopInner] = useState(false);
  const [stopMiddle, setStopMiddle] = useState(false);
  const [entries, setEntries] = useState([]);
  const [lastWave, setLastWave] = useState([]);
  const nextIdRef = useRef(1);

  const handleLayerClick = (layer, shouldStop, e) => {
    if (shouldStop) {
      e.stopPropagation();
    }

    const targetName = e.target.getAttribute('data-layer') || e.target.tagName;
    const isNewWave = layer === targetName;

    const record = {
      id: nextIdRef.current++,
      layer,
      target: targetName,
      stopped: shouldStop,
      time: new Date().toLocaleTimeString(),
    };

    setEntries((prev) => [record, ...prev].slice(0, 12));

    // Group synchronous bubbling logs into a readable sequence chip row.
    setLastWave((prev) => (isNewWave ? [layer] : [...prev, layer]));
  };

  const handleClear = () => {
    setEntries([]);
    setLastWave([]);
  };

  return (
    <div className="demo-stack">
      <div className="demo-card">
        <div className="demo-between">
          <div>
            <h3 className="demo-title">Event Bubbling &amp; StopPropagation</h3>
            <p className="demo-subtitle">
              Click any nested box and watch how the click bubbles from <code>target</code> upward.
            </p>
          </div>
          <button type="button" className="demo-btn demo-btn-sm" onClick={handleClear}>
            Clear Log
          </button>
        </div>

        <div className="demo-row" style={{ marginBottom: 14 }}>
          <label className="demo-row" style={{ cursor: 'pointer', fontSize: 13 }}>
            <input
              type="checkbox"
              checked={stopInner}
              onChange={(e) => setStopInner(e.target.checked)}
            />
            Call <code>stopPropagation()</code> on <strong>Inner</strong>
          </label>
          <label className="demo-row" style={{ cursor: 'pointer', fontSize: 13 }}>
            <input
              type="checkbox"
              checked={stopMiddle}
              onChange={(e) => setStopMiddle(e.target.checked)}
            />
            Call <code>stopPropagation()</code> on <strong>Middle</strong>
          </label>
        </div>

        <div
          data-layer="Outer"
          onClick={(e) => handleLayerClick('Outer', false, e)}
          style={{
            background: '#e0e7ff',
            border: '2px solid #4f46e5',
            borderRadius: 12,
            padding: 20,
            cursor: 'pointer',
          }}
        >
          <div style={{ fontWeight: 700, color: '#312e81', marginBottom: 10 }}>
            Outer Box (listener attached)
          </div>

          <div
            data-layer="Middle"
            onClick={(e) => handleLayerClick('Middle', stopMiddle, e)}
            style={{
              background: '#fef3c7',
              border: '2px solid #d97706',
              borderRadius: 10,
              padding: 20,
            }}
          >
            <div className="demo-between" style={{ marginBottom: 10 }}>
              <strong style={{ color: '#92400e' }}>Middle Box</strong>
              {stopMiddle && <span className="demo-badge demo-badge-amber">Stops Bubbling</span>}
            </div>

            <div
              data-layer="Inner"
              onClick={(e) => handleLayerClick('Inner', stopInner, e)}
              style={{
                background: '#dcfce7',
                border: '2px solid #059669',
                borderRadius: 8,
                padding: 22,
                textAlign: 'center',
              }}
            >
              <strong style={{ color: '#065f46' }}>Inner Box — Click Me!</strong>
              {stopInner && (
                <div style={{ marginTop: 6 }}>
                  <span className="demo-badge demo-badge-green">Stops Bubbling</span>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="demo-card-muted" style={{ marginTop: 14 }}>
          <div className="demo-muted" style={{ fontSize: 12, marginBottom: 6 }}>
            Latest Click Propagation Path
          </div>
          {lastWave.length === 0 ? (
            <span className="demo-muted">Click any box above to trace its propagation path.</span>
          ) : (
            <div className="demo-row">
              {lastWave.map((layer, idx) => (
                <React.Fragment key={`${layer}-${idx}`}>
                  {idx > 0 && <span className="demo-muted">→</span>}
                  <span className="demo-badge">{layer}</span>
                </React.Fragment>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="demo-card">
        <h4 className="demo-title" style={{ fontSize: 15, marginBottom: 10 }}>
          Handler Execution Log (newest first)
        </h4>
        {entries.length === 0 ? (
          <p className="demo-muted" style={{ margin: 0 }}>No click events logged yet.</p>
        ) : (
          <div className="demo-table-wrap">
            <table className="demo-table">
              <thead>
                <tr>
                  <th>currentTarget (Handler)</th>
                  <th>target (Clicked)</th>
                  <th>stopPropagation</th>
                  <th>Time</th>
                </tr>
              </thead>
              <tbody>
                {entries.map((item) => (
                  <tr key={item.id}>
                    <td><strong>{item.layer}</strong></td>
                    <td>{item.target}</td>
                    <td>
                      <span className={`demo-badge ${item.stopped ? 'demo-badge-red' : 'demo-badge-slate'}`}>
                        {item.stopped ? 'Stopped' : 'Bubbled'}
                      </span>
                    </td>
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
