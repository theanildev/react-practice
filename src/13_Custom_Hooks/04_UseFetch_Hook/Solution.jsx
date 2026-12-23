import React, { useState } from 'react';
import { useFetch } from './useFetch';

const ENDPOINTS = {
  users: 'https://jsonplaceholder.typicode.com/users?_limit=4',
  posts: 'https://jsonplaceholder.typicode.com/posts?_limit=4',
};

export default function Solution() {
  const [resource, setResource] = useState('users');
  const [mode, setMode] = useState('mock');
  const [simulateError, setSimulateError] = useState(false);

  const { data, loading, error, refetch } = useFetch(ENDPOINTS[resource], {
    mode,
    resource,
    simulateError,
  });

  return (
    <div className="demo-stack">
      <div className="demo-card">
        <div className="demo-between">
          <div>
            <h3 className="demo-title">useFetch Hook with AbortController</h3>
            <p className="demo-subtitle" style={{ marginBottom: 0 }}>
              Switch resources rapidly — older requests are aborted automatically before updating state.
            </p>
          </div>
          <span className={`demo-badge ${mode === 'mock' ? 'demo-badge-slate' : 'demo-badge-green'}`}>
            {mode === 'mock' ? 'Mock Mode (Offline Safe)' : 'Live API Mode'}
          </span>
        </div>

        <div className="demo-row" style={{ marginTop: 14 }}>
          <button
            className={`demo-pill-btn ${resource === 'users' ? 'active' : ''}`}
            onClick={() => setResource('users')}
          >
            Users
          </button>
          <button
            className={`demo-pill-btn ${resource === 'posts' ? 'active' : ''}`}
            onClick={() => setResource('posts')}
          >
            Posts
          </button>

          <select
            className="demo-select"
            value={mode}
            onChange={(e) => setMode(e.target.value)}
            aria-label="Data source mode"
          >
            <option value="mock">Mock Data</option>
            <option value="live">Live JSONPlaceholder</option>
          </select>

          <label className="demo-row" style={{ fontSize: 13, cursor: 'pointer' }}>
            <input
              type="checkbox"
              checked={simulateError}
              onChange={(e) => setSimulateError(e.target.checked)}
            />
            Simulate Error
          </label>

          <button className="demo-btn demo-btn-primary demo-btn-sm" onClick={refetch} disabled={loading}>
            {loading ? 'Loading...' : 'Refetch'}
          </button>
        </div>

        <div className="demo-muted" style={{ marginTop: 10, fontFamily: 'var(--font-mono)', fontSize: 12 }}>
          Source: {mode === 'mock' ? `local://mock/${resource}` : ENDPOINTS[resource]}
        </div>
      </div>

      <div className="demo-card">
        {loading && (
          <div className="demo-alert demo-alert-info">
            Loading <strong>{resource}</strong> ({mode} mode)...
          </div>
        )}

        {!loading && error && (
          <div className="demo-alert demo-alert-error">
            <strong>Fetch failed:</strong> {error}{' '}
            <button
              className="demo-btn demo-btn-sm"
              style={{ marginLeft: 8 }}
              onClick={() => {
                setSimulateError(false);
                refetch();
              }}
            >
              Recover &amp; Retry
            </button>
          </div>
        )}

        {!loading && !error && Array.isArray(data) && (
          <div className="demo-table-wrap">
            <table className="demo-table">
              <thead>
                {resource === 'users' ? (
                  <tr>
                    <th>ID</th>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Company</th>
                  </tr>
                ) : (
                  <tr>
                    <th>ID</th>
                    <th>Title</th>
                    <th>Author / User ID</th>
                  </tr>
                )}
              </thead>
              <tbody>
                {data.map((item) =>
                  resource === 'users' ? (
                    <tr key={item.id}>
                      <td>{item.id}</td>
                      <td><strong>{item.name}</strong></td>
                      <td>{item.email}</td>
                      <td>{typeof item.company === 'object' ? item.company?.name : item.company}</td>
                    </tr>
                  ) : (
                    <tr key={item.id}>
                      <td>{item.id}</td>
                      <td><strong>{item.title}</strong></td>
                      <td>{item.author || `User #${item.userId}`}</td>
                    </tr>
                  )
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
