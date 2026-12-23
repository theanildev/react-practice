import React, { useState, useMemo, useEffect } from 'react';

const STORAGE_KEY = 'rp_15_expenses';
const CATEGORIES = ['Food', 'Rent', 'Transport', 'Shopping', 'Utilities', 'Salary', 'Freelance'];

const INITIAL_TX = [
  { id: 1, title: 'Monthly Salary', amount: 4200, type: 'income', category: 'Salary', date: '2026-04-01' },
  { id: 2, title: 'Apartment Rent', amount: 1450, type: 'expense', category: 'Rent', date: '2026-04-02' },
  { id: 3, title: 'Groceries & Produce', amount: 185.5, type: 'expense', category: 'Food', date: '2026-04-04' },
  { id: 4, title: 'UI Design Freelance', amount: 650, type: 'income', category: 'Freelance', date: '2026-04-05' },
  { id: 5, title: 'Metro Transit Pass', amount: 72, type: 'expense', category: 'Transport', date: '2026-04-06' },
  { id: 6, title: 'Electric & Internet', amount: 138, type: 'expense', category: 'Utilities', date: '2026-04-07' },
];

const BAR_COLORS = ['#4f46e5', '#059669', '#d97706', '#dc2626', '#0891b2', '#7c3aed', '#64748b'];

function loadTransactions() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return INITIAL_TX;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : INITIAL_TX;
  } catch {
    return INITIAL_TX;
  }
}

export default function Solution() {
  const [transactions, setTransactions] = useState(loadTransactions);
  const [filterType, setFilterType] = useState('all');

  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [type, setType] = useState('expense');
  const [category, setCategory] = useState('Food');
  const [formError, setFormError] = useState('');

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions));
    } catch {
      // Ignore storage quota or sandbox errors
    }
  }, [transactions]);

  const summary = useMemo(() => {
    const income = transactions
      .filter((t) => t.type === 'income')
      .reduce((acc, t) => acc + t.amount, 0);
    const expense = transactions
      .filter((t) => t.type === 'expense')
      .reduce((acc, t) => acc + t.amount, 0);

    const byCategoryMap = transactions
      .filter((t) => t.type === 'expense')
      .reduce((acc, t) => {
        acc[t.category] = (acc[t.category] || 0) + t.amount;
        return acc;
      }, {});

    const byCategory = Object.entries(byCategoryMap)
      .map(([cat, total]) => ({ category: cat, total }))
      .sort((a, b) => b.total - a.total);

    return { income, expense, balance: income - expense, byCategory };
  }, [transactions]);

  const visibleTransactions = useMemo(() => {
    if (filterType === 'all') return transactions;
    return transactions.filter((t) => t.type === filterType);
  }, [transactions, filterType]);

  const handleAdd = (e) => {
    e.preventDefault();
    const numeric = Number(amount);
    if (!title.trim()) {
      setFormError('Please enter a description.');
      return;
    }
    if (Number.isNaN(numeric) || numeric <= 0) {
      setFormError('Amount must be greater than 0.');
      return;
    }
    setFormError('');
    const newEntry = {
      id: Date.now(),
      title: title.trim(),
      amount: Number(numeric.toFixed(2)),
      type,
      category,
      date: new Date().toISOString().slice(0, 10),
    };
    setTransactions((prev) => [newEntry, ...prev]);
    setTitle('');
    setAmount('');
  };

  const handleDelete = (id) => {
    setTransactions((prev) => prev.filter((t) => t.id !== id));
  };

  const handleResetDemo = () => {
    setTransactions(INITIAL_TX);
  };

  const formatMoney = (n) => `$${n.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

  return (
    <div className="demo-stack">
      {/* Summary KPI cards */}
      <div className="demo-grid">
        <div className="demo-card">
          <div className="demo-muted">Net Balance</div>
          <div
            style={{
              fontSize: 24,
              fontWeight: 700,
              color: summary.balance >= 0 ? 'var(--text)' : 'var(--danger)',
            }}
          >
            {formatMoney(summary.balance)}
          </div>
        </div>
        <div className="demo-card">
          <div className="demo-muted">Total Income</div>
          <div style={{ fontSize: 24, fontWeight: 700, color: 'var(--success)' }}>
            +{formatMoney(summary.income)}
          </div>
        </div>
        <div className="demo-card">
          <div className="demo-muted">Total Expenses</div>
          <div style={{ fontSize: 24, fontWeight: 700, color: 'var(--danger)' }}>
            −{formatMoney(summary.expense)}
          </div>
        </div>
      </div>

      {/* Add transaction form */}
      <div className="demo-card">
        <div className="demo-between" style={{ marginBottom: 10 }}>
          <h3 className="demo-title" style={{ margin: 0 }}>Add Entry</h3>
          <button className="demo-btn demo-btn-sm" onClick={handleResetDemo}>Reset Demo Data</button>
        </div>

        <form onSubmit={handleAdd} className="demo-row" style={{ alignItems: 'flex-end' }}>
          <div style={{ flex: 2, minWidth: 160 }}>
            <label className="demo-label" htmlFor="et-title">Title</label>
            <input
              id="et-title"
              className="demo-input"
              style={{ width: '100%' }}
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Lunch, Freelance gig"
            />
          </div>
          <div style={{ flex: 1, minWidth: 110 }}>
            <label className="demo-label" htmlFor="et-amount">Amount ($)</label>
            <input
              id="et-amount"
              type="number"
              step="0.01"
              className="demo-input"
              style={{ width: '100%' }}
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="25.00"
            />
          </div>
          <div style={{ minWidth: 120 }}>
            <label className="demo-label" htmlFor="et-type">Type</label>
            <select
              id="et-type"
              className="demo-select"
              style={{ width: '100%' }}
              value={type}
              onChange={(e) => setType(e.target.value)}
            >
              <option value="expense">Expense</option>
              <option value="income">Income</option>
            </select>
          </div>
          <div style={{ minWidth: 130 }}>
            <label className="demo-label" htmlFor="et-cat">Category</label>
            <select
              id="et-cat"
              className="demo-select"
              style={{ width: '100%' }}
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              {CATEGORIES.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>
          <button type="submit" className="demo-btn demo-btn-primary">Add</button>
        </form>
        {formError && <div className="demo-error" style={{ marginTop: 6 }}>{formError}</div>}
      </div>

      {/* Category breakdown chart */}
      <div className="demo-card">
        <strong style={{ display: 'block', marginBottom: 12 }}>Expense Breakdown by Category</strong>
        {summary.byCategory.length === 0 ? (
          <div className="demo-muted">No expenses recorded yet.</div>
        ) : (
          <div className="demo-stack" style={{ gap: 10 }}>
            {summary.byCategory.map((item, idx) => {
              const pct = summary.expense > 0 ? (item.total / summary.expense) * 100 : 0;
              return (
                <div key={item.category}>
                  <div className="demo-between" style={{ fontSize: 13, marginBottom: 4 }}>
                    <span><strong>{item.category}</strong></span>
                    <span>
                      {formatMoney(item.total)}{' '}
                      <span className="demo-muted">({pct.toFixed(1)}%)</span>
                    </span>
                  </div>
                  <div style={{ height: 10, background: '#e2e8f0', borderRadius: 999, overflow: 'hidden' }}>
                    <div
                      style={{
                        width: `${pct}%`,
                        height: '100%',
                        background: BAR_COLORS[idx % BAR_COLORS.length],
                        transition: 'width 0.3s ease',
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Transactions table */}
      <div className="demo-card">
        <div className="demo-between" style={{ marginBottom: 12 }}>
          <strong>Transactions ({visibleTransactions.length})</strong>
          <div className="demo-row">
            {['all', 'income', 'expense'].map((ft) => (
              <button
                key={ft}
                className={`demo-pill-btn ${filterType === ft ? 'active' : ''}`}
                onClick={() => setFilterType(ft)}
              >
                {ft.charAt(0).toUpperCase() + ft.slice(1)}
              </button>
            ))}
          </div>
        </div>

        <div className="demo-table-wrap">
          <table className="demo-table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Description</th>
                <th>Category</th>
                <th>Amount</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {visibleTransactions.length === 0 ? (
                <tr>
                  <td colSpan={5} style={{ textAlign: 'center', color: 'var(--text-subtle)' }}>
                    No transactions match this filter.
                  </td>
                </tr>
              ) : (
                visibleTransactions.map((tx) => (
                  <tr key={tx.id}>
                    <td>{tx.date}</td>
                    <td><strong>{tx.title}</strong></td>
                    <td><span className="demo-badge demo-badge-slate">{tx.category}</span></td>
                    <td
                      style={{
                        fontWeight: 700,
                        color: tx.type === 'income' ? 'var(--success)' : 'var(--danger)',
                      }}
                    >
                      {tx.type === 'income' ? '+' : '−'}{formatMoney(tx.amount)}
                    </td>
                    <td>
                      <button
                        className="demo-btn demo-btn-danger demo-btn-sm"
                        onClick={() => handleDelete(tx.id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
