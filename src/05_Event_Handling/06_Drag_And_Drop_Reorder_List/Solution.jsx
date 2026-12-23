import React, { useState } from 'react';

const INITIAL_TASKS = [
  { id: 't1', title: 'Audit accessibility contrast ratios', tag: 'UI' },
  { id: 't2', title: 'Add cleanup to resize listener effect', tag: 'Bugfix' },
  { id: 't3', title: 'Write unit tests for cart reducer', tag: 'Testing' },
  { id: 't4', title: 'Document API error code mappings', tag: 'Docs' },
  { id: 't5', title: 'Optimize bundle chunk splitting', tag: 'Perf' },
];

function reorderList(items, fromIndex, toIndex) {
  if (fromIndex === toIndex || fromIndex < 0 || toIndex < 0) return items;
  const updated = [...items];
  const [moved] = updated.splice(fromIndex, 1);
  updated.splice(toIndex, 0, moved);
  return updated;
}

export default function Solution() {
  const [tasks, setTasks] = useState(INITIAL_TASKS);
  const [dragIndex, setDragIndex] = useState(null);
  const [overIndex, setOverIndex] = useState(null);
  const [lastMove, setLastMove] = useState('Drag a card or use Up/Down buttons to reorder.');

  const handleDragStart = (index, e) => {
    setDragIndex(index);
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('text/plain', String(index));
  };

  const handleDragOver = (index, e) => {
    // Required by HTML5 Drag and Drop API to permit dropping.
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
    if (overIndex !== index) {
      setOverIndex(index);
    }
  };

  const handleDrop = (targetIndex, e) => {
    e.preventDefault();
    const sourceIndex = dragIndex !== null ? dragIndex : Number(e.dataTransfer.getData('text/plain'));
    if (Number.isInteger(sourceIndex) && sourceIndex !== targetIndex) {
      const movedTitle = tasks[sourceIndex]?.title || 'Task';
      setTasks((prev) => reorderList(prev, sourceIndex, targetIndex));
      setLastMove(`Moved "${movedTitle}" from #${sourceIndex + 1} to #${targetIndex + 1}.`);
    }
    setDragIndex(null);
    setOverIndex(null);
  };

  const handleDragEnd = () => {
    setDragIndex(null);
    setOverIndex(null);
  };

  const handleMoveButton = (index, direction) => {
    const targetIndex = index + direction;
    if (targetIndex < 0 || targetIndex >= tasks.length) return;
    const movedTitle = tasks[index].title;
    setTasks((prev) => reorderList(prev, index, targetIndex));
    setLastMove(`Moved "${movedTitle}" ${direction < 0 ? 'up' : 'down'} to #${targetIndex + 1}.`);
  };

  const handleReset = () => {
    setTasks(INITIAL_TASKS);
    setLastMove('Task order reset to default.');
  };

  return (
    <div className="demo-stack">
      <div className="demo-card">
        <div className="demo-between">
          <div>
            <h3 className="demo-title">Drag &amp; Drop Reorder List</h3>
            <p className="demo-subtitle">
              Reorder priority tasks using mouse drag-and-drop or accessible Move Up / Down controls.
            </p>
          </div>
          <button type="button" className="demo-btn demo-btn-sm" onClick={handleReset}>
            Reset Order
          </button>
        </div>

        <div className="demo-alert demo-alert-info" style={{ marginBottom: 14 }}>
          {lastMove}
        </div>

        <div className="demo-stack">
          {tasks.map((task, index) => {
            const isDragging = dragIndex === index;
            const isDropTarget = overIndex === index && dragIndex !== null && dragIndex !== index;

            return (
              <div
                key={task.id}
                draggable
                onDragStart={(e) => handleDragStart(index, e)}
                onDragOver={(e) => handleDragOver(index, e)}
                onDrop={(e) => handleDrop(index, e)}
                onDragEnd={handleDragEnd}
                className="demo-between"
                style={{
                  padding: '12px 14px',
                  borderRadius: 10,
                  background: isDropTarget ? 'var(--primary-soft)' : '#fff',
                  border: `2px ${isDropTarget ? 'dashed var(--primary)' : 'solid var(--border)'}`,
                  opacity: isDragging ? 0.5 : 1,
                  cursor: 'grab',
                  transition: 'background 0.12s, border-color 0.12s, opacity 0.12s',
                }}
              >
                <div className="demo-row">
                  <span
                    aria-hidden="true"
                    style={{ fontSize: 16, color: 'var(--text-subtle)', userSelect: 'none' }}
                  >
                    ⋮⋮
                  </span>
                  <span className="demo-badge demo-badge-slate">#{index + 1}</span>
                  <strong>{task.title}</strong>
                  <span className="demo-badge">{task.tag}</span>
                </div>

                <div className="demo-row">
                  <button
                    type="button"
                    className="demo-btn demo-btn-sm"
                    onClick={() => handleMoveButton(index, -1)}
                    disabled={index === 0}
                    aria-label={`Move ${task.title} up`}
                  >
                    ↑ Up
                  </button>
                  <button
                    type="button"
                    className="demo-btn demo-btn-sm"
                    onClick={() => handleMoveButton(index, 1)}
                    disabled={index === tasks.length - 1}
                    aria-label={`Move ${task.title} down`}
                  >
                    ↓ Down
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
