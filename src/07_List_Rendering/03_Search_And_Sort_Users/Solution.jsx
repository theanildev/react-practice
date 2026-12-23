import React, { useMemo, useState } from 'react';

const USERS = [
  { id: 1, name: 'Aarav Patel', role: 'Frontend Engineer', city: 'Austin', age: 27, score: 92 },
  { id: 2, name: 'Chloe Bennett', role: 'UI Designer', city: 'Seattle', age: 31, score: 88 },
  { id: 3, name: 'Daniel Kim', role: 'Backend Engineer', city: 'Boston', age: 25, score: 95 },
  { id: 4, name: 'Elena Rostova', role: 'QA Lead', city: 'Denver', age: 34, score: 84 },
  { id: 5, name: 'Liam O’Connor', role: 'Full Stack Dev', city: 'Chicago', age: 29, score: 91 },
  { id: 6, name: 'Maya Lin', role: 'Product Manager', city: 'Portland', age: 32, score: 97 },
  { id: 7, name: 'Noah Garcia', role: 'DevOps Engineer', city: 'Miami', age: 28, score: 79 },
  { id: 8, name: 'Sophia Nguyen', role: 'Data Analyst', city: 'San Jose', age: 24, score: 90 },
];

export default function Solution() {
  const [query, setQuery] = useState('');
  const [sortBy, setSortBy] = useState('name');
  const [sortDir, setSortDir] = useState('asc');

  const handleSort = (field) => {
    if (sortBy === field) {
      setSortDir((prev) => (prev === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortBy(field);
      setSortDir(field === 'name' ? 'asc' : 'desc');
    }
  };

  const processedUsers = useMemo(() => {
    const normalized = query.trim().toLowerCase();

    const filtered = normalized
      ? USERS.filter(
          (user) =>
            user.name.toLowerCase().includes(normalized) ||
            user.role.toLowerCase().includes(normalized) ||
            user.city.toLowerCase().includes(normalized)
        )
      : USERS;

    // Copy before sorting so the original USERS array is never mutated
    return [...filtered].sort((a, b) => {
      let comparison = 0;
      if (sortBy === 'name') {
        comparison = a.name.localeCompare(b.name);
      } else {
        comparison = a[sortBy] - b[sortBy];
      }
      return sortDir === 'asc' ? comparison : -comparison;
    });
  }, [query, sortBy, sortDir]);

  const sortIndicator = (field) => {
    if (sortBy !== field) return ' ↕';
    return sortDir === 'asc' ? ' ↑' : ' ↓';
  };

  return (
    <div className="demo-card demo-stack">
      <div className="demo-between">
        <div>
          <h3 className="demo-title">User Directory</h3>
          <p className="demo-subtitle">
            Live search and immutable sorting by Name, Age, or Score.
          </p>
        </div>
        <span className="demo-badge">
          Showing {processedUsers.length} of {USERS.length}
        </span>
      </div>

      <div className="demo-row">
        <input
          type="text"
          className="demo-input"
          style={{ flex: 1, minWidth: 200 }}
          placeholder="Search by name, role, or city..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />

        <select
          className="demo-select"
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          aria-label="Sort field"
        >
          <option value="name">Sort: Name</option>
          <option value="age">Sort: Age</option>
          <option value="score">Sort: Score</option>
        </select>

        <button
          type="button"
          className="demo-btn"
          onClick={() => setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'))}
        >
          {sortDir === 'asc' ? 'Ascending ↑' : 'Descending ↓'}
        </button>

        {query && (
          <button type="button" className="demo-btn demo-btn-sm" onClick={() => setQuery('')}>
            Clear
          </button>
        )}
      </div>

      {processedUsers.length === 0 ? (
        <div className="demo-alert demo-alert-warning">
          No users match <strong>"{query}"</strong>. Try another search term.
        </div>
      ) : (
        <div className="demo-table-wrap">
          <table className="demo-table">
            <thead>
              <tr>
                <th>
                  <button
                    type="button"
                    className="demo-btn demo-btn-sm"
                    onClick={() => handleSort('name')}
                  >
                    Name{sortIndicator('name')}
                  </button>
                </th>
                <th>Role</th>
                <th>City</th>
                <th>
                  <button
                    type="button"
                    className="demo-btn demo-btn-sm"
                    onClick={() => handleSort('age')}
                  >
                    Age{sortIndicator('age')}
                  </button>
                </th>
                <th>
                  <button
                    type="button"
                    className="demo-btn demo-btn-sm"
                    onClick={() => handleSort('score')}
                  >
                    Score{sortIndicator('score')}
                  </button>
                </th>
              </tr>
            </thead>
            <tbody>
              {processedUsers.map((user) => (
                <tr key={user.id}>
                  <td style={{ fontWeight: 600 }}>{user.name}</td>
                  <td>{user.role}</td>
                  <td className="demo-muted">{user.city}</td>
                  <td>{user.age}</td>
                  <td>
                    <span
                      className={`demo-badge ${
                        user.score >= 90
                          ? 'demo-badge-green'
                          : user.score >= 82
                          ? 'demo-badge-amber'
                          : 'demo-badge-red'
                      }`}
                    >
                      {user.score}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
