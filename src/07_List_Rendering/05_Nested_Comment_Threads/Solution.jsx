import React, { useState } from 'react';
import CommentNode from './CommentNode';

const INITIAL_THREADS = [
  {
    id: 'c1',
    author: 'Maya Lin',
    timestamp: '2h ago',
    text: 'Recursive components make tree UIs like comments and file explorers remarkably clean!',
    replies: [
      {
        id: 'c1-1',
        author: 'Aarav Patel',
        timestamp: '1h ago',
        text: 'Agreed. Just remember to pass a stable key and define a clear base case.',
        replies: [
          {
            id: 'c1-1-1',
            author: 'Chloe Bennett',
            timestamp: '40m ago',
            text: 'And capping visual indentation or allowing collapse keeps deep threads readable.',
            replies: [],
          },
        ],
      },
      {
        id: 'c1-2',
        author: 'Daniel Kim',
        timestamp: '55m ago',
        text: 'Writing a pure helper function to insert replies immutably saved me from mutation bugs.',
        replies: [],
      },
    ],
  },
  {
    id: 'c2',
    author: 'Noah Garcia',
    timestamp: '3h ago',
    text: 'Tip: try replying to any nested comment below to watch the tree update immutably.',
    replies: [],
  },
];

// Immutably walks the comment tree and appends a reply under the matching parentId
function addReplyToTree(comments, parentId, newReply) {
  return comments.map((comment) => {
    if (comment.id === parentId) {
      return {
        ...comment,
        replies: [...comment.replies, newReply],
      };
    }
    if (comment.replies.length > 0) {
      return {
        ...comment,
        replies: addReplyToTree(comment.replies, parentId, newReply),
      };
    }
    return comment;
  });
}

function countComments(comments) {
  return comments.reduce((sum, c) => sum + 1 + countComments(c.replies), 0);
}

export default function Solution() {
  const [threads, setThreads] = useState(INITIAL_THREADS);
  const [newComment, setNewComment] = useState('');

  const handleAddReply = (parentId, author, text) => {
    const reply = {
      id: `c-${Date.now()}-${Math.random().toString(16).slice(2, 6)}`,
      author,
      timestamp: 'Just now',
      text,
      replies: [],
    };
    setThreads((prev) => addReplyToTree(prev, parentId, reply));
  };

  const handleAddTopLevel = (e) => {
    e.preventDefault();
    const trimmed = newComment.trim();
    if (!trimmed) return;
    setThreads((prev) => [
      {
        id: `c-${Date.now()}`,
        author: 'You',
        timestamp: 'Just now',
        text: trimmed,
        replies: [],
      },
      ...prev,
    ]);
    setNewComment('');
  };

  return (
    <div className="demo-card demo-stack">
      <div className="demo-between">
        <div>
          <h3 className="demo-title">Nested Comment Threads</h3>
          <p className="demo-subtitle">
            Recursive <code>CommentNode</code> rendering with collapse/expand and inline replies.
          </p>
        </div>
        <span className="demo-badge">{countComments(threads)} total comments</span>
      </div>

      <form onSubmit={handleAddTopLevel} className="demo-row">
        <input
          type="text"
          className="demo-input"
          style={{ flex: 1, minWidth: 200 }}
          placeholder="Start a new comment thread..."
          value={newComment}
          onChange={(e) => setNewComment(e.target.value)}
        />
        <button type="submit" className="demo-btn demo-btn-primary">
          Post Comment
        </button>
      </form>

      <div className="demo-stack">
        {threads.map((thread) => (
          <CommentNode
            key={thread.id}
            comment={thread}
            onAddReply={handleAddReply}
          />
        ))}
      </div>
    </div>
  );
}
