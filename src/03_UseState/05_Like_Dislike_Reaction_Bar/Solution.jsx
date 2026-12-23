import React, { useState } from 'react';

export default function Solution() {
  const [likes, setLikes] = useState(12);
  const [dislikes, setDislikes] = useState(3);
  const [userReaction, setUserReaction] = useState(null);

  // Separate counters strictly for the batched +3 comparison
  const [staleLikes, setStaleLikes] = useState(0);
  const [functionalLikes, setFunctionalLikes] = useState(0);

  const totalVotes = likes + dislikes;
  const approvalPct = totalVotes > 0 ? Math.round((likes / totalVotes) * 100) : 0;

  const handleToggleLike = () => {
    if (userReaction === 'like') {
      setLikes((c) => c - 1);
      setUserReaction(null);
    } else {
      setLikes((c) => c + 1);
      if (userReaction === 'dislike') setDislikes((c) => c - 1);
      setUserReaction('like');
    }
  };

  const handleToggleDislike = () => {
    if (userReaction === 'dislike') {
      setDislikes((c) => c - 1);
      setUserReaction(null);
    } else {
      setDislikes((c) => c + 1);
      if (userReaction === 'like') setLikes((c) => c - 1);
      setUserReaction('dislike');
    }
  };

  // BUGGY: All 3 calls read the SAME staleLikes snapshot from this render
  const handleBatchStale = () => {
    setStaleLikes(staleLikes + 1);
    setStaleLikes(staleLikes + 1);
    setStaleLikes(staleLikes + 1);
  };

  // FIXED: Each updater function receives the latest queued value
  const handleBatchFunctional = () => {
    setFunctionalLikes((prev) => prev + 1);
    setFunctionalLikes((prev) => prev + 1);
    setFunctionalLikes((prev) => prev + 1);
  };

  return (
    <div className="demo-stack">
      {/* Main Reaction Bar */}
      <div className="demo-card demo-stack">
        <div className="demo-between">
          <div>
            <h3 className="demo-title" style={{ marginBottom: 2 }}>
              Post Reaction Bar
            </h3>
            <span className="demo-muted">
              Toggle your vote using functional updaters.
            </span>
          </div>
          <span className="demo-badge demo-badge-green">
            {approvalPct}% positive ({totalVotes} votes)
          </span>
        </div>

        <div className="demo-row">
          <button
            type="button"
            className={`demo-btn ${userReaction === 'like' ? 'demo-btn-success' : ''}`}
            onClick={handleToggleLike}
          >
            Like ({likes})
          </button>
          <button
            type="button"
            className={`demo-btn ${userReaction === 'dislike' ? 'demo-btn-danger' : ''}`}
            onClick={handleToggleDislike}
          >
            Dislike ({dislikes})
          </button>
        </div>
      </div>

      {/* Batched +3 Comparison */}
      <div className="demo-grid">
        <div className="demo-card demo-stack" style={{ borderColor: '#fecaca' }}>
          <h4 className="demo-title" style={{ marginBottom: 0 }}>
            Stale Update (3× <code>stale + 1</code>)
          </h4>
          <div style={{ fontSize: 36, fontWeight: 800, color: '#dc2626' }}>
            {staleLikes}
          </div>
          <p className="demo-muted" style={{ margin: 0 }}>
            All 3 calls read the same snapshot, so clicking adds only <strong>+1</strong>.
          </p>
          <button
            type="button"
            className="demo-btn demo-btn-danger"
            onClick={handleBatchStale}
          >
            Click for +3 (Stale)
          </button>
        </div>

        <div className="demo-card demo-stack" style={{ borderColor: '#a7f3d0' }}>
          <h4 className="demo-title" style={{ marginBottom: 0 }}>
            Functional (3× <code>c =&gt; c + 1</code>)
          </h4>
          <div style={{ fontSize: 36, fontWeight: 800, color: '#059669' }}>
            {functionalLikes}
          </div>
          <p className="demo-muted" style={{ margin: 0 }}>
            Each updater chains off the previous queued result, adding <strong>+3</strong>.
          </p>
          <button
            type="button"
            className="demo-btn demo-btn-success"
            onClick={handleBatchFunctional}
          >
            Click for +3 (Functional)
          </button>
        </div>
      </div>

      <div className="demo-between">
        <span className="demo-muted">
          Tip: Click both +3 buttons side by side to see React's state batching queue in action.
        </span>
        <button
          type="button"
          className="demo-btn demo-btn-sm"
          onClick={() => {
            setStaleLikes(0);
            setFunctionalLikes(0);
          }}
        >
          Reset Comparison
        </button>
      </div>
    </div>
  );
}
