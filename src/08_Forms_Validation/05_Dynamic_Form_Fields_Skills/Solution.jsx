import React, { useRef, useState } from 'react';

const LEVELS = ['Beginner', 'Intermediate', 'Advanced', 'Expert'];

function validateRows(rows) {
  const rowErrors = {};
  const counts = {};

  for (const row of rows) {
    const key = row.name.trim().toLowerCase();
    if (key) counts[key] = (counts[key] || 0) + 1;
  }

  for (const row of rows) {
    const trimmed = row.name.trim();
    if (!trimmed) {
      rowErrors[row.id] = 'Skill name is required.';
    } else if (trimmed.length < 2) {
      rowErrors[row.id] = 'Enter at least 2 characters.';
    } else if (counts[trimmed.toLowerCase()] > 1) {
      rowErrors[row.id] = 'Duplicate skill name.';
    }
  }

  return rowErrors;
}

export default function Solution() {
  const nextIdRef = useRef(3);
  const [rows, setRows] = useState([
    { id: 1, name: 'React', level: 'Intermediate' },
    { id: 2, name: 'JavaScript', level: 'Advanced' },
  ]);
  const [submitted, setSubmitted] = useState(false);
  const [saveMessage, setSaveMessage] = useState('');

  const errors = validateRows(rows);
  const hasErrors = Object.keys(errors).length > 0;

  const handleAddRow = () => {
    const id = nextIdRef.current++;
    setRows((prev) => [...prev, { id, name: '', level: 'Beginner' }]);
    setSaveMessage('');
  };

  const handleRemoveRow = (id) => {
    if (rows.length <= 1) return;
    setRows((prev) => prev.filter((row) => row.id !== id));
    setSaveMessage('');
  };

  const handleChangeRow = (id, field, value) => {
    setRows((prev) =>
      prev.map((row) => (row.id === id ? { ...row, [field]: value } : row))
    );
    setSaveMessage('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    if (!hasErrors) {
      setSaveMessage(`Saved ${rows.length} skills successfully at ${new Date().toLocaleTimeString()}.`);
    }
  };

  const cleanOutput = rows.map(({ name, level }) => ({
    skill: name.trim(),
    proficiency: level,
  }));

  return (
    <div className="demo-grid">
      <form onSubmit={handleSubmit} className="demo-card demo-stack">
        <div className="demo-between">
          <div>
            <h3 className="demo-title">Dynamic Skill Rows</h3>
            <p className="demo-subtitle">
              Add, remove, and validate variable-length form rows.
            </p>
          </div>
          <button type="button" className="demo-btn demo-btn-sm" onClick={handleAddRow}>
            + Add Skill
          </button>
        </div>

        <div className="demo-stack">
          {rows.map((row, idx) => {
            const error = submitted ? errors[row.id] : null;
            return (
              <div key={row.id} className="demo-card-muted demo-stack" style={{ gap: 6, padding: 12 }}>
                <div className="demo-row">
                  <span className="demo-badge demo-badge-slate">#{idx + 1}</span>
                  <input
                    type="text"
                    className="demo-input"
                    style={{ flex: 1, minWidth: 140, borderColor: error ? 'var(--danger)' : undefined }}
                    placeholder="e.g. TypeScript"
                    value={row.name}
                    onChange={(e) => handleChangeRow(row.id, 'name', e.target.value)}
                  />
                  <select
                    className="demo-select"
                    value={row.level}
                    onChange={(e) => handleChangeRow(row.id, 'level', e.target.value)}
                  >
                    {LEVELS.map((lvl) => (
                      <option key={lvl} value={lvl}>
                        {lvl}
                      </option>
                    ))}
                  </select>
                  <button
                    type="button"
                    className="demo-btn demo-btn-danger demo-btn-sm"
                    disabled={rows.length <= 1}
                    onClick={() => handleRemoveRow(row.id)}
                  >
                    Remove
                  </button>
                </div>
                {error && <div className="demo-error">{error}</div>}
              </div>
            );
          })}
        </div>

        <div className="demo-row">
          <button type="submit" className="demo-btn demo-btn-primary">
            Validate &amp; Save
          </button>
          <span className="demo-muted">{rows.length} row(s)</span>
        </div>

        {saveMessage && (
          <div className="demo-alert demo-alert-success">{saveMessage}</div>
        )}
      </form>

      <div className="demo-card-muted demo-stack">
        <div className="demo-between">
          <h4 className="demo-title" style={{ margin: 0 }}>Live JSON Output</h4>
          <span className={`demo-badge ${hasErrors ? 'demo-badge-amber' : 'demo-badge-green'}`}>
            {hasErrors ? 'Has Validation Issues' : 'Valid'}
          </span>
        </div>
        <pre className="demo-pre">{JSON.stringify(cleanOutput, null, 2)}</pre>
      </div>
    </div>
  );
}
