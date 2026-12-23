import React, { useState } from 'react';
import TodoItem from './TodoItem';

const INITIAL_TODOS = [
  { id: 1, text: 'Review React key prop rules', completed: true },
  { id: 2, text: 'Build a reusable TodoItem component', completed: false },
  { id: 3, text: 'Practice immutable array updates', completed: false },
];

export default function Solution() {
  const [todos, setTodos] = useState(INITIAL_TODOS);
  const [newTask, setNewTask] = useState('');
  const [filter, setFilter] = useState('all');

  const handleAdd = (e) => {
    e.preventDefault();
    const trimmed = newTask.trim();
    if (!trimmed) return;

    const nextTodo = {
      id: Date.now(),
      text: trimmed,
      completed: false,
    };
    setTodos((prev) => [nextTodo, ...prev]);
    setNewTask('');
  };

  const handleToggle = (id) => {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const handleUpdate = (id, updatedText) => {
    setTodos((prev) =>
      prev.map((todo) => (todo.id === id ? { ...todo, text: updatedText } : todo))
    );
  };

  const handleDelete = (id) => {
    setTodos((prev) => prev.filter((todo) => todo.id !== id));
  };

  const handleClearCompleted = () => {
    setTodos((prev) => prev.filter((todo) => !todo.completed));
  };

  const remainingCount = todos.filter((t) => !t.completed).length;
  const completedCount = todos.length - remainingCount;

  const visibleTodos = todos.filter((todo) => {
    if (filter === 'active') return !todo.completed;
    if (filter === 'completed') return todo.completed;
    return true;
  });

  return (
    <div className="demo-card demo-stack">
      <div>
        <h3 className="demo-title">Todo List CRUD</h3>
        <p className="demo-subtitle">
          Add, toggle, edit inline, filter, and delete tasks using immutable state updates.
        </p>
      </div>

      {/* Add Task Form */}
      <form onSubmit={handleAdd} className="demo-row">
        <input
          type="text"
          className="demo-input"
          style={{ flex: 1, minWidth: 200 }}
          placeholder="What needs to be done?"
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
        />
        <button type="submit" className="demo-btn demo-btn-primary">
          Add Task
        </button>
      </form>

      {/* Filter Pills & Actions */}
      <div className="demo-between">
        <div className="demo-row">
          {['all', 'active', 'completed'].map((mode) => (
            <button
              key={mode}
              type="button"
              className={`demo-pill-btn ${filter === mode ? 'active' : ''}`}
              onClick={() => setFilter(mode)}
            >
              {mode.charAt(0).toUpperCase() + mode.slice(1)}
            </button>
          ))}
        </div>

        <div className="demo-row">
          <span className="demo-badge demo-badge-slate">
            {remainingCount} {remainingCount === 1 ? 'item' : 'items'} left
          </span>
          <button
            type="button"
            className="demo-btn demo-btn-sm"
            onClick={handleClearCompleted}
            disabled={completedCount === 0}
          >
            Clear Completed ({completedCount})
          </button>
        </div>
      </div>

      {/* Task List */}
      {visibleTodos.length === 0 ? (
        <div className="demo-alert demo-alert-info">
          No tasks match the <strong>{filter}</strong> filter.
        </div>
      ) : (
        <div className="demo-stack">
          {visibleTodos.map((todo) => (
            <TodoItem
              key={todo.id}
              todo={todo}
              onToggle={handleToggle}
              onUpdate={handleUpdate}
              onDelete={handleDelete}
            />
          ))}
        </div>
      )}
    </div>
  );
}
