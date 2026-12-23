import React, { useEffect, useRef, useState } from 'react';

const MOCK_TOPICS = [
  'React Hooks', 'React Router', 'Redux Toolkit', 'Axios Interceptors',
  'AbortController', 'Error Boundaries', 'Form Validation', 'Pagination',
  'Custom Hooks', 'Memoization', 'Context API', 'TypeScript Basics',
];

function mockAbortableSearch(query, signal) {
  return new Promise((resolve, reject) => {
    // Deliberately vary latency so slower stale requests are easy to catch & abort
    const latency = 350 + Math.floor(Math.random() * 900);

    const timer = setTimeout(() => {
      const normalized = query.trim().toLowerCase();
      const matches = MOCK_TOPICS.filter((item) =>
        item.toLowerCase().includes(normalized)
      ).map((title, idx) => ({ id: `${query}-${idx}`, title }));
      resolve(matches);
    }, latency);

    signal.addEventListener('abort', () => {
      clearTimeout(timer);
      const err = new Error('Request aborted');
      err.name = 'AbortError';
      reject(err);
    });
  });
}

export default function Solution() {
  const [query, setQuery] = useState('');
  const [mode, setMode] = useState('mock'); // mock | live
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [logs, setLogs] = useState([]);
  const reqIdRef = useRef(1);

  useEffect(() => {
    const trimmed = query.trim();
    if (!trimmed) {
      setResults([]);
      setLoading(false);
      return undefined;
    }

    const controller = new AbortController();
    const requestId = reqIdRef.current++;
    const startedAt = new Date().toLocaleTimeString();

    setLoading(true);
    setLogs((prev) => [
      { id: requestId, query: trimmed, status: 'pending', time: startedAt, source: mode },
      ...prev.slice(0, 11),
    ]);

    const updateLog = (status, note = '') => {
      setLogs((prev) =>
        prev.map((entry) =>
          entry.id === requestId ? { ...entry, status, note } : entry
        )
      );
    };

    const runSearch = async () => {
      try {
        let data;
        if (mode === 'live') {
          const url = `https://jsonplaceholder.typicode.com/users?name_like=${encodeURIComponent(trimmed)}`;
          const res = await fetch(url, { signal: controller.signal });
          if (!res.ok) throw new Error(`HTTP ${res.status}`);
          const users = await res.json();
          data = users.map((u) => ({ id: u.id, title: `${u.name} (${u.email})` }));
        } else {
          data = await mockAbortableSearch(trimmed, controller.signal);
        }

        if (!controller.signal.aborted) {
          setResults(data);
          setLoading(false);
          updateLog('completed', `${data.length} match(es)`);
        }
      } catch (err) {
        if (err.name === 'AbortError') {
          updateLog('aborted', 'Cancelled stale request');
          return;
        }
        // Fallback smoothly if live endpoint is unreachable
        if (mode === 'live') {
          const fallback = MOCK_TOPICS.filter((item) =>
            item.toLowerCase().includes(trimmed.toLowerCase())
          ).map((title, idx) => ({ id: `fb-${idx}`, title }));
          setResults(fallback);
          setLoading(false);
          updateLog('completed', `Fallback (${err.message})`);
        }
      }
    };

    runSearch();

    // Cleanup cancels the in-flight request before the next query starts
    return () => {
      controller.abort();
    };
  }, [query, mode]);

  const statusBadgeClass = (status) => {
    if (status === 'completed') return 'demo-badge demo-badge-green';
    if (status === 'aborted') return 'demo-badge demo-badge-amber';
    return 'demo-badge';
  };

  return (
    <div className="demo-stack">
      <div className="demo-between">
        <div>
          <h3 className="demo-title">Search With AbortController</h3>
          <p className="demo-subtitle">
            Type quickly (e.g. <code>react</code>) to see earlier requests get aborted automatically.
          </p>
        </div>

        <div className="demo-row">
          <button
            type="button"
            className={`demo-pill-btn ${mode === 'mock' ? 'active' : ''}`}
            onClick={() => setMode('mock')}
          >
            Mock (Variable Latency)
          </button>
          <button
            type="button"
            className={`demo-pill-btn ${mode === 'live' ? 'active' : ''}`}
            onClick={() => setMode('live')}
          >
            Live Fetch API
          </button>
        </div>
      </div>

      <div className="demo-row">
        <input
          type="text"
          className="demo-input"
          style={{ flex: 1 }}
          placeholder="Type rapidly: react, hooks, form, api..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <button
          type="button"
          className="demo-btn"
          onClick={() => {
            setQuery('');
            setLogs([]);
          }}
        >
          Clear
        </button>
      </div>

      <div className="demo-grid">
        {/* Search Results */}
        <div className="demo-card demo-stack">
          <div className="demo-between">
            <h4 className="demo-title" style={{ margin: 0 }}>Results</h4>
            {loading && <span className="demo-badge">Searching...</span>}
          </div>

          {!query.trim() ? (
            <p className="demo-muted" style={{ margin: 0 }}>Enter a search term to begin.</p>
          ) : results.length === 0 && !loading ? (
            <p className="demo-muted" style={{ margin: 0 }}>No results found for "{query}".</p>
          ) : (
            <div className="demo-stack" style={{ gap: 6 }}>
              {results.map((item) => (
                <div key={item.id} className="demo-card-muted" style={{ padding: '8px 12px', fontSize: 14 }}>
                  {item.title}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Request Log */}
        <div className="demo-card demo-stack">
          <h4 className="demo-title" style={{ margin: 0 }}>Request Lifecycle Log</h4>
          {logs.length === 0 ? (
            <p className="demo-muted" style={{ margin: 0 }}>No requests sent yet.</p>
          ) : (
            <div className="demo-stack" style={{ gap: 6 }}>
              {logs.map((entry) => (
                <div
                  key={entry.id}
                  className="demo-card-muted demo-between"
                  style={{ padding: '6px 10px', fontSize: 12 }}
                >
                  <div>
                    <strong>#{entry.id}</strong> <code>"{entry.query}"</code>{' '}
                    <span className="demo-muted">({entry.source})</span>
                  </div>
                  <div className="demo-row" style={{ gap: 6 }}>
                    {entry.note && <span className="demo-muted">{entry.note}</span>}
                    <span className={statusBadgeClass(entry.status)}>
                      {entry.status.toUpperCase()}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
