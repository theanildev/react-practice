import React, { useMemo, useState } from 'react';
import { EMPLOYEES } from './employeesData';

const STATUS_BADGE = {
  Active: 'demo-badge demo-badge-green',
  Remote: 'demo-badge',
  'On Leave': 'demo-badge demo-badge-amber',
};

export default function Solution() {
  const [pageSize, setPageSize] = useState(5);
  const [currentPage, setCurrentPage] = useState(1);

  const totalItems = EMPLOYEES.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));
  const safePage = Math.min(currentPage, totalPages);

  const { pageRows, startNumber, endNumber } = useMemo(() => {
    const startIndex = (safePage - 1) * pageSize;
    const endIndex = startIndex + pageSize;
    const rows = EMPLOYEES.slice(startIndex, endIndex);
    return {
      pageRows: rows,
      startNumber: totalItems === 0 ? 0 : startIndex + 1,
      endNumber: Math.min(endIndex, totalItems),
    };
  }, [safePage, pageSize, totalItems]);

  const handlePageSizeChange = (e) => {
    setPageSize(Number(e.target.value));
    setCurrentPage(1); // Reset to page 1 so user never lands out of bounds
  };

  const pageNumbers = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <div className="demo-card demo-stack">
      <div className="demo-between">
        <div>
          <h3 className="demo-title">Paginated Data Table</h3>
          <p className="demo-subtitle">
            Client-side slicing over {totalItems} employee records with dynamic page bounds.
          </p>
        </div>

        <label className="demo-row">
          <span className="demo-muted">Rows per page:</span>
          <select
            className="demo-select"
            value={pageSize}
            onChange={handlePageSizeChange}
          >
            <option value={5}>5</option>
            <option value={10}>10</option>
            <option value={15}>15</option>
          </select>
        </label>
      </div>

      <div className="demo-table-wrap">
        <table className="demo-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Department</th>
              <th>Level</th>
              <th>Status</th>
              <th>Salary</th>
            </tr>
          </thead>
          <tbody>
            {pageRows.map((emp) => (
              <tr key={emp.id}>
                <td className="demo-muted">{emp.id}</td>
                <td style={{ fontWeight: 600 }}>{emp.name}</td>
                <td>{emp.department}</td>
                <td>{emp.level}</td>
                <td>
                  <span className={STATUS_BADGE[emp.status] || 'demo-badge demo-badge-slate'}>
                    {emp.status}
                  </span>
                </td>
                <td>${emp.salary.toLocaleString('en-US')}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination Footer */}
      <div className="demo-between">
        <span className="demo-muted">
          Showing <strong>{startNumber}–{endNumber}</strong> of <strong>{totalItems}</strong> records
          (Page {safePage} of {totalPages})
        </span>

        <div className="demo-row">
          <button
            type="button"
            className="demo-btn demo-btn-sm"
            disabled={safePage === 1}
            onClick={() => setCurrentPage(1)}
          >
            « First
          </button>
          <button
            type="button"
            className="demo-btn demo-btn-sm"
            disabled={safePage === 1}
            onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
          >
            ‹ Prev
          </button>

          {pageNumbers.map((num) => (
            <button
              key={num}
              type="button"
              className={`demo-pill-btn ${safePage === num ? 'active' : ''}`}
              onClick={() => setCurrentPage(num)}
            >
              {num}
            </button>
          ))}

          <button
            type="button"
            className="demo-btn demo-btn-sm"
            disabled={safePage === totalPages}
            onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
          >
            Next ›
          </button>
          <button
            type="button"
            className="demo-btn demo-btn-sm"
            disabled={safePage === totalPages}
            onClick={() => setCurrentPage(totalPages)}
          >
            Last »
          </button>
        </div>
      </div>
    </div>
  );
}
