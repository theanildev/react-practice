import React, { useState, useMemo, useEffect } from 'react';

const STORAGE_KEY = 'rp_15_kanban';

const COLUMNS = [
  { id: 'todo', title: 'To Do', badge: 'demo-badge-slate' },
  { id: 'in-progress', title: 'In Progress', badge: 'demo-badge-amber' },
  { id: 'done', title: 'Done', badge: 'demo-badge-green' },
];

const INITIAL_TASKS = [
  { id: 1, title: 'Design responsive navbar', priority: 'High', status: 'todo' },
  { id: 2, title: 'Write unit tests for useForm', priority: 'Medium', status: 'todo' },
  { id: 3, title: 'Wire auth token refresh flow', priority: 'High', status: 'in-progress' },
  { id: 4, title: 'Refine empty state copy', priority: 'Low', status: 'in-progress' },
  { id: 5, title: 'Set up Vite build config', priority: 'Medium', status: 'done' },
];

const PRIORITY_BADGE = {
  High: 'demo-badge-red',
  Medium: 'demo-badge-amber',
  Low: 'demo-badge-slate',
};

function loadTasks() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return INITIAL_TASKS;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : INITIAL_TASKS;
  } catch {
    return INITIAL_TASKS;
  }
}

export default function Solution() {
  const [tasks, setTasks] = useState(loadTasks);
  const [newTitle, setNewTitle] = useState('');
  const [newPriority, setNewPriority] = useState('Medium');
  const [search, setSearch] = useState('');
  const [priorityFilter, setPriorityFilter] = useState('All');
  const [draggedId, setDraggedId] = useState(null);
  const [dragOverCol, setDragOverCol] = useState(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    } catch {
      // Ignore storage failures
    }
  }, [tasks]);

  const filteredTasks = useMemo(() => {
    const q = search.trim().toLowerCase();
    return tasks.filter((task) => {
      const matchesSearch = !q || task.title.toLowerCase().includes(q);
      const matchesPriority = priorityFilter === 'All' || task.priority === priorityFilter;
      return matchesSearch && matchesPriority;
    });
  }, [tasks, search, priorityFilter]);

  const handleAddTask = (e) => {
    e.preventDefault();
    const trimmed = newTitle.trim();
    if (!trimmed) return;
    setTasks((prev) => [
      { id: Date.now(), title: trimmed, priority: newPriority, status: 'todo' },
      ...prev,
    ]);
    setNewTitle('');
  };

  const moveTask = (taskId, targetStatus) => {
    setTasks((prev) =>
      prev.map((task) => (task.id === taskId ? { ...task, status: targetStatus } : task))
    );
  };

  const stepTask = (task, direction) => {
    const colIndex = COLUMNS.findIndex((c) => c.id === task.status);
    const nextIndex = colIndex + direction;
    if (nextIndex < 0 || nextIndex >= COLUMNS.length) return;
    moveTask(task.id, COLUMNS[nextIndex].id);
  };

  const deleteTask = (taskId) => {
    setTasks((prev) => prev.filter((task) => task.id !== taskId));
  };

  const handleDrop = (e, columnId) => {
    e.preventDefault();
    const droppedId = Number(e.dataTransfer.getData('text/plain')) || draggedId;
    if (droppedId) {
      moveTask(droppedId, columnId);
    }
    setDraggedId(null);
    setDragOverCol(null);
  };

  return (
    <div className="demo-stack">
      <div className="demo-card">
        <div className="demo-between">
          <div>
            <h3 className="demo-title">Kanban Task Board</h3>
            <p className="demo-subtitle" style={{ marginBottom: 0 }}>
              Drag cards between columns or use the ← / → buttons for quick keyboard-friendly moves.
            </p>
          </div>
          <button className="demo-btn demo-btn-sm" onClick={() => setTasks(INITIAL_TASKS)}>
            Reset Board
          </button>
        </div>

        {/* Add task form */}
        <form onSubmit={handleAddTask} className="demo-row" style={{ marginTop: 14 }}>
          <input
            className="demo-input"
            style={{ flex: 2, minWidth: 200 }}
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
            placeholder="New task title..."
          />
          <select
            className="demo-select"
            value={newPriority}
            onChange={(e) => setNewPriority(e.target.value)}
            aria-label="Priority"
          >
            <option value="High">High Priority</option>
            <option value="Medium">Medium Priority</option>
            <option value="Low">Low Priority</option>
          </select>
          <button type="submit" className="demo-btn demo-btn-primary demo-btn-sm">
            + Add Task
          </button>
        </form>

        {/* Search & priority filters */}
        <div className="demo-between" style={{ marginTop: 12 }}>
          <input
            className="demo-input"
            style={{ minWidth: 220, flex: 1, maxWidth: 340 }}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search tasks..."
          />
          <div className="demo-row">
            {['All', 'High', 'Medium', 'Low'].map((p) => (
              <button
                key={p}
                type="button"
                className={`demo-pill-btn ${priorityFilter === p ? 'active' : ''}`}
                onClick={() => setPriorityFilter(p)}
              >
                {p}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* 3-Column Board */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: 14,
          alignItems: 'start',
        }}
      >
        {COLUMNS.map((col, colIdx) => {
          const colTasks = filteredTasks.filter((t) => t.status === col.id);
          const isDropTarget = dragOverCol === col.id;
          return (
            <div
              key={col.id}
              onDragOver={(e) => {
                e.preventDefault();
                setDragOverCol(col.id);
              }}
              onDragLeave={() => setDragOverCol((prev) => (prev === col.id ? null : prev))}
              onDrop={(e) => handleDrop(e, col.id)}
              className="demo-card-muted"
              style={{
                minHeight: 260,
                border: isDropTarget ? '2px dashed var(--primary)' : '1px solid var(--border)',
                background: isDropTarget ? 'var(--primary-soft)' : undefined,
                transition: 'background 0.15s ease, border-color 0.15s ease',
              }}
            >
              <div className="demo-between" style={{ marginBottom: 12 }}>
                <strong>{col.title}</strong>
                <span className={`demo-badge ${col.badge}`}>{colTasks.length}</span>
              </div>

              <div className="demo-stack" style={{ gap: 10 }}>
                {colTasks.length === 0 ? (
                  <div className="demo-muted" style={{ textAlign: 'center', padding: '18px 8px', fontSize: 12 }}>
                    Drop a task here
                  </div>
                ) : (
                  colTasks.map((task) => (
                    <div
                      key={task.id}
                      draggable
                      onDragStart={(e) => {
                        setDraggedId(task.id);
                        e.dataTransfer.setData('text/plain', String(task.id));
                      }}
                      onDragEnd={() => {
                        setDraggedId(null);
                        setDragOverCol(null);
                      }}
                      className="demo-card"
                      style={{
                        padding: 12,
                        cursor: 'grab',
                        opacity: draggedId === task.id ? 0.5 : 1,
                      }}
                    >
                      <div className="demo-between" style={{ marginBottom: 6 }}>
                        <span className={`demo-badge ${PRIORITY_BADGE[task.priority] || 'demo-badge-slate'}`}>
                          {task.priority}
                        </span>
                        <button
                          className="demo-btn demo-btn-sm"
                          style={{ padding: '2px 7px', color: 'var(--danger)' }}
                          onClick={() => deleteTask(task.id)}
                          aria-label={`Delete ${task.title}`}
                        >
                          ✕
                        </button>
                      </div>

                      <div style={{ fontWeight: 600, fontSize: 14, marginBottom: 10 }}>
                        {task.title}
                      </div>

                      <div className="demo-row" style={{ gap: 6 }}>
                        <button
                          className="demo-btn demo-btn-sm"
                          disabled={colIdx === 0}
                          onClick={() => stepTask(task, -1)}
                          title="Move Left"
                        >
                          ←
                        </button>
                        <button
                          className="demo-btn demo-btn-sm"
                          disabled={colIdx === COLUMNS.length - 1}
                          onClick={() => stepTask(task, 1)}
                          title="Move Right"
                        >
                          →
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
