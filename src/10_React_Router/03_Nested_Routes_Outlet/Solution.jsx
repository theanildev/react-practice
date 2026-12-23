import React, { useState } from 'react';
import { MemoryRouter, Navigate, NavLink, Outlet, Route, Routes, useLocation } from 'react-router-dom';

function OverviewTab() {
  const stats = [
    { label: 'Active Users', value: '12,480', badge: '+14%', tone: 'demo-badge-green' },
    { label: 'Open Tickets', value: '23', badge: 'Low', tone: 'demo-badge-amber' },
    { label: 'Uptime', value: '99.96%', badge: 'Healthy', tone: 'demo-badge-green' },
  ];

  return (
    <div className="demo-stack">
      <h4 className="demo-title" style={{ margin: 0 }}>
        Overview
      </h4>
      <div className="demo-grid">
        {stats.map((s) => (
          <div key={s.label} className="demo-card-muted">
            <div className="demo-between">
              <span className="demo-muted">{s.label}</span>
              <span className={`demo-badge ${s.tone}`}>{s.badge}</span>
            </div>
            <div style={{ fontSize: 22, fontWeight: 700, marginTop: 6 }}>{s.value}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function AnalyticsTab() {
  const rows = [
    { channel: 'Organic Search', visits: '8,420', conversion: '4.1%' },
    { channel: 'Direct', visits: '3,110', conversion: '5.8%' },
    { channel: 'Referrals', visits: '1,950', conversion: '3.4%' },
  ];

  return (
    <div className="demo-stack">
      <h4 className="demo-title" style={{ margin: 0 }}>
        Analytics
      </h4>
      <div className="demo-table-wrap">
        <table className="demo-table">
          <thead>
            <tr>
              <th>Channel</th>
              <th>Visits</th>
              <th>Conversion</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.channel}>
                <td>{r.channel}</td>
                <td>{r.visits}</td>
                <td>
                  <span className="demo-badge demo-badge-green">{r.conversion}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function SettingsTab() {
  const [digest, setDigest] = useState(true);
  const [alerts, setAlerts] = useState(false);

  return (
    <div className="demo-stack">
      <h4 className="demo-title" style={{ margin: 0 }}>
        Settings
      </h4>
      <label className="demo-row" style={{ cursor: 'pointer' }}>
        <input type="checkbox" checked={digest} onChange={(e) => setDigest(e.target.checked)} />
        <span>Enable weekly email digest</span>
      </label>
      <label className="demo-row" style={{ cursor: 'pointer' }}>
        <input type="checkbox" checked={alerts} onChange={(e) => setAlerts(e.target.checked)} />
        <span>Send SMS alerts for critical errors</span>
      </label>
      <p className="demo-muted" style={{ margin: 0 }}>
        Summary: Digest is <strong>{digest ? 'On' : 'Off'}</strong>, SMS alerts are{' '}
        <strong>{alerts ? 'On' : 'Off'}</strong>.
      </p>
    </div>
  );
}

// Persistent parent layout: stays mounted while <Outlet /> swaps child routes
function DashboardLayout() {
  const location = useLocation();
  const [quickNote, setQuickNote] = useState('Review Q4 traffic spike');

  const linkClass = ({ isActive }) =>
    isActive ? 'demo-btn demo-btn-primary demo-btn-sm' : 'demo-btn demo-btn-sm';

  return (
    <div className="demo-card demo-stack">
      <div className="demo-between">
        <div>
          <h3 className="demo-title">Admin Dashboard Layout</h3>
          <p className="demo-subtitle" style={{ marginBottom: 0 }}>
            The sidebar and quick note stay mounted while child routes render in <code>&lt;Outlet /&gt;</code>.
          </p>
        </div>
        <span className="demo-badge demo-badge-slate">{location.pathname}</span>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: 16,
          alignItems: 'start',
        }}
      >
        <aside className="demo-card-muted demo-stack">
          <strong style={{ fontSize: 13 }}>Sidebar Navigation</strong>
          <NavLink to="overview" className={linkClass}>
            Overview
          </NavLink>
          <NavLink to="analytics" className={linkClass}>
            Analytics
          </NavLink>
          <NavLink to="settings" className={linkClass}>
            Settings
          </NavLink>

          <div style={{ marginTop: 6 }}>
            <label className="demo-label" htmlFor="sidebar-note">
              Persistent Note
            </label>
            <input
              id="sidebar-note"
              className="demo-input"
              style={{ width: '100%' }}
              value={quickNote}
              onChange={(e) => setQuickNote(e.target.value)}
            />
            <span className="demo-muted" style={{ fontSize: 11 }}>
              Edit and switch tabs — value persists.
            </span>
          </div>
        </aside>

        <main className="demo-card" style={{ gridColumn: 'span 2', minWidth: 0 }}>
          {/* Matched nested route renders right here */}
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default function Solution() {
  return (
    <MemoryRouter initialEntries={['/dashboard/overview']}>
      <Routes>
        <Route path="/" element={<Navigate to="/dashboard/overview" replace />} />
        <Route path="/dashboard" element={<DashboardLayout />}>
          <Route index element={<Navigate to="overview" replace />} />
          <Route path="overview" element={<OverviewTab />} />
          <Route path="analytics" element={<AnalyticsTab />} />
          <Route path="settings" element={<SettingsTab />} />
        </Route>
      </Routes>
    </MemoryRouter>
  );
}
