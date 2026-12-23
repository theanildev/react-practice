import React, { useState } from 'react';
import { AuthProvider, useAuth } from './AuthContext';

function Navbar() {
  const { user, isAuthenticated, logout } = useAuth();

  return (
    <nav className="demo-card-muted demo-between">
      <div className="demo-row">
        <strong>App Navbar</strong>
        <span className={`demo-badge ${isAuthenticated ? 'demo-badge-green' : 'demo-badge-slate'}`}>
          {isAuthenticated ? user.name : 'Guest'}
        </span>
      </div>
      {isAuthenticated ? (
        <button type="button" className="demo-btn demo-btn-danger demo-btn-sm" onClick={logout}>
          Sign Out
        </button>
      ) : (
        <span className="demo-muted">Not signed in</span>
      )}
    </nav>
  );
}

function StatusBanner() {
  const { user, isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return (
      <div className="demo-alert demo-alert-warning">
        You are browsing as a <strong>guest</strong>. Sign in below to unlock your profile panel.
      </div>
    );
  }

  return (
    <div className="demo-alert demo-alert-success">
      Authenticated as <strong>{user.name}</strong> ({user.role}) since {user.signedInAt}.
    </div>
  );
}

function ProfilePanel() {
  const { user, isAuthenticated, login, logout } = useAuth();
  const [name, setName] = useState('Priya Nair');
  const [email, setEmail] = useState('priya@example.com');
  const [role, setRole] = useState('Admin');

  if (isAuthenticated) {
    return (
      <div className="demo-card-muted demo-stack">
        <div className="demo-between">
          <h4 className="demo-title" style={{ margin: 0 }}>
            Profile Panel
          </h4>
          <span className="demo-badge demo-badge-green">{user.role}</span>
        </div>
        <div className="demo-grid">
          <div>
            <span className="demo-muted">Full Name</span>
            <div>
              <strong>{user.name}</strong>
            </div>
          </div>
          <div>
            <span className="demo-muted">Email</span>
            <div>
              <strong>{user.email}</strong>
            </div>
          </div>
        </div>
        <div>
          <button type="button" className="demo-btn demo-btn-sm" onClick={logout}>
            Log out of account
          </button>
        </div>
      </div>
    );
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    login({ name, email, role });
  };

  return (
    <form className="demo-card-muted demo-stack" onSubmit={handleSubmit}>
      <h4 className="demo-title" style={{ margin: 0 }}>
        Sign In
      </h4>
      <div className="demo-grid">
        <div>
          <label className="demo-label" htmlFor="auth-name">
            Name
          </label>
          <input
            id="auth-name"
            className="demo-input"
            style={{ width: '100%' }}
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>
        <div>
          <label className="demo-label" htmlFor="auth-email">
            Email
          </label>
          <input
            id="auth-email"
            type="email"
            className="demo-input"
            style={{ width: '100%' }}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
        <div>
          <label className="demo-label" htmlFor="auth-role">
            Role
          </label>
          <select
            id="auth-role"
            className="demo-select"
            style={{ width: '100%' }}
            value={role}
            onChange={(e) => setRole(e.target.value)}
          >
            <option value="Member">Member</option>
            <option value="Editor">Editor</option>
            <option value="Admin">Admin</option>
          </select>
        </div>
      </div>
      <div>
        <button type="submit" className="demo-btn demo-btn-primary">
          Sign In
        </button>
      </div>
    </form>
  );
}

export default function Solution() {
  return (
    <div className="demo-card demo-stack">
      <div>
        <h3 className="demo-title">User Auth Context</h3>
        <p className="demo-subtitle" style={{ marginBottom: 0 }}>
          Navbar, StatusBanner, and ProfilePanel all stay in sync through <code>AuthContext</code>.
        </p>
      </div>
      <AuthProvider>
        <div className="demo-stack">
          <Navbar />
          <StatusBanner />
          <ProfilePanel />
        </div>
      </AuthProvider>
    </div>
  );
}
