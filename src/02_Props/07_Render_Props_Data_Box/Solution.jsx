import React from 'react';
import ToggleProvider from './ToggleProvider';
import DataFilterBox from './DataFilterBox';

const RESOURCES = [
  { id: 1, title: 'JSX Expressions Guide', category: 'JSX', level: 'Beginner' },
  { id: 2, title: 'Passing Callback Props', category: 'Props', level: 'Intermediate' },
  { id: 3, title: 'Render Props Pattern', category: 'Props', level: 'Advanced' },
  { id: 4, title: 'useState Functional Updates', category: 'Hooks', level: 'Intermediate' },
  { id: 5, title: 'Immutable History Stacks', category: 'Hooks', level: 'Advanced' },
];

export default function Solution() {
  return (
    <div className="demo-stack">
      {/* Demo 1: ToggleProvider using render prop */}
      <ToggleProvider initialOpen={true}>
        {({ isOpen, toggle }) => (
          <div className="demo-card-muted demo-stack">
            <div className="demo-between">
              <strong>
                <code>ToggleProvider</code> (Render Prop State: {isOpen ? 'Open' : 'Closed'})
              </strong>
              <button type="button" className="demo-btn demo-btn-sm" onClick={toggle}>
                {isOpen ? 'Hide Explanation' : 'Show Explanation'}
              </button>
            </div>
            {isOpen && (
              <p className="demo-muted" style={{ margin: 0 }}>
                Both boxes below reuse <code>DataFilterBox</code> for search &amp; category
                logic, yet render completely different JSX layouts via{' '}
                <code>children(state)</code>.
              </p>
            )}
          </div>
        )}
      </ToggleProvider>

      {/* Demo 2: Table View rendered from DataFilterBox */}
      <DataFilterBox items={RESOURCES}>
        {({ query, setQuery, category, setCategory, categories, filteredItems, totalCount, reset }) => (
          <div className="demo-card demo-stack">
            <div className="demo-between">
              <h3 className="demo-title" style={{ marginBottom: 0 }}>
                Layout A: Table View ({filteredItems.length}/{totalCount})
              </h3>
              <div className="demo-row">
                <input
                  className="demo-input"
                  placeholder="Search topics..."
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                />
                <select
                  className="demo-select"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                >
                  {categories.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
                <button type="button" className="demo-btn demo-btn-sm" onClick={reset}>
                  Reset
                </button>
              </div>
            </div>

            <div className="demo-table-wrap">
              <table className="demo-table">
                <thead>
                  <tr>
                    <th>Title</th>
                    <th>Category</th>
                    <th>Level</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredItems.map((item) => (
                    <tr key={item.id}>
                      <td>{item.title}</td>
                      <td>
                        <span className="demo-badge">{item.category}</span>
                      </td>
                      <td>{item.level}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </DataFilterBox>

      {/* Demo 3: Compact Pill Card View reusing the exact same DataFilterBox */}
      <DataFilterBox items={RESOURCES}>
        {({ category, setCategory, categories, filteredItems }) => (
          <div className="demo-card demo-stack">
            <div className="demo-between">
              <h3 className="demo-title" style={{ marginBottom: 0 }}>
                Layout B: Compact Pill Cards
              </h3>
              <div className="demo-row">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    className={`demo-pill-btn ${category === cat ? 'active' : ''}`}
                    onClick={() => setCategory(cat)}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>
            <div className="demo-row">
              {filteredItems.map((item) => (
                <span key={item.id} className="demo-badge demo-badge-green">
                  {item.title}
                </span>
              ))}
            </div>
          </div>
        )}
      </DataFilterBox>
    </div>
  );
}
