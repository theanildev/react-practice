import React, { useMemo, useState } from 'react';
import { Provider, useDispatch, useSelector } from 'react-redux';
import { decrement, increment, incrementByAmount, reset } from './counterSlice';
import { createCounterStore } from './store';

function CounterPanel() {
  const { value, lastAction } = useSelector((state) => state.counter);
  const dispatch = useDispatch();
  const [amount, setAmount] = useState(5);

  const handleAddAmount = (e) => {
    e.preventDefault();
    dispatch(incrementByAmount(Number(amount)));
  };

  return (
    <div className="demo-card demo-stack">
      <div className="demo-between">
        <div>
          <h3 className="demo-title">RTK Counter Slice</h3>
          <p className="demo-subtitle" style={{ marginBottom: 0 }}>
            Dispatches actions directly to an isolated <code>configureStore</code>.
          </p>
        </div>
        <span className="demo-badge demo-badge-slate">Last: {lastAction}</span>
      </div>

      <div className="demo-card-muted" style={{ textAlign: 'center', padding: 24 }}>
        <div className="demo-muted">Current Store Value</div>
        <div style={{ fontSize: 42, fontWeight: 700, marginTop: 4 }}>{value}</div>
      </div>

      <div className="demo-row" style={{ justifyContent: 'center' }}>
        <button type="button" className="demo-btn" onClick={() => dispatch(decrement())}>
          − Decrement
        </button>
        <button type="button" className="demo-btn demo-btn-primary" onClick={() => dispatch(increment())}>
          + Increment
        </button>
        <button type="button" className="demo-btn demo-btn-danger" onClick={() => dispatch(reset())}>
          Reset
        </button>
      </div>

      <form className="demo-row" style={{ justifyContent: 'center' }} onSubmit={handleAddAmount}>
        <label className="demo-label" htmlFor="rtk-amount" style={{ margin: 0 }}>
          Custom amount:
        </label>
        <input
          id="rtk-amount"
          type="number"
          className="demo-input"
          style={{ width: 96 }}
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />
        <button type="submit" className="demo-btn demo-btn-success demo-btn-sm">
          Add Amount
        </button>
      </form>
    </div>
  );
}

export default function Solution() {
  const store = useMemo(() => createCounterStore(), []);
  return (
    <Provider store={store}>
      <CounterPanel />
    </Provider>
  );
}
