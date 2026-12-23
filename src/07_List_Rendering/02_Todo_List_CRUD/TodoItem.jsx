import React, { useState } from 'react';

export default function TodoItem({ todo, onToggle, onUpdate, onDelete }) {
  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState(todo.text);

  const handleSave = () => {
    const trimmed = draft.trim();
    if (!trimmed) return;
    onUpdate(todo.id, trimmed);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setDraft(todo.text);
    setIsEditing(false);
  };

  return (
    <div
      className="demo-card-muted demo-between"
      style={{ opacity: todo.completed ? 0.72 : 1, padding: '10px 14px' }}
    >
      {isEditing ? (
        <div className="demo-row" style={{ flex: 1 }}>
          <input
            type="text"
            className="demo-input"
            style={{ flex: 1, minWidth: 160 }}
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') handleSave();
              if (e.key === 'Escape') handleCancel();
            }}
            autoFocus
          />
          <button type="button" className="demo-btn demo-btn-success demo-btn-sm" onClick={handleSave}>
            Save
          </button>
          <button type="button" className="demo-btn demo-btn-sm" onClick={handleCancel}>
            Cancel
          </button>
        </div>
      ) : (
        <>
          <label className="demo-row" style={{ cursor: 'pointer', flex: 1 }}>
            <input
              type="checkbox"
              checked={todo.completed}
              onChange={() => onToggle(todo.id)}
            />
            <span
              style={{
                textDecoration: todo.completed ? 'line-through' : 'none',
                fontWeight: todo.completed ? 400 : 500,
              }}
            >
              {todo.text}
            </span>
          </label>

          <div className="demo-row">
            <button
              type="button"
              className="demo-btn demo-btn-sm"
              onClick={() => {
                setDraft(todo.text);
                setIsEditing(true);
              }}
            >
              Edit
            </button>
            <button
              type="button"
              className="demo-btn demo-btn-danger demo-btn-sm"
              onClick={() => onDelete(todo.id)}
            >
              Delete
            </button>
          </div>
        </>
      )}
    </div>
  );
}
