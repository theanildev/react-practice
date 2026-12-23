import React, { useState } from 'react';
import { Link, MemoryRouter, Route, Routes, useLocation, useNavigate } from 'react-router-dom';

const PLANS = [
  { id: 'starter', label: 'Starter ($19)', price: 19 },
  { id: 'pro', label: 'Pro ($49)', price: 49 },
  { id: 'team', label: 'Team ($99)', price: 99 },
];

function CheckoutPage() {
  const navigate = useNavigate();
  const [name, setName] = useState('Asha Verma');
  const [planId, setPlanId] = useState('pro');
  const [seats, setSeats] = useState(1);
  const [error, setError] = useState('');

  const selectedPlan = PLANS.find((p) => p.id === planId);
  const total = selectedPlan.price * seats;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) {
      setError('Please enter a customer name.');
      return;
    }
    setError('');

    const orderId = `ORD-${Math.floor(10000 + Math.random() * 89999)}`;

    // Navigate programmatically and attach transient order data to history state
    navigate('/confirmation', {
      state: {
        orderId,
        customer: name.trim(),
        plan: selectedPlan.label,
        seats,
        total,
        submittedAt: new Date().toLocaleTimeString(),
      },
    });
  };

  return (
    <form className="demo-card-muted demo-stack" onSubmit={handleSubmit}>
      <h4 className="demo-title" style={{ margin: 0 }}>
        Checkout Form
      </h4>

      <div>
        <label className="demo-label" htmlFor="cust-name">
          Customer Name
        </label>
        <input
          id="cust-name"
          className="demo-input"
          style={{ width: '100%' }}
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        {error && <div className="demo-error">{error}</div>}
      </div>

      <div className="demo-grid">
        <div>
          <label className="demo-label" htmlFor="plan-select">
            Plan
          </label>
          <select
            id="plan-select"
            className="demo-select"
            style={{ width: '100%' }}
            value={planId}
            onChange={(e) => setPlanId(e.target.value)}
          >
            {PLANS.map((p) => (
              <option key={p.id} value={p.id}>
                {p.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="demo-label" htmlFor="seats-input">
            Seats
          </label>
          <input
            id="seats-input"
            type="number"
            min="1"
            max="20"
            className="demo-input"
            style={{ width: '100%' }}
            value={seats}
            onChange={(e) => setSeats(Math.max(1, Number(e.target.value) || 1))}
          />
        </div>
      </div>

      <div className="demo-between">
        <span className="demo-muted">
          Estimated Total: <strong>${total}</strong>
        </span>
        <div className="demo-row">
          <Link to="/confirmation" className="demo-btn demo-btn-sm">
            Direct Visit (No State)
          </Link>
          <button type="submit" className="demo-btn demo-btn-primary">
            Place Order &amp; Redirect
          </button>
        </div>
      </div>
    </form>
  );
}

function ConfirmationPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const order = location.state;

  // Handle direct navigation where no route state was provided
  if (!order) {
    return (
      <div className="demo-stack">
        <div className="demo-alert demo-alert-warning">
          No order details found in <code>location.state</code>. Submit the checkout form first.
        </div>
        <div>
          <button type="button" className="demo-btn demo-btn-primary demo-btn-sm" onClick={() => navigate('/checkout')}>
            Go to Checkout
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="demo-card-muted demo-stack">
      <div className="demo-alert demo-alert-success">
        Order <strong>{order.orderId}</strong> confirmed at {order.submittedAt}!
      </div>

      <div className="demo-grid">
        <div>
          <span className="demo-muted">Customer</span>
          <div>
            <strong>{order.customer}</strong>
          </div>
        </div>
        <div>
          <span className="demo-muted">Plan</span>
          <div>
            <strong>{order.plan}</strong>
          </div>
        </div>
        <div>
          <span className="demo-muted">Seats / Total</span>
          <div>
            <strong>
              {order.seats} × = ${order.total}
            </strong>
          </div>
        </div>
      </div>

      <pre className="demo-pre">{JSON.stringify(order, null, 2)}</pre>

      <div>
        <button type="button" className="demo-btn demo-btn-sm" onClick={() => navigate('/checkout')}>
          Start Another Order
        </button>
      </div>
    </div>
  );
}

function CheckoutShell() {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <div className="demo-card demo-stack">
      <div className="demo-between">
        <div>
          <h3 className="demo-title">Programmatic Navigation Flow</h3>
          <p className="demo-subtitle" style={{ marginBottom: 0 }}>
            Submit to redirect with <code>location.state</code>, then test Back/Forward.
          </p>
        </div>
        <div className="demo-row">
          <button type="button" className="demo-btn demo-btn-sm" onClick={() => navigate(-1)}>
            ← Back
          </button>
          <button type="button" className="demo-btn demo-btn-sm" onClick={() => navigate(1)}>
            Forward →
          </button>
          <span className="demo-badge demo-badge-slate">{location.pathname}</span>
        </div>
      </div>

      <Routes>
        <Route path="/" element={<CheckoutPage />} />
        <Route path="/checkout" element={<CheckoutPage />} />
        <Route path="/confirmation" element={<ConfirmationPage />} />
      </Routes>
    </div>
  );
}

export default function Solution() {
  return (
    <MemoryRouter initialEntries={['/checkout']}>
      <CheckoutShell />
    </MemoryRouter>
  );
}
