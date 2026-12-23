import React, { useMemo, useState } from 'react';
import { Provider, useDispatch, useSelector } from 'react-redux';
import { addTodo, clearCompleted, removeTodo, setFilter, toggleTodo } from './todosSlice';
import { createTodosStore } from './store';

const FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'active', label: 'Active' },
  { id: 'done', label: 'Done' },
];

function TodoApp() {
  const { items, filter } = useSelector((state) => state.todos);
  const dispatch = useDispatch();
  const [text, setText] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    dispatch(addTodo(text));
    setText('');
  };

  const completedCount = items.filter((t) => t.completed).length;
  const activeCount = items.length - completedCount;

  const visibleItems = items.filter((item) => {
    if (filter === 'active') return !item.completed;
    if (filter === 'done') return item.completed;
    return true;
  });

  return (
    <div className="demo-card demo-stack">
      <div className="demo-between">
        <div>
          <h3 className="demo-title">RTK Todo Slice</h3>
          <p className="demo-subtitle" style={{ marginBottom: 0 }}>
            Add, toggle, filter, and clear completed todos using <code>todosSlice</code>.
          </p>
        </div>
        <div className="demo-row">
          <span className="demo-badge demo-badge-amber">Active: {activeCount}</span>
          <span className="demo-badge demo-badge-green">Done: {completedCount}</span>
        </div>
      </div>

      <form className="demo-row" onSubmit={handleSubmit}>
        <input
          className="demo-input"
          style={{ flex: 1, minWidth: 200 }}
          placeholder="Add a new todo..."
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <button type="submit" className="demo-btn demo-btn-primary">
          Add Todo
        </button>
      </form>

      <div className="demo-between">
        <div className="demo-row">
          {FILTERS.map((f) => (
            <button
              key={f.id}
              type="button"
              className={filter === f.id ? 'demo-pill-btn active' : 'demo-pill-btn'}
              onClick={() => dispatch(setFilter(f.id))}
            >
              {f.label}
            </button>
          ))}
        </div>
        <button
          type="button"
          className="demo-btn demo-btn-sm"
          disabled={completedCount === 0}
          onClick={() => dispatch(clearCompleted())}
        >
          Clear Completed
        </button>
      </div>

      {visibleItems.length === 0 ? (
        <div className="demo-alert demo-alert-info">No todos match the "{filter}" filter.</div>
      ) : (
        <div className="demo-stack" style={{ gap: 8 }}>
          {visibleItems.map((todo) => (
            <div key={todo.id} className="demo-card-muted demo-between" style={{ padding: '10px 14px' }}>
              <label className="demo-row" style={{ cursor: 'pointer', flex: 1 }}>
                <input
                  type="checkbox"
                  checked={todo.completed}
                  onChange={() => dispatch(toggleTodo(todo.id))}
                />
                <span
                  style={{
                    textDecoration: todo.completed ? 'line-through' : 'none',
                    color: todo.completed ? '#64748b' : '#0f172a',
                  }}
                >
                  {todo.text}
                </span>
              </label>
              <button
                type="button"
                className="demo-btn demo-btn-danger demo-btn-sm"
                onClick={() => dispatch(removeTodo(todo.id))}
              >
                Remove
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default function Solution() {
  const store = useMemo(() => createTodosStore(), []);
  return (
    <Provider store={store}>
      <TodoApp />
    </Provider>
  );
}
