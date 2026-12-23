import React, { useState } from 'react';

const AVATAR_COLORS = [
  { label: 'Indigo', value: '#4f46e5' },
  { label: 'Emerald', value: '#059669' },
  { label: 'Amber', value: '#d97706' },
  { label: 'Rose', value: '#e11d48' },
  { label: 'Slate', value: '#334155' },
];

const RADIUS_OPTIONS = [
  { label: 'Square', value: '6px' },
  { label: 'Rounded', value: '16px' },
  { label: 'Circle', value: '50%' },
];

const STATUS_META = {
  Online: { className: 'demo-badge demo-badge-green', dotColor: '#10b981' },
  Away: { className: 'demo-badge demo-badge-amber', dotColor: '#f59e0b' },
  Offline: { className: 'demo-badge demo-badge-slate', dotColor: '#94a3b8' },
};

function getInitials(fullName) {
  const parts = fullName.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return '?';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export default function Solution() {
  const [fullName, setFullName] = useState('Priya Nair');
  const [role, setRole] = useState('Frontend Developer');
  const [avatarColor, setAvatarColor] = useState('#4f46e5');
  const [borderRadius, setBorderRadius] = useState('50%');
  const [status, setStatus] = useState('Online');

  const initials = getInitials(fullName);
  const statusInfo = STATUS_META[status];

  // Inline styles in JSX are plain JavaScript objects with camelCase keys
  const avatarStyle = {
    width: 68,
    height: 68,
    borderRadius,
    backgroundColor: avatarColor,
    color: '#ffffff',
    display: 'grid',
    placeItems: 'center',
    fontSize: 24,
    fontWeight: 700,
    flexShrink: 0,
    transition: 'all 0.2s ease',
  };

  const bannerStyle = {
    borderLeft: `5px solid ${avatarColor}`,
  };

  return (
    <div className="demo-stack">
      {/* Live Profile Banner */}
      <div className="demo-card" style={bannerStyle}>
        <div className="demo-between">
          <div className="demo-row">
            <div
              style={avatarStyle}
              title={`Avatar for ${fullName || 'Anonymous'}`}
              aria-label={`Avatar initials ${initials}`}
            >
              {initials}
            </div>
            <div>
              <h3 className="demo-title">{fullName.trim() || 'Anonymous User'}</h3>
              <p className="demo-muted" style={{ margin: 0 }}>
                {role.trim() || 'Team Member'}
              </p>
            </div>
          </div>

          <span className={statusInfo.className}>
            <span
              style={{
                width: 8,
                height: 8,
                borderRadius: '50%',
                backgroundColor: statusInfo.dotColor,
                display: 'inline-block',
                marginRight: 6,
              }}
            />
            {status}
          </span>
        </div>
      </div>

      {/* Controls */}
      <div className="demo-card-muted demo-stack">
        <div className="demo-grid">
          <div>
            <label className="demo-label" htmlFor="attr-name">
              Full Name
            </label>
            <input
              id="attr-name"
              className="demo-input"
              style={{ width: '100%' }}
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
            />
          </div>
          <div>
            <label className="demo-label" htmlFor="attr-role">
              Role
            </label>
            <input
              id="attr-role"
              className="demo-input"
              style={{ width: '100%' }}
              value={role}
              onChange={(e) => setRole(e.target.value)}
            />
          </div>
          <div>
            <label className="demo-label" htmlFor="attr-status">
              Status (dynamic className)
            </label>
            <select
              id="attr-status"
              className="demo-select"
              style={{ width: '100%' }}
              value={status}
              onChange={(e) => setStatus(e.target.value)}
            >
              {Object.keys(STATUS_META).map((key) => (
                <option key={key} value={key}>
                  {key}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="demo-between">
          <div>
            <span className="demo-label">Avatar Color</span>
            <div className="demo-row">
              {AVATAR_COLORS.map((color) => (
                <button
                  key={color.value}
                  type="button"
                  className={`demo-pill-btn ${avatarColor === color.value ? 'active' : ''}`}
                  onClick={() => setAvatarColor(color.value)}
                >
                  {color.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <span className="demo-label">Border Radius</span>
            <div className="demo-row">
              {RADIUS_OPTIONS.map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  className={`demo-pill-btn ${borderRadius === opt.value ? 'active' : ''}`}
                  onClick={() => setBorderRadius(opt.value)}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Inspector showing actual JSX values */}
      <pre className="demo-pre">
        {`// Applied JSX Attributes
avatarClassName = "dynamic-avatar"
statusClassName = "${statusInfo.className}"
avatarStyle = ${JSON.stringify(
          {
            backgroundColor: avatarColor,
            borderRadius,
          },
          null,
          2
        )}`}
      </pre>
    </div>
  );
}
