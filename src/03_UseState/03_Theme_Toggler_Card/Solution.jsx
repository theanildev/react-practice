import React, { useState } from 'react';

const THEMES = {
  light: {
    label: 'Light',
    bg: '#ffffff',
    surface: '#f8fafc',
    text: '#0f172a',
    muted: '#475569',
    border: '#cbd5e1',
    accent: '#4f46e5',
    badgeBg: '#eef2ff',
    badgeText: '#3730a3',
  },
  dark: {
    label: 'Dark',
    bg: '#0f172a',
    surface: '#1e293b',
    text: '#f8fafc',
    muted: '#cbd5e1',
    border: '#334155',
    accent: '#38bdf8',
    badgeBg: '#0c4a6e',
    badgeText: '#bae6fd',
  },
  sunset: {
    label: 'Sunset',
    bg: '#fff7ed',
    surface: '#ffedd5',
    text: '#431407',
    muted: '#9a3412',
    border: '#fdba74',
    accent: '#ea580c',
    badgeBg: '#fed7aa',
    badgeText: '#7c2d12',
  },
};

export default function Solution() {
  const [themeKey, setThemeKey] = useState('light');
  const theme = THEMES[themeKey];

  return (
    <div className="demo-stack">
      <div className="demo-between">
        <div>
          <h3 className="demo-title" style={{ marginBottom: 2 }}>
            Scoped Theme Toggler
          </h3>
          <span className="demo-muted">
            Changes only the preview card below — global page styles remain untouched.
          </span>
        </div>

        <div className="demo-row">
          {Object.entries(THEMES).map(([key, info]) => (
            <button
              key={key}
              type="button"
              className={`demo-pill-btn ${themeKey === key ? 'active' : ''}`}
              onClick={() => setThemeKey(key)}
            >
              {info.label}
            </button>
          ))}
        </div>
      </div>

      {/* Scoped Theme Container */}
      <div
        style={{
          backgroundColor: theme.bg,
          color: theme.text,
          border: `2px solid ${theme.border}`,
          borderRadius: 12,
          padding: 24,
          transition: 'all 0.25s ease',
        }}
      >
        <div className="demo-between" style={{ marginBottom: 12 }}>
          <h4 style={{ margin: 0, fontSize: 20 }}>{theme.label} Theme Preview</h4>
          <span
            style={{
              backgroundColor: theme.badgeBg,
              color: theme.badgeText,
              padding: '3px 10px',
              borderRadius: 999,
              fontSize: 12,
              fontWeight: 600,
            }}
          >
            {themeKey.toUpperCase()}
          </span>
        </div>

        <p style={{ color: theme.muted, marginTop: 0 }}>
          Theme tokens are stored in a plain JavaScript lookup object and applied via inline
          styles scoped strictly to this card.
        </p>

        <div
          style={{
            backgroundColor: theme.surface,
            border: `1px solid ${theme.border}`,
            borderRadius: 8,
            padding: 14,
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: 10,
          }}
        >
          <span style={{ fontSize: 13 }}>
            Accent color: <strong>{theme.accent}</strong>
          </span>
          <button
            type="button"
            className="demo-btn demo-btn-sm"
            style={{
              backgroundColor: theme.accent,
              color: themeKey === 'dark' ? '#0f172a' : '#ffffff',
              border: 'none',
            }}
            onClick={() => {
              const keys = Object.keys(THEMES);
              const nextIndex = (keys.indexOf(themeKey) + 1) % keys.length;
              setThemeKey(keys[nextIndex]);
            }}
          >
            Cycle Next Theme
          </button>
        </div>
      </div>
    </div>
  );
}
