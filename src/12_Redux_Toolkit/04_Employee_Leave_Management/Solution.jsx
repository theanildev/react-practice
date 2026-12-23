import React, { useMemo, useState } from 'react';
import { Provider, useDispatch, useSelector } from 'react-redux';
import {
  applyLeave,
  approveLeave,
  clearNotice,
  deletePendingRequest,
  rejectLeave,
  setStatusFilter,
} from './leaveSlice';
import { createLeaveStore } from './store';

const LEAVE_TYPES = ['Casual', 'Sick', 'Earned'];
const STATUS_FILTERS = ['All', 'Pending', 'Approved', 'Rejected'];

const STATUS_BADGE = {
  Pending: 'demo-badge-amber',
  Approved: 'demo-badge-green',
  Rejected: 'demo-badge-red',
};

function LeaveDashboard() {
  const { balances, requests, filter, notice } = useSelector((state) => state.leave);
  const dispatch = useDispatch();

  const [employee, setEmployee] = useState('Aarav Mehta');
  const [type, setType] = useState('Casual');
  const [days, setDays] = useState(1);
  const [reason, setReason] = useState('');
  const [formError, setFormError] = useState('');

  const handleApply = (e) => {
    e.preventDefault();
    if (!employee.trim()) {
      setFormError('Employee name is required.');
      return;
    }
    const parsedDays = Number(days);
    if (!parsedDays || parsedDays < 1) {
      setFormError('Enter at least 1 day.');
      return;
    }
    setFormError('');
    dispatch(applyLeave({ employee, type, days: parsedDays, reason }));
    setReason('');
  };

  const visibleRequests = filter === 'All' ? requests : requests.filter((r) => r.status === filter);

  return (
    <div className="demo-card demo-stack">
      <div>
        <h3 className="demo-title">Employee Leave Management</h3>
        <p className="demo-subtitle" style={{ marginBottom: 0 }}>
          Apply for leave, filter by status, and approve/reject with automatic balance deduction.
        </p>
      </div>

      {/* Live Leave Balance Cards */}
      <div className="demo-grid">
        {LEAVE_TYPES.map((leaveType) => (
          <div key={leaveType} className="demo-card-muted demo-between">
            <div>
              <div className="demo-muted">{leaveType} Leave</div>
              <div style={{ fontSize: 22, fontWeight: 700 }}>{balances[leaveType]} days</div>
            </div>
            <span className="demo-badge demo-badge-slate">Available</span>
          </div>
        ))}
      </div>

      {notice && (
        <div className="demo-alert demo-alert-warning demo-between">
          <span>{notice}</span>
          <button type="button" className="demo-btn demo-btn-sm" onClick={() => dispatch(clearNotice())}>
            Dismiss
          </button>
        </div>
      )}

      {/* Employee Apply Form */}
      <form className="demo-card-muted demo-stack" onSubmit={handleApply}>
        <strong>Apply for Leave</strong>
        <div className="demo-grid">
          <div>
            <label className="demo-label" htmlFor="leave-emp">
              Employee Name
            </label>
            <input
              id="leave-emp"
              className="demo-input"
              style={{ width: '100%' }}
              value={employee}
              onChange={(e) => setEmployee(e.target.value)}
            />
          </div>
          <div>
            <label className="demo-label" htmlFor="leave-type">
              Leave Type
            </label>
            <select
              id="leave-type"
              className="demo-select"
              style={{ width: '100%' }}
              value={type}
              onChange={(e) => setType(e.target.value)}
            >
              {LEAVE_TYPES.map((t) => (
                <option key={t} value={t}>
                  {t} ({balances[t]} left)
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="demo-label" htmlFor="leave-days">
              Days
            </label>
            <input
              id="leave-days"
              type="number"
              min="1"
              className="demo-input"
              style={{ width: '100%' }}
              value={days}
              onChange={(e) => setDays(e.target.value)}
            />
          </div>
        </div>
        <div className="demo-row">
          <input
            className="demo-input"
            style={{ flex: 1, minWidth: 200 }}
            placeholder="Reason (optional)"
            value={reason}
            onChange={(e) => setReason(e.target.value)}
          />
          <button type="submit" className="demo-btn demo-btn-primary">
            Submit Request
          </button>
        </div>
        {formError && <div className="demo-error">{formError}</div>}
      </form>

      {/* Filter Pills */}
      <div className="demo-between">
        <div className="demo-row">
          {STATUS_FILTERS.map((status) => (
            <button
              key={status}
              type="button"
              className={filter === status ? 'demo-pill-btn active' : 'demo-pill-btn'}
              onClick={() => dispatch(setStatusFilter(status))}
            >
              {status}
            </button>
          ))}
        </div>
        <span className="demo-muted">{visibleRequests.length} request(s)</span>
      </div>

      {/* HR Review Table */}
      <div className="demo-table-wrap">
        <table className="demo-table">
          <thead>
            <tr>
              <th>Employee</th>
              <th>Type</th>
              <th>Days</th>
              <th>Reason</th>
              <th>Status</th>
              <th>HR / Actions</th>
            </tr>
          </thead>
          <tbody>
            {visibleRequests.length === 0 ? (
              <tr>
                <td colSpan="6" style={{ textAlign: 'center', color: '#64748b' }}>
                  No leave requests in "{filter}".
                </td>
              </tr>
            ) : (
              visibleRequests.map((req) => (
                <tr key={req.id}>
                  <td>
                    <strong>{req.employee}</strong>
                  </td>
                  <td>{req.type}</td>
                  <td>{req.days}</td>
                  <td>{req.reason}</td>
                  <td>
                    <span className={`demo-badge ${STATUS_BADGE[req.status]}`}>{req.status}</span>
                  </td>
                  <td>
                    {req.status === 'Pending' ? (
                      <div className="demo-row" style={{ gap: 6 }}>
                        <button
                          type="button"
                          className="demo-btn demo-btn-success demo-btn-sm"
                          onClick={() => dispatch(approveLeave(req.id))}
                        >
                          Approve
                        </button>
                        <button
                          type="button"
                          className="demo-btn demo-btn-warning demo-btn-sm"
                          onClick={() => dispatch(rejectLeave(req.id))}
                        >
                          Reject
                        </button>
                        <button
                          type="button"
                          className="demo-btn demo-btn-danger demo-btn-sm"
                          onClick={() => dispatch(deletePendingRequest(req.id))}
                        >
                          Delete
                        </button>
                      </div>
                    ) : (
                      <span className="demo-muted">Finalized</span>
                    )}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default function Solution() {
  const store = useMemo(() => createLeaveStore(), []);
  return (
    <Provider store={store}>
      <LeaveDashboard />
    </Provider>
  );
}
