import React, { useState, useEffect, useMemo } from 'react';
import { useDebounce } from './useDebounce';

const LIBRARIES = [
  { name: 'React Router', category: 'Routing', desc: 'Declarative client-side routing for React apps.' },
  { name: 'Redux Toolkit', category: 'State', desc: 'Official opinionated toolset for efficient Redux logic.' },
  { name: 'Zustand', category: 'State', desc: 'Small, fast, scalable bearbones state management.' },
  { name: 'TanStack Query', category: 'Data Fetching', desc: 'Powerful async state, caching, and server-sync library.' },
  { name: 'React Hook Form', category: 'Forms', desc: 'Performant, flexible forms with easy validation.' },
  { name: 'Framer Motion', category: 'Animation', desc: 'Production-ready motion library for React.' },
  { name: 'Vitest', category: 'Testing', desc: 'Blazing-fast unit test framework powered by Vite.' },
  { name: 'Testing Library', category: 'Testing', desc: 'Test React components the way users interact with them.' },
  { name: 'Radix UI', category: 'UI Primitives', desc: 'Unstyled, accessible UI components for design systems.' },
  { name: 'Recharts', category: 'Charts', desc: 'Composable charting library built on React and D3.' },
  { name: 'SWR', category: 'Data Fetching', desc: 'Lightweight React hooks library for stale-while-revalidate fetching.' },
  { name: 'Formik', category: 'Forms', desc: 'Popular form state and validation helper for React.' },
];

export default function Solution() {
  const [query, setQuery] = useState('');
  const [delay, setDelay] = useState(500);
  const [rawEvents, setRawEvents] = useState(0);
  const [debouncedSearches, setDebouncedSearches] = useState(0);

  const debouncedQuery = useDebounce(query, delay);
  const isWaiting = query !== debouncedQuery;

  // Count how many actual searches would hit the backend
  useEffect(() => {
    if (debouncedQuery.trim() !== '') {
      setDebouncedSearches((c) => c + 1);
    }
  }, [debouncedQuery]);

  const filteredLibraries = useMemo(() => {
    const q = debouncedQuery.trim().toLowerCase();
    if (!q) return LIBRARIES;
    return LIBRARIES.filter(
      (lib) =>
        lib.name.toLowerCase().includes(q) ||
        lib.category.toLowerCase().includes(q) ||
        lib.desc.toLowerCase().includes(q)
    );
  }, [debouncedQuery]);

  const handleChange = (e) => {
    const next = e.target.value;
    setQuery(next);
    if (next.trim() !== '') {
      setRawEvents((c) => c + 1);
    }
  };

  const handleReset = () => {
    setQuery('');
    setRawEvents(0);
    setDebouncedSearches(0);
  };

  const savedCalls = Math.max(0, rawEvents - debouncedSearches);

  return (
    <div className="demo-stack">
      <div className="demo-card">
        <div className="demo-between">
          <div>
            <h3 className="demo-title">useDebounce Live Search</h3>
            <p className="demo-subtitle" style={{ marginBottom: 0 }}>
              Type rapidly to watch the debounced value wait until you pause.
            </p>
          </div>
          <span className={`demo-badge ${isWaiting ? 'demo-badge-amber' : 'demo-badge-green'}`}>
            {isWaiting ? `Debouncing (${delay}ms)...` : 'Synced'}
          </span>
        </div>

        <div className="demo-row" style={{ marginTop: 14 }}>
          <input
            className="demo-input"
            style={{ flex: 1, minWidth: 220 }}
            value={query}
            onChange={handleChange}
            placeholder="Try typing: state, form, router, testing..."
          />
          <select
            className="demo-select"
            value={delay}
            onChange={(e) => setDelay(Number(e.target.value))}
            aria-label="Debounce delay"
          >
            <option value={150}>Delay: 150ms</option>
            <option value={500}>Delay: 500ms</option>
            <option value={800}>Delay: 800ms</option>
            <option value={1200}>Delay: 1200ms</option>
          </select>
          <button className="demo-btn demo-btn-sm" onClick={handleReset}>
            Clear
          </button>
        </div>

        <div className="demo-grid" style={{ marginTop: 14 }}>
          <div className="demo-card-muted">
            <div className="demo-muted">Instant Query</div>
            <div style={{ fontWeight: 700, fontFamily: 'var(--font-mono)' }}>
              {query || '(empty)'}
            </div>
          </div>
          <div className="demo-card-muted">
            <div className="demo-muted">Debounced Query</div>
            <div style={{ fontWeight: 700, fontFamily: 'var(--font-mono)', color: 'var(--primary)' }}>
              {debouncedQuery || '(empty)'}
            </div>
          </div>
          <div className="demo-card-muted">
            <div className="demo-muted">API Calls Saved</div>
            <div style={{ fontWeight: 700, color: 'var(--success)' }}>
              {savedCalls} <span className="demo-muted">({debouncedSearches} vs {rawEvents} keystrokes)</span>
            </div>
          </div>
        </div>
      </div>

      <div className="demo-card">
        <div className="demo-between" style={{ marginBottom: 12 }}>
          <strong>Matching React Libraries</strong>
          <span className="demo-badge demo-badge-slate">{filteredLibraries.length} results</span>
        </div>

        {filteredLibraries.length === 0 ? (
          <div className="demo-alert demo-alert-info">
            No libraries matched <strong>"{debouncedQuery}"</strong>. Try another keyword.
          </div>
        ) : (
          <div className="demo-grid">
            {filteredLibraries.map((lib) => (
              <div key={lib.name} className="demo-card-muted">
                <div className="demo-between" style={{ marginBottom: 4 }}>
                  <strong>{lib.name}</strong>
                  <span className="demo-badge">{lib.category}</span>
                </div>
                <p className="demo-muted" style={{ margin: 0 }}>{lib.desc}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
