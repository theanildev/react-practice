import React from 'react';
import { ThemeProvider, useTheme } from './ThemeContext';

function ThemeHeader() {
  const { theme, themeId, setTheme, availableThemes } = useTheme();

  return (
    <header
      className="demo-between"
      style={{
        padding: '12px 16px',
        background: theme.surface,
        border: `1px solid ${theme.border}`,
        borderRadius: 8,
        color: theme.text,
      }}
    >
      <div>
        <strong style={{ fontSize: 15 }}>Theme Header</strong>
        <div style={{ fontSize: 12, color: theme.muted }}>Active palette: {theme.label}</div>
      </div>

      <div className="demo-row">
        {availableThemes.map((item) => {
          const active = item.id === themeId;
          return (
            <button
              key={item.id}
              type="button"
              className="demo-pill-btn"
              onClick={() => setTheme(item.id)}
              style={{
                background: active ? theme.accent : theme.bg,
                color: active ? '#ffffff' : theme.text,
                borderColor: active ? theme.accent : theme.border,
              }}
            >
              {item.label}
            </button>
          );
        })}
      </div>
    </header>
  );
}

function ThemeCard() {
  const { theme } = useTheme();

  return (
    <section
      style={{
        padding: 18,
        background: theme.surface,
        border: `1px solid ${theme.border}`,
        borderRadius: 8,
        color: theme.text,
      }}
    >
      <div className="demo-between">
        <h4 style={{ margin: '0 0 6px', fontSize: 16 }}>Preview Content Card</h4>
        <span
          className="demo-badge"
          style={{
            background: theme.accent,
            color: '#fff',
          }}
        >
          {theme.label} Mode
        </span>
      </div>
      <p style={{ margin: 0, fontSize: 13, color: theme.muted }}>
        This card reads <code>useTheme()</code> directly without receiving any theme props from its parent.
      </p>
    </section>
  );
}

function ThemeFooter() {
  const { theme } = useTheme();

  return (
    <footer
      className="demo-between"
      style={{
        padding: '10px 16px',
        background: theme.surface,
        border: `1px solid ${theme.border}`,
        borderRadius: 8,
        fontSize: 12,
        color: theme.muted,
      }}
    >
      <span>Theme Footer · Context consumer</span>
      <span>Accent: {theme.accent}</span>
    </footer>
  );
}

function ThemedWorkspace() {
  const { theme } = useTheme();

  return (
    <div
      className="demo-stack"
      style={{
        padding: 16,
        borderRadius: 10,
        background: theme.bg,
        border: `1px solid ${theme.border}`,
        transition: 'background 0.2s ease, border-color 0.2s ease',
      }}
    >
      <ThemeHeader />
      <ThemeCard />
      <ThemeFooter />
    </div>
  );
}

export default function Solution() {
  return (
    <div className="demo-card demo-stack">
      <div>
        <h3 className="demo-title">Context Theme Management</h3>
        <p className="demo-subtitle" style={{ marginBottom: 0 }}>
          Switch between Light, Dark, and Ocean themes shared across Header, Card, and Footer.
        </p>
      </div>
      <ThemeProvider>
        <ThemedWorkspace />
      </ThemeProvider>
    </div>
  );
}
