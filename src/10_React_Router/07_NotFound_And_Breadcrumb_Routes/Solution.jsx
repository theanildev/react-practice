import React from 'react';
import { Link, MemoryRouter, Route, Routes, useLocation } from 'react-router-dom';
import Breadcrumbs from './Breadcrumbs';

function DocCard({ title, description, links = [] }) {
  return (
    <div className="demo-card-muted demo-stack">
      <h4 className="demo-title" style={{ margin: 0 }}>
        {title}
      </h4>
      <p className="demo-subtitle" style={{ marginBottom: 0 }}>
        {description}
      </p>
      {links.length > 0 && (
        <div className="demo-row">
          {links.map((item) => (
            <Link key={item.to} to={item.to} className="demo-btn demo-btn-sm">
              {item.label}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

function NotFoundPage() {
  const { pathname } = useLocation();

  return (
    <div className="demo-stack">
      <div className="demo-alert demo-alert-error">
        <strong>404 — Page Not Found:</strong> No documentation route matches <code>{pathname}</code>.
      </div>
      <div className="demo-row">
        <Link to="/" className="demo-btn demo-btn-primary demo-btn-sm">
          Go Home
        </Link>
        <Link to="/docs" className="demo-btn demo-btn-sm">
          Browse Docs
        </Link>
      </div>
    </div>
  );
}

function DocsShell() {
  const { pathname } = useLocation();

  return (
    <div className="demo-card demo-stack">
      <div className="demo-between">
        <div>
          <h3 className="demo-title">Docs Hierarchy &amp; 404 Catch-All</h3>
          <p className="demo-subtitle" style={{ marginBottom: 0 }}>
            Breadcrumbs are derived automatically from <code>useLocation().pathname</code>.
          </p>
        </div>
        <span className="demo-badge demo-badge-slate">{pathname}</span>
      </div>

      {/* Dynamic breadcrumb bar */}
      <div className="demo-card-muted" style={{ padding: '10px 14px' }}>
        <Breadcrumbs />
      </div>

      {/* Quick route jump buttons */}
      <div className="demo-row">
        <Link to="/" className="demo-pill-btn">
          /
        </Link>
        <Link to="/docs" className="demo-pill-btn">
          /docs
        </Link>
        <Link to="/docs/react" className="demo-pill-btn">
          /docs/react
        </Link>
        <Link to="/docs/react/hooks" className="demo-pill-btn">
          /docs/react/hooks
        </Link>
        <Link to="/docs/react/router" className="demo-pill-btn">
          /docs/react/router
        </Link>
        <Link to="/docs/redux" className="demo-pill-btn">
          /docs/redux
        </Link>
        <Link to="/docs/unknown/page" className="demo-pill-btn">
          Test 404
        </Link>
      </div>

      <Routes>
        <Route
          path="/"
          element={
            <DocCard
              title="Home"
              description="Welcome to the nested documentation hub. Pick a section to inspect dynamic breadcrumbs."
              links={[{ to: '/docs', label: 'Open Documentation' }]}
            />
          }
        />
        <Route
          path="/docs"
          element={
            <DocCard
              title="Documentation Index"
              description="Choose a topic guide below."
              links={[
                { to: '/docs/react', label: 'React Guides' },
                { to: '/docs/redux', label: 'Redux Toolkit Guide' },
              ]}
            />
          }
        />
        <Route
          path="/docs/react"
          element={
            <DocCard
              title="React Guides"
              description="Deep dives into core React primitives and ecosystem libraries."
              links={[
                { to: '/docs/react/hooks', label: 'Hooks' },
                { to: '/docs/react/router', label: 'Router' },
              ]}
            />
          }
        />
        <Route
          path="/docs/react/hooks"
          element={
            <DocCard
              title="React Hooks"
              description="Learn useState, useEffect, useContext, useReducer, and custom hook patterns."
              links={[{ to: '/docs/react/router', label: 'Next: Router' }]}
            />
          }
        />
        <Route
          path="/docs/react/router"
          element={
            <DocCard
              title="React Router"
              description="Declarative routing, nested outlets, dynamic parameters, and catch-all 404 routes."
              links={[{ to: '/docs/redux', label: 'Next: Redux Toolkit' }]}
            />
          }
        />
        <Route
          path="/docs/redux"
          element={
            <DocCard
              title="Redux Toolkit"
              description="Slices, async thunks, memoized selectors, and custom middleware for scalable state."
              links={[{ to: '/docs/missing-topic', label: 'Trigger 404 Route' }]}
            />
          }
        />
        {/* Catch-all route handles any unrecognized URL */}
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </div>
  );
}

export default function Solution() {
  return (
    <MemoryRouter initialEntries={['/docs/react/hooks']}>
      <DocsShell />
    </MemoryRouter>
  );
}
