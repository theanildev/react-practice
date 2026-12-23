import React, { useState } from 'react';

// Multi-branch conditional rendering stays clean inside a helper function
function renderRoleBadge(role) {
  switch (role) {
    case 'admin':
      return <span className="demo-badge demo-badge-red">Admin Access</span>;
    case 'member':
      return <span className="demo-badge demo-badge-green">Member Access</span>;
    default:
      return <span className="demo-badge demo-badge-slate">Guest Access</span>;
  }
}

export default function Solution() {
  const [unreadCount, setUnreadCount] = useState(0);
  const [isVerified, setIsVerified] = useState(false);
  const [role, setRole] = useState('guest');

  return (
    <div className="demo-stack">
      {/* Controls */}
      <div className="demo-card-muted">
        <div className="demo-row">
          <div>
            <span className="demo-label">Unread Notifications</span>
            <div className="demo-row">
              <button
                type="button"
                className="demo-btn demo-btn-sm"
                onClick={() => setUnreadCount((c) => Math.max(0, c - 1))}
              >
                -
              </button>
              <strong>{unreadCount}</strong>
              <button
                type="button"
                className="demo-btn demo-btn-sm"
                onClick={() => setUnreadCount((c) => c + 1)}
              >
                +
              </button>
              <button
                type="button"
                className="demo-btn demo-btn-sm"
                onClick={() => setUnreadCount(0)}
              >
                Set to 0
              </button>
            </div>
          </div>

          <div>
            <span className="demo-label">Verification</span>
            <button
              type="button"
              className={`demo-pill-btn ${isVerified ? 'active' : ''}`}
              onClick={() => setIsVerified((v) => !v)}
            >
              {isVerified ? 'Verified: ON' : 'Verified: OFF'}
            </button>
          </div>

          <div>
            <label className="demo-label" htmlFor="cond-role">
              Account Role
            </label>
            <select
              id="cond-role"
              className="demo-select"
              value={role}
              onChange={(e) => setRole(e.target.value)}
            >
              <option value="guest">Guest</option>
              <option value="member">Member</option>
              <option value="admin">Admin</option>
            </select>
          </div>
        </div>
      </div>

      {/* Classic Pitfall Comparison */}
      <div className="demo-grid">
        <div className="demo-card" style={{ borderColor: '#fecaca' }}>
          <h4 className="demo-title">Buggy: <code>unreadCount &amp;&amp; &lt;Badge /&gt;</code></h4>
          <p className="demo-muted">
            When count is <code>0</code>, React renders the literal digit <code>0</code>!
          </p>
          <div className="demo-alert demo-alert-error">
            Inbox{' '}
            {unreadCount && (
              <span className="demo-badge demo-badge-amber">{unreadCount} new</span>
            )}
          </div>
        </div>

        <div className="demo-card" style={{ borderColor: '#a7f3d0' }}>
          <h4 className="demo-title">Fixed: <code>unreadCount &gt; 0 &amp;&amp; &lt;Badge /&gt;</code></h4>
          <p className="demo-muted">
            A boolean condition evaluates to <code>false</code>, so nothing unwanted renders.
          </p>
          <div className="demo-alert demo-alert-success">
            Inbox{' '}
            {unreadCount > 0 && (
              <span className="demo-badge demo-badge-green">{unreadCount} new</span>
            )}
          </div>
        </div>
      </div>

      {/* Ternary + Helper Function Demo */}
      <div className="demo-card">
        <h3 className="demo-title">Ternary &amp; Render Helper Badges</h3>
        <div className="demo-row">
          {/* Ternary for 2-branch UI */}
          {unreadCount > 0 ? (
            <span className="demo-badge demo-badge-amber">
              {unreadCount} unread message{unreadCount > 1 ? 's' : ''}
            </span>
          ) : (
            <span className="demo-badge demo-badge-slate">All caught up</span>
          )}

          {isVerified ? (
            <span className="demo-badge demo-badge-green">Verified Email</span>
          ) : (
            <span className="demo-badge demo-badge-red">Unverified Email</span>
          )}

          {/* Helper function for 3+ branches */}
          {renderRoleBadge(role)}
        </div>
      </div>
    </div>
  );
}
