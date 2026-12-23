import React, { useMemo } from 'react';
import { Provider, useDispatch, useSelector } from 'react-redux';
import { toggleRole } from './authSlice';
import { setCategory, setLowStockOnly, setSearch, setThreshold } from './filtersSlice';
import { restockItem } from './inventorySlice';
import { makeInventorySelectors, selectAuth, selectFilters } from './selectors';
import { createMultiSliceStore } from './store';

const CATEGORIES = ['All', 'Components', 'Accessories', 'Workspace'];

function InventoryConsole({ selectors }) {
  const dispatch = useDispatch();
  const auth = useSelector(selectAuth);
  const filters = useSelector(selectFilters);
  const filteredItems = useSelector(selectors.selectFilteredInventory);
  const stats = useSelector(selectors.selectInventoryStats);

  const isManager = auth.role === 'Manager';

  return (
    <div className="demo-card demo-stack">
      <div className="demo-between">
        <div>
          <h3 className="demo-title">Multi-Slice Memoized Selectors</h3>
          <p className="demo-subtitle" style={{ marginBottom: 0 }}>
            Combines <code>auth</code>, <code>filters</code>, and <code>inventory</code> slices via{' '}
            <code>createSelector</code>.
          </p>
        </div>
        <div className="demo-row">
          <span className="demo-badge demo-badge-slate">
            {auth.userName} ({auth.role})
          </span>
          <button type="button" className="demo-btn demo-btn-sm" onClick={() => dispatch(toggleRole())}>
            Switch to {isManager ? 'Viewer' : 'Manager'}
          </button>
        </div>
      </div>

      {/* Memoized summary stats */}
      <div className="demo-grid">
        <div className="demo-card-muted">
          <div className="demo-muted">Matching SKUs</div>
          <div style={{ fontSize: 22, fontWeight: 700 }}>{stats.skuCount}</div>
        </div>
        <div className="demo-card-muted">
          <div className="demo-muted">Low-Stock SKUs (≤ {filters.threshold})</div>
          <div style={{ fontSize: 22, fontWeight: 700, color: stats.lowStockCount > 0 ? '#dc2626' : '#059669' }}>
            {stats.lowStockCount}
          </div>
        </div>
        <div className="demo-card-muted">
          <div className="demo-muted">Total Value</div>
          <div style={{ fontSize: 22, fontWeight: 700 }}>${stats.totalValue}</div>
        </div>
        <div className="demo-card-muted">
          <div className="demo-muted">Selector Recomputes</div>
          <div style={{ fontSize: 22, fontWeight: 700, color: '#4f46e5' }}>{stats.computeCount}</div>
        </div>
      </div>

      <div className="demo-alert demo-alert-info">
        Try clicking <strong>Switch to {isManager ? 'Viewer' : 'Manager'}</strong>: the{' '}
        <strong>Selector Recomputes</strong> counter stays frozen because <code>auth</code> is not an input to{' '}
        <code>selectInventoryStats</code>!
      </div>

      {/* Filter Controls */}
      <div className="demo-row">
        <input
          className="demo-input"
          placeholder="Search SKU or name..."
          value={filters.search}
          onChange={(e) => dispatch(setSearch(e.target.value))}
          style={{ flex: '1 1 180px' }}
        />
        <select
          className="demo-select"
          value={filters.category}
          onChange={(e) => dispatch(setCategory(e.target.value))}
        >
          {CATEGORIES.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
        <label className="demo-row" style={{ gap: 6 }}>
          <span className="demo-muted">Threshold:</span>
          <input
            type="number"
            min="1"
            max="50"
            className="demo-input"
            style={{ width: 68 }}
            value={filters.threshold}
            onChange={(e) => dispatch(setThreshold(e.target.value))}
          />
        </label>
        <label className="demo-row" style={{ gap: 6, cursor: 'pointer' }}>
          <input
            type="checkbox"
            checked={filters.lowStockOnly}
            onChange={(e) => dispatch(setLowStockOnly(e.target.checked))}
          />
          <span style={{ fontSize: 13 }}>Low stock only</span>
        </label>
      </div>

      {/* Inventory Table */}
      <div className="demo-table-wrap">
        <table className="demo-table">
          <thead>
            <tr>
              <th>SKU</th>
              <th>Item</th>
              <th>Category</th>
              <th>Stock</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {filteredItems.map((item) => {
              const isLow = item.stock <= filters.threshold;
              return (
                <tr key={item.id}>
                  <td>
                    <code>{item.id}</code>
                  </td>
                  <td>
                    <strong>{item.name}</strong>
                  </td>
                  <td>{item.category}</td>
                  <td>
                    <span className={`demo-badge ${isLow ? 'demo-badge-red' : 'demo-badge-green'}`}>
                      {item.stock} units
                    </span>
                  </td>
                  <td>
                    {isManager ? (
                      <button
                        type="button"
                        className="demo-btn demo-btn-success demo-btn-sm"
                        onClick={() => dispatch(restockItem({ id: item.id, amount: 10 }))}
                      >
                        +10 Restock
                      </button>
                    ) : (
                      <span className="demo-muted">View only</span>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default function Solution() {
  const store = useMemo(() => createMultiSliceStore(), []);
  const selectors = useMemo(() => makeInventorySelectors(), []);

  return (
    <Provider store={store}>
      <InventoryConsole selectors={selectors} />
    </Provider>
  );
}
