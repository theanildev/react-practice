import React from 'react';
import { MemoryRouter, Route, Routes, useLocation, useSearchParams } from 'react-router-dom';
import { JOBS } from './jobsData';

const DEPARTMENTS = ['All', 'Engineering', 'Design', 'Marketing'];

function JobBoard() {
  const [searchParams, setSearchParams] = useSearchParams();
  const location = useLocation();

  // Read filter values straight from the URL query string
  const query = searchParams.get('q') || '';
  const dept = searchParams.get('dept') || 'All';
  const remoteOnly = searchParams.get('remote') === 'true';

  // Helper updates one query key while omitting default/empty values
  const updateParam = (key, value, defaultValue = '') => {
    const next = new URLSearchParams(searchParams);
    if (!value || value === defaultValue) {
      next.delete(key);
    } else {
      next.set(key, String(value));
    }
    setSearchParams(next, { replace: true });
  };

  const resetFilters = () => setSearchParams({}, { replace: true });

  const filteredJobs = JOBS.filter((job) => {
    const matchesQuery = job.title.toLowerCase().includes(query.trim().toLowerCase());
    const matchesDept = dept === 'All' || job.dept === dept;
    const matchesRemote = !remoteOnly || job.remote;
    return matchesQuery && matchesDept && matchesRemote;
  });

  const simulatedUrl = `${location.pathname}${location.search}`;

  return (
    <div className="demo-card demo-stack">
      <div>
        <h3 className="demo-title">Job Board Filter Sync</h3>
        <p className="demo-subtitle" style={{ marginBottom: 0 }}>
          Every filter updates the simulated URL via <code>useSearchParams()</code>.
        </p>
      </div>

      {/* Simulated browser URL bar */}
      <div className="demo-pre" aria-label="Simulated URL bar">
        {simulatedUrl}
      </div>

      {/* Filter controls */}
      <div className="demo-row">
        <input
          className="demo-input"
          type="text"
          placeholder="Search job title..."
          value={query}
          onChange={(e) => updateParam('q', e.target.value, '')}
          style={{ flex: '1 1 180px' }}
        />

        <select
          className="demo-select"
          value={dept}
          onChange={(e) => updateParam('dept', e.target.value, 'All')}
          aria-label="Filter by department"
        >
          {DEPARTMENTS.map((d) => (
            <option key={d} value={d}>
              {d === 'All' ? 'All Departments' : d}
            </option>
          ))}
        </select>

        <label className="demo-row" style={{ gap: 6, cursor: 'pointer' }}>
          <input
            type="checkbox"
            checked={remoteOnly}
            onChange={(e) => updateParam('remote', e.target.checked ? 'true' : '', '')}
          />
          <span style={{ fontSize: 13 }}>Remote only</span>
        </label>

        <button type="button" className="demo-btn demo-btn-sm" onClick={resetFilters}>
          Reset Filters
        </button>
      </div>

      {/* Results summary */}
      <div className="demo-between">
        <span className="demo-muted">
          Showing <strong>{filteredJobs.length}</strong> of {JOBS.length} roles
        </span>
        {location.search && <span className="demo-badge demo-badge-green">Params Active</span>}
      </div>

      {filteredJobs.length === 0 ? (
        <div className="demo-alert demo-alert-warning">No jobs match the active query parameters.</div>
      ) : (
        <div className="demo-table-wrap">
          <table className="demo-table">
            <thead>
              <tr>
                <th>Role</th>
                <th>Department</th>
                <th>Location</th>
                <th>Level</th>
              </tr>
            </thead>
            <tbody>
              {filteredJobs.map((job) => (
                <tr key={job.id}>
                  <td>
                    <strong>{job.title}</strong>
                  </td>
                  <td>{job.dept}</td>
                  <td>
                    <span className={`demo-badge ${job.remote ? 'demo-badge-green' : 'demo-badge-slate'}`}>
                      {job.location}
                    </span>
                  </td>
                  <td>{job.level}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default function Solution() {
  return (
    <MemoryRouter initialEntries={['/jobs']}>
      <Routes>
        <Route path="/jobs" element={<JobBoard />} />
      </Routes>
    </MemoryRouter>
  );
}
