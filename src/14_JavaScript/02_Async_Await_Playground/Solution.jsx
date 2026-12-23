import React, { useState, useRef, useEffect } from 'react';

const TASKS = [
  { id: 'users', name: 'Fetch Users', delay: 400 },
  { id: 'products', name: 'Fetch Products', delay: 500 },
  { id: 'stats', name: 'Fetch Analytics', delay: 350 },
];

const INITIAL_STATUS = { users: 'idle', products: 'idle', stats: 'idle' };

export default function Solution() {
  const [statuses, setStatuses] = useState(INITIAL_STATUS);
  const [simulateError, setSimulateError] = useState(false);
  const [running, setRunning] = useState(false);
  const [lastResults, setLastResults] = useState({ sequential: null, parallel: null });
  const [errorMsg, setErrorMsg] = useState(null);
  const timersRef = useRef([]);
  const mountedRef = useRef(true);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
      timersRef.current.forEach((id) => clearTimeout(id));
    };
  }, []);

  const executeTask = (task, shouldFail) =>
    new Promise((resolve, reject) => {
      if (mountedRef.current) {
        setStatuses((prev) => ({ ...prev, [task.id]: 'running' }));
      }
      const id = setTimeout(() => {
        if (shouldFail) {
          if (mountedRef.current) {
            setStatuses((prev) => ({ ...prev, [task.id]: 'error' }));
          }
          reject(new Error(`${task.name} threw a 503 Service Unavailable error.`));
        } else {
          if (mountedRef.current) {
            setStatuses((prev) => ({ ...prev, [task.id]: 'done' }));
          }
          resolve(`${task.name} (${task.delay}ms)`);
        }
      }, task.delay);
      timersRef.current.push(id);
    });

  const runSequential = async () => {
    setRunning(true);
    setErrorMsg(null);
    setStatuses(INITIAL_STATUS);
    const start = performance.now();

    try {
      // Runs one after another: total time ≈ sum of all delays
      await executeTask(TASKS[0], false);
      await executeTask(TASKS[1], simulateError);
      await executeTask(TASKS[2], false);
      const elapsed = Math.round(performance.now() - start);
      if (mountedRef.current) {
        setLastResults((prev) => ({ ...prev, sequential: elapsed }));
      }
    } catch (err) {
      if (mountedRef.current) {
        setErrorMsg(`Caught in try/catch (Sequential): ${err.message}`);
      }
    } finally {
      if (mountedRef.current) setRunning(false);
    }
  };

  const runParallel = async () => {
    setRunning(true);
    setErrorMsg(null);
    setStatuses(INITIAL_STATUS);
    const start = performance.now();

    try {
      // Launches all 3 together: total time ≈ longest single delay
      await Promise.all([
        executeTask(TASKS[0], false),
        executeTask(TASKS[1], simulateError),
        executeTask(TASKS[2], false),
      ]);
      const elapsed = Math.round(performance.now() - start);
      if (mountedRef.current) {
        setLastResults((prev) => ({ ...prev, parallel: elapsed }));
      }
    } catch (err) {
      if (mountedRef.current) {
        setErrorMsg(`Caught in try/catch (Parallel): ${err.message}`);
      }
    } finally {
      if (mountedRef.current) setRunning(false);
    }
  };

  const statusBadge = (st) => {
    if (st === 'done') return 'demo-badge-green';
    if (st === 'running') return 'demo-badge-amber';
    if (st === 'error') return 'demo-badge-red';
    return 'demo-badge-slate';
  };

  const maxBar = Math.max(lastResults.sequential || 0, lastResults.parallel || 0, 1300);

  return (
    <div className="demo-stack">
      <div className="demo-card">
        <h3 className="demo-title">Async / Await: Sequential vs Parallel</h3>
        <p className="demo-subtitle">
          Compare awaiting independent tasks one by one (~1250ms) against running them together via{' '}
          <code>Promise.all</code> (~500ms).
        </p>

        <div className="demo-row">
          <button className="demo-btn demo-btn-warning demo-btn-sm" onClick={runSequential} disabled={running}>
            Run Sequential
          </button>
          <button className="demo-btn demo-btn-success demo-btn-sm" onClick={runParallel} disabled={running}>
            Run Parallel (Promise.all)
          </button>
          <label className="demo-row" style={{ fontSize: 13, cursor: 'pointer' }}>
            <input
              type="checkbox"
              checked={simulateError}
              onChange={(e) => setSimulateError(e.target.checked)}
              disabled={running}
            />
            Simulate Error on Task 2
          </label>
        </div>

        {errorMsg && (
          <div className="demo-alert demo-alert-error" style={{ marginTop: 12 }}>
            {errorMsg}
          </div>
        )}
      </div>

      <div className="demo-card">
        <strong style={{ display: 'block', marginBottom: 10 }}>Task Status</strong>
        <div className="demo-grid">
          {TASKS.map((task) => (
            <div key={task.id} className="demo-card-muted">
              <div className="demo-between">
                <strong>{task.name}</strong>
                <span className={`demo-badge ${statusBadge(statuses[task.id])}`}>
                  {statuses[task.id]}
                </span>
              </div>
              <div className="demo-muted" style={{ marginTop: 4 }}>Duration: {task.delay}ms</div>
            </div>
          ))}
        </div>
      </div>

      <div className="demo-card">
        <strong style={{ display: 'block', marginBottom: 10 }}>Elapsed Time Comparison</strong>
        <div className="demo-stack">
          <div>
            <div className="demo-between" style={{ fontSize: 13, marginBottom: 4 }}>
              <span>Sequential (<code>await</code> one by one)</span>
              <strong>{lastResults.sequential !== null ? `${lastResults.sequential} ms` : 'Not run yet'}</strong>
            </div>
            <div style={{ height: 12, background: '#e2e8f0', borderRadius: 999, overflow: 'hidden' }}>
              <div
                style={{
                  width: lastResults.sequential ? `${(lastResults.sequential / maxBar) * 100}%` : '0%',
                  height: '100%',
                  background: '#d97706',
                  transition: 'width 0.3s ease',
                }}
              />
            </div>
          </div>

          <div>
            <div className="demo-between" style={{ fontSize: 13, marginBottom: 4 }}>
              <span>Parallel (<code>Promise.all</code>)</span>
              <strong>{lastResults.parallel !== null ? `${lastResults.parallel} ms` : 'Not run yet'}</strong>
            </div>
            <div style={{ height: 12, background: '#e2e8f0', borderRadius: 999, overflow: 'hidden' }}>
              <div
                style={{
                  width: lastResults.parallel ? `${(lastResults.parallel / maxBar) * 100}%` : '0%',
                  height: '100%',
                  background: '#059669',
                  transition: 'width 0.3s ease',
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
