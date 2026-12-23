import React, { useState } from 'react';
import ColorButton from './ColorButton';
import StepControls from './StepControls';

const COLORS = [
  { label: 'Indigo', value: '#4f46e5' },
  { label: 'Emerald', value: '#059669' },
  { label: 'Amber', value: '#d97706' },
  { label: 'Rose', value: '#e11d48' },
];

export default function Solution() {
  const [accent, setAccent] = useState(COLORS[0]);
  const [count, setCount] = useState(0);
  const [events, setEvents] = useState(['Waiting for child callback events...']);

  const recordEvent = (message) => {
    setEvents((prev) => [message, ...prev.slice(0, 4)]);
  };

  const handleSelectColor = (color, label) => {
    setAccent({ label, value: color });
    recordEvent(`ColorButton -> onSelect("${color}", "${label}")`);
  };

  const handleIncrement = (step) => {
    setCount((c) => c + step);
    recordEvent(`StepControls -> onIncrement(${step})`);
  };

  const handleDecrement = (step) => {
    setCount((c) => c - step);
    recordEvent(`StepControls -> onDecrement(${step})`);
  };

  const handleReset = () => {
    setCount(0);
    recordEvent('StepControls -> onReset()');
  };

  return (
    <div className="demo-stack">
      {/* Parent preview driven by child callbacks */}
      <div
        className="demo-card"
        style={{ borderLeft: `6px solid ${accent.value}` }}
      >
        <div className="demo-between">
          <div>
            <h3 className="demo-title">Parent State Preview</h3>
            <p className="demo-subtitle" style={{ marginBottom: 0 }}>
              Active theme: <strong>{accent.label}</strong> ({accent.value})
            </p>
          </div>
          <span
            className="demo-badge"
            style={{ backgroundColor: accent.value, color: '#fff', fontSize: 16 }}
          >
            Count: {count}
          </span>
        </div>
      </div>

      {/* Child Components */}
      <div className="demo-grid">
        <div className="demo-card-muted demo-stack">
          <strong>Child 1: <code>ColorButton</code></strong>
          <div className="demo-row">
            {COLORS.map((item) => (
              <ColorButton
                key={item.value}
                label={item.label}
                color={item.value}
                isActive={accent.value === item.value}
                onSelect={handleSelectColor}
              />
            ))}
          </div>
        </div>

        <div className="demo-card-muted demo-stack">
          <strong>Child 2: <code>StepControls</code></strong>
          <StepControls
            step={5}
            onDecrement={handleDecrement}
            onIncrement={handleIncrement}
            onReset={handleReset}
          />
        </div>
      </div>

      {/* Callback Event Log */}
      <div className="demo-card">
        <h4 className="demo-title">Recent Callback Events</h4>
        <ul style={{ margin: 0, paddingLeft: 18 }}>
          {events.map((entry, idx) => (
            <li key={`${entry}-${idx}`}>
              <code>{entry}</code>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
