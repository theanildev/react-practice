import React, { useState, useMemo } from 'react';

const EMPLOYEES = [
  { id: 1, name: 'Aarav', department: 'Engineering', salary: 115000, active: true },
  { id: 2, name: 'Maya', department: 'Design', salary: 96000, active: true },
  { id: 3, name: 'Liam', department: 'Engineering', salary: 128000, active: true },
  { id: 4, name: 'Sofia', department: 'Marketing', salary: 84000, active: false },
  { id: 5, name: 'Noah', department: 'Product', salary: 108000, active: true },
];

const OPERATIONS = [
  {
    id: 'map',
    label: 'map()',
    desc: 'Transforms every item into a new shape without changing array length.',
    code: 'employees.map((e) => `${e.name} — ${e.department}`)',
    run: (data) => data.map((e) => `${e.name} — ${e.department}`),
  },
  {
    id: 'filter',
    label: 'filter()',
    desc: 'Returns a new array containing only items matching the predicate.',
    code: "employees.filter((e) => e.active && e.department === 'Engineering')",
    run: (data) => data.filter((e) => e.active && e.department === 'Engineering'),
  },
  {
    id: 'reduce',
    label: 'reduce()',
    desc: 'Folds all items into a single summary value (total payroll & count by dept).',
    code: 'employees.reduce((sum, e) => sum + e.salary, 0)',
    run: (data) => ({
      totalPayroll: data.reduce((sum, e) => sum + e.salary, 0),
      averageSalary: Math.round(data.reduce((sum, e) => sum + e.salary, 0) / data.length),
      byDepartment: data.reduce((acc, e) => {
        acc[e.department] = (acc[e.department] || 0) + 1;
        return acc;
      }, {}),
    }),
  },
  {
    id: 'find',
    label: 'find()',
    desc: 'Returns the FIRST element that satisfies the condition (or undefined).',
    code: 'employees.find((e) => e.salary > 110000)',
    run: (data) => data.find((e) => e.salary > 110000),
  },
  {
    id: 'some',
    label: 'some()',
    desc: 'Returns true if AT LEAST ONE element passes the test.',
    code: 'employees.some((e) => !e.active)',
    run: (data) => ({ hasInactiveEmployee: data.some((e) => !e.active) }),
  },
  {
    id: 'every',
    label: 'every()',
    desc: 'Returns true only if ALL elements pass the test.',
    code: 'employees.every((e) => e.salary >= 80000)',
    run: (data) => ({ allEarnAtLeast80k: data.every((e) => e.salary >= 80000) }),
  },
  {
    id: 'sort',
    label: 'sort() [immutable]',
    desc: 'Spreads a shallow copy before sorting so the original array stays untouched.',
    code: '[...employees].sort((a, b) => b.salary - a.salary)',
    run: (data) => [...data].sort((a, b) => b.salary - a.salary),
  },
];

export default function Solution() {
  const [activeId, setActiveId] = useState('map');

  const activeOp = useMemo(
    () => OPERATIONS.find((op) => op.id === activeId) || OPERATIONS[0],
    [activeId]
  );

  const output = useMemo(() => activeOp.run(EMPLOYEES), [activeOp]);

  return (
    <div className="demo-stack">
      <div className="demo-card">
        <h3 className="demo-title">Array Methods Explorer</h3>
        <p className="demo-subtitle">
          Select any method to run it on the employee array and compare input vs output JSON.
        </p>

        <div className="demo-row">
          {OPERATIONS.map((op) => (
            <button
              key={op.id}
              className={`demo-pill-btn ${activeId === op.id ? 'active' : ''}`}
              onClick={() => setActiveId(op.id)}
            >
              {op.label}
            </button>
          ))}
        </div>

        <div className="demo-alert demo-alert-info" style={{ marginTop: 14 }}>
          <div><strong>{activeOp.label}:</strong> {activeOp.desc}</div>
          <code style={{ display: 'block', marginTop: 6 }}>{activeOp.code}</code>
        </div>
      </div>

      <div className="demo-grid">
        <div className="demo-card">
          <div className="demo-between" style={{ marginBottom: 8 }}>
            <strong>Input Array (Unchanged)</strong>
            <span className="demo-badge demo-badge-slate">{EMPLOYEES.length} items</span>
          </div>
          <pre className="demo-pre" style={{ maxHeight: 340 }}>
            {JSON.stringify(EMPLOYEES, null, 2)}
          </pre>
        </div>

        <div className="demo-card">
          <div className="demo-between" style={{ marginBottom: 8 }}>
            <strong>Output Result</strong>
            <span className="demo-badge demo-badge-green">
              {Array.isArray(output) ? `Array (${output.length})` : typeof output}
            </span>
          </div>
          <pre className="demo-pre" style={{ maxHeight: 340 }}>
            {JSON.stringify(output, null, 2)}
          </pre>
        </div>
      </div>
    </div>
  );
}
