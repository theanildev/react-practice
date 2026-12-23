import React from 'react';

function getGradeInfo(percentage, passed) {
  if (!passed) return { grade: 'F', badgeClass: 'demo-badge demo-badge-red' };
  if (percentage >= 90) return { grade: 'A+', badgeClass: 'demo-badge demo-badge-green' };
  if (percentage >= 80) return { grade: 'A', badgeClass: 'demo-badge demo-badge-green' };
  if (percentage >= 65) return { grade: 'B', badgeClass: 'demo-badge' };
  return { grade: 'C', badgeClass: 'demo-badge demo-badge-amber' };
}

export default function StudentRow({ student }) {
  const { rollNo, name, marks } = student;
  const total = marks.math + marks.science + marks.english;
  const percentage = (total / 300) * 100;
  const passed =
    marks.math >= 35 && marks.science >= 35 && marks.english >= 35 && percentage >= 40;
  const { grade, badgeClass } = getGradeInfo(percentage, passed);

  return (
    <tr>
      <td>
        <strong>{rollNo}</strong>
      </td>
      <td>{name}</td>
      <td>{marks.math}</td>
      <td>{marks.science}</td>
      <td>{marks.english}</td>
      <td>
        <strong>{total}</strong> / 300
      </td>
      <td>{percentage.toFixed(1)}%</td>
      <td>
        <span className={badgeClass}>{grade}</span>
      </td>
      <td>
        <span
          className={`demo-badge ${passed ? 'demo-badge-green' : 'demo-badge-red'}`}
        >
          {passed ? 'Pass' : 'Fail'}
        </span>
      </td>
    </tr>
  );
}
