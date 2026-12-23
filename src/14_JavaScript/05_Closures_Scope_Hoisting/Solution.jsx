import React, { useState, useRef } from 'react';

// Closure factory: `count` stays truly private inside this function scope
function createPrivateCounter(initial = 0) {
  let count = initial;
  return {
    increment: () => {
      count += 1;
      return count;
    },
    decrement: () => {
      count -= 1;
      return count;
    },
    reset: () => {
      count = initial;
      return count;
    },
    getValue: () => count,
  };
}

// Closure holding a private memoization cache object
function createMemoSquare() {
  const cache = {};
  return {
    compute: (n) => {
      if (Object.prototype.hasOwnProperty.call(cache, n)) {
        return { input: n, result: cache[n], hit: true };
      }
      const result = n * n;
      cache[n] = result;
      return { input: n, result, hit: false };
    },
    getCache: () => ({ ...cache }),
    clear: () => {
      Object.keys(cache).forEach((k) => delete cache[k]);
    },
  };
}

export default function Solution() {
  const counterARef = useRef(createPrivateCounter(0));
  const counterBRef = useRef(createPrivateCounter(10));
  const memoRef = useRef(createMemoSquare());

  const [values, setValues] = useState({ a: 0, b: 10 });
  const [numInput, setNumInput] = useState('12');
  const [memoLogs, setMemoLogs] = useState([]);
  const [cacheView, setCacheView] = useState({});

  const updateA = (action) => {
    const next = counterARef.current[action]();
    setValues((prev) => ({ ...prev, a: next }));
  };

  const updateB = (action) => {
    const next = counterBRef.current[action]();
    setValues((prev) => ({ ...prev, b: next }));
  };

  const runMemoSquare = () => {
    const n = Number(numInput);
    if (Number.isNaN(n)) return;
    const entry = memoRef.current.compute(n);
    setMemoLogs((prev) => [{ id: `${Date.now()}-${Math.random()}`, ...entry }, ...prev.slice(0, 5)]);
    setCacheView(memoRef.current.getCache());
  };

  const clearMemo = () => {
    memoRef.current.clear();
    setMemoLogs([]);
    setCacheView({});
  };

  return (
    <div className="demo-stack">
      {/* Independent private counters */}
      <div className="demo-card">
        <h3 className="demo-title">1. Closure Factory (Independent Private State)</h3>
        <p className="demo-subtitle">
          Each call to <code>createPrivateCounter()</code> creates its own private <code>let count</code> variable unreachable from outside.
        </p>

        <div className="demo-grid">
          <div className="demo-card-muted">
            <div className="demo-between" style={{ marginBottom: 8 }}>
              <strong>Counter A (starts at 0)</strong>
              <span className="demo-badge">count = {values.a}</span>
            </div>
            <div className="demo-row">
              <button className="demo-btn demo-btn-primary demo-btn-sm" onClick={() => updateA('increment')}>+1</button>
              <button className="demo-btn demo-btn-sm" onClick={() => updateA('decrement')}>−1</button>
              <button className="demo-btn demo-btn-sm" onClick={() => updateA('reset')}>Reset</button>
            </div>
          </div>

          <div className="demo-card-muted">
            <div className="demo-between" style={{ marginBottom: 8 }}>
              <strong>Counter B (starts at 10)</strong>
              <span className="demo-badge demo-badge-green">count = {values.b}</span>
            </div>
            <div className="demo-row">
              <button className="demo-btn demo-btn-success demo-btn-sm" onClick={() => updateB('increment')}>+1</button>
              <button className="demo-btn demo-btn-sm" onClick={() => updateB('decrement')}>−1</button>
              <button className="demo-btn demo-btn-sm" onClick={() => updateB('reset')}>Reset</button>
            </div>
          </div>
        </div>
      </div>

      {/* Memoization cache demo */}
      <div className="demo-card">
        <h3 className="demo-title">2. Memoized Square Cache (Closure Memory)</h3>
        <p className="demo-subtitle">
          Run the same number twice to see the private closure cache serve instant hits.
        </p>

        <div className="demo-row" style={{ marginBottom: 12 }}>
          <input
            type="number"
            className="demo-input"
            style={{ width: 120 }}
            value={numInput}
            onChange={(e) => setNumInput(e.target.value)}
          />
          <button className="demo-btn demo-btn-primary demo-btn-sm" onClick={runMemoSquare}>
            Compute n²
          </button>
          <button className="demo-btn demo-btn-sm" onClick={clearMemo}>
            Clear Cache
          </button>
        </div>

        <div className="demo-grid">
          <div>
            <div className="demo-label">Recent Lookups</div>
            {memoLogs.length === 0 ? (
              <div className="demo-muted">No calculations yet.</div>
            ) : (
              <div className="demo-stack" style={{ gap: 6 }}>
                {memoLogs.map((log) => (
                  <div key={log.id} className="demo-card-muted demo-between" style={{ padding: '7px 10px' }}>
                    <span>
                      <code>{log.input}²</code> = <strong>{log.result}</strong>
                    </span>
                    <span className={`demo-badge ${log.hit ? 'demo-badge-green' : 'demo-badge-amber'}`}>
                      {log.hit ? 'Cache Hit' : 'Cache Miss'}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div>
            <div className="demo-label">Private Cache Snapshot</div>
            <pre className="demo-pre">{JSON.stringify(cacheView, null, 2)}</pre>
          </div>
        </div>
      </div>

      {/* Scope & Hoisting cheat sheet */}
      <div className="demo-card">
        <h3 className="demo-title">3. Scope &amp; Hoisting Quick Reference</h3>
        <div className="demo-table-wrap">
          <table className="demo-table">
            <thead>
              <tr>
                <th>Declaration</th>
                <th>Scope</th>
                <th>Hoisting Behavior</th>
                <th>Reassignable</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><code>var</code></td>
                <td>Function scope</td>
                <td>Hoisted &amp; initialized to <code>undefined</code></td>
                <td>Yes</td>
              </tr>
              <tr>
                <td><code>let</code></td>
                <td>Block scope (<code>{'{}'}</code>)</td>
                <td>Hoisted in Temporal Dead Zone (ReferenceError)</td>
                <td>Yes</td>
              </tr>
              <tr>
                <td><code>const</code></td>
                <td>Block scope (<code>{'{}'}</code>)</td>
                <td>Hoisted in Temporal Dead Zone (ReferenceError)</td>
                <td>No binding reassignment</td>
              </tr>
              <tr>
                <td><code>function fn()</code></td>
                <td>Function / Block</td>
                <td>Fully hoisted (callable before declaration)</td>
                <td>—</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
