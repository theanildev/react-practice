import React, { useEffect, useMemo, useState } from 'react';
import { Provider, useDispatch, useSelector } from 'react-redux';
import { addTask, removeTask, resetTasks, toggleTask } from './tasksSlice';
import { createLoggerStore } from './store';

function TasksAndInspector({ logger }) {
  const items = useSelector((state) => state.tasks.items);
  const dispatch = useDispatch();
  const [title, setTitle] = useState('');
  const [logs, setLogs] = useState(() => logger.getEntries());
  const [selectedId, setSelectedId] = useState(null);

  useEffect(() => {
    return logger.subscribe((nextEntries) => {
      setLogs(nextEntries);
    });
  }, [logger]);

  const handleAdd = (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    dispatch(addTask(title));
    setTitle('');
  };

  const activeEntry = logs.find((e) => e.id === selectedId) || logs[0] || null;

  return (
    <div className="demo-card demo-stack">
      <div className="demo-between">
        <div>
          <h3 className="demo-title">RTK Middleware Action Logger</h3>
          <p className="demo-subtitle" style={{ marginBottom: 0 }}>
            Every dispatched action passes through custom middleware into the live inspector below.
          </p>
        </div>
        <span className="demo-badge">Logged: {logs.length}</span>
      </div>

      {/* Action Generator: Tasks UI */}
      <div className="demo-card-muted demo-stack">
        <div className="demo-between">
          <strong>Tasks (Dispatches Actions)</strong>
          <button type="button" className="demo-btn demo-btn-sm" onClick={() => dispatch(resetTasks())}>
            Reset Tasks
          </button>
        </div>

        <form className="demo-row" onSubmit={handleAdd}>
          <input
            className="demo-input"
            style={{ flex: 1, minWidth: 180 }}
            placeholder="Add a task to trigger tasks/addTask..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <button type="submit" className="demo-btn demo-btn-primary demo-btn-sm">
            Add Task
          </button>
        </form>

        <div className="demo-stack" style={{ gap: 6 }}>
          {items.map((task) => (
            <div key={task.id} className="demo-between" style={{ padding: '6px 10px', background: '#fff', borderRadius: 7, border: '1px solid #e2e8f0' }}>
              <label className="demo-row" style={{ cursor: 'pointer' }}>
                <input
                  type="checkbox"
                  checked={task.done}
                  onChange={() => dispatch(toggleTask(task.id))}
                />
                <span style={{ textDecoration: task.done ? 'line-through' : 'none' }}>{task.title}</span>
              </label>
              <button
                type="button"
                className="demo-btn demo-btn-danger demo-btn-sm"
                onClick={() => dispatch(removeTask(task.id))}
              >
                Delete
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Live Action Inspector */}
      <div className="demo-card-muted demo-stack">
        <div className="demo-between">
          <strong>Live Action Inspector</strong>
          <button type="button" className="demo-btn demo-btn-sm" onClick={() => logger.clear()} disabled={logs.length === 0}>
            Clear Log
          </button>
        </div>

        {logs.length === 0 ? (
          <div className="demo-muted">No actions dispatched yet. Add, toggle, or delete a task above.</div>
        ) : (
          <div className="demo-grid" style={{ alignItems: 'start' }}>
            <div className="demo-stack" style={{ gap: 6, maxHeight: 240, overflowY: 'auto' }}>
              {logs.map((entry) => {
                const isSelected = activeEntry?.id === entry.id;
                return (
                  <button
                    key={entry.id}
                    type="button"
                    onClick={() => setSelectedId(entry.id)}
                    className="demo-btn demo-between"
                    style={{
                      width: '100%',
                      borderColor: isSelected ? '#4f46e5' : undefined,
                      background: isSelected ? '#eef2ff' : '#fff',
                      textAlign: 'left',
                    }}
                  >
                    <code style={{ fontSize: 12 }}>{entry.type}</code>
                    <span className="demo-muted" style={{ fontSize: 11 }}>
                      {entry.timestamp} · {entry.durationMs}ms
                    </span>
                  </button>
                );
              })}
            </div>

            {activeEntry && (
              <div className="demo-stack" style={{ gap: 6 }}>
                <div className="demo-between">
                  <span className="demo-badge demo-badge-green">{activeEntry.type}</span>
                  <span className="demo-muted" style={{ fontSize: 11 }}>
                    #{activeEntry.id} · {activeEntry.durationMs}ms
                  </span>
                </div>
                <pre className="demo-pre" style={{ maxHeight: 210 }}>
                  {JSON.stringify(
                    {
                      payload: activeEntry.payload,
                      nextState: activeEntry.snapshot,
                    },
                    null,
                    2
                  )}
                </pre>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default function Solution() {
  const { store, logger } = useMemo(() => createLoggerStore(), []);

  return (
    <Provider store={store}>
      <TasksAndInspector logger={logger} />
    </Provider>
  );
}
