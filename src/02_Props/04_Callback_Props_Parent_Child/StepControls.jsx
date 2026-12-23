import React from 'react';

export default function StepControls({ step, onDecrement, onIncrement, onReset }) {
  return (
    <div className="demo-row">
      <button type="button" className="demo-btn" onClick={() => onDecrement(step)}>
        -{step}
      </button>
      <button
        type="button"
        className="demo-btn demo-btn-primary"
        onClick={() => onIncrement(step)}
      >
        +{step}
      </button>
      <button type="button" className="demo-btn demo-btn-sm" onClick={onReset}>
        Reset
      </button>
    </div>
  );
}
