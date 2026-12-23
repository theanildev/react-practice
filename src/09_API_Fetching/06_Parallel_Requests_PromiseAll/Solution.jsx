import React, { useCallback, useEffect, useState } from 'react';

const ENDPOINTS = [
  {
    key: 'users',
    label: 'Users',
    url: 'https://jsonplaceholder.typicode.com/users?_limit=4',
    mock: [
      { id: 1, title: 'Leanne Graham' },
      { id: 2, title: 'Ervin Howell' },
      { id: 3, title: 'Clementine Bauch' },
      { id: 4, title: 'Patricia Lebsack' },
    ],
  },
  {
    key: 'posts',
    label: 'Posts',
    url: 'https://jsonplaceholder.typicode.com/posts?_limit=4',
    mock: [
      { id: 1, title: 'Parallel Requests in React' },
      { id: 2, title: 'Handling Partial Failures' },
      { id: 3, title: 'Promise.all vs allSettled' },
      { id: 4, title: 'Measuring Fetch Latency' },
    ],
  },
  {
    key: 'todos',
    label: 'Todos',
    url: 'https://jsonplaceholder.typicode.com/todos?_limit=4',
    mock: [
      { id: 1, title: 'Wire up Promise.allSettled' },
      { id: 2, title: 'Display per-card error state' },
      { id: 3, title: 'Add simulate failure checkbox' },
      { id: 4, title: 'Measure total batch time' },
    ],
  },
];

async function fetchSingle(endpoint, useMock, shouldFail) {
  const start = performance.now();

  if (shouldFail) {
    await new Promise((r) => setTimeout(r, 350));
    throw new Error(`Simulated 503 failure for ${endpoint.label}`);
  }

  if (useMock) {
    const delay = 250 + Math.floor(Math.random() * 550);
    await new Promise((r) => setTimeout(r, delay));
    return {
      items: endpoint.mock,
      source: 'mock',
      ms: Math.round(performance.now() - start),
    };
  }

  try {
    const res = await fetch(endpoint.url);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    const items = data.map((row) => ({
      id: row.id,
      title: row.name || row.title,
    }));
    return {
      items,
      source: 'live',
      ms: Math.round(performance.now() - start),
    };
  } catch (err) {
    return {
      items: endpoint.mock,
      source: `fallback (${err.message})`,
      ms: Math.round(performance.now() - start),
    };
  }
}

export default function Solution() {
  const [useMock, setUseMock] = useState(false);
  const [failPosts, setFailPosts] = useState(true);
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState({});
  const [totalMs, setTotalMs] = useState(0);

  const loadAll = useCallback(async () => {
    setLoading(true);
    const batchStart = performance.now();

    const settled = await Promise.allSettled(
      ENDPOINTS.map((ep) => fetchSingle(ep, useMock, ep.key === 'posts' && failPosts))
    );

    const nextResults = {};
    settled.forEach((outcome, index) => {
      const key = ENDPOINTS[index].key;
      if (outcome.status === 'fulfilled') {
        nextResults[key] = { status: 'fulfilled', ...outcome.value };
      } else {
        nextResults[key] = {
          status: 'rejected',
          error: outcome.reason?.message || 'Request failed',
        };
      }
    });

    setResults(nextResults);
    setTotalMs(Math.round(performance.now() - batchStart));
    setLoading(false);
  }, [useMock, failPosts]);

  useEffect(() => {
    loadAll();
  }, [loadAll]);

  return (
    <div className="demo-stack">
      <div className="demo-between">
        <div>
          <h3 className="demo-title">Parallel Requests (Promise.allSettled)</h3>
          <p className="demo-subtitle">
            Users, Posts, and Todos load concurrently — one failure never breaks the others.
          </p>
        </div>

        <button
          type="button"
          className="demo-btn demo-btn-primary demo-btn-sm"
          disabled={loading}
          onClick={loadAll}
        >
          {loading ? 'Fetching...' : 'Fetch All in Parallel'}
        </button>
      </div>

      <div className="demo-card-muted demo-between">
        <div className="demo-row">
          <label className="demo-row" style={{ cursor: 'pointer', fontSize: 13 }}>
            <input
              type="checkbox"
              checked={failPosts}
              onChange={(e) => setFailPosts(e.target.checked)}
            />
            <span>Simulate <strong>Posts</strong> Failure</span>
          </label>
          <label className="demo-row" style={{ cursor: 'pointer', fontSize: 13 }}>
            <input
              type="checkbox"
              checked={useMock}
              onChange={(e) => setUseMock(e.target.checked)}
            />
            <span>Use Mock Data</span>
          </label>
        </div>

        <span className="demo-badge demo-badge-slate">
          Total batch time: {loading ? '…' : `${totalMs} ms`}
        </span>
      </div>

      <div className="demo-grid">
        {ENDPOINTS.map((ep) => {
          const outcome = results[ep.key];
          return (
            <div key={ep.key} className="demo-card demo-stack" style={{ gap: 10 }}>
              <div className="demo-between">
                <h4 className="demo-title" style={{ margin: 0 }}>{ep.label}</h4>
                {loading ? (
                  <span className="demo-badge">Loading</span>
                ) : outcome?.status === 'fulfilled' ? (
                  <span className="demo-badge demo-badge-green">Fulfilled</span>
                ) : outcome?.status === 'rejected' ? (
                  <span className="demo-badge demo-badge-red">Rejected</span>
                ) : null}
              </div>

              {loading && <p className="demo-muted" style={{ margin: 0 }}>Waiting for response...</p>}

              {!loading && outcome?.status === 'rejected' && (
                <div className="demo-alert demo-alert-error">
                  {outcome.error}
                  <div className="demo-muted" style={{ marginTop: 4, fontSize: 12 }}>
                    Other panels still loaded safely!
                  </div>
                </div>
              )}

              {!loading && outcome?.status === 'fulfilled' && (
                <>
                  <div className="demo-row" style={{ fontSize: 12 }}>
                    <span className="demo-badge demo-badge-slate">{outcome.ms} ms</span>
                    <span className="demo-muted">{outcome.source}</span>
                  </div>
                  <div className="demo-stack" style={{ gap: 6 }}>
                    {outcome.items.map((item) => (
                      <div
                        key={item.id}
                        className="demo-card-muted"
                        style={{ padding: '7px 10px', fontSize: 13 }}
                      >
                        <span className="demo-muted">#{item.id}</span> {item.title}
                      </div>
                    ))}
                  </div>
                </>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
