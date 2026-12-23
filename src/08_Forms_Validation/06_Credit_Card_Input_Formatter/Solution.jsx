import React, { useState } from 'react';
import {
  onlyDigits,
  formatCardNumber,
  formatExpiry,
  isValidExpiry,
  detectTestNetwork,
  passesLuhn,
} from './cardUtils';

const SAMPLE_FAKE_CARDS = [
  { label: 'Fake Valid (4242…)', number: '4242424242424242', expiry: '12/30', cvv: '123' },
  { label: 'Fake Valid (4111…)', number: '4111111111111111', expiry: '08/29', cvv: '456' },
  { label: 'Fake Invalid Luhn', number: '4242424242424241', expiry: '05/28', cvv: '789' },
];

export default function Solution() {
  const [holderName, setHolderName] = useState('Demo Learner');
  const [cardNumber, setCardNumber] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvv, setCvv] = useState('');
  const [checkedMsg, setCheckedMsg] = useState(null);

  const digits = onlyDigits(cardNumber);
  const network = detectTestNetwork(digits);
  const luhnValid = digits.length === 16 ? passesLuhn(digits) : null;
  const expiryValid = expiry.length === 5 ? isValidExpiry(expiry) : null;

  const applySample = (sample) => {
    setCardNumber(formatCardNumber(sample.number));
    setExpiry(sample.expiry);
    setCvv(sample.cvv);
    setCheckedMsg(null);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!passesLuhn(digits)) {
      setCheckedMsg({ type: 'error', text: 'Card number fails the Luhn checksum check.' });
      return;
    }
    if (!isValidExpiry(expiry)) {
      setCheckedMsg({ type: 'error', text: 'Enter a valid MM/YY expiry month (01–12).' });
      return;
    }
    if (cvv.length < 3) {
      setCheckedMsg({ type: 'error', text: 'CVV must be 3 or 4 digits.' });
      return;
    }
    setCheckedMsg({
      type: 'success',
      text: `Fake test card (${network}) passed format and Luhn validation!`,
    });
  };

  return (
    <div className="demo-stack">
      <div className="demo-alert demo-alert-warning">
        <strong>Test / Fake Cards Only:</strong> This demo is purely for practicing input
        formatting and the Luhn algorithm. <strong>Never</strong> enter a real credit card number.
      </div>

      <div className="demo-row">
        {SAMPLE_FAKE_CARDS.map((sample) => (
          <button
            key={sample.label}
            type="button"
            className="demo-btn demo-btn-sm"
            onClick={() => applySample(sample)}
          >
            Fill {sample.label}
          </button>
        ))}
      </div>

      <div className="demo-grid">
        <form onSubmit={handleSubmit} className="demo-card demo-stack">
          <h3 className="demo-title" style={{ margin: 0 }}>Demo Card Formatter</h3>

          <div>
            <label className="demo-label" htmlFor="cc-name">Cardholder Name</label>
            <input
              id="cc-name"
              type="text"
              className="demo-input"
              style={{ width: '100%' }}
              value={holderName}
              onChange={(e) => setHolderName(e.target.value)}
              placeholder="Demo Learner"
            />
          </div>

          <div>
            <div className="demo-between">
              <label className="demo-label" htmlFor="cc-num">Test Card Number</label>
              {luhnValid !== null && (
                <span className={`demo-badge ${luhnValid ? 'demo-badge-green' : 'demo-badge-red'}`}>
                  Luhn: {luhnValid ? 'PASS' : 'FAIL'}
                </span>
              )}
            </div>
            <input
              id="cc-num"
              type="text"
              inputMode="numeric"
              className="demo-input"
              style={{ width: '100%', fontFamily: 'var(--font-mono)' }}
              placeholder="4242 4242 4242 4242"
              value={cardNumber}
              onChange={(e) => {
                setCardNumber(formatCardNumber(e.target.value));
                setCheckedMsg(null);
              }}
            />
          </div>

          <div className="demo-grid" style={{ gridTemplateColumns: '1fr 1fr' }}>
            <div>
              <label className="demo-label" htmlFor="cc-exp">Expiry (MM/YY)</label>
              <input
                id="cc-exp"
                type="text"
                inputMode="numeric"
                className="demo-input"
                style={{ width: '100%', fontFamily: 'var(--font-mono)' }}
                placeholder="12/30"
                value={expiry}
                onChange={(e) => {
                  setExpiry(formatExpiry(e.target.value));
                  setCheckedMsg(null);
                }}
              />
              {expiryValid === false && (
                <div className="demo-error">Month must be 01–12.</div>
              )}
            </div>

            <div>
              <label className="demo-label" htmlFor="cc-cvv">CVV (Demo)</label>
              <input
                id="cc-cvv"
                type="text"
                inputMode="numeric"
                className="demo-input"
                style={{ width: '100%', fontFamily: 'var(--font-mono)' }}
                placeholder="123"
                value={cvv}
                onChange={(e) => {
                  setCvv(onlyDigits(e.target.value).slice(0, 4));
                  setCheckedMsg(null);
                }}
              />
            </div>
          </div>

          <button type="submit" className="demo-btn demo-btn-primary">
            Validate Demo Card
          </button>

          {checkedMsg && (
            <div className={`demo-alert demo-alert-${checkedMsg.type}`}>
              {checkedMsg.text}
            </div>
          )}
        </form>

        {/* Visual Mock Card Preview */}
        <div
          className="demo-stack"
          style={{
            background: 'linear-gradient(135deg, #1e293b, #4f46e5)',
            color: '#fff',
            borderRadius: 14,
            padding: 22,
            justifyContent: 'space-between',
            minHeight: 200,
          }}
        >
          <div className="demo-between">
            <span style={{ fontSize: 11, letterSpacing: 1.2, opacity: 0.85 }}>
              FAKE DEMO CARD
            </span>
            <span className="demo-badge" style={{ background: 'rgba(255,255,255,0.2)', color: '#fff' }}>
              {network}
            </span>
          </div>

          <div
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: 20,
              letterSpacing: 2,
              margin: '16px 0',
            }}
          >
            {cardNumber || '•••• •••• •••• ••••'}
          </div>

          <div className="demo-between" style={{ fontSize: 13 }}>
            <div>
              <div style={{ fontSize: 10, opacity: 0.75 }}>CARDHOLDER</div>
              <div style={{ fontWeight: 600 }}>{holderName || 'DEMO USER'}</div>
            </div>
            <div>
              <div style={{ fontSize: 10, opacity: 0.75 }}>EXPIRES</div>
              <div style={{ fontFamily: 'var(--font-mono)', fontWeight: 600 }}>
                {expiry || 'MM/YY'}
              </div>
            </div>
            <div>
              <div style={{ fontSize: 10, opacity: 0.75 }}>CVV</div>
              <div style={{ fontFamily: 'var(--font-mono)', fontWeight: 600 }}>
                {cvv || '•••'}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
