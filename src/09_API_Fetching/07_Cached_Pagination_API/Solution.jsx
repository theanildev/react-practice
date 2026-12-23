import React, { useCallback, useEffect, useRef, useState } from 'react';

const TTL_MS = 30000; // 30 seconds
const PAGE_SIZE = 5;
const TOTAL_PAGES = 4;

function generateMockPage(page) {
  const start = (page - 1) * PAGE_SIZE + 1;
  return Array.from({ length: PAGE_SIZE }, (_, idx) => {
    const id = start + idx;
    return {
      id,
      title: `Cached Article #${id} (Page ${page})`,
      body: `Sample body for item #${id}. Revisit this page within 30s to see an instant cache HIT.`,
    };
  });
}

export default function Solution() {
  const cacheRef = useRef(new Map());

  const [page, setPage] = useState(1);
  const [useMock, setUseMock] = useState(false);
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [cacheStatus, setCacheStatus] = useState('MISS'); // HIT | MISS
  const [latencyMs, setLatencyMs] = useState(0);
  const [dataSource, setDataSource] = useState('');
  const [cachedKeys, setCachedKeys] = useState([]);
  const [now, setNow] = useState(Date.now());

  // Tick every second so remaining TTL countdown stays fresh
  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(timer);
  }, []);

  const syncCacheSnapshot = () => {
    const keys = [];
    for (const [k, entry] of cacheRef.current.entries()) {
      keys.push({ page: k, cachedAt: entry.cachedAt });
    }
    setCachedKeys(keys);
  };

  const loadPage = useCallback(async (targetPage, bypassCache = false) => {
    const start = performance.now();
    const cached = cacheRef.current.get(targetPage);

    // Serve immediately on fresh cache HIT
    if (!bypassCache && cached && Date.now() - cached.cachedAt < TTL_MS) {
      setPosts(cached.data);
      setDataSource(cached.source);
      setCacheStatus('HIT');
      setLatencyMs(Math.round(performance.now() - start));
      setLoading(false);
      syncCacheSnapshot();
      return;
    }

    setLoading(true);
    setCacheStatus('MISS');

    let fetched;
    let source;

    if (useMock) {
      await new Promise((r) => setTimeout(r, 500));
      fetched = generateMockPage(targetPage);
      source = 'mock';
    } else {
      try {
        const url = `https://jsonplaceholder.typicode.com/posts?_page=${targetPage}&_limit=${PAGE_SIZE}`;
        const res = await fetch(url);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        fetched = await res.json();
        source = 'live';
      } catch (err) {
        await new Promise((r) => setTimeout(r, 300));
        fetched = generateMockPage(targetPage);
        source = `fallback (${err.message})`;
      }
    }

    cacheRef.current.set(targetPage, {
      data: fetched,
      source,
      cachedAt: Date.now(),
    });

    setPosts(fetched);
    setDataSource(source);
    setLatencyMs(Math.round(performance.now() - start));
    setLoading(false);
    syncCacheSnapshot();
  }, [useMock]);

  useEffect(() => {
    loadPage(page);
  }, [page, loadPage]);

  const handleClearCache = () => {
    cacheRef.current.clear();
    syncCacheSnapshot();
    loadPage(page, true);
  };

  const currentEntry = cacheRef.current.get(page);
  const ttlRemaining = currentEntry
    ? Math.max(0, Math.ceil((TTL_MS - (now - currentEntry.cachedAt)) / 1000))
    : 0;

  return (
    <div className="demo-card demo-stack">
      <div className="demo-between">
        <div>
          <h3 className="demo-title">Cached Pagination API (30s TTL)</h3>
          <p className="demo-subtitle">
            In-memory <code>Map</code> cache shows instant <strong>HIT</strong> vs network{' '}
            <strong>MISS</strong> latency.
          </p>
        </div>

        <div className="demo-row">
          <label className="demo-row demo-card-muted" style={{ padding: '6px 10px', cursor: 'pointer', fontSize: 13 }}>
            <input
              type="checkbox"
              checked={useMock}
              onChange={(e) => setUseMock(e.target.checked)}
            />
            <span>Mock Mode</span>
          </label>
          <button
            type="button"
            className="demo-btn demo-btn-danger demo-btn-sm"
            onClick={handleClearCache}
          >
            Clear Cache
          </button>
        </div>
      </div>

      {/* Metrics Bar */}
      <div className="demo-card-muted demo-between">
        <div className="demo-row">
          <span
            className={`demo-badge ${
              cacheStatus === 'HIT' ? 'demo-badge-green' : 'demo-badge-amber'
            }`}
          >
            Cache {cacheStatus}
          </span>
          <span className="demo-badge demo-badge-slate">Latency: {latencyMs} ms</span>
          <span className="demo-muted" style={{ fontSize: 12 }}>
            TTL left: <strong>{ttlRemaining}s</strong>
          </span>
          {dataSource && (
            <span className="demo-muted" style={{ fontSize: 12 }}>
              Source: {dataSource}
            </span>
          )}
        </div>

        <div className="demo-row">
          <span className="demo-muted" style={{ fontSize: 12 }}>Cached pages:</span>
          {cachedKeys.length === 0 ? (
            <span className="demo-muted" style={{ fontSize: 12 }}>None</span>
          ) : (
            cachedKeys.map((entry) => {
              const secLeft = Math.max(0, Math.ceil((TTL_MS - (now - entry.cachedAt)) / 1000));
              return (
                <span
                  key={entry.page}
                  className={`demo-badge ${secLeft > 0 ? 'demo-badge-green' : 'demo-badge-red'}`}
                >
                  P{entry.page} ({secLeft}s)
                </span>
              );
            })
          )}
        </div>
      </div>

      {/* Page Navigation */}
      <div className="demo-between">
        <div className="demo-row">
          {Array.from({ length: TOTAL_PAGES }, (_, idx) => idx + 1).map((num) => (
            <button
              key={num}
              type="button"
              className={`demo-pill-btn ${page === num ? 'active' : ''}`}
              onClick={() => setPage(num)}
            >
              Page {num}
            </button>
          ))}
        </div>

        <div className="demo-row">
          <button
            type="button"
            className="demo-btn demo-btn-sm"
            disabled={loading}
            onClick={() => loadPage(page, true)}
          >
            Force Refetch (Bypass Cache)
          </button>
        </div>
      </div>

      {/* Results */}
      {loading ? (
        <div className="demo-card-muted" style={{ textAlign: 'center', padding: 28 }}>
          <span className="demo-muted">Cache MISS — fetching page {page}...</span>
        </div>
      ) : (
        <div className="demo-stack" style={{ gap: 8 }}>
          {posts.map((post) => (
            <div key={post.id} className="demo-card-muted demo-stack" style={{ gap: 4, padding: '10px 14px' }}>
              <div className="demo-row">
                <span className="demo-badge demo-badge-slate">#{post.id}</span>
                <strong style={{ fontSize: 14, textTransform: 'capitalize' }}>
                  {post.title}
                </strong>
              </div>
              <p className="demo-muted" style={{ margin: 0, fontSize: 13 }}>{post.body}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
