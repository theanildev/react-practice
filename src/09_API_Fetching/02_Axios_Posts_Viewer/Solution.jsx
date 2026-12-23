import React, { useCallback, useEffect, useState } from 'react';
import axios from 'axios';
import { MOCK_POSTS } from './mockPosts';

const POSTS_URL = 'https://jsonplaceholder.typicode.com/posts?_limit=8';

export default function Solution() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [notice, setNotice] = useState(null);
  const [useMock, setUseMock] = useState(false);
  const [selectedId, setSelectedId] = useState(null);

  const fetchPosts = useCallback(async (forceMock) => {
    setLoading(true);
    setNotice(null);

    if (forceMock) {
      await new Promise((resolve) => setTimeout(resolve, 350));
      setPosts(MOCK_POSTS);
      setNotice({ type: 'info', text: 'Offline Mock Mode: showing 8 local sample posts.' });
      setLoading(false);
      return;
    }

    try {
      const response = await axios.get(POSTS_URL, { timeout: 6000 });
      setPosts(response.data);
      setNotice({
        type: 'success',
        text: `Loaded ${response.data.length} live posts via axios.get().`,
      });
    } catch (err) {
      setPosts(MOCK_POSTS);
      setNotice({
        type: 'warning',
        text: `Live Axios request failed (${err.message}). Fell back to mock posts.`,
      });
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchPosts(useMock);
  }, [useMock, fetchPosts]);

  return (
    <div className="demo-stack">
      <div className="demo-between">
        <div>
          <h3 className="demo-title">Axios Posts Viewer</h3>
          <p className="demo-subtitle">
            Fetching <code>posts?_limit=8</code> using <code>axios.get()</code> with auto fallback.
          </p>
        </div>

        <div className="demo-row">
          <label className="demo-row demo-card-muted" style={{ padding: '6px 10px', cursor: 'pointer', fontSize: 13 }}>
            <input
              type="checkbox"
              checked={useMock}
              onChange={(e) => setUseMock(e.target.checked)}
            />
            <span>Use Mock Data</span>
          </label>
          <button
            type="button"
            className="demo-btn demo-btn-primary demo-btn-sm"
            disabled={loading}
            onClick={() => fetchPosts(useMock)}
          >
            {loading ? 'Loading...' : 'Reload Posts'}
          </button>
        </div>
      </div>

      {notice && (
        <div className={`demo-alert demo-alert-${notice.type}`}>{notice.text}</div>
      )}

      {loading ? (
        <div className="demo-card" style={{ textAlign: 'center', padding: 28 }}>
          <span className="demo-muted">Fetching posts with Axios...</span>
        </div>
      ) : (
        <div className="demo-grid">
          {posts.map((post) => {
            const isSelected = selectedId === post.id;
            return (
              <div
                key={post.id}
                className="demo-card demo-stack"
                onClick={() => setSelectedId(isSelected ? null : post.id)}
                style={{
                  gap: 8,
                  cursor: 'pointer',
                  borderColor: isSelected ? 'var(--primary)' : undefined,
                  background: isSelected ? 'var(--primary-soft)' : undefined,
                }}
              >
                <div className="demo-between">
                  <span className="demo-badge">Post #{post.id}</span>
                  <span className="demo-muted" style={{ fontSize: 12 }}>
                    User {post.userId}
                  </span>
                </div>
                <div style={{ fontWeight: 700, fontSize: 14, textTransform: 'capitalize' }}>
                  {post.title}
                </div>
                <p className="demo-muted" style={{ margin: 0, fontSize: 13 }}>
                  {post.body}
                </p>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
