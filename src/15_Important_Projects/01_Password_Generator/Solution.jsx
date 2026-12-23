import React, { useState, useEffect, useRef, useCallback } from 'react';

const SETS = {
  upper: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
  lower: 'abcdefghijklmnopqrstuvwxyz',
  numbers: '0123456789',
  symbols: '!@#$%^&*()-_=+[]{}<>?',
};
const AMBIGUOUS = /[0Oo1lI]/g;

function getRandomIndex(max) {
  if (typeof window !== 'undefined' && window.crypto?.getRandomValues) {
    const arr = new Uint32Array(1);
    window.crypto.getRandomValues(arr);
    return arr[0] % max;
  }
  return Math.floor(Math.random() * max);
}

function generatePasswordString({ length, upper, lower, numbers, symbols, excludeAmbiguous }) {
  let pool = '';
  if (upper) pool += SETS.upper;
  if (lower) pool += SETS.lower;
  if (numbers) pool += SETS.numbers;
  if (symbols) pool += SETS.symbols;

  if (excludeAmbiguous) {
    pool = pool.replace(AMBIGUOUS, '');
  }
  if (!pool) return '';

  let out = '';
  for (let i = 0; i < length; i += 1) {
    out += pool[getRandomIndex(pool.length)];
  }
  return out;
}

function evaluateStrength(password, options) {
  if (!password) return { label: 'None', score: 0, color: '#94a3b8' };
  const activeTypes = [options.upper, options.lower, options.numbers, options.symbols].filter(Boolean).length;
  let score = 0;
  if (password.length >= 8) score += 1;
  if (password.length >= 12) score += 1;
  if (password.length >= 16) score += 1;
  if (activeTypes >= 2) score += 1;
  if (activeTypes >= 3) score += 1;
  if (activeTypes === 4) score += 1;

  if (score <= 2) return { label: 'Weak', score: 25, color: '#dc2626' };
  if (score <= 3) return { label: 'Fair', score: 50, color: '#d97706' };
  if (score <= 4) return { label: 'Good', score: 75, color: '#2563eb' };
  return { label: 'Strong', score: 100, color: '#059669' };
}

export default function Solution() {
  const [options, setOptions] = useState({
    length: 16,
    upper: true,
    lower: true,
    numbers: true,
    symbols: true,
    excludeAmbiguous: false,
  });

  const [password, setPassword] = useState(() => generatePasswordString({
    length: 16, upper: true, lower: true, numbers: true, symbols: true, excludeAmbiguous: false,
  }));
  const [history, setHistory] = useState([]);
  const [copiedKey, setCopiedKey] = useState(null);
  const copyTimerRef = useRef(null);

  useEffect(() => () => clearTimeout(copyTimerRef.current), []);

  const hasAnySet = options.upper || options.lower || options.numbers || options.symbols;
  const strength = evaluateStrength(password, options);

  const handleGenerate = useCallback(() => {
    if (!hasAnySet) return;
    const next = generatePasswordString(options);
    setPassword((prev) => {
      if (prev) {
        setHistory((h) => [prev, ...h.filter((item) => item !== prev)].slice(0, 5));
      }
      return next;
    });
  }, [hasAnySet, options]);

  const handleCopy = async (text, key = 'main') => {
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // Fallback copy for restricted contexts
      const temp = document.createElement('textarea');
      temp.value = text;
      document.body.appendChild(temp);
      temp.select();
      document.execCommand('copy');
      document.body.removeChild(temp);
    }
    setCopiedKey(key);
    clearTimeout(copyTimerRef.current);
    copyTimerRef.current = setTimeout(() => setCopiedKey(null), 1800);
  };

  const toggleOption = (key) => {
    setOptions((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="demo-stack">
      <div className="demo-card">
        <h3 className="demo-title">Password Generator</h3>
        <p className="demo-subtitle">
          Customize length and character sets to create strong, unambiguous passwords using Web Crypto randomness.
        </p>

        {/* Output display */}
        <div
          className="demo-card-muted demo-between"
          style={{
            marginBottom: 12,
            background: '#0f172a',
            color: '#f8fafc',
            borderColor: '#1e293b',
          }}
        >
          <code style={{ fontSize: 18, letterSpacing: '0.04em', wordBreak: 'break-all' }}>
            {password || 'Select at least one character set'}
          </code>
          <div className="demo-row">
            <button
              className="demo-btn demo-btn-success demo-btn-sm"
              onClick={() => handleCopy(password, 'main')}
              disabled={!password}
            >
              {copiedKey === 'main' ? 'Copied!' : 'Copy'}
            </button>
            <button
              className="demo-btn demo-btn-primary demo-btn-sm"
              onClick={handleGenerate}
              disabled={!hasAnySet}
            >
              Regenerate
            </button>
          </div>
        </div>

        {/* Strength meter */}
        <div style={{ marginBottom: 16 }}>
          <div className="demo-between" style={{ fontSize: 13, marginBottom: 4 }}>
            <span>Strength</span>
            <strong style={{ color: strength.color }}>{strength.label}</strong>
          </div>
          <div style={{ height: 8, background: '#e2e8f0', borderRadius: 999, overflow: 'hidden' }}>
            <div
              style={{
                width: `${strength.score}%`,
                height: '100%',
                background: strength.color,
                transition: 'width 0.25s ease, background 0.25s ease',
              }}
            />
          </div>
        </div>

        {/* Controls */}
        <div className="demo-stack">
          <div>
            <label className="demo-label" htmlFor="pg-len">
              Password Length: <strong>{options.length}</strong>
            </label>
            <input
              id="pg-len"
              type="range"
              min={6}
              max={32}
              value={options.length}
              style={{ width: '100%' }}
              onChange={(e) => setOptions((prev) => ({ ...prev, length: Number(e.target.value) }))}
            />
          </div>

          <div className="demo-grid">
            {[
              ['upper', 'Uppercase (A–Z)'],
              ['lower', 'Lowercase (a–z)'],
              ['numbers', 'Numbers (0–9)'],
              ['symbols', 'Symbols (!@#$%...)'],
              ['excludeAmbiguous', 'Exclude ambiguous (0 O o 1 l I)'],
            ].map(([key, label]) => (
              <label key={key} className="demo-row" style={{ cursor: 'pointer', fontSize: 13 }}>
                <input
                  type="checkbox"
                  checked={options[key]}
                  onChange={() => toggleOption(key)}
                />
                {label}
              </label>
            ))}
          </div>

          {!hasAnySet && (
            <div className="demo-alert demo-alert-warning">
              Please enable at least one character set to generate a password.
            </div>
          )}
        </div>
      </div>

      {/* Recent history */}
      <div className="demo-card">
        <div className="demo-between" style={{ marginBottom: 10 }}>
          <strong>Recent Password History</strong>
          {history.length > 0 && (
            <button className="demo-btn demo-btn-sm" onClick={() => setHistory([])}>
              Clear History
            </button>
          )}
        </div>
        {history.length === 0 ? (
          <div className="demo-muted">Click <strong>Regenerate</strong> to build your recent history (last 5).</div>
        ) : (
          <div className="demo-stack" style={{ gap: 6 }}>
            {history.map((item, idx) => (
              <div key={`${item}-${idx}`} className="demo-card-muted demo-between" style={{ padding: '8px 12px' }}>
                <code style={{ fontSize: 13, wordBreak: 'break-all' }}>{item}</code>
                <button
                  className="demo-btn demo-btn-sm"
                  onClick={() => handleCopy(item, `hist-${idx}`)}
                >
                  {copiedKey === `hist-${idx}` ? 'Copied!' : 'Copy'}
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
