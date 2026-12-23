import React, { useState } from 'react';

export default function Solution() {
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState('');

  const isEmpty = password.length === 0;

  const handleCopy = async () => {
    setCopyError('');
    try {
      await navigator.clipboard.writeText(password);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      setCopyError('Clipboard access is unavailable in this browser context.');
    }
  };

  return (
    <div className="demo-stack">
      <div className="demo-card demo-stack">
        <div className="demo-between">
          <div>
            <h3 className="demo-title" style={{ marginBottom: 2 }}>
              Password Field
            </h3>
            <span className="demo-muted">
              Controlled input switching between <code>type="password"</code> and{' '}
              <code>type="text"</code>.
            </span>
          </div>

          <span
            className={`demo-badge ${isEmpty ? 'demo-badge-slate' : 'demo-badge-green'}`}
          >
            {isEmpty ? 'Empty' : `Filled (${password.length} chars)`}
          </span>
        </div>

        <div>
          <label className="demo-label" htmlFor="pwd-input">
            Enter Password
          </label>
          <div className="demo-row">
            <input
              id="pwd-input"
              className="demo-input"
              style={{ flex: 1, minWidth: 200 }}
              type={showPassword ? 'text' : 'password'}
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                if (copied) setCopied(false);
                if (copyError) setCopyError('');
              }}
              placeholder="Type a password..."
            />

            <button
              type="button"
              className="demo-btn"
              onClick={() => setShowPassword((prev) => !prev)}
            >
              {showPassword ? 'Hide' : 'Show'}
            </button>

            <button
              type="button"
              className="demo-btn demo-btn-primary"
              disabled={isEmpty}
              onClick={handleCopy}
            >
              {copied ? 'Copied!' : 'Copy'}
            </button>

            <button
              type="button"
              className="demo-btn demo-btn-sm"
              disabled={isEmpty}
              onClick={() => {
                setPassword('');
                setCopied(false);
                setCopyError('');
              }}
            >
              Clear
            </button>
          </div>
        </div>

        {copied && (
          <div className="demo-alert demo-alert-success">
            Password copied to clipboard!
          </div>
        )}
        {copyError && <div className="demo-alert demo-alert-error">{copyError}</div>}

        <div className="demo-card-muted">
          <strong>Live state snapshot:</strong>{' '}
          <code>{`{ showPassword: ${showPassword}, length: ${password.length}, isEmpty: ${isEmpty} }`}</code>
        </div>
      </div>
    </div>
  );
}
