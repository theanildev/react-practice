import React, { useState } from 'react';

const INITIAL_VALUES = {
  fullName: '',
  email: '',
  password: '',
  confirmPassword: '',
  acceptTerms: false,
};

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateForm(values) {
  const errors = {};

  if (!values.fullName.trim()) {
    errors.fullName = 'Full name is required.';
  } else if (values.fullName.trim().length < 2) {
    errors.fullName = 'Name must be at least 2 characters.';
  }

  if (!values.email.trim()) {
    errors.email = 'Email address is required.';
  } else if (!EMAIL_REGEX.test(values.email.trim())) {
    errors.email = 'Enter a valid email address (e.g. alex@example.com).';
  }

  if (!values.password) {
    errors.password = 'Password is required.';
  } else if (values.password.length < 8) {
    errors.password = 'Password must be at least 8 characters.';
  } else if (!/[A-Z]/.test(values.password) || !/\d/.test(values.password)) {
    errors.password = 'Include at least 1 uppercase letter and 1 number.';
  }

  if (!values.confirmPassword) {
    errors.confirmPassword = 'Please confirm your password.';
  } else if (values.confirmPassword !== values.password) {
    errors.confirmPassword = 'Passwords do not match.';
  }

  if (!values.acceptTerms) {
    errors.acceptTerms = 'You must accept the Terms of Service.';
  }

  return errors;
}

export default function Solution() {
  const [values, setValues] = useState(INITIAL_VALUES);
  const [touched, setTouched] = useState({});
  const [submittedUser, setSubmittedUser] = useState(null);

  const errors = validateForm(values);

  const handleChange = (e) => {
    const { name, type, value, checked } = e.target;
    setValues((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleBlur = (e) => {
    const { name } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setTouched({
      fullName: true,
      email: true,
      password: true,
      confirmPassword: true,
      acceptTerms: true,
    });

    if (Object.keys(errors).length === 0) {
      setSubmittedUser({
        fullName: values.fullName.trim(),
        email: values.email.trim(),
        registeredAt: new Date().toLocaleTimeString(),
      });
    }
  };

  const handleReset = () => {
    setValues(INITIAL_VALUES);
    setTouched({});
    setSubmittedUser(null);
  };

  const showError = (field) => touched[field] && errors[field];

  if (submittedUser) {
    return (
      <div className="demo-card demo-stack" style={{ maxWidth: 480 }}>
        <div className="demo-alert demo-alert-success">
          <strong>Registration Complete!</strong> Your account has been created (demo).
        </div>
        <div className="demo-card-muted demo-stack" style={{ gap: 6 }}>
          <div><strong>Name:</strong> {submittedUser.fullName}</div>
          <div><strong>Email:</strong> {submittedUser.email}</div>
          <div><strong>Created at:</strong> {submittedUser.registeredAt}</div>
        </div>
        <button type="button" className="demo-btn demo-btn-primary" onClick={handleReset}>
          Register Another Account
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="demo-card demo-stack" style={{ maxWidth: 520 }}>
      <div>
        <h3 className="demo-title">Create Account</h3>
        <p className="demo-subtitle">
          Errors appear on blur or after submitting so users aren&apos;t interrupted while typing.
        </p>
      </div>

      <div>
        <label className="demo-label" htmlFor="reg-name">Full Name</label>
        <input
          id="reg-name"
          name="fullName"
          type="text"
          className="demo-input"
          style={{ width: '100%', borderColor: showError('fullName') ? 'var(--danger)' : undefined }}
          value={values.fullName}
          onChange={handleChange}
          onBlur={handleBlur}
          placeholder="Alex Rivera"
        />
        {showError('fullName') && <div className="demo-error">{errors.fullName}</div>}
      </div>

      <div>
        <label className="demo-label" htmlFor="reg-email">Email</label>
        <input
          id="reg-email"
          name="email"
          type="email"
          className="demo-input"
          style={{ width: '100%', borderColor: showError('email') ? 'var(--danger)' : undefined }}
          value={values.email}
          onChange={handleChange}
          onBlur={handleBlur}
          placeholder="alex@example.com"
        />
        {showError('email') && <div className="demo-error">{errors.email}</div>}
      </div>

      <div className="demo-grid">
        <div>
          <label className="demo-label" htmlFor="reg-password">Password</label>
          <input
            id="reg-password"
            name="password"
            type="password"
            className="demo-input"
            style={{ width: '100%', borderColor: showError('password') ? 'var(--danger)' : undefined }}
            value={values.password}
            onChange={handleChange}
            onBlur={handleBlur}
            placeholder="Min 8 chars, A-Z, 0-9"
          />
          {showError('password') && <div className="demo-error">{errors.password}</div>}
        </div>

        <div>
          <label className="demo-label" htmlFor="reg-confirm">Confirm Password</label>
          <input
            id="reg-confirm"
            name="confirmPassword"
            type="password"
            className="demo-input"
            style={{ width: '100%', borderColor: showError('confirmPassword') ? 'var(--danger)' : undefined }}
            value={values.confirmPassword}
            onChange={handleChange}
            onBlur={handleBlur}
            placeholder="Re-enter password"
          />
          {showError('confirmPassword') && <div className="demo-error">{errors.confirmPassword}</div>}
        </div>
      </div>

      <div>
        <label className="demo-row" style={{ cursor: 'pointer', fontSize: 13 }}>
          <input
            type="checkbox"
            name="acceptTerms"
            checked={values.acceptTerms}
            onChange={handleChange}
            onBlur={handleBlur}
          />
          <span>I agree to the demo Terms of Service and Privacy Policy.</span>
        </label>
        {showError('acceptTerms') && <div className="demo-error">{errors.acceptTerms}</div>}
      </div>

      <div className="demo-row">
        <button type="submit" className="demo-btn demo-btn-primary">
          Create Account
        </button>
        <button type="button" className="demo-btn" onClick={handleReset}>
          Reset
        </button>
      </div>
    </form>
  );
}
