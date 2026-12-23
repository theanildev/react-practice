import React from 'react';

export default function ColorButton({ label, color, isActive, onSelect }) {
  return (
    <button
      type="button"
      className="demo-btn demo-btn-sm"
      onClick={() => onSelect(color, label)}
      style={{
        borderColor: isActive ? color : undefined,
        backgroundColor: isActive ? color : '#fff',
        color: isActive ? '#fff' : '#0f172a',
      }}
    >
      <span
        style={{
          width: 10,
          height: 10,
          borderRadius: '50%',
          backgroundColor: isActive ? '#fff' : color,
          display: 'inline-block',
        }}
      />
      {label}
    </button>
  );
}
