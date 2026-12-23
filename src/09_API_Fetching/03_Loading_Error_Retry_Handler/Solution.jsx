import React, { useCallback, useEffect, useState } from 'react';

const MODES = [
  { id: 'success', label: 'Success (200)' },
  { id: 'slow', label: 'Slow Network (2s)' },
  { id: 'error', label: 'Error 500' },
  { id: 'empty', label: 'Empty Array []' },
];

const SAMPLE_ITEMS = [
  { id: 'srv-1', name: 'Auth Gateway', status: 'Healthy', latency: '42ms' },
  { id: 'srv-2', name: 'Orders API', status: 'Healthy', latency: '68ms' },
  { id: 'srv-3', name: 'Search Index', status: 'Healthy', latency: '115ms' },
];

function simulateEndpoint(mode) {
  return new Promise((resolve, reject) => {
    const delay = mode === 'slow' ? 2000 : 600;
    setTimeout(() => {
      if (mode === 'error') {
        reject(new Error('500 Internal Server Error: Upstream service unavailable.'));
      } else if (mode === 'empty') {
        resolve([]);
      } else {
        resolve(SAMPLE_ITEMS);
      }
    }, delay);
  });
}

export default function Solution() {
  const [mode, setMode] = useState('success');
  const [status, setStatus] = useState('idle'); // idle | loading | success | empty | error
  const [items, setItems] = useState([]);
  const [errorMsg, setErrorMsg] = useState('');
  const [attempts, setAttempts] = useState(0);

  const runRequest = useCallback(async (targetMode, isRetry = false) => {
    setStatus('loading');
    setErrorMsg('');
    setAttempts((prev) => (isRetry ? prev + 1 : 1));

    try {
      const data = await simulateEndpoint(targetMode);
      if (data.length === 0) {
        setItems([]);
        setStatus('empty');
      } else {
        setItems(data);
        setStatus('success');
      }
    } catch (err) {
      setItems([]);
      setErrorMsg(err.message);
      setStatus('error');
    }
  }, []);

  useEffect(() => {
    runRequest(mode, false);
  }, [mode, runRequest]);

  return (
    <div className="demo-card demo-stack">
      <div className="demo-between">
        <div>
          <h3 className="demo-title">Loading, Error &amp; Retry Handler</h3>
          <p className="demo-subtitle">
            Switch simulated response modes to test every async UI state.
          </p>
        </div>
        <span className="demo-badge demo-badge-slate">Attempt #{attempts}</span>
      </div>

      {/* Mode Switcher */}
      <div className="demo-row">
        {MODES.map((m) => (
          <button
            key={m.id}
            type="button"
            className={`demo-pill-btn ${mode === m.id ? 'active' : ''}`}
            disabled={status === 'loading'}
            onClick={() => setMode(m.id)}
          >
            {m.label}
          </button>
        ))}
      </div>

      {/* Inline Spinner Keyframes */}
      <style>{`
        @keyframes rpSpin {
          to { transform: rotate(360deg); }
        }
      `}</style>

      {/* State Machine View */}
      {status === 'loading' && (
        <div className="demo-card-muted demo-row" style={{ justifyContent: 'center', padding: 30 }}>
          <div
            style={{
              width: 22,
              height: 22,
              border: '3px solid #cbd5e1',
              borderTopColor: 'var(--primary)',
              borderRadius: '50%',
              animation: 'rpSpin 0.8s linear infinite',
            }}
          />
          <span className="demo-muted">
            {mode === 'slow' ? 'Waiting on slow endpoint (2s)...' : 'Fetching endpoint status...'}
          </span>
        </div>
      )}

      {status === 'error' && (
        <div className="demo-alert demo-alert-error demo-stack" style={{ gap: 10 }}>
          <div>
            <strong>Request Failed (Attempt #{attempts})</strong>
            <div>{errorMsg}</div>
          </div>
          <div className="demo-row">
            <button
              type="button"
              className="demo-btn demo-btn-danger demo-btn-sm"
              onClick={() => runRequest(mode, true)}
            >
              Retry Request
            </button>
            <button
              type="button"
              className="demo-btn demo-btn-sm"
              onClick={() => setMode('success')}
            >
              Switch to Success Mode
            </button>
          </div>
        </div>
      )}

      {status === 'empty' && (
        <div className="demo-alert demo-alert-warning demo-between">
          <span>
            <strong>No Records Returned:</strong> The endpoint succeeded with an empty array{' '}
            <code>[]</code>.
          </span>
          <button
            type="button"
            className="demo-btn demo-btn-sm"
            onClick={() => runRequest(mode, true)}
          >
            Check Again
          </button>
        </div>
      )}

      {status === 'success' && (
        <div className="demo-stack">
          <div className="demo-alert demo-alert-success">
            Loaded <strong>{items.length}</strong> services on attempt #{attempts}.
          </div>
          <div className="demo-table-wrap">
            <table className="demo-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Service</th>
                  <th>Status</th>
                  <th>Latency</th>
                </tr>
              </thead>
              <tbody>
                {items.map((item) => (
                  <tr key={item.id}>
                    <td className="demo-muted">{item.id}</td>
                    <td style={{ fontWeight: 600 }}>{item.name}</td>
                    <td>
                      <span className="demo-badge demo-badge-green">{item.status}</span>
                    </td>
                    <td>{item.latency}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="demo-row">
            <button
              type="button"
              className="demo-btn demo-btn-sm"
              onClick={() => runRequest(mode, true)}
            >
              Re-fetch (Increment Attempt)
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
