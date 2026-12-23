import React, { useEffect, useRef, useState } from 'react';

const MOCK_USERS = [
  { id: 101, name: 'Ananya Sharma', role: 'Frontend Lead', status: 'Active' },
  { id: 102, name: 'David Kim', role: 'Backend Engineer', status: 'Active' },
  { id: 103, name: 'Sofia Rossi', role: 'Product Designer', status: 'Invited' },
];

const STATUS_BADGE = {
  idle: 'demo-badge-slate',
  loading: 'demo-badge-amber',
  success: 'demo-badge-green',
  empty: 'demo-badge',
  error: 'demo-badge-red',
};

export default function Solution() {
  const [status, setStatus] = useState('idle');
  const [items, setItems] = useState([]);
  const [errorMessage, setErrorMessage] = useState('');
  const [transitions, setTransitions] = useState(['idle']);
  const timerRef = useRef(null);

  // Clear any pending simulated request timer when unmounting.
  useEffect(() => {
    return () => {
      clearTimeout(timerRef.current);
    };
  }, []);

  const transitionTo = (nextState) => {
    setStatus(nextState);
    setTransitions((prev) => [...prev, nextState].slice(-10));
  };

  const simulateFetch = (outcome) => {
    clearTimeout(timerRef.current);
    setErrorMessage('');
    transitionTo('loading');

    timerRef.current = setTimeout(() => {
      if (outcome === 'success') {
        setItems(MOCK_USERS);
        transitionTo('success');
      } else if (outcome === 'empty') {
        setItems([]);
        transitionTo('empty');
      } else {
        setItems([]);
        setErrorMessage('Simulated 503 error: upstream directory service timed out.');
        transitionTo('error');
      }
    }, 850);
  };

  const handleReset = () => {
    clearTimeout(timerRef.current);
    setItems([]);
    setErrorMessage('');
    transitionTo('idle');
  };

  const renderStateView = () => {
    switch (status) {
      case 'idle':
        return (
          <div className="demo-card-muted" style={{ textAlign: 'center', padding: 28 }}>
            <h4 style={{ margin: '0 0 6px' }}>Ready to load team directory</h4>
            <p className="demo-muted" style={{ margin: 0 }}>
              Choose one of the simulator buttons above to trigger an async transition.
            </p>
          </div>
        );

      case 'loading':
        return (
          <div className="demo-card-muted" style={{ textAlign: 'center', padding: 28 }}>
            <div style={{ fontWeight: 700, marginBottom: 6 }}>Loading directory...</div>
            <p className="demo-muted" style={{ margin: 0 }}>
              Simulating network latency (850 ms). Previous data is hidden cleanly.
            </p>
          </div>
        );

      case 'success':
        return (
          <div className="demo-table-wrap">
            <table className="demo-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Name</th>
                  <th>Role</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {items.map((user) => (
                  <tr key={user.id}>
                    <td style={{ fontFamily: 'var(--font-mono)' }}>#{user.id}</td>
                    <td><strong>{user.name}</strong></td>
                    <td>{user.role}</td>
                    <td>
                      <span className={`demo-badge ${user.status === 'Active' ? 'demo-badge-green' : 'demo-badge-amber'}`}>
                        {user.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );

      case 'empty':
        return (
          <div className="demo-alert demo-alert-info demo-between">
            <div>
              <strong>No records found.</strong> The request succeeded, but returned an empty list.
            </div>
            <button
              type="button"
              className="demo-btn demo-btn-sm demo-btn-primary"
              onClick={() => simulateFetch('success')}
            >
              Load Sample Data
            </button>
          </div>
        );

      case 'error':
        return (
          <div className="demo-alert demo-alert-error demo-between">
            <div>
              <strong>Request failed:</strong> {errorMessage}
            </div>
            <button
              type="button"
              className="demo-btn demo-btn-sm demo-btn-danger"
              onClick={() => simulateFetch('success')}
            >
              Retry
            </button>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="demo-stack">
      <div className="demo-card">
        <div className="demo-between" style={{ marginBottom: 14 }}>
          <div>
            <h3 className="demo-title">Async UI State Machine</h3>
            <p className="demo-subtitle">
              Single explicit state (<code>idle | loading | success | empty | error</code>) prevents impossible UI combinations.
            </p>
          </div>
          <span className={`demo-badge ${STATUS_BADGE[status]}`}>
            State: {status.toUpperCase()}
          </span>
        </div>

        <div className="demo-row" style={{ marginBottom: 16 }}>
          <button
            type="button"
            className="demo-btn demo-btn-success"
            onClick={() => simulateFetch('success')}
            disabled={status === 'loading'}
          >
            Fetch Success
          </button>
          <button
            type="button"
            className="demo-btn demo-btn-primary"
            onClick={() => simulateFetch('empty')}
            disabled={status === 'loading'}
          >
            Fetch Empty
          </button>
          <button
            type="button"
            className="demo-btn demo-btn-danger"
            onClick={() => simulateFetch('error')}
            disabled={status === 'loading'}
          >
            Fetch Error
          </button>
          <button
            type="button"
            className="demo-btn"
            onClick={handleReset}
          >
            Reset to Idle
          </button>
        </div>

        <div style={{ marginBottom: 16 }}>{renderStateView()}</div>

        <div className="demo-card-muted">
          <div className="demo-muted" style={{ fontSize: 12, marginBottom: 6 }}>
            State Transitions Log (last 10)
          </div>
          <div className="demo-row">
            {transitions.map((stateName, idx) => (
              <React.Fragment key={`${stateName}-${idx}`}>
                {idx > 0 && <span className="demo-muted">→</span>}
                <span className={`demo-badge ${STATUS_BADGE[stateName]}`}>{stateName}</span>
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
