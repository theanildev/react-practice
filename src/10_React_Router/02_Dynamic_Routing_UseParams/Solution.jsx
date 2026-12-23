import React from 'react';
import { Link, MemoryRouter, Navigate, Route, Routes, useLocation, useParams } from 'react-router-dom';
import { COURSES } from './coursesData';

function CourseListPage() {
  return (
    <div className="demo-stack">
      <div className="demo-grid">
        {COURSES.map((course) => (
          <div key={course.id} className="demo-card-muted demo-stack" style={{ gap: 8 }}>
            <div className="demo-between">
              <span className="demo-badge">{course.level}</span>
              <span className="demo-muted">{course.duration}</span>
            </div>
            <h4 className="demo-title" style={{ margin: 0, fontSize: 16 }}>
              {course.title}
            </h4>
            <p className="demo-muted" style={{ margin: 0 }}>
              Instructor: {course.instructor}
            </p>
            <Link to={`/courses/${course.id}`} className="demo-btn demo-btn-primary demo-btn-sm">
              View Details
            </Link>
          </div>
        ))}
      </div>

      {/* Extra link to demonstrate the missing-ID fallback */}
      <div className="demo-row">
        <span className="demo-muted">Test invalid param:</span>
        <Link to="/courses/999" className="demo-btn demo-btn-sm">
          Open /courses/999
        </Link>
      </div>
    </div>
  );
}

function CourseDetailPage() {
  // Extract the dynamic ":id" parameter from the matched route
  const { id } = useParams();
  const course = COURSES.find((item) => item.id === id);

  if (!course) {
    return (
      <div className="demo-stack">
        <div className="demo-alert demo-alert-error">
          <strong>Course Not Found:</strong> No course matches ID <code>{id}</code>.
        </div>
        <div>
          <Link to="/courses" className="demo-btn demo-btn-sm">
            Back to Directory
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="demo-card-muted demo-stack">
      <div className="demo-between">
        <div className="demo-row">
          <span className="demo-badge demo-badge-green">{course.level}</span>
          <span className="demo-badge demo-badge-slate">id: {id}</span>
        </div>
        <Link to="/courses" className="demo-btn demo-btn-sm">
          Back to Courses
        </Link>
      </div>

      <div>
        <h4 className="demo-title">{course.title}</h4>
        <p className="demo-subtitle" style={{ marginBottom: 4 }}>
          {course.summary}
        </p>
        <p className="demo-muted" style={{ margin: 0 }}>
          Instructor: <strong>{course.instructor}</strong> · Duration: <strong>{course.duration}</strong>
        </p>
      </div>

      <div>
        <span className="demo-label">Modules</span>
        <div className="demo-row">
          {course.modules.map((mod) => (
            <span key={mod} className="demo-badge demo-badge-slate">
              {mod}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

function DirectoryShell() {
  const location = useLocation();

  return (
    <div className="demo-card demo-stack">
      <div className="demo-between">
        <div>
          <h3 className="demo-title">Course Directory</h3>
          <p className="demo-subtitle" style={{ marginBottom: 0 }}>
            Select any course to load its details via <code>useParams()</code>.
          </p>
        </div>
        <span className="demo-badge demo-badge-slate">URL: {location.pathname}</span>
      </div>

      <Routes>
        <Route path="/" element={<Navigate to="/courses" replace />} />
        <Route path="/courses" element={<CourseListPage />} />
        <Route path="/courses/:id" element={<CourseDetailPage />} />
      </Routes>
    </div>
  );
}

export default function Solution() {
  return (
    <MemoryRouter initialEntries={['/courses']}>
      <DirectoryShell />
    </MemoryRouter>
  );
}
