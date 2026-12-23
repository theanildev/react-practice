import React, { useState } from 'react';

const BADGE_VARIANTS = [
  { label: 'Primary', className: 'demo-badge' },
  { label: 'Success', className: 'demo-badge demo-badge-green' },
  { label: 'Warning', className: 'demo-badge demo-badge-amber' },
  { label: 'Danger', className: 'demo-badge demo-badge-red' },
];

export default function Solution() {
  const [title, setTitle] = useState('React 18 Composition');
  const [body, setBody] = useState('JSX compiles straight into nested React.createElement calls.');
  const [showBadge, setShowBadge] = useState(true);
  const [badgeText, setBadgeText] = useState('Live');
  const [badgeClass, setBadgeClass] = useState('demo-badge demo-badge-green');
  const [showButton, setShowButton] = useState(true);
  const [buttonText, setButtonText] = useState('Explore Docs');
  const [clicks, setClicks] = useState(0);

  const safeTitle = title || 'Untitled Card';
  const safeBody = body || 'Card description goes here.';
  const safeBadge = badgeText || 'Badge';
  const safeButton = buttonText || 'Action';

  const jsxSnippet = `<div className="demo-card">
  <div className="demo-between">
    <h3 className="demo-title">${safeTitle}</h3>${
    showBadge
      ? `\n    <span className="${badgeClass}">${safeBadge}</span>`
      : ''
  }
  </div>
  <p className="demo-subtitle">${safeBody}</p>${
    showButton
      ? `\n  <button className="demo-btn demo-btn-primary">\n    ${safeButton}\n  </button>`
      : ''
  }
</div>`;

  const createElementSnippet = `React.createElement(
  'div',
  { className: 'demo-card' },
  React.createElement(
    'div',
    { className: 'demo-between' },
    React.createElement('h3', { className: 'demo-title' }, ${JSON.stringify(safeTitle)}),${
    showBadge
      ? `\n    React.createElement('span', { className: '${badgeClass}' }, ${JSON.stringify(safeBadge)}),`
      : `\n    null,`
  }
  ),
  React.createElement('p', { className: 'demo-subtitle' }, ${JSON.stringify(safeBody)}),${
    showButton
      ? `\n  React.createElement(\n    'button',\n    { className: 'demo-btn demo-btn-primary' },\n    ${JSON.stringify(safeButton)}\n  )`
      : `\n  null`
  }
);`;

  return (
    <div className="demo-stack">
      {/* Builder Controls */}
      <div className="demo-card-muted demo-stack">
        <div className="demo-grid">
          <div>
            <label className="demo-label" htmlFor="lab-title">
              Card Title
            </label>
            <input
              id="lab-title"
              className="demo-input"
              style={{ width: '100%' }}
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>
          <div>
            <label className="demo-label" htmlFor="lab-body">
              Body Copy
            </label>
            <input
              id="lab-body"
              className="demo-input"
              style={{ width: '100%' }}
              value={body}
              onChange={(e) => setBody(e.target.value)}
            />
          </div>
        </div>

        <div className="demo-grid">
          <div className="demo-stack">
            <label className="demo-row" style={{ cursor: 'pointer' }}>
              <input
                type="checkbox"
                checked={showBadge}
                onChange={(e) => setShowBadge(e.target.checked)}
              />
              <strong>Show Badge</strong>
            </label>
            {showBadge && (
              <div className="demo-row">
                <input
                  className="demo-input"
                  value={badgeText}
                  onChange={(e) => setBadgeText(e.target.value)}
                  placeholder="Badge text"
                />
                <select
                  className="demo-select"
                  value={badgeClass}
                  onChange={(e) => setBadgeClass(e.target.value)}
                >
                  {BADGE_VARIANTS.map((variant) => (
                    <option key={variant.className} value={variant.className}>
                      {variant.label}
                    </option>
                  ))}
                </select>
              </div>
            )}
          </div>

          <div className="demo-stack">
            <label className="demo-row" style={{ cursor: 'pointer' }}>
              <input
                type="checkbox"
                checked={showButton}
                onChange={(e) => setShowButton(e.target.checked)}
              />
              <strong>Show Action Button</strong>
            </label>
            {showButton && (
              <input
                className="demo-input"
                value={buttonText}
                onChange={(e) => setButtonText(e.target.value)}
                placeholder="Button label"
              />
            )}
          </div>
        </div>
      </div>

      {/* Live Rendered Preview */}
      <div className="demo-card" style={{ borderColor: '#c7d2fe' }}>
        <div className="demo-between">
          <h3 className="demo-title">{safeTitle}</h3>
          {showBadge && <span className={badgeClass}>{safeBadge}</span>}
        </div>
        <p className="demo-subtitle">{safeBody}</p>
        {showButton && (
          <div className="demo-row">
            <button
              type="button"
              className="demo-btn demo-btn-primary"
              onClick={() => setClicks((c) => c + 1)}
            >
              {safeButton}
            </button>
            <span className="demo-muted">Preview clicks: {clicks}</span>
          </div>
        )}
      </div>

      {/* Side-by-Side JSX vs React.createElement */}
      <div className="demo-grid">
        <div>
          <span className="demo-label">JSX Representation</span>
          <pre className="demo-pre">{jsxSnippet}</pre>
        </div>
        <div>
          <span className="demo-label">Equivalent React.createElement()</span>
          <pre className="demo-pre">{createElementSnippet}</pre>
        </div>
      </div>
    </div>
  );
}
