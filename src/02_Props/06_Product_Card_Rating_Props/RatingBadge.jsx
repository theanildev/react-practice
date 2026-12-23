import React from 'react';

export default function RatingBadge({ score, count }) {
  const badgeClass =
    score >= 4.5
      ? 'demo-badge demo-badge-green'
      : score >= 3.5
      ? 'demo-badge demo-badge-amber'
      : 'demo-badge demo-badge-red';

  return (
    <span className={badgeClass} title={`Rated ${score} out of 5`}>
      ★ {score.toFixed(1)} ({count})
    </span>
  );
}
