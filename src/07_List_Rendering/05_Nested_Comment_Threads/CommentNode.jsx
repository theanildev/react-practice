import React, { useState } from 'react';

export default function CommentNode({ comment, onAddReply, depth = 0 }) {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [showReplyBox, setShowReplyBox] = useState(false);
  const [replyText, setReplyText] = useState('');
  const [replyAuthor, setReplyAuthor] = useState('You');

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = replyText.trim();
    if (!trimmed) return;
    onAddReply(comment.id, replyAuthor.trim() || 'Guest', trimmed);
    setReplyText('');
    setShowReplyBox(false);
    setIsCollapsed(false);
  };

  const replyCount = comment.replies.length;

  return (
    <div
      style={{
        marginLeft: depth > 0 ? 20 : 0,
        paddingLeft: depth > 0 ? 14 : 0,
        borderLeft: depth > 0 ? '2px solid var(--border-strong)' : 'none',
      }}
    >
      <div className="demo-card-muted demo-stack" style={{ gap: 8, padding: '12px 14px' }}>
        <div className="demo-between">
          <div className="demo-row">
            <strong style={{ fontSize: 14 }}>{comment.author}</strong>
            <span className="demo-muted">{comment.timestamp}</span>
            {depth > 0 && <span className="demo-badge demo-badge-slate">L{depth}</span>}
          </div>

          {replyCount > 0 && (
            <button
              type="button"
              className="demo-btn demo-btn-sm"
              onClick={() => setIsCollapsed((prev) => !prev)}
            >
              {isCollapsed ? `Expand (${replyCount})` : `Collapse (${replyCount})`}
            </button>
          )}
        </div>

        <p style={{ margin: 0, fontSize: 14 }}>{comment.text}</p>

        <div className="demo-row">
          <button
            type="button"
            className="demo-btn demo-btn-sm"
            onClick={() => setShowReplyBox((prev) => !prev)}
          >
            {showReplyBox ? 'Cancel Reply' : 'Reply'}
          </button>
        </div>

        {showReplyBox && (
          <form onSubmit={handleSubmit} className="demo-stack" style={{ gap: 8, marginTop: 4 }}>
            <div className="demo-row">
              <input
                type="text"
                className="demo-input"
                style={{ width: 150 }}
                placeholder="Your name"
                value={replyAuthor}
                onChange={(e) => setReplyAuthor(e.target.value)}
              />
              <input
                type="text"
                className="demo-input"
                style={{ flex: 1, minWidth: 180 }}
                placeholder="Write a reply..."
                value={replyText}
                onChange={(e) => setReplyText(e.target.value)}
                autoFocus
              />
              <button type="submit" className="demo-btn demo-btn-primary demo-btn-sm">
                Post Reply
              </button>
            </div>
          </form>
        )}
      </div>

      {/* Recursive rendering of child replies */}
      {!isCollapsed && replyCount > 0 && (
        <div className="demo-stack" style={{ marginTop: 10, gap: 10 }}>
          {comment.replies.map((reply) => (
            <CommentNode
              key={reply.id}
              comment={reply}
              onAddReply={onAddReply}
              depth={depth + 1}
            />
          ))}
        </div>
      )}
    </div>
  );
}
