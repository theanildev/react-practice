import React, { useRef, useState } from 'react';

const INITIAL_ITEMS = [
  { id: 'fruit-1', label: 'Apple' },
  { id: 'fruit-2', label: 'Banana' },
  { id: 'fruit-3', label: 'Cherry' },
];

export default function Solution() {
  const [items, setItems] = useState(INITIAL_ITEMS);
  const counterRef = useRef(4);

  const handlePrepend = () => {
    const num = counterRef.current++;
    const newItem = { id: `fruit-${num}`, label: `Item #${num}` };
    setItems((prev) => [newItem, ...prev]);
  };

  const handleDelete = (id) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  };

  const handleReset = () => {
    counterRef.current = 4;
    setItems(INITIAL_ITEMS);
  };

  return (
    <div className="demo-stack">
      <div className="demo-alert demo-alert-info">
        <strong>How to see the bug:</strong> Type a unique note next to <strong>Apple</strong> in{' '}
        <em>both</em> lists below (e.g. <code>red</code>), then click <strong>Prepend Item</strong>{' '}
        or delete <strong>Apple</strong>. Watch which row keeps your typed text!
      </div>

      <div className="demo-row">
        <button type="button" className="demo-btn demo-btn-primary" onClick={handlePrepend}>
          + Prepend Item to Top
        </button>
        <button
          type="button"
          className="demo-btn demo-btn-danger"
          disabled={items.length === 0}
          onClick={() => items[0] && handleDelete(items[0].id)}
        >
          Delete First Item
        </button>
        <button type="button" className="demo-btn" onClick={handleReset}>
          Reset Demo
        </button>
      </div>

      <div className="demo-grid">
        {/* Buggy key={index} list */}
        <div className="demo-card demo-stack">
          <div className="demo-between">
            <h4 className="demo-title" style={{ margin: 0 }}>
              Bad: <code>key={'{index}'}</code>
            </h4>
            <span className="demo-badge demo-badge-red">Scrambles State</span>
          </div>
          <p className="demo-muted" style={{ margin: 0 }}>
            Uncontrolled inputs stay pinned to the row position instead of the item.
          </p>

          <div className="demo-stack">
            {items.map((item, index) => (
              <div key={index} className="demo-card-muted demo-between" style={{ padding: 10 }}>
                <div className="demo-row" style={{ flex: 1 }}>
                  <span className="demo-badge demo-badge-red">idx {index}</span>
                  <strong style={{ minWidth: 68 }}>{item.label}</strong>
                  <input
                    type="text"
                    className="demo-input"
                    style={{ flex: 1, minWidth: 100 }}
                    placeholder={`Note for ${item.label}`}
                  />
                </div>
                <button
                  type="button"
                  className="demo-btn demo-btn-sm"
                  onClick={() => handleDelete(item.id)}
                >
                  ✕
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Stable key={item.id} list */}
        <div className="demo-card demo-stack">
          <div className="demo-between">
            <h4 className="demo-title" style={{ margin: 0 }}>
              Good: <code>key={'{item.id}'}</code>
            </h4>
            <span className="demo-badge demo-badge-green">Preserves State</span>
          </div>
          <p className="demo-muted" style={{ margin: 0 }}>
            React tracks each DOM node by its unique ID, keeping notes glued to the right item.
          </p>

          <div className="demo-stack">
            {items.map((item) => (
              <div key={item.id} className="demo-card-muted demo-between" style={{ padding: 10 }}>
                <div className="demo-row" style={{ flex: 1 }}>
                  <span className="demo-badge demo-badge-green">{item.id}</span>
                  <strong style={{ minWidth: 68 }}>{item.label}</strong>
                  <input
                    type="text"
                    className="demo-input"
                    style={{ flex: 1, minWidth: 100 }}
                    placeholder={`Note for ${item.label}`}
                  />
                </div>
                <button
                  type="button"
                  className="demo-btn demo-btn-sm"
                  onClick={() => handleDelete(item.id)}
                >
                  ✕
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
