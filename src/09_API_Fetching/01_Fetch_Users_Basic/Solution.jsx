import React, { useCallback, useEffect, useState } from 'react';
import { MOCK_USERS } from './mockUsers';

const USERS_URL = 'https://jsonplaceholder.typicode.com/users';

export default function Solution() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [useMock, setUseMock] = useState(false);
  const [dataSource, setDataSource] = useState('');

  const loadUsers = useCallback(async (forceMock = useMock) => {
    setLoading(true);
    setError('');

    if (forceMock) {
      await new Promise((resolve) => setTimeout(resolve, 350));
      setUsers(MOCK_USERS);
      setDataSource('mock');
      setLoading(false);
      return;
    }

    try {
      const response = await fetch(USERS_URL);
      if (!response.ok) {
        throw new Error(`HTTP error ${response.status}`);
      }
      const data = await response.json();
      setUsers(data);
      setDataSource('live');
    } catch (err) {
      // Graceful fallback so the UI stays usable even offline or blocked
      setUsers(MOCK_USERS);
      setDataSource('fallback');
      setError(`Live fetch failed (${err.message}). Showing offline mock users instead.`);
    } finally {
      setLoading(false);
    }
  }, [useMock]);

  useEffect(() => {
    loadUsers(useMock);
  }, [useMock, loadUsers]);

  return (
    <div className="demo-stack">
      <div className="demo-between">
        <div>
          <h3 className="demo-title">Fetch Users (Native fetch)</h3>
          <p className="demo-subtitle">
            Loads from <code>jsonplaceholder.typicode.com/users</code> with graceful mock fallback.
          </p>
        </div>

        <div className="demo-row">
          <label className="demo-row demo-card-muted" style={{ padding: '6px 10px', cursor: 'pointer', fontSize: 13 }}>
            <input
              type="checkbox"
              checked={useMock}
              onChange={(e) => setUseMock(e.target.checked)}
            />
            <span>Use Mock Data</span>
          </label>
          <button
            type="button"
            className="demo-btn demo-btn-primary demo-btn-sm"
            disabled={loading}
            onClick={() => loadUsers(useMock)}
          >
            {loading ? 'Refreshing...' : 'Refresh'}
          </button>
        </div>
      </div>

      {/* Status notice */}
      {dataSource === 'live' && !loading && (
        <div className="demo-alert demo-alert-success">
          Loaded <strong>{users.length}</strong> live users from JSONPlaceholder.
        </div>
      )}
      {dataSource === 'mock' && !loading && (
        <div className="demo-alert demo-alert-info">
          <strong>Mock Mode Active:</strong> Displaying {users.length} local sample users.
        </div>
      )}
      {error && (
        <div className="demo-alert demo-alert-warning">{error}</div>
      )}

      {loading ? (
        <div className="demo-card" style={{ textAlign: 'center', padding: 28 }}>
          <span className="demo-muted">Loading users...</span>
        </div>
      ) : (
        <div className="demo-grid">
          {users.map((user) => (
            <div key={user.id} className="demo-card demo-stack" style={{ gap: 6 }}>
              <div className="demo-between">
                <strong style={{ fontSize: 15 }}>{user.name}</strong>
                <span className="demo-badge demo-badge-slate">@{user.username}</span>
              </div>
              <div className="demo-muted" style={{ fontSize: 13 }}>{user.email}</div>
              <div className="demo-row" style={{ marginTop: 4 }}>
                <span className="demo-badge">{user.company?.name || 'Independent'}</span>
                <span className="demo-badge demo-badge-green">{user.address?.city || 'Remote'}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
