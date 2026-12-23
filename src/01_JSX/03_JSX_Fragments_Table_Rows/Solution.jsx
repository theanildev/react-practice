import React, { useState } from 'react';

const INVENTORY_GROUPS = [
  {
    id: 'produce',
    category: 'Produce',
    items: [
      { id: 'p1', name: 'Crisp Apples', qty: 24, price: 2.5 },
      { id: 'p2', name: 'Baby Spinach', qty: 10, price: 3.2 },
    ],
  },
  {
    id: 'bakery',
    category: 'Bakery',
    items: [
      { id: 'b1', name: 'Sourdough Loaf', qty: 8, price: 4.8 },
      { id: 'b2', name: 'Whole Wheat Bagels', qty: 15, price: 3.5 },
    ],
  },
  {
    id: 'dairy',
    category: 'Dairy',
    items: [
      { id: 'd1', name: 'Greek Yogurt', qty: 18, price: 4.1 },
      { id: 'd2', name: 'Cheddar Block', qty: 6, price: 5.4 },
    ],
  },
];

// Shorthand fragment <>...</> is ideal when no key attribute is needed
function TableHeaderCells() {
  return (
    <>
      <th>Item</th>
      <th>Quantity</th>
      <th>Unit Price</th>
      <th>Subtotal</th>
    </>
  );
}

export default function Solution() {
  const [showGroupHeaders, setShowGroupHeaders] = useState(true);
  const [selectedGroup, setSelectedGroup] = useState('all');

  const visibleGroups =
    selectedGroup === 'all'
      ? INVENTORY_GROUPS
      : INVENTORY_GROUPS.filter((g) => g.id === selectedGroup);

  const grandTotal = visibleGroups
    .flatMap((g) => g.items)
    .reduce((sum, item) => sum + item.qty * item.price, 0);

  return (
    <div className="demo-stack">
      <div className="demo-card">
        <div className="demo-between" style={{ marginBottom: 12 }}>
          <div>
            <h3 className="demo-title">Grouped Grocery Inventory</h3>
            <p className="demo-subtitle" style={{ marginBottom: 0 }}>
              Rendered with <code>&lt;&gt;...&lt;/&gt;</code> and keyed{' '}
              <code>&lt;React.Fragment key&gt;</code>
            </p>
          </div>

          <div className="demo-row">
            <select
              className="demo-select"
              value={selectedGroup}
              onChange={(e) => setSelectedGroup(e.target.value)}
            >
              <option value="all">All Categories</option>
              {INVENTORY_GROUPS.map((g) => (
                <option key={g.id} value={g.id}>
                  {g.category}
                </option>
              ))}
            </select>

            <button
              type="button"
              className="demo-btn demo-btn-sm"
              onClick={() => setShowGroupHeaders((prev) => !prev)}
            >
              {showGroupHeaders ? 'Hide' : 'Show'} Group Headers
            </button>
          </div>
        </div>

        <div className="demo-table-wrap">
          <table className="demo-table">
            <thead>
              <tr>
                <TableHeaderCells />
              </tr>
            </thead>
            <tbody>
              {visibleGroups.map((group) => (
                // Keyed React.Fragment groups the header row + item rows
                // without adding an invalid <div> inside <tbody>.
                <React.Fragment key={group.id}>
                  {showGroupHeaders && (
                    <tr style={{ backgroundColor: '#f8fafc' }}>
                      <td colSpan={4}>
                        <span className="demo-badge">{group.category}</span>{' '}
                        <span className="demo-muted">({group.items.length} items)</span>
                      </td>
                    </tr>
                  )}
                  {group.items.map((item) => (
                    <tr key={item.id}>
                      <td>{item.name}</td>
                      <td>{item.qty}</td>
                      <td>${item.price.toFixed(2)}</td>
                      <td>
                        <strong>${(item.qty * item.price).toFixed(2)}</strong>
                      </td>
                    </tr>
                  ))}
                </React.Fragment>
              ))}
            </tbody>
            <tfoot>
              <tr>
                <td colSpan={3}>
                  <strong>Grand Total</strong>
                </td>
                <td>
                  <strong>${grandTotal.toFixed(2)}</strong>
                </td>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>

      <div className="demo-grid">
        <div className="demo-alert demo-alert-error">
          <strong>Invalid Pattern:</strong> Wrapping <code>&lt;tr&gt;</code> rows inside a{' '}
          <code>&lt;div key=&#123;group.id&#125;&gt;</code> creates illegal HTML inside{' '}
          <code>&lt;tbody&gt;</code> and breaks table layout.
        </div>
        <div className="demo-alert demo-alert-success">
          <strong>Valid Pattern:</strong> <code>&lt;React.Fragment key=&#123;group.id&#125;&gt;</code>{' '}
          emits zero extra DOM elements while still giving React a stable key.
        </div>
      </div>
    </div>
  );
}
