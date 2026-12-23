import React from 'react';
import { MemoryRouter, NavLink, Route, Routes, useLocation } from 'react-router-dom';

// Simple page components rendered for each route
function HomePage() {
  return (
    <div className="demo-card-muted">
      <h4 className="demo-title">Welcome Home</h4>
      <p className="demo-subtitle">
        This mini site switches views instantaneously without reloading the page or changing the host URL.
      </p>
      <div className="demo-row">
        <span className="demo-badge demo-badge-green">Fast SPA Transitions</span>
        <span className="demo-badge">Isolated MemoryRouter</span>
      </div>
    </div>
  );
}

function AboutPage() {
  return (
    <div className="demo-card-muted">
      <h4 className="demo-title">About This Mini Site</h4>
      <p className="demo-subtitle">
        Built with React 18 and React Router v6 to demonstrate declarative client-side routing.
      </p>
      <p className="demo-muted" style={{ margin: 0 }}>
        Notice how the top navigation bar stays mounted while only the routed view below swaps out.
      </p>
    </div>
  );
}

function ContactPage() {
  return (
    <div className="demo-card-muted">
      <h4 className="demo-title">Contact Us</h4>
      <p className="demo-subtitle">Reach out with feedback or questions about this routing exercise.</p>
      <div className="demo-stack" style={{ gap: 6 }}>
        <span className="demo-muted">Email: hello@reactpractice.local</span>
        <span className="demo-muted">Hours: Mon–Fri, 9:00 AM – 5:00 PM</span>
      </div>
    </div>
  );
}

// Helper to compute pill styling from NavLink's isActive flag
const navClass = ({ isActive }) => (isActive ? 'demo-pill-btn active' : 'demo-pill-btn');

// Inner shell must live inside MemoryRouter so hooks like useLocation work
function MiniSiteLayout() {
  const location = useLocation();

  return (
    <div className="demo-card demo-stack">
      <div className="demo-between">
        <div>
          <h3 className="demo-title">Basic MemoryRouter Site</h3>
          <p className="demo-subtitle" style={{ marginBottom: 0 }}>
            Click the links below to navigate between pages using in-memory routing.
          </p>
        </div>
        <span className="demo-badge demo-badge-slate">Route: {location.pathname}</span>
      </div>

      {/* Persistent navigation bar using active-aware NavLinks */}
      <nav className="demo-row" aria-label="Mini site navigation">
        <NavLink to="/" end className={navClass}>
          Home
        </NavLink>
        <NavLink to="/about" className={navClass}>
          About
        </NavLink>
        <NavLink to="/contact" className={navClass}>
          Contact
        </NavLink>
      </nav>

      {/* Route outlet swaps only the matched page component */}
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contact" element={<ContactPage />} />
      </Routes>
    </div>
  );
}

export default function Solution() {
  return (
    <MemoryRouter initialEntries={['/']}>
      <MiniSiteLayout />
    </MemoryRouter>
  );
}
