import React, { useState } from 'react';

function getInitials(name) {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() || '')
    .join('');
}

function GuestView({ nameInput, error, onNameChange, onSignIn, onDemoSignIn }) {
  return (
    <div className="demo-card-muted">
      <h4 className="demo-title" style={{ fontSize: 16 }}>
        Welcome, Guest!
      </h4>
      <p className="demo-subtitle">
        Sign in to unlock your personalized greeting, shortcuts, and session status.
      </p>

      <form onSubmit={onSignIn} className="demo-stack">
        <div>
          <label className="demo-label" htmlFor="guest-name-input">
            Display Name
          </label>
          <input
            id="guest-name-input"
            className="demo-input"
            style={{ width: '100%', maxWidth: 320 }}
            placeholder="e.g. Jordan Lee"
            value={nameInput}
            onChange={(e) => onNameChange(e.target.value)}
          />
          {error && <div className="demo-error">{error}</div>}
        </div>

        <div className="demo-row">
          <button type="submit" className="demo-btn demo-btn-primary">
            Sign In
          </button>
          <button type="button" className="demo-btn" onClick={onDemoSignIn}>
            Demo as Alex Morgan
          </button>
        </div>
      </form>
    </div>
  );
}

function AuthenticatedView({ user, onSignOut }) {
  return (
    <div className="demo-card-muted">
      <div className="demo-between">
        <div className="demo-row" style={{ gap: 14 }}>
          <div
            style={{
              width: 48,
              height: 48,
              borderRadius: '50%',
              background: 'var(--primary)',
              color: '#fff',
              display: 'grid',
              placeItems: 'center',
              fontWeight: 700,
              fontSize: 17,
            }}
          >
            {getInitials(user.name)}
          </div>
          <div>
            <h4 className="demo-title" style={{ fontSize: 17, marginBottom: 2 }}>
              Welcome back, {user.name}!
            </h4>
            <div className="demo-muted">Signed in at {user.signedInAt}</div>
          </div>
        </div>

        <button type="button" className="demo-btn demo-btn-danger demo-btn-sm" onClick={onSignOut}>
          Sign Out
        </button>
      </div>

      <div className="demo-alert demo-alert-success" style={{ marginTop: 14 }}>
        Your member session is active. You now have access to saved practice notes and progress tracking.
      </div>
    </div>
  );
}

export default function Solution() {
  const [user, setUser] = useState(null);
  const [nameInput, setNameInput] = useState('');
  const [error, setError] = useState('');

  const completeSignIn = (displayName) => {
    setUser({
      name: displayName,
      signedInAt: new Date().toLocaleTimeString(),
    });
    setError('');
  };

  const handleSignIn = (e) => {
    e.preventDefault();
    const trimmed = nameInput.trim();
    if (!trimmed) {
      setError('Please enter your name before signing in.');
      return;
    }
    completeSignIn(trimmed);
  };

  const handleSignOut = () => {
    setUser(null);
    setNameInput('');
    setError('');
  };

  return (
    <div className="demo-card">
      <div className="demo-between" style={{ marginBottom: 14 }}>
        <div>
          <h3 className="demo-title">Login / Logout Greeting</h3>
          <p className="demo-subtitle">
            Conditionally swaps between a guest prompt and an authenticated welcome card.
          </p>
        </div>
        <span className={`demo-badge ${user ? 'demo-badge-green' : 'demo-badge-slate'}`}>
          {user ? 'Signed In' : 'Guest'}
        </span>
      </div>

      {user ? (
        <AuthenticatedView user={user} onSignOut={handleSignOut} />
      ) : (
        <GuestView
          nameInput={nameInput}
          error={error}
          onNameChange={setNameInput}
          onSignIn={handleSignIn}
          onDemoSignIn={() => completeSignIn('Alex Morgan')}
        />
      )}
    </div>
  );
}
