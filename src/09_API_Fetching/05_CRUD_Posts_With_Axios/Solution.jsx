import React, { useEffect, useState } from 'react';
import axios from 'axios';

const API_BASE = 'https://jsonplaceholder.typicode.com/posts';

const INITIAL_MOCK_POSTS = [
  { id: 1, title: 'Getting Started With Axios CRUD', body: 'Use GET, POST, PUT, and DELETE cleanly with async/await.' },
  { id: 2, title: 'Optimistic UI Updates', body: 'Update UI instantly while the network request completes in the background.' },
  { id: 3, title: 'Safe Error Rollback', body: 'Keep a snapshot of previous state so failed mutations revert cleanly.' },
];

export default function Solution() {
  const [posts, setPosts] = useState(INITIAL_MOCK_POSTS);
  const [localMode, setLocalMode] = useState(true);
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [editTitle, setEditTitle] = useState('');
  const [editBody, setEditBody] = useState('');
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState(null);

  useEffect(() => {
    if (localMode) return;
    let active = true;

    const load = async () => {
      setBusy(true);
      try {
        const res = await axios.get(`${API_BASE}?_limit=4`, { timeout: 6000 });
        if (active) {
          setPosts(res.data.map(({ id, title: t, body: b }) => ({ id, title: t, body: b })));
          setNotice({ type: 'success', text: 'Loaded live posts from JSONPlaceholder.' });
        }
      } catch (err) {
        if (active) {
          setPosts(INITIAL_MOCK_POSTS);
          setNotice({
            type: 'warning',
            text: `Live GET failed (${err.message}). Switched to local mock posts.`,
          });
        }
      } finally {
        if (active) setBusy(false);
      }
    };

    load();
    return () => {
      active = false;
    };
  }, [localMode]);

  const handleCreate = async (e) => {
    e.preventDefault();
    const cleanTitle = title.trim();
    const cleanBody = body.trim();
    if (!cleanTitle || !cleanBody) return;

    const tempId = Date.now();
    const optimisticPost = { id: tempId, title: cleanTitle, body: cleanBody, pending: true };
    const previous = posts;

    // Optimistic insert
    setPosts((prev) => [optimisticPost, ...prev]);
    setTitle('');
    setBody('');

    if (localMode) {
      await new Promise((r) => setTimeout(r, 250));
      setPosts((prev) =>
        prev.map((p) => (p.id === tempId ? { ...p, pending: false } : p))
      );
      setNotice({ type: 'info', text: 'Local Demo Mode: simulated POST /posts (created).' });
      return;
    }

    try {
      const res = await axios.post(API_BASE, { title: cleanTitle, body: cleanBody, userId: 1 });
      setPosts((prev) =>
        prev.map((p) =>
          p.id === tempId ? { ...p, id: res.data.id || tempId, pending: false } : p
        )
      );
      setNotice({ type: 'success', text: `POST succeeded (server returned id ${res.data.id}).` });
    } catch (err) {
      setPosts(previous);
      setNotice({ type: 'error', text: `POST failed (${err.message}). Rolled back UI.` });
    }
  };

  const handleStartEdit = (post) => {
    setEditingId(post.id);
    setEditTitle(post.title);
    setEditBody(post.body);
  };

  const handleSaveEdit = async (id) => {
    const cleanTitle = editTitle.trim();
    const cleanBody = editBody.trim();
    if (!cleanTitle || !cleanBody) return;

    const previous = posts;
    setPosts((prev) =>
      prev.map((p) => (p.id === id ? { ...p, title: cleanTitle, body: cleanBody } : p))
    );
    setEditingId(null);

    if (localMode) {
      setNotice({ type: 'info', text: `Local Demo Mode: simulated PUT /posts/${id}.` });
      return;
    }

    try {
      await axios.put(`${API_BASE}/${id}`, { id, title: cleanTitle, body: cleanBody, userId: 1 });
      setNotice({ type: 'success', text: `PUT /posts/${id} succeeded.` });
    } catch (err) {
      setPosts(previous);
      setNotice({ type: 'error', text: `PUT failed (${err.message}). Rolled back changes.` });
    }
  };

  const handleDelete = async (id) => {
    const previous = posts;
    setPosts((prev) => prev.filter((p) => p.id !== id));

    if (localMode) {
      setNotice({ type: 'info', text: `Local Demo Mode: simulated DELETE /posts/${id}.` });
      return;
    }

    try {
      await axios.delete(`${API_BASE}/${id}`);
      setNotice({ type: 'success', text: `DELETE /posts/${id} succeeded.` });
    } catch (err) {
      setPosts(previous);
      setNotice({ type: 'error', text: `DELETE failed (${err.message}). Restored post.` });
    }
  };

  return (
    <div className="demo-stack">
      <div className="demo-between">
        <div>
          <h3 className="demo-title">CRUD Posts With Axios</h3>
          <p className="demo-subtitle">
            Create, Edit, and Delete posts with optimistic UI updates and rollback safety.
          </p>
        </div>

        <label className="demo-row demo-card-muted" style={{ padding: '6px 10px', cursor: 'pointer', fontSize: 13 }}>
          <input
            type="checkbox"
            checked={localMode}
            onChange={(e) => setLocalMode(e.target.checked)}
          />
          <span>Local Demo Mode</span>
        </label>
      </div>

      {notice && <div className={`demo-alert demo-alert-${notice.type}`}>{notice.text}</div>}

      {/* Create Form */}
      <form onSubmit={handleCreate} className="demo-card demo-stack">
        <strong style={{ fontSize: 14 }}>Create New Post</strong>
        <div className="demo-grid">
          <input
            type="text"
            className="demo-input"
            placeholder="Post title..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
          <input
            type="text"
            className="demo-input"
            placeholder="Post body..."
            value={body}
            onChange={(e) => setBody(e.target.value)}
            required
          />
        </div>
        <div>
          <button type="submit" className="demo-btn demo-btn-primary demo-btn-sm" disabled={busy}>
            + Publish Post
          </button>
        </div>
      </form>

      {/* Posts List */}
      <div className="demo-stack">
        {posts.map((post) => (
          <div key={post.id} className="demo-card demo-stack" style={{ gap: 8 }}>
            {editingId === post.id ? (
              <>
                <input
                  type="text"
                  className="demo-input"
                  value={editTitle}
                  onChange={(e) => setEditTitle(e.target.value)}
                />
                <textarea
                  rows={2}
                  className="demo-textarea"
                  value={editBody}
                  onChange={(e) => setEditBody(e.target.value)}
                />
                <div className="demo-row">
                  <button
                    type="button"
                    className="demo-btn demo-btn-success demo-btn-sm"
                    onClick={() => handleSaveEdit(post.id)}
                  >
                    Save Update
                  </button>
                  <button
                    type="button"
                    className="demo-btn demo-btn-sm"
                    onClick={() => setEditingId(null)}
                  >
                    Cancel
                  </button>
                </div>
              </>
            ) : (
              <>
                <div className="demo-between">
                  <div className="demo-row">
                    <span className="demo-badge demo-badge-slate">#{post.id}</span>
                    <strong style={{ fontSize: 15, textTransform: 'capitalize' }}>
                      {post.title}
                    </strong>
                    {post.pending && <span className="demo-badge demo-badge-amber">Saving...</span>}
                  </div>
                  <div className="demo-row">
                    <button
                      type="button"
                      className="demo-btn demo-btn-sm"
                      onClick={() => handleStartEdit(post)}
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      className="demo-btn demo-btn-danger demo-btn-sm"
                      onClick={() => handleDelete(post.id)}
                    >
                      Delete
                    </button>
                  </div>
                </div>
                <p className="demo-muted" style={{ margin: 0 }}>{post.body}</p>
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
