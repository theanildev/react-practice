import React, { useState } from 'react';

const BASE_SKILLS = ['React', 'JavaScript', 'CSS', 'TypeScript', 'Testing'];

const INITIAL_USER = {
  name: 'Elena',
  role: 'Engineer',
  address: { city: 'Seattle', country: 'USA' },
  prefs: { theme: 'light', newsletter: true },
};

// Rest parameter gathers all arguments into a true Array
function sumAll(...numbers) {
  return numbers.reduce((acc, n) => acc + n, 0);
}

export default function Solution() {
  const [skills, setSkills] = useState(BASE_SKILLS);
  const [newSkill, setNewSkill] = useState('');
  const [user, setUser] = useState(INITIAL_USER);
  const [cityInput, setCityInput] = useState('Austin');
  const [numInput, setNumInput] = useState('10, 20, 35, 15');

  // Destructuring with rest element
  const [primarySkill, secondarySkill, ...remainingSkills] = skills;
  const { name, ...userRest } = user;

  const parsedNumbers = numInput
    .split(',')
    .map((s) => Number(s.trim()))
    .filter((n) => !Number.isNaN(n));
  const totalSum = sumAll(...parsedNumbers);

  const appendSkill = () => {
    const trimmed = newSkill.trim();
    if (!trimmed) return;
    // Immutable append via spread
    setSkills((prev) => [...prev, trimmed]);
    setNewSkill('');
  };

  const prependSkill = () => {
    const trimmed = newSkill.trim();
    if (!trimmed) return;
    setSkills((prev) => [trimmed, ...prev]);
    setNewSkill('');
  };

  const updateCity = () => {
    if (!cityInput.trim()) return;
    // Nested immutable object update
    setUser((prev) => ({
      ...prev,
      address: {
        ...prev.address,
        city: cityInput.trim(),
      },
    }));
  };

  const toggleThemePref = () => {
    setUser((prev) => ({
      ...prev,
      prefs: {
        ...prev.prefs,
        theme: prev.prefs.theme === 'light' ? 'dark' : 'light',
      },
    }));
  };

  return (
    <div className="demo-stack">
      <div className="demo-grid">
        {/* Array spread + destructuring rest */}
        <div className="demo-card">
          <h3 className="demo-title">1. Array Spread &amp; Destructuring Rest</h3>
          <p className="demo-subtitle">Add items immutably using <code>[...prev, item]</code>.</p>
          <div className="demo-row" style={{ marginBottom: 10 }}>
            <input
              className="demo-input"
              style={{ flex: 1, minWidth: 140 }}
              value={newSkill}
              onChange={(e) => setNewSkill(e.target.value)}
              placeholder="Add skill (e.g. GraphQL)"
            />
            <button className="demo-btn demo-btn-primary demo-btn-sm" onClick={appendSkill}>
              Append
            </button>
            <button className="demo-btn demo-btn-sm" onClick={prependSkill}>
              Prepend
            </button>
            <button className="demo-btn demo-btn-sm" onClick={() => setSkills(BASE_SKILLS)}>
              Reset
            </button>
          </div>
          <pre className="demo-pre">
            {JSON.stringify({ primarySkill, secondarySkill, remainingSkills }, null, 2)}
          </pre>
        </div>

        {/* Nested object spread */}
        <div className="demo-card">
          <h3 className="demo-title">2. Nested Immutable Object Update</h3>
          <p className="demo-subtitle">
            Spread each level so sibling fields stay preserved without mutation.
          </p>
          <div className="demo-row" style={{ marginBottom: 10 }}>
            <input
              className="demo-input"
              style={{ flex: 1, minWidth: 140 }}
              value={cityInput}
              onChange={(e) => setCityInput(e.target.value)}
              placeholder="New city"
            />
            <button className="demo-btn demo-btn-primary demo-btn-sm" onClick={updateCity}>
              Update City
            </button>
            <button className="demo-btn demo-btn-sm" onClick={toggleThemePref}>
              Toggle Theme
            </button>
          </div>
          <pre className="demo-pre">
            {JSON.stringify({ destructuredName: name, restProperties: userRest }, null, 2)}
          </pre>
        </div>
      </div>

      {/* Function rest parameters */}
      <div className="demo-card">
        <h3 className="demo-title">3. Function Rest Parameters (<code>sumAll(...nums)</code>)</h3>
        <p className="demo-subtitle">
          Enter comma-separated numbers to spread into a function that gathers them via a rest parameter.
        </p>
        <div className="demo-row" style={{ marginBottom: 12 }}>
          <input
            className="demo-input"
            style={{ flex: 1, minWidth: 220 }}
            value={numInput}
            onChange={(e) => setNumInput(e.target.value)}
            placeholder="e.g. 5, 10, 15, 20"
          />
          <span className="demo-badge">Count: {parsedNumbers.length}</span>
          <span className="demo-badge demo-badge-green">Sum: {totalSum}</span>
          <span className="demo-badge demo-badge-slate">
            Avg: {parsedNumbers.length ? (totalSum / parsedNumbers.length).toFixed(2) : '0'}
          </span>
        </div>
        <pre className="demo-pre">
          {`function sumAll(...numbers) {\n  return numbers.reduce((acc, n) => acc + n, 0);\n}\nsumAll(${parsedNumbers.join(', ')}) // -> ${totalSum}`}
        </pre>
      </div>
    </div>
  );
}
