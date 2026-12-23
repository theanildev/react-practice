import React, { useState } from 'react';

const PRESETS = [
  { name: 'Indigo', r: 79, g: 70, b: 229 },
  { name: 'Emerald', r: 5, g: 150, b: 105 },
  { name: 'Sky', r: 14, g: 165, b: 233 },
  { name: 'Amber', r: 245, g: 158, b: 11 },
  { name: 'Rose', r: 225, g: 29, b: 72 },
];

function toHexByte(num) {
  return num.toString(16).padStart(2, '0').toUpperCase();
}

function rgbToHex({ r, g, b }) {
  return `#${toHexByte(r)}${toHexByte(g)}${toHexByte(b)}`;
}

function hexToRgb(hex) {
  const clean = hex.replace('#', '');
  return {
    r: parseInt(clean.slice(0, 2), 16),
    g: parseInt(clean.slice(2, 4), 16),
    b: parseInt(clean.slice(4, 6), 16),
  };
}

function getContrastText({ r, g, b }) {
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return luminance > 0.62 ? '#0f172a' : '#ffffff';
}

export default function Solution() {
  const [rgb, setRgb] = useState({ r: 79, g: 70, b: 229 });
  const [palette, setPalette] = useState(['#4F46E5', '#059669', '#F59E0B']);

  const hex = rgbToHex(rgb);
  const rgbString = `rgb(${rgb.r}, ${rgb.g}, ${rgb.b})`;
  const textColor = getContrastText(rgb);
  const isSaved = palette.includes(hex);

  const updateChannel = (channel, value) => {
    setRgb((prev) => ({
      ...prev,
      [channel]: Number(value),
    }));
  };

  const handleSaveSwatch = () => {
    if (isSaved) return;
    setPalette((prev) => [hex, ...prev]);
  };

  const handleRemoveSwatch = (swatchHex) => {
    setPalette((prev) => prev.filter((item) => item !== swatchHex));
  };

  return (
    <div className="demo-stack">
      <div className="demo-grid">
        {/* Live Swatch Preview */}
        <div
          style={{
            backgroundColor: hex,
            color: textColor,
            borderRadius: 12,
            padding: 24,
            minHeight: 165,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            border: '1px solid rgba(15, 23, 42, 0.12)',
          }}
        >
          <div className="demo-between">
            <strong style={{ fontSize: 24 }}>{hex}</strong>
            <button
              type="button"
              className="demo-btn demo-btn-sm"
              disabled={isSaved}
              onClick={handleSaveSwatch}
            >
              {isSaved ? 'Saved' : 'Save Swatch'}
            </button>
          </div>
          <span style={{ fontFamily: 'monospace', fontSize: 14 }}>{rgbString}</span>
        </div>

        {/* RGB Sliders */}
        <div className="demo-card demo-stack">
          {[
            { key: 'r', label: 'Red (R)', color: '#dc2626' },
            { key: 'g', label: 'Green (G)', color: '#059669' },
            { key: 'b', label: 'Blue (B)', color: '#2563eb' },
          ].map((ch) => (
            <div key={ch.key}>
              <div className="demo-between">
                <label className="demo-label" htmlFor={`rgb-${ch.key}`}>
                  {ch.label}
                </label>
                <strong style={{ color: ch.color }}>{rgb[ch.key]}</strong>
              </div>
              <input
                id={`rgb-${ch.key}`}
                type="range"
                min={0}
                max={255}
                value={rgb[ch.key]}
                onChange={(e) => updateChannel(ch.key, e.target.value)}
                style={{ width: '100%' }}
              />
            </div>
          ))}
        </div>
      </div>

      {/* Presets */}
      <div className="demo-card-muted">
        <span className="demo-label">Preset Swatches</span>
        <div className="demo-row">
          {PRESETS.map((preset) => {
            const presetHex = rgbToHex(preset);
            return (
              <button
                key={preset.name}
                type="button"
                className={`demo-pill-btn ${hex === presetHex ? 'active' : ''}`}
                onClick={() => setRgb({ r: preset.r, g: preset.g, b: preset.b })}
              >
                <span
                  style={{
                    display: 'inline-block',
                    width: 10,
                    height: 10,
                    borderRadius: '50%',
                    backgroundColor: presetHex,
                    marginRight: 6,
                  }}
                />
                {preset.name}
              </button>
            );
          })}
        </div>
      </div>

      {/* Saved Palette */}
      <div className="demo-card demo-stack">
        <div className="demo-between">
          <h4 className="demo-title" style={{ marginBottom: 0 }}>
            Saved Palette ({palette.length})
          </h4>
          {palette.length > 0 && (
            <button
              type="button"
              className="demo-btn demo-btn-sm"
              onClick={() => setPalette([])}
            >
              Clear Palette
            </button>
          )}
        </div>

        {palette.length === 0 ? (
          <span className="demo-muted">No saved swatches yet. Click "Save Swatch" above.</span>
        ) : (
          <div className="demo-row">
            {palette.map((swatchHex) => (
              <div
                key={swatchHex}
                className="demo-card-muted"
                style={{
                  padding: '6px 8px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                }}
              >
                <button
                  type="button"
                  title={`Load ${swatchHex}`}
                  onClick={() => setRgb(hexToRgb(swatchHex))}
                  style={{
                    width: 24,
                    height: 24,
                    borderRadius: 6,
                    border: '1px solid #cbd5e1',
                    backgroundColor: swatchHex,
                    cursor: 'pointer',
                  }}
                />
                <code style={{ fontSize: 12 }}>{swatchHex}</code>
                <button
                  type="button"
                  className="demo-btn demo-btn-sm"
                  style={{ padding: '2px 6px' }}
                  onClick={() => handleRemoveSwatch(swatchHex)}
                  aria-label={`Remove ${swatchHex}`}
                >
                  ×
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
