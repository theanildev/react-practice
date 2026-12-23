import React, { useState } from 'react';
import { MemoryRouter, NavLink, Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import ProtectedRoute from './ProtectedRoute';

function HomePage({ isAuthenticated }) {
  return (
    <div className="demo-card-muted demo-stack">
      <h4 className="demo-title" style={{ margin: 0 }}>
        Public Home Page
      </h4>
      <p className="demo-subtitle" style={{ marginBottom: 0 }}>
        Anyone can view this page. Try clicking <strong>Dashboard</strong> or <strong>Billing</strong> while signed out
        to see <code>ProtectedRoute</code> redirect you to <code>/login</code>.
      </p>
      <div>
        <span className={`demo-badge ${isAuthenticated ? 'demo-badge-green' : 'demo-badge-amber'}`}>
          Status: {isAuthenticated ? 'Authenticated' : 'Guest (Signed Out)'}
        </span>
      </div>
    </div>
  );
}

function LoginPage({ isAuthenticated, onLogin }) {
  const navigate = useNavigate();
  const location = useLocation();
  const [email, setEmail] = useState('dev@example.com');

  // Read the route the user originally tried to visit, defaulting to /dashboard
  const from = location.state?.from?.pathname || '/dashboard';

  const handleSignIn = (e) => {
    e.preventDefault();
    onLogin(email.trim() || 'dev@example.com');
    navigate(from, { replace: true });
  };

  if (isAuthenticated) {
    return (
      <div className="demo-alert demo-alert-info">
        You are already signed in. Use the navigation links above to visit protected routes.
      </div>
    );
  }

  return (
    <form className="demo-card-muted demo-stack" onSubmit={handleSignIn}>
      <h4 className="demo-title" style={{ margin: 0 }}>
        Sign In Required
      </h4>
      {location.state?.from && (
        <div className="demo-alert demo-alert-warning">
          Protected route intercepted! Sign in to continue to <code>{from}</code>.
        </div>
      )}
      <div>
        <label className="demo-label" htmlFor="guard-email">
          Demo Account Email
        </label>
        <input
          id="guard-email"
          className="demo-input"
          style={{ width: '100%', maxWidth: 320 }}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
      </div>
      <div>
        <button type="submit" className="demo-btn demo-btn-primary">
          Sign In &amp; Return to {from}
        </button>
      </div>
    </form>
  );
}

function DashboardPage({ user }) {
  return (
    <div className="demo-card-muted demo-stack">
      <div className="demo-between">
        <h4 className="demo-title" style={{ margin: 0 }}>
          Protected Dashboard
        </h4>
        <span className="demo-badge demo-badge-green">Access Granted</span>
      </div>
      <p className="demo-muted" style={{ margin: 0 }}>
        Welcome back, <strong>{user}</strong>. This view is wrapped in <code>&lt;ProtectedRoute&gt;</code>.
      </p>
    </div>
  );
}

function BillingPage({ user }) {
  return (
    <div className="demo-card-muted demo-stack">
      <div className="demo-between">
        <h4 className="demo-title" style={{ margin: 0 }}>
          Protected Billing Console
        </h4>
        <span className="demo-badge demo-badge-green">Access Granted</span>
      </div>
      <p className="demo-muted" style={{ margin: 0 }}>
        Active plan for <strong>{user}</strong>: Pro Annual ($240/yr). Next invoice: Jan 15.
      </p>
    </div>
  );
}

function AuthApp() {
  const [user, setUser] = useState(null);
  const location = useLocation();
  const isAuthenticated = Boolean(user);

  const pillClass = ({ isActive }) => (isActive ? 'demo-pill-btn active' : 'demo-pill-btn');

  return (
    <div className="demo-card demo-stack">
      <div className="demo-between">
        <div>
          <h3 className="demo-title">Protected Route Auth Guard</h3>
          <p className="demo-subtitle" style={{ marginBottom: 0 }}>
            Unauthenticated visits redirect to <code>/login</code> and return after sign-in.
          </p>
        </div>
        <div className="demo-row">
          <span className="demo-badge demo-badge-slate">Route: {location.pathname}</span>
          {isAuthenticated && (
            <button type="button" className="demo-btn demo-btn-danger demo-btn-sm" onClick={() => setUser(null)}>
              Sign Out
            </button>
          )}
        </div>
      </div>

      <nav className="demo-row" aria-label="Auth guard navigation">
        <NavLink to="/" end className={pillClass}>
          Home (Public)
        </NavLink>
        <NavLink to="/dashboard" className={pillClass}>
          Dashboard (Protected)
        </NavLink>
        <NavLink to="/billing" className={pillClass}>
          Billing (Protected)
        </NavLink>
        {!isAuthenticated && (
          <NavLink to="/login" className={pillClass}>
            Login
          </NavLink>
        )}
      </nav>

      <Routes>
        <Route path="/" element={<HomePage isAuthenticated={isAuthenticated} />} />
        <Route path="/login" element={<LoginPage isAuthenticated={isAuthenticated} onLogin={setUser} />} />
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute isAuthenticated={isAuthenticated}>
              <DashboardPage user={user} />
            </ProtectedRoute>
          }
        />
        <Route
          path="/billing"
          element={
            <ProtectedRoute isAuthenticated={isAuthenticated}>
              <BillingPage user={user} />
            </ProtectedRoute>
          }
        />
      </Routes>
    </div>
  );
}

export default function Solution() {
  return (
    <MemoryRouter initialEntries={['/']}>
      <AuthApp />
    </MemoryRouter>
  );
}
