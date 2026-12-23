import React from 'react';
import { SettingsProvider, useSettings } from './SettingsContext';

const ACCENTS = [
  { label: 'Indigo', value: '#4f46e5' },
  { label: 'Emerald', value: '#059669' },
  { label: 'Amber', value: '#d97706' },
  { label: 'Rose', value: '#e11d48' },
];

const DENSITY_PADDING = {
  compact: 10,
  normal: 18,
  comfortable: 28,
};

function SettingsControls() {
  const { settings, canUndo, historyCount, updateSetting, undo, reset } = useSettings();

  return (
    <div className="demo-card-muted demo-stack">
      <div className="demo-between">
        <div className="demo-row">
          <strong>Settings Controls</strong>
          <span className="demo-badge demo-badge-slate">Undo Stack: {historyCount}</span>
        </div>
        <div className="demo-row">
          <button type="button" className="demo-btn demo-btn-sm" onClick={undo} disabled={!canUndo}>
            ↩ Undo
          </button>
          <button type="button" className="demo-btn demo-btn-danger demo-btn-sm" onClick={reset}>
            Reset
          </button>
        </div>
      </div>

      <div className="demo-grid">
        <div>
          <label className="demo-label" htmlFor="font-size-select">
            Font Size
          </label>
          <select
            id="font-size-select"
            className="demo-select"
            style={{ width: '100%' }}
            value={settings.fontSize}
            onChange={(e) => updateSetting('fontSize', Number(e.target.value))}
          >
            <option value={12}>Small (12px)</option>
            <option value={14}>Medium (14px)</option>
            <option value={16}>Large (16px)</option>
            <option value={18}>XL (18px)</option>
          </select>
        </div>

        <div>
          <label className="demo-label" htmlFor="density-select">
            Density
          </label>
          <select
            id="density-select"
            className="demo-select"
            style={{ width: '100%' }}
            value={settings.density}
            onChange={(e) => updateSetting('density', e.target.value)}
          >
            <option value="compact">Compact</option>
            <option value="normal">Normal</option>
            <option value="comfortable">Comfortable</option>
          </select>
        </div>

        <div>
          <span className="demo-label">Accent Color</span>
          <div className="demo-row">
            {ACCENTS.map((item) => (
              <button
                key={item.value}
                type="button"
                className="demo-pill-btn"
                onClick={() => updateSetting('accent', item.value)}
                style={{
                  background: settings.accent === item.value ? item.value : '#fff',
                  borderColor: item.value,
                  color: settings.accent === item.value ? '#fff' : item.value,
                }}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function ScopedPreviewCard() {
  const { settings } = useSettings();
  const pad = DENSITY_PADDING[settings.density];

  return (
    <div
      style={{
        padding: pad,
        fontSize: settings.fontSize,
        border: `2px solid ${settings.accent}`,
        borderRadius: 10,
        background: '#ffffff',
        transition: 'all 0.2s ease',
      }}
    >
      <div className="demo-between" style={{ marginBottom: 8 }}>
        <strong style={{ color: settings.accent }}>Scoped Preview Card</strong>
        <span
          className="demo-badge"
          style={{ background: settings.accent, color: '#fff' }}
        >
          {settings.density} · {settings.fontSize}px
        </span>
      </div>
      <p style={{ margin: '0 0 12px', color: '#334155' }}>
        Every adjustment is pushed onto a reducer history stack. Click <strong>Undo</strong> to step back cleanly
        through previous preferences.
      </p>
      <button
        type="button"
        className="demo-btn demo-btn-sm"
        style={{ background: settings.accent, color: '#fff', borderColor: settings.accent }}
      >
        Accent Button Preview
      </button>
    </div>
  );
}

export default function Solution() {
  return (
    <div className="demo-card demo-stack">
      <div>
        <h3 className="demo-title">Undoable Settings Context</h3>
        <p className="demo-subtitle" style={{ marginBottom: 0 }}>
          Context + <code>useReducer</code> with undo stack and reset scoped to the preview card.
        </p>
      </div>
      <SettingsProvider>
        <div className="demo-stack">
          <SettingsControls />
          <ScopedPreviewCard />
        </div>
      </SettingsProvider>
    </div>
  );
}
