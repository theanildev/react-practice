import React, { useState } from 'react';

// Helper function to return a greeting based on the current hour
function getTimeGreeting(hour) {
  if (hour < 12) return 'Good Morning';
  if (hour < 17) return 'Good Afternoon';
  return 'Good Evening';
}

export default function Solution() {
  const [name, setName] = useState('Aarav Sharma');
  const [completed, setCompleted] = useState(7);

  const totalLessons = 12;
  const minutesPerLesson = 25;

  // Derived values computed with plain JavaScript before rendering JSX
  const now = new Date();
  const formattedDate = now.toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
  const formattedTime = now.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
  });

  const greeting = `${getTimeGreeting(now.getHours())}, ${name.trim() || 'Learner'}!`;
  const remaining = totalLessons - completed;
  const percent = Math.round((completed / totalLessons) * 100);
  const studyMinutesLeft = remaining * minutesPerLesson;

  return (
    <div className="demo-stack">
      <div className="demo-card">
        <div className="demo-between">
          <div>
            <h3 className="demo-title">{greeting}</h3>
            <p className="demo-subtitle">
              {`Welcome back to React Practice — today is ${formattedDate}.`}
            </p>
          </div>
          <span className="demo-badge">{formattedTime}</span>
        </div>

        <div className="demo-grid">
          <div className="demo-card-muted">
            <span className="demo-muted">Progress Expression</span>
            <h4 className="demo-title">
              {completed} / {totalLessons} ({percent}%)
            </h4>
            <span className="demo-muted">
              {remaining === 0 ? 'All lessons finished!' : `${remaining} lessons left`}
            </span>
          </div>

          <div className="demo-card-muted">
            <span className="demo-muted">Estimated Time Remaining</span>
            <h4 className="demo-title">
              {studyMinutesLeft} min ({(studyMinutesLeft / 60).toFixed(1)} hrs)
            </h4>
            <span className="demo-muted">
              {`${minutesPerLesson} mins × ${remaining} remaining`}
            </span>
          </div>

          <div className="demo-card-muted">
            <span className="demo-muted">String &amp; Array Expression</span>
            <h4 className="demo-title">{(name.trim() || 'Learner').toUpperCase()}</h4>
            <span className="demo-muted">
              {`Characters: ${(name.trim() || 'Learner').length} · Words: ${
                (name.trim() || 'Learner').split(/\s+/).length
              }`}
            </span>
          </div>
        </div>
      </div>

      {/* Controls to test dynamic expressions live */}
      <div className="demo-card-muted">
        <h4 className="demo-title">Customize Expressions</h4>
        <div className="demo-row">
          <div>
            <label className="demo-label" htmlFor="jsx-name-input">
              Learner Name
            </label>
            <input
              id="jsx-name-input"
              className="demo-input"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your name"
            />
          </div>

          <div>
            <label className="demo-label" htmlFor="jsx-lessons-range">
              Completed Lessons: {completed} / {totalLessons}
            </label>
            <input
              id="jsx-lessons-range"
              type="range"
              min={0}
              max={totalLessons}
              value={completed}
              onChange={(e) => setCompleted(Number(e.target.value))}
            />
          </div>
        </div>
      </div>

      <div className="demo-alert demo-alert-info">
        <strong>Template literal output:</strong>{' '}
        {`"Hi ${name.trim() || 'Learner'}, you have completed ${percent}% of the JSX module (${completed * minutesPerLesson} minutes invested so far)."`}
      </div>
    </div>
  );
}
