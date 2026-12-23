import React, { useState } from 'react';

const PRESET_PAYLOADS = [
  {
    label: 'Script Tag',
    value: '<script>alert("XSS Attack!")</script>',
  },
  {
    label: 'Image onerror',
    value: '<img src="invalid" onerror="alert(\'Hacked!\')" />',
  },
  {
    label: 'Bold HTML',
    value: 'Hello <b>World</b> & <i>React</i>!',
  },
  {
    label: 'Fake Link',
    value: '<a href="javascript:alert(1)">Click for prize</a>',
  },
];

// Educational helper showing what HTML entities look like when escaped
function escapePreview(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export default function Solution() {
  const [userInput, setUserInput] = useState('<script>alert("XSS Attack!")</script>');

  const hasHtmlSyntax = /[<>]/.test(userInput);

  return (
    <div className="demo-stack">
      <div className="demo-card">
        <h3 className="demo-title">JSX Auto-Escaping Playground</h3>
        <p className="demo-subtitle">
          Try typing HTML or clicking a payload below. React treats it purely as safe text.
        </p>

        <div className="demo-row" style={{ marginBottom: 12 }}>
          {PRESET_PAYLOADS.map((preset) => (
            <button
              key={preset.label}
              type="button"
              className={`demo-pill-btn ${userInput === preset.value ? 'active' : ''}`}
              onClick={() => setUserInput(preset.value)}
            >
              {preset.label}
            </button>
          ))}
        </div>

        <label className="demo-label" htmlFor="xss-input">
          Untrusted User Input
        </label>
        <textarea
          id="xss-input"
          className="demo-textarea"
          rows={3}
          style={{ width: '100%' }}
          value={userInput}
          onChange={(e) => setUserInput(e.target.value)}
        />
      </div>

      <div className="demo-grid">
        <div className="demo-card">
          <div className="demo-between" style={{ marginBottom: 8 }}>
            <strong>Safe JSX Output (<code>&#123;userInput&#125;</code>)</strong>
            <span className="demo-badge demo-badge-green">XSS Blocked</span>
          </div>
          <div className="demo-card-muted" style={{ minHeight: 64, wordBreak: 'break-word' }}>
            {userInput || <span className="demo-muted">Nothing entered yet.</span>}
          </div>
          <p className="demo-muted" style={{ marginTop: 8, marginBottom: 0 }}>
            {hasHtmlSyntax
              ? 'Angle brackets detected — rendered harmlessly as literal text.'
              : 'Plain text entered — no HTML tags detected.'}
          </p>
        </div>

        <div className="demo-card">
          <div className="demo-between" style={{ marginBottom: 8 }}>
            <strong>Escaped HTML Representation</strong>
            <span className="demo-badge">Text Node</span>
          </div>
          <pre className="demo-pre" style={{ minHeight: 64, whiteSpace: 'pre-wrap' }}>
            {escapePreview(userInput) || '(empty string)'}
          </pre>
        </div>
      </div>

      <div className="demo-alert demo-alert-info">
        <strong>Security Guarantee:</strong> This component never uses{' '}
        <code>dangerouslySetInnerHTML</code>. React creates a DOM text node using{' '}
        <code>textContent</code>, so injected tags and inline event handlers can never execute.
      </div>
    </div>
  );
}
