import React, { useState } from 'react';

const STEPS = [
  { id: 1, title: 'Personal' },
  { id: 2, title: 'Profile' },
  { id: 3, title: 'Review' },
];

const INITIAL_DATA = {
  firstName: '',
  lastName: '',
  email: '',
  username: '',
  role: 'Frontend Developer',
  bio: '',
  confirmAccurate: false,
};

function validateStep(step, data) {
  const errors = {};
  if (step === 1) {
    if (!data.firstName.trim()) errors.firstName = 'First name is required.';
    if (!data.lastName.trim()) errors.lastName = 'Last name is required.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim())) {
      errors.email = 'Enter a valid email address.';
    }
  } else if (step === 2) {
    if (data.username.trim().length < 3) {
      errors.username = 'Username must be at least 3 characters.';
    }
    if (!data.bio.trim()) {
      errors.bio = 'Please write a short bio.';
    }
  } else if (step === 3) {
    if (!data.confirmAccurate) {
      errors.confirmAccurate = 'Please confirm your details are accurate.';
    }
  }
  return errors;
}

export default function Solution() {
  const [step, setStep] = useState(1);
  const [data, setData] = useState(INITIAL_DATA);
  const [errors, setErrors] = useState({});
  const [completed, setCompleted] = useState(false);

  const handleChange = (e) => {
    const { name, type, value, checked } = e.target;
    setData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleNext = () => {
    const stepErrors = validateStep(step, data);
    if (Object.keys(stepErrors).length > 0) {
      setErrors(stepErrors);
      return;
    }
    setErrors({});
    setStep((s) => Math.min(3, s + 1));
  };

  const handleBack = () => {
    setErrors({});
    setStep((s) => Math.max(1, s - 1));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const stepErrors = validateStep(3, data);
    if (Object.keys(stepErrors).length > 0) {
      setErrors(stepErrors);
      return;
    }
    setCompleted(true);
  };

  const handleReset = () => {
    setData(INITIAL_DATA);
    setErrors({});
    setStep(1);
    setCompleted(false);
  };

  if (completed) {
    return (
      <div className="demo-card demo-stack" style={{ maxWidth: 560 }}>
        <div className="demo-alert demo-alert-success">
          <strong>Signup Complete!</strong> Welcome aboard, {data.firstName}!
        </div>
        <pre className="demo-pre">
          {JSON.stringify(
            {
              name: `${data.firstName} ${data.lastName}`,
              email: data.email,
              username: data.username,
              role: data.role,
              bio: data.bio,
            },
            null,
            2
          )}
        </pre>
        <button type="button" className="demo-btn demo-btn-primary" onClick={handleReset}>
          Start Over
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="demo-card demo-stack" style={{ maxWidth: 600 }}>
      <div>
        <h3 className="demo-title">Multi-Step Signup Wizard</h3>
        <p className="demo-subtitle">
          State persists across all 3 steps while validation runs per step.
        </p>
      </div>

      {/* Stepper Indicator */}
      <div className="demo-row" style={{ gap: 12 }}>
        {STEPS.map((s, idx) => {
          const isDone = step > s.id;
          const isActive = step === s.id;
          return (
            <React.Fragment key={s.id}>
              <div className="demo-row" style={{ gap: 8 }}>
                <div
                  style={{
                    width: 28,
                    height: 28,
                    borderRadius: '50%',
                    display: 'grid',
                    placeItems: 'center',
                    fontSize: 13,
                    fontWeight: 700,
                    background: isDone
                      ? 'var(--success)'
                      : isActive
                      ? 'var(--primary)'
                      : '#e2e8f0',
                    color: isDone || isActive ? '#fff' : '#475569',
                  }}
                >
                  {isDone ? '✓' : s.id}
                </div>
                <span
                  style={{
                    fontWeight: isActive ? 700 : 500,
                    color: isActive ? 'var(--text)' : 'var(--text-muted)',
                    fontSize: 14,
                  }}
                >
                  {s.title}
                </span>
              </div>
              {idx < STEPS.length - 1 && (
                <div
                  style={{
                    flex: 1,
                    height: 2,
                    minWidth: 20,
                    background: isDone ? 'var(--success)' : 'var(--border)',
                  }}
                />
              )}
            </React.Fragment>
          );
        })}
      </div>

      {/* Step 1: Personal */}
      {step === 1 && (
        <div className="demo-stack">
          <div className="demo-grid">
            <div>
              <label className="demo-label" htmlFor="wz-fn">First Name</label>
              <input
                id="wz-fn"
                name="firstName"
                type="text"
                className="demo-input"
                style={{ width: '100%' }}
                value={data.firstName}
                onChange={handleChange}
                placeholder="Maya"
              />
              {errors.firstName && <div className="demo-error">{errors.firstName}</div>}
            </div>
            <div>
              <label className="demo-label" htmlFor="wz-ln">Last Name</label>
              <input
                id="wz-ln"
                name="lastName"
                type="text"
                className="demo-input"
                style={{ width: '100%' }}
                value={data.lastName}
                onChange={handleChange}
                placeholder="Lin"
              />
              {errors.lastName && <div className="demo-error">{errors.lastName}</div>}
            </div>
          </div>

          <div>
            <label className="demo-label" htmlFor="wz-email">Email Address</label>
            <input
              id="wz-email"
              name="email"
              type="email"
              className="demo-input"
              style={{ width: '100%' }}
              value={data.email}
              onChange={handleChange}
              placeholder="maya@example.com"
            />
            {errors.email && <div className="demo-error">{errors.email}</div>}
          </div>
        </div>
      )}

      {/* Step 2: Profile */}
      {step === 2 && (
        <div className="demo-stack">
          <div className="demo-grid">
            <div>
              <label className="demo-label" htmlFor="wz-user">Username</label>
              <input
                id="wz-user"
                name="username"
                type="text"
                className="demo-input"
                style={{ width: '100%' }}
                value={data.username}
                onChange={handleChange}
                placeholder="mayalin"
              />
              {errors.username && <div className="demo-error">{errors.username}</div>}
            </div>
            <div>
              <label className="demo-label" htmlFor="wz-role">Role</label>
              <select
                id="wz-role"
                name="role"
                className="demo-select"
                style={{ width: '100%' }}
                value={data.role}
                onChange={handleChange}
              >
                <option value="Frontend Developer">Frontend Developer</option>
                <option value="Backend Developer">Backend Developer</option>
                <option value="Full Stack Developer">Full Stack Developer</option>
                <option value="UI/UX Designer">UI/UX Designer</option>
              </select>
            </div>
          </div>

          <div>
            <label className="demo-label" htmlFor="wz-bio">Short Bio</label>
            <textarea
              id="wz-bio"
              name="bio"
              rows={3}
              className="demo-textarea"
              style={{ width: '100%' }}
              value={data.bio}
              onChange={handleChange}
              placeholder="Tell us what you are learning or building..."
            />
            {errors.bio && <div className="demo-error">{errors.bio}</div>}
          </div>
        </div>
      )}

      {/* Step 3: Review */}
      {step === 3 && (
        <div className="demo-stack">
          <div className="demo-card-muted demo-stack" style={{ gap: 8 }}>
            <div className="demo-between">
              <strong>Personal Info</strong>
              <button
                type="button"
                className="demo-btn demo-btn-sm"
                onClick={() => setStep(1)}
              >
                Edit
              </button>
            </div>
            <div style={{ fontSize: 14 }}>
              {data.firstName} {data.lastName} · <span className="demo-muted">{data.email}</span>
            </div>
          </div>

          <div className="demo-card-muted demo-stack" style={{ gap: 8 }}>
            <div className="demo-between">
              <strong>Profile Info</strong>
              <button
                type="button"
                className="demo-btn demo-btn-sm"
                onClick={() => setStep(2)}
              >
                Edit
              </button>
            </div>
            <div style={{ fontSize: 14 }}>
              <strong>@{data.username}</strong> — {data.role}
            </div>
            <div className="demo-muted">{data.bio}</div>
          </div>

          <div>
            <label className="demo-row" style={{ cursor: 'pointer', fontSize: 13 }}>
              <input
                type="checkbox"
                name="confirmAccurate"
                checked={data.confirmAccurate}
                onChange={handleChange}
              />
              <span>I confirm that the information above is accurate.</span>
            </label>
            {errors.confirmAccurate && <div className="demo-error">{errors.confirmAccurate}</div>}
          </div>
        </div>
      )}

      {/* Navigation Buttons */}
      <div className="demo-between" style={{ borderTop: '1px solid var(--border)', paddingTop: 12 }}>
        <button
          type="button"
          className="demo-btn"
          disabled={step === 1}
          onClick={handleBack}
        >
          ← Back
        </button>

        {step < 3 ? (
          <button type="button" className="demo-btn demo-btn-primary" onClick={handleNext}>
            Next →
          </button>
        ) : (
          <button type="submit" className="demo-btn demo-btn-success">
            Finish Signup ✓
          </button>
        )}
      </div>
    </form>
  );
}
