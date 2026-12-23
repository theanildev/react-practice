import React, { useEffect, useMemo, useState } from 'react';
import { GLOSSARY_TERMS } from './glossaryData';

export default function Solution() {
  const [rawQuery, setRawQuery] = useState('');
  const [debouncedQuery, setDebouncedQuery] = useState('');
  const [delayMs, setDelayMs] = useState(500);
  const [keystrokeCount, setKeystrokeCount] = useState(0);
  const [effectRunCount, setEffectRunCount] = useState(0);

  // Schedule a delayed update whenever rawQuery or delayMs changes.
  // Rapid keystrokes cancel the previous timeout via the cleanup function.
  useEffect(() => {
    const timerId = setTimeout(() => {
      setDebouncedQuery(rawQuery);
      setEffectRunCount((prev) => prev + 1);
    }, delayMs);

    return () => {
      clearTimeout(timerId);
    };
  }, [rawQuery, delayMs]);

  const isPending = rawQuery !== debouncedQuery;

  const filteredTerms = useMemo(() => {
    const normalized = debouncedQuery.trim().toLowerCase();
    if (!normalized) return GLOSSARY_TERMS;
    return GLOSSARY_TERMS.filter(
      (item) =>
        item.term.toLowerCase().includes(normalized) ||
        item.category.toLowerCase().includes(normalized) ||
        item.definition.toLowerCase().includes(normalized)
    );
  }, [debouncedQuery]);

  const handleInputChange = (e) => {
    setRawQuery(e.target.value);
    setKeystrokeCount((prev) => prev + 1);
  };

  const handleClear = () => {
    setRawQuery('');
    setDebouncedQuery('');
  };

  return (
    <div className="demo-stack">
      <div className="demo-card">
        <div className="demo-between">
          <div>
            <h3 className="demo-title">Debounced Search Effect</h3>
            <p className="demo-subtitle">
              Type quickly to compare immediate input changes against delayed <code>useEffect</code> execution.
            </p>
          </div>
          <span className={`demo-badge ${isPending ? 'demo-badge-amber' : 'demo-badge-green'}`}>
            {isPending ? 'Debouncing...' : 'Settled'}
          </span>
        </div>

        <div className="demo-grid" style={{ marginBottom: 14 }}>
          <div>
            <label className="demo-label" htmlFor="glossary-search">
              Search glossary
            </label>
            <div className="demo-row" style={{ flexWrap: 'nowrap' }}>
              <input
                id="glossary-search"
                className="demo-input"
                style={{ width: '100%' }}
                placeholder="Try: closure, react, performance..."
                value={rawQuery}
                onChange={handleInputChange}
              />
              <button type="button" className="demo-btn demo-btn-sm" onClick={handleClear}>
                Clear
              </button>
            </div>
          </div>

          <div>
            <label className="demo-label" htmlFor="debounce-delay">
              Debounce delay
            </label>
            <select
              id="debounce-delay"
              className="demo-select"
              style={{ width: '100%' }}
              value={delayMs}
              onChange={(e) => setDelayMs(Number(e.target.value))}
            >
              <option value={200}>200 ms (fast)</option>
              <option value={500}>500 ms (default)</option>
              <option value={900}>900 ms (slow)</option>
            </select>
          </div>
        </div>

        <div className="demo-grid">
          <div className="demo-card-muted">
            <div className="demo-muted">Raw Input</div>
            <div style={{ fontFamily: 'var(--font-mono)', fontWeight: 700 }}>
              {rawQuery ? `"${rawQuery}"` : '(empty)'}
            </div>
          </div>
          <div className="demo-card-muted">
            <div className="demo-muted">Debounced Query</div>
            <div style={{ fontFamily: 'var(--font-mono)', fontWeight: 700 }}>
              {debouncedQuery ? `"${debouncedQuery}"` : '(empty)'}
            </div>
          </div>
          <div className="demo-card-muted">
            <div className="demo-muted">Keystrokes vs Effect Runs</div>
            <div style={{ fontFamily: 'var(--font-mono)', fontWeight: 700 }}>
              {keystrokeCount} keys / {effectRunCount} runs
            </div>
          </div>
        </div>
      </div>

      <div className="demo-card">
        <div className="demo-between" style={{ marginBottom: 10 }}>
          <h4 className="demo-title" style={{ fontSize: 15, margin: 0 }}>
            Glossary Results ({filteredTerms.length} of {GLOSSARY_TERMS.length})
          </h4>
        </div>

        {filteredTerms.length === 0 ? (
          <div className="demo-alert demo-alert-warning">
            No glossary entries matched <strong>&quot;{debouncedQuery}&quot;</strong>. Try another keyword.
          </div>
        ) : (
          <div className="demo-grid">
            {filteredTerms.map((entry) => (
              <div key={entry.id} className="demo-card-muted">
                <div className="demo-between" style={{ marginBottom: 6 }}>
                  <strong>{entry.term}</strong>
                  <span className="demo-badge demo-badge-slate">{entry.category}</span>
                </div>
                <p className="demo-muted" style={{ margin: 0 }}>
                  {entry.definition}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
