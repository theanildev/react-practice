import React, { useState } from 'react';

const STEPS = [
  { id: 1, title: 'Account' },
  { id: 2, title: 'Role' },
  { id: 3, title: 'Summary' },
];

const ROLES = ['Frontend Developer', 'Backend Developer', 'Fullstack Developer', 'Student / Learner'];

const INITIAL_DATA = {
  fullName: '',
  email: '',
  role: ROLES[0],
  experience: 'Beginner',
  newsletter: true,
};

export default function Solution() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState(INITIAL_DATA);
  const [errors, setErrors] = useState({});
  const [isComplete, setIsComplete] = useState(false);

  const updateField = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }));
    }
  };

  const validateStep1 = () => {
    const nextErrors = {};
    if (!formData.fullName.trim()) {
      nextErrors.fullName = 'Full name is required.';
    }
    if (!formData.email.trim() || !formData.email.includes('@')) {
      nextErrors.email = 'Enter a valid email address.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleNext = () => {
    if (step === 1 && !validateStep1()) return;
    setStep((prev) => Math.min(STEPS.length, prev + 1));
  };

  const handleBack = () => {
    setStep((prev) => Math.max(1, prev - 1));
  };

  const handleFinish = () => {
    setIsComplete(true);
  };

  const handleReset = () => {
    setFormData(INITIAL_DATA);
    setErrors({});
    setStep(1);
    setIsComplete(false);
  };

  const renderStepContent = () => {
    switch (step) {
      case 1:
        return (
          <div className="demo-stack">
            <div>
              <label className="demo-label" htmlFor="onboard-name">Full Name</label>
              <input
                id="onboard-name"
                className="demo-input"
                style={{ width: '100%' }}
                placeholder="e.g. Priya Nair"
                value={formData.fullName}
                onChange={(e) => updateField('fullName', e.target.value)}
              />
              {errors.fullName && <div className="demo-error">{errors.fullName}</div>}
            </div>
            <div>
              <label className="demo-label" htmlFor="onboard-email">Email Address</label>
              <input
                id="onboard-email"
                type="email"
                className="demo-input"
                style={{ width: '100%' }}
                placeholder="priya@example.com"
                value={formData.email}
                onChange={(e) => updateField('email', e.target.value)}
              />
              {errors.email && <div className="demo-error">{errors.email}</div>}
            </div>
          </div>
        );

      case 2:
        return (
          <div className="demo-stack">
            <div>
              <label className="demo-label" htmlFor="onboard-role">Primary Role</label>
              <select
                id="onboard-role"
                className="demo-select"
                style={{ width: '100%' }}
                value={formData.role}
                onChange={(e) => updateField('role', e.target.value)}
              >
                {ROLES.map((role) => (
                  <option key={role} value={role}>{role}</option>
                ))}
              </select>
            </div>
            <div>
              <span className="demo-label">Experience Level</span>
              <div className="demo-row">
                {['Beginner', 'Intermediate', 'Advanced'].map((level) => (
                  <button
                    key={level}
                    type="button"
                    className={`demo-pill-btn ${formData.experience === level ? 'active' : ''}`}
                    onClick={() => updateField('experience', level)}
                  >
                    {level}
                  </button>
                ))}
              </div>
            </div>
            <label className="demo-row" style={{ cursor: 'pointer', fontSize: 13 }}>
              <input
                type="checkbox"
                checked={formData.newsletter}
                onChange={(e) => updateField('newsletter', e.target.checked)}
              />
              Send weekly React practice tips
            </label>
          </div>
        );

      case 3:
      default:
        return (
          <div className="demo-stack">
            <div className="demo-alert demo-alert-info">
              Review your details below before finishing onboarding.
            </div>
            <div className="demo-table-wrap">
              <table className="demo-table">
                <tbody>
                  <tr>
                    <th>Full Name</th>
                    <td>{formData.fullName}</td>
                  </tr>
                  <tr>
                    <th>Email</th>
                    <td>{formData.email}</td>
                  </tr>
                  <tr>
                    <th>Role</th>
                    <td>{formData.role}</td>
                  </tr>
                  <tr>
                    <th>Experience</th>
                    <td><span className="demo-badge">{formData.experience}</span></td>
                  </tr>
                  <tr>
                    <th>Weekly Tips</th>
                    <td>{formData.newsletter ? 'Subscribed' : 'No thanks'}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        );
    }
  };

  if (isComplete) {
    return (
      <div className="demo-card">
        <div className="demo-alert demo-alert-success" style={{ marginBottom: 14 }}>
          <strong>Welcome aboard, {formData.fullName}!</strong> Your workspace is ready for a{' '}
          <strong>{formData.experience}</strong> {formData.role}.
        </div>
        <button type="button" className="demo-btn demo-btn-primary" onClick={handleReset}>
          Start Over
        </button>
      </div>
    );
  }

  return (
    <div className="demo-card">
      <div className="demo-between" style={{ marginBottom: 14 }}>
        <div>
          <h3 className="demo-title">Multi-Step Onboarding Stepper</h3>
          <p className="demo-subtitle">
            Conditionally renders Account → Role → Summary while keeping shared form state intact.
          </p>
        </div>
        <span className="demo-badge">Step {step} of {STEPS.length}</span>
      </div>

      <div className="demo-row" style={{ marginBottom: 18 }}>
        {STEPS.map((s, idx) => {
          const isCurrent = s.id === step;
          const isDone = s.id < step;
          return (
            <React.Fragment key={s.id}>
              {idx > 0 && <span className="demo-muted">→</span>}
              <span
                className={`demo-badge ${
                  isDone ? 'demo-badge-green' : isCurrent ? 'demo-badge' : 'demo-badge-slate'
                }`}
                style={{ padding: '6px 12px' }}
              >
                {isDone ? '✓ ' : `${s.id}. `}{s.title}
              </span>
            </React.Fragment>
          );
        })}
      </div>

      <div className="demo-card-muted" style={{ marginBottom: 16 }}>
        {renderStepContent()}
      </div>

      <div className="demo-between">
        <button
          type="button"
          className="demo-btn"
          onClick={handleBack}
          disabled={step === 1}
        >
          ← Back
        </button>

        {step < STEPS.length ? (
          <button type="button" className="demo-btn demo-btn-primary" onClick={handleNext}>
            Next →
          </button>
        ) : (
          <button type="button" className="demo-btn demo-btn-success" onClick={handleFinish}>
            Finish Onboarding
          </button>
        )}
      </div>
    </div>
  );
}
