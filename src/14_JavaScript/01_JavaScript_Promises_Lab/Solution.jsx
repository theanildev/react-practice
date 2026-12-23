import React, { useState, useRef, useEffect } from 'react';

export default function Solution() {
  const [failTaskB, setFailTaskB] = useState(false);
  const [running, setRunning] = useState(false);
  const [logs, setLogs] = useState([]);
  const timersRef = useRef([]);
  const mountedRef = useRef(true);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
      timersRef.current.forEach((id) => clearTimeout(id));
      timersRef.current = [];
    };
  }, []);

  const addLog = (message, level = 'info') => {
    if (!mountedRef.current) return;
    const time = new Date().toLocaleTimeString();
    setLogs((prev) => [{ id: `${Date.now()}-${Math.random()}`, time, message, level }, ...prev]);
  };

  // Returns a real Promise that resolves or rejects after `delay` ms
  const createTask = (label, delay, shouldFail = false) =>
    new Promise((resolve, reject) => {
      addLog(`Started ${label} (${delay}ms)...`, 'info');
      const id = setTimeout(() => {
        if (shouldFail) {
          reject(new Error(`${label} failed with network error!`));
        } else {
          resolve(`${label} OK (${delay}ms)`);
        }
      }, delay);
      timersRef.current.push(id);
    });

  const runSingle = () => {
    setRunning(true);
    addLog('--- Running Single Promise (.then / .catch / .finally) ---', 'info');

    createTask('Task B (Profile)', 550, failTaskB)
      .then((value) => {
        addLog(`.then() resolved -> "${value}"`, 'success');
      })
      .catch((err) => {
        addLog(`.catch() caught -> ${err.message}`, 'error');
      })
      .finally(() => {
        addLog('.finally() cleanup complete.', 'info');
        if (mountedRef.current) setRunning(false);
      });
  };

  const runPromiseAll = () => {
    setRunning(true);
    addLog('--- Running Promise.all([A, B, C]) ---', 'info');

    const tasks = [
      createTask('Task A (Auth)', 350, false),
      createTask('Task B (Orders)', 600, failTaskB),
      createTask('Task C (Settings)', 450, false),
    ];

    Promise.all(tasks)
      .then((results) => {
        addLog(`Promise.all resolved: [ ${results.join(' | ')} ]`, 'success');
      })
      .catch((err) => {
        addLog(`Promise.all rejected early -> ${err.message}`, 'error');
      })
      .finally(() => {
        if (mountedRef.current) setRunning(false);
      });
  };

  const runPromiseRace = () => {
    setRunning(true);
    addLog('--- Running Promise.race([A, B, C]) ---', 'info');

    const tasks = [
      createTask('Task A (Mirror EU)', 700, false),
      createTask('Task B (Mirror US)', 260, failTaskB),
      createTask('Task C (Mirror Asia)', 480, false),
    ];

    Promise.race(tasks)
      .then((winner) => {
        addLog(`Promise.race winner (fulfilled) -> "${winner}"`, 'success');
      })
      .catch((err) => {
        addLog(`Promise.race winner (rejected) -> ${err.message}`, 'error');
      })
      .finally(() => {
        if (mountedRef.current) setRunning(false);
      });
  };

  const badgeClass = (level) => {
    if (level === 'success') return 'demo-badge-green';
    if (level === 'error') return 'demo-badge-red';
    return 'demo-badge-slate';
  };

  return (
    <div className="demo-stack">
      <div className="demo-card">
        <div className="demo-between">
          <div>
            <h3 className="demo-title">JavaScript Promises Lab</h3>
            <p className="demo-subtitle" style={{ marginBottom: 0 }}>
              Execute real Promise chains and combinators, then toggle failure mode to inspect rejection handling.
            </p>
          </div>
          <span className={`demo-badge ${running ? 'demo-badge-amber' : 'demo-badge-green'}`}>
            {running ? 'Running...' : 'Idle'}
          </span>
        </div>

        <div className="demo-row" style={{ marginTop: 14 }}>
          <button className="demo-btn demo-btn-primary demo-btn-sm" onClick={runSingle} disabled={running}>
            Run Single Promise
          </button>
          <button className="demo-btn demo-btn-success demo-btn-sm" onClick={runPromiseAll} disabled={running}>
            Run Promise.all
          </button>
          <button className="demo-btn demo-btn-warning demo-btn-sm" onClick={runPromiseRace} disabled={running}>
            Run Promise.race
          </button>
          <label className="demo-row" style={{ fontSize: 13, cursor: 'pointer' }}>
            <input
              type="checkbox"
              checked={failTaskB}
              onChange={(e) => setFailTaskB(e.target.checked)}
              disabled={running}
            />
            Force Task B to Reject
          </label>
          <button className="demo-btn demo-btn-sm" onClick={() => setLogs([])}>
            Clear Log
          </button>
        </div>
      </div>

      <div className="demo-card">
        <div className="demo-between" style={{ marginBottom: 10 }}>
          <strong>Live Execution Log</strong>
          <span className="demo-muted">{logs.length} entries (newest first)</span>
        </div>

        {logs.length === 0 ? (
          <div className="demo-alert demo-alert-info">
            Click one of the buttons above to observe live Promise execution.
          </div>
        ) : (
          <div className="demo-stack" style={{ gap: 6, maxHeight: 300, overflowY: 'auto' }}>
            {logs.map((entry) => (
              <div
                key={entry.id}
                className="demo-card-muted"
                style={{ padding: '8px 12px', display: 'flex', gap: 10, alignItems: 'center', fontSize: 13 }}
              >
                <span className={`demo-badge ${badgeClass(entry.level)}`}>
                  {entry.level.toUpperCase()}
                </span>
                <code style={{ color: 'var(--text-subtle)', fontSize: 11 }}>{entry.time}</code>
                <span>{entry.message}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
