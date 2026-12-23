import React, { useState } from 'react';

const RULES = [
  { id: 'length', label: 'At least 8 characters long', test: (pw) => pw.length >= 8 },
  { id: 'upper', label: 'Contains an uppercase letter (A–Z)', test: (pw) => /[A-Z]/.test(pw) },
  { id: 'lower', label: 'Contains a lowercase letter (a–z)', test: (pw) => /[a-z]/.test(pw) },
  { id: 'number', label: 'Contains a number (0–9)', test: (pw) => /\d/.test(pw) },
  { id: 'symbol', label: 'Contains a special symbol (!@#$...)', test: (pw) => /[^A-Za-z0-9]/.test(pw) },
];

const STRENGTH_META = [
  { label: 'Empty', color: '#cbd5e1', badge: 'demo-badge demo-badge-slate' },
  { label: 'Very Weak', color: '#dc2626', badge: 'demo-badge demo-badge-red' },
  { label: 'Weak', color: '#ea580c', badge: 'demo-badge demo-badge-red' },
  { label: 'Fair', color: '#d97706', badge: 'demo-badge demo-badge-amber' },
  { label: 'Good', color: '#0284c7', badge: 'demo-badge' },
  { label: 'Strong', color: '#059669', badge: 'demo-badge demo-badge-green' },
];

export default function Solution() {
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const results = RULES.map((rule) => ({
    ...rule,
    passed: rule.test(password),
  }));

  const score = password.length === 0 ? 0 : results.filter((r) => r.passed).length;
  const meta = STRENGTH_META[score];
  const percent = (score / RULES.length) * 100;

  return (
    <div className="demo-card demo-stack" style={{ maxWidth: 500 }}>
      <div>
        <h3 className="demo-title">Password Strength Meter</h3>
        <p className="demo-subtitle">
          Score is derived on the fly from {RULES.length} validation rules.
        </p>
      </div>

      <div>
        <label className="demo-label" htmlFor="pw-input">Test a Password</label>
        <div className="demo-row">
          <input
            id="pw-input"
            type={showPassword ? 'text' : 'password'}
            className="demo-input"
            style={{ flex: 1 }}
            placeholder="Try typing a sample password..."
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <button
            type="button"
            className="demo-btn"
            onClick={() => setShowPassword((prev) => !prev)}
          >
            {showPassword ? 'Hide' : 'Show'}
          </button>
          {password && (
            <button type="button" className="demo-btn" onClick={() => setPassword('')}>
              Clear
            </button>
          )}
        </div>
      </div>

      {/* Strength Bar */}
      <div className="demo-stack" style={{ gap: 6 }}>
        <div className="demo-between">
          <span className="demo-muted">
            Strength: <strong>{score}/{RULES.length}</strong> criteria met
          </span>
          <span className={meta.badge}>{meta.label}</span>
        </div>

        <div
          style={{
            height: 10,
            borderRadius: 999,
            background: '#e2e8f0',
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              height: '100%',
              width: `${percent}%`,
              background: meta.color,
              transition: 'width 0.25s ease, background 0.25s ease',
            }}
          />
        </div>
      </div>

      {/* Checklist */}
      <div className="demo-card-muted demo-stack" style={{ gap: 8 }}>
        {results.map((rule) => (
          <div
            key={rule.id}
            className="demo-row"
            style={{
              fontSize: 13,
              color: rule.passed ? 'var(--success)' : 'var(--text-muted)',
              fontWeight: rule.passed ? 600 : 400,
            }}
          >
            <span>{rule.passed ? '✓' : '○'}</span>
            <span>{rule.label}</span>
          </div>
        ))}
      </div>

      <div className="demo-row">
        <button
          type="button"
          className="demo-btn demo-btn-sm"
          onClick={() => setPassword('abc')}
        >
          Sample: Weak
        </button>
        <button
          type="button"
          className="demo-btn demo-btn-sm"
          onClick={() => setPassword('React2026')}
        >
          Sample: Good
        </button>
        <button
          type="button"
          className="demo-btn demo-btn-sm"
          onClick={() => setPassword('React#2026!')}
        >
          Sample: Strong
        </button>
      </div>
    </div>
  );
}
