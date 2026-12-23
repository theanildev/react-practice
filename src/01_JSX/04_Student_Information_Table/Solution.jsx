import React, { useState } from 'react';
import StudentRow from './StudentRow';

const STUDENTS = [
  { rollNo: 'S101', name: 'Ananya Verma', marks: { math: 94, science: 91, english: 88 } },
  { rollNo: 'S102', name: 'Rohan Mehta', marks: { math: 78, science: 84, english: 81 } },
  { rollNo: 'S103', name: 'Sneha Kulkarni', marks: { math: 65, science: 72, english: 69 } },
  { rollNo: 'S104', name: 'Kabir Joshi', marks: { math: 31, science: 54, english: 60 } },
  { rollNo: 'S105', name: 'Meera Iyer', marks: { math: 88, science: 95, english: 92 } },
];

function isStudentPassed(student) {
  const { math, science, english } = student.marks;
  const pct = ((math + science + english) / 300) * 100;
  return math >= 35 && science >= 35 && english >= 35 && pct >= 40;
}

export default function Solution() {
  const [filter, setFilter] = useState('all');

  const filteredStudents = STUDENTS.filter((student) => {
    if (filter === 'passed') return isStudentPassed(student);
    if (filter === 'failed') return !isStudentPassed(student);
    return true;
  });

  // Compute class averages across the currently visible students
  const count = filteredStudents.length;
  const avgMath = count
    ? filteredStudents.reduce((s, st) => s + st.marks.math, 0) / count
    : 0;
  const avgScience = count
    ? filteredStudents.reduce((s, st) => s + st.marks.science, 0) / count
    : 0;
  const avgEnglish = count
    ? filteredStudents.reduce((s, st) => s + st.marks.english, 0) / count
    : 0;
  const avgTotal = avgMath + avgScience + avgEnglish;
  const avgPct = (avgTotal / 300) * 100;
  const passCount = filteredStudents.filter(isStudentPassed).length;

  return (
    <div className="demo-stack">
      <div className="demo-card">
        <div className="demo-between" style={{ marginBottom: 14 }}>
          <div>
            <h3 className="demo-title">Student Information Table</h3>
            <p className="demo-subtitle" style={{ marginBottom: 0 }}>
              Pass rule: minimum 35 in each subject and 40% overall.
            </p>
          </div>

          <div className="demo-row">
            {['all', 'passed', 'failed'].map((option) => (
              <button
                key={option}
                type="button"
                className={`demo-pill-btn ${filter === option ? 'active' : ''}`}
                onClick={() => setFilter(option)}
              >
                {option.charAt(0).toUpperCase() + option.slice(1)}
              </button>
            ))}
          </div>
        </div>

        <div className="demo-table-wrap">
          <table className="demo-table">
            <thead>
              <tr>
                <th>Roll No</th>
                <th>Student Name</th>
                <th>Math</th>
                <th>Science</th>
                <th>English</th>
                <th>Total</th>
                <th>Percentage</th>
                <th>Grade</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {filteredStudents.map((student) => (
                <StudentRow key={student.rollNo} student={student} />
              ))}
            </tbody>
            <tfoot>
              <tr style={{ backgroundColor: '#f8fafc' }}>
                <td colSpan={2}>
                  <strong>Class Average ({count} students)</strong>
                </td>
                <td>
                  <strong>{avgMath.toFixed(1)}</strong>
                </td>
                <td>
                  <strong>{avgScience.toFixed(1)}</strong>
                </td>
                <td>
                  <strong>{avgEnglish.toFixed(1)}</strong>
                </td>
                <td>
                  <strong>{avgTotal.toFixed(1)}</strong> / 300
                </td>
                <td>
                  <strong>{avgPct.toFixed(1)}%</strong>
                </td>
                <td colSpan={2}>
                  <span className="demo-badge demo-badge-slate">
                    Passed: {passCount} / {count}
                  </span>
                </td>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>
    </div>
  );
}
