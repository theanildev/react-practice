import React, { useMemo, useState } from 'react';
import { Provider, useDispatch, useSelector } from 'react-redux';
import { clearPosts, fetchPosts } from './postsSlice';
import { createPostsStore } from './store';

const STATUS_BADGE = {
  idle: 'demo-badge-slate',
  loading: 'demo-badge-amber',
  succeeded: 'demo-badge-green',
  failed: 'demo-badge-red',
};

function PostsAsyncDemo() {
  const { items, status, error, transitions } = useSelector((state) => state.posts);
  const dispatch = useDispatch();
  const [shouldFail, setShouldFail] = useState(false);

  return (
    <div className="demo-card demo-stack">
      <div className="demo-between">
        <div>
          <h3 className="demo-title">RTK Async Thunk Posts</h3>
          <p className="demo-subtitle" style={{ marginBottom: 0 }}>
            Inspect <code>pending</code>, <code>fulfilled</code>, and <code>rejected</code> transitions in{' '}
            <code>extraReducers</code>.
          </p>
        </div>
        <span className={`demo-badge ${STATUS_BADGE[status]}`}>status: {status}</span>
      </div>

      <div className="demo-card-muted demo-between">
        <label className="demo-row" style={{ cursor: 'pointer' }}>
          <input
            type="checkbox"
            checked={shouldFail}
            onChange={(e) => setShouldFail(e.target.checked)}
          />
          <span style={{ fontSize: 13 }}>Simulate server error on next fetch</span>
        </label>

        <div className="demo-row">
          <button
            type="button"
            className="demo-btn demo-btn-primary demo-btn-sm"
            disabled={status === 'loading'}
            onClick={() => dispatch(fetchPosts({ shouldFail }))}
          >
            {status === 'loading' ? 'Fetching...' : 'Fetch Posts'}
          </button>
          <button
            type="button"
            className="demo-btn demo-btn-sm"
            disabled={status === 'loading'}
            onClick={() => dispatch(clearPosts())}
          >
            Clear
          </button>
        </div>
      </div>

      {status === 'idle' && (
        <div className="demo-alert demo-alert-info">
          Click <strong>Fetch Posts</strong> to dispatch the <code>createAsyncThunk</code> request.
        </div>
      )}

      {status === 'loading' && (
        <div className="demo-alert demo-alert-warning">
          Thunk is <strong>pending</strong> (simulated 900ms network latency)...
        </div>
      )}

      {status === 'failed' && (
        <div className="demo-alert demo-alert-error">
          <strong>Rejected:</strong> {error}
        </div>
      )}

      {status === 'succeeded' && (
        <div className="demo-grid">
          {items.map((post) => (
            <div key={post.id} className="demo-card-muted demo-stack" style={{ gap: 6 }}>
              <div className="demo-between">
                <span className="demo-badge">{post.tag}</span>
                <span className="demo-muted">#{post.id}</span>
              </div>
              <strong style={{ fontSize: 14 }}>{post.title}</strong>
              <span className="demo-muted">By {post.author}</span>
            </div>
          ))}
        </div>
      )}

      {transitions.length > 0 && (
        <div className="demo-stack" style={{ gap: 6 }}>
          <span className="demo-label" style={{ margin: 0 }}>
            Lifecycle Transition Log
          </span>
          <pre className="demo-pre">{transitions.join('\n')}</pre>
        </div>
      )}
    </div>
  );
}

export default function Solution() {
  const store = useMemo(() => createPostsStore(), []);
  return (
    <Provider store={store}>
      <PostsAsyncDemo />
    </Provider>
  );
}
