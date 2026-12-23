import React, { useState } from 'react';

const SAMPLE_AGES = [12, 16, 18, 34, 65, -2];

/**
 * Multi-branch if/else evaluation returning structured UI details for the given age.
 */
function evaluateEligibility(rawValue) {
  if (rawValue.trim() === '') {
    return {
      status: 'empty',
      title: 'Enter an age to check',
      message: 'Type a number between 0 and 120, or click a quick preset above.',
      badge: 'demo-badge-slate',
      badgeLabel: 'Waiting',
      alert: 'demo-alert-info',
      perks: { permit: false, vote: false, senior: false },
    };
  }

  const age = Number(rawValue);

  if (Number.isNaN(age) || !Number.isInteger(age) || age < 0 || age > 120) {
    return {
      status: 'invalid',
      title: 'Invalid age value',
      message: 'Please enter a whole number between 0 and 120.',
      badge: 'demo-badge-red',
      badgeLabel: 'Invalid',
      alert: 'demo-alert-error',
      perks: { permit: false, vote: false, senior: false },
    };
  }

  if (age < 16) {
    return {
      status: 'minor',
      title: `Age ${age}: Minor`,
      message: `Eligible for a learner permit in ${16 - age} year(s) and voting in ${18 - age} year(s).`,
      badge: 'demo-badge-slate',
      badgeLabel: 'Under 16',
      alert: 'demo-alert-info',
      perks: { permit: false, vote: false, senior: false },
    };
  } else if (age < 18) {
    return {
      status: 'permit',
      title: `Age ${age}: Learner Permit Tier`,
      message: `You can apply for a learner permit! Voting unlocks in ${18 - age} year(s).`,
      badge: 'demo-badge-amber',
      badgeLabel: 'Learner Permit',
      alert: 'demo-alert-warning',
      perks: { permit: true, vote: false, senior: false },
    };
  } else if (age < 65) {
    return {
      status: 'adult',
      title: `Age ${age}: Full Voting & Adult Tier`,
      message: `Eligible for driving and voting. Senior perks unlock in ${65 - age} year(s).`,
      badge: 'demo-badge-green',
      badgeLabel: 'Voting Eligible',
      alert: 'demo-alert-success',
      perks: { permit: true, vote: true, senior: false },
    };
  } else {
    return {
      status: 'senior',
      title: `Age ${age}: Senior Perks Tier`,
      message: 'Full access to driving, voting, and senior discounts / community perks!',
      badge: 'demo-badge',
      badgeLabel: 'Senior Perks',
      alert: 'demo-alert-success',
      perks: { permit: true, vote: true, senior: true },
    };
  }
}

export default function Solution() {
  const [ageInput, setAgeInput] = useState('18');
  const result = evaluateEligibility(ageInput);

  return (
    <div className="demo-stack">
      <div className="demo-card">
        <div className="demo-between">
          <div>
            <h3 className="demo-title">Age Eligibility Checker</h3>
            <p className="demo-subtitle">
              Uses multi-branch <code>if / else if / else</code> logic to determine unlocked eligibility tiers.
            </p>
          </div>
          <span className={`demo-badge ${result.badge}`}>{result.badgeLabel}</span>
        </div>

        <div className="demo-row" style={{ marginBottom: 14 }}>
          <div style={{ minWidth: 160 }}>
            <label className="demo-label" htmlFor="age-input">
              Age (years)
            </label>
            <input
              id="age-input"
              type="number"
              className="demo-input"
              style={{ width: '100%' }}
              placeholder="0 – 120"
              value={ageInput}
              onChange={(e) => setAgeInput(e.target.value)}
            />
          </div>

          <div style={{ paddingTop: 20 }}>
            <div className="demo-row">
              {SAMPLE_AGES.map((sample) => (
                <button
                  key={sample}
                  type="button"
                  className={`demo-pill-btn ${ageInput === String(sample) ? 'active' : ''}`}
                  onClick={() => setAgeInput(String(sample))}
                >
                  {sample}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className={`demo-alert ${result.alert}`} style={{ marginBottom: 14 }}>
          <strong>{result.title}</strong> — {result.message}
        </div>

        <div className="demo-grid">
          <div className="demo-card-muted demo-between">
            <span>Learner Permit (16+)</span>
            <span className={`demo-badge ${result.perks.permit ? 'demo-badge-green' : 'demo-badge-slate'}`}>
              {result.perks.permit ? 'Eligible' : 'Locked'}
            </span>
          </div>
          <div className="demo-card-muted demo-between">
            <span>Voting Rights (18+)</span>
            <span className={`demo-badge ${result.perks.vote ? 'demo-badge-green' : 'demo-badge-slate'}`}>
              {result.perks.vote ? 'Eligible' : 'Locked'}
            </span>
          </div>
          <div className="demo-card-muted demo-between">
            <span>Senior Perks (65+)</span>
            <span className={`demo-badge ${result.perks.senior ? 'demo-badge-green' : 'demo-badge-slate'}`}>
              {result.perks.senior ? 'Eligible' : 'Locked'}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
