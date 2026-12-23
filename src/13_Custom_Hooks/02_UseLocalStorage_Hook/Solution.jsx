import React from 'react';
import { useLocalStorage } from './useLocalStorage';

const DEFAULT_PROFILE = {
  name: 'Alex Rivera',
  role: 'Frontend Developer',
  emailNotifications: true,
};

const THEMES = {
  indigo: { label: 'Indigo', bg: '#eef2ff', border: '#c7d2fe', accent: '#4f46e5' },
  emerald: { label: 'Emerald', bg: '#ecfdf5', border: '#a7f3d0', accent: '#059669' },
  amber: { label: 'Amber', bg: '#fffbeb', border: '#fde68a', accent: '#d97706' },
  slate: { label: 'Slate', bg: '#f1f5f9', border: '#cbd5e1', accent: '#334155' },
};

export default function Solution() {
  const [profile, setProfile, resetProfile] = useLocalStorage('rp_13_profile', DEFAULT_PROFILE);
  const [themeKey, setThemeKey, resetTheme] = useLocalStorage('rp_13_theme', 'indigo');

  const theme = THEMES[themeKey] || THEMES.indigo;

  const updateField = (field, value) => {
    setProfile((prev) => ({ ...prev, [field]: value }));
  };

  const handleResetAll = () => {
    resetProfile();
    resetTheme();
  };

  return (
    <div className="demo-stack">
      <div className="demo-card">
        <div className="demo-between">
          <div>
            <h3 className="demo-title">useLocalStorage Preferences</h3>
            <p className="demo-subtitle" style={{ marginBottom: 0 }}>
              Edit the fields below, refresh the page, and notice your settings stay persisted.
            </p>
          </div>
          <button className="demo-btn demo-btn-danger demo-btn-sm" onClick={handleResetAll}>
            Reset Defaults
          </button>
        </div>

        <div className="demo-grid" style={{ marginTop: 16 }}>
          <div className="demo-stack">
            <div>
              <label className="demo-label" htmlFor="ls-name">Display Name</label>
              <input
                id="ls-name"
                className="demo-input"
                style={{ width: '100%' }}
                value={profile.name}
                onChange={(e) => updateField('name', e.target.value)}
                placeholder="Enter your name"
              />
            </div>

            <div>
              <label className="demo-label" htmlFor="ls-role">Role</label>
              <select
                id="ls-role"
                className="demo-select"
                style={{ width: '100%' }}
                value={profile.role}
                onChange={(e) => updateField('role', e.target.value)}
              >
                <option value="Frontend Developer">Frontend Developer</option>
                <option value="UI Engineer">UI Engineer</option>
                <option value="Full-Stack Developer">Full-Stack Developer</option>
                <option value="Student">Student</option>
              </select>
            </div>

            <div>
              <span className="demo-label">Accent Theme</span>
              <div className="demo-row">
                {Object.entries(THEMES).map(([key, item]) => (
                  <button
                    key={key}
                    type="button"
                    className={`demo-pill-btn ${themeKey === key ? 'active' : ''}`}
                    style={
                      themeKey === key
                        ? { background: item.accent, borderColor: item.accent }
                        : undefined
                    }
                    onClick={() => setThemeKey(key)}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            <label className="demo-row" style={{ cursor: 'pointer', fontSize: 13 }}>
              <input
                type="checkbox"
                checked={profile.emailNotifications}
                onChange={(e) => updateField('emailNotifications', e.target.checked)}
              />
              Enable weekly summary notifications
            </label>
          </div>

          <div className="demo-stack">
            <div
              className="demo-card-muted"
              style={{
                background: theme.bg,
                borderColor: theme.border,
              }}
            >
              <div className="demo-between" style={{ marginBottom: 6 }}>
                <strong style={{ color: theme.accent, fontSize: 16 }}>
                  {profile.name || 'Unnamed User'}
                </strong>
                <span className="demo-badge" style={{ background: '#fff', color: theme.accent }}>
                  {theme.label}
                </span>
              </div>
              <div style={{ fontSize: 13, marginBottom: 6 }}>{profile.role}</div>
              <div className="demo-muted">
                Notifications:{' '}
                <strong>{profile.emailNotifications ? 'Enabled' : 'Muted'}</strong>
              </div>
            </div>

            <div>
              <div className="demo-label">Live Stored JSON</div>
              <pre className="demo-pre">
                {JSON.stringify(
                  {
                    rp_13_profile: profile,
                    rp_13_theme: themeKey,
                  },
                  null,
                  2
                )}
              </pre>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
