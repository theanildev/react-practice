import React, { useState, useCallback } from 'react';
import { useForm } from './useForm';

const REGISTER_INITIAL = {
  fullName: '',
  email: '',
  password: '',
  confirmPassword: '',
};

const FEEDBACK_INITIAL = {
  subject: 'Bug Report',
  rating: '5',
  message: '',
};

function validateRegister(values) {
  const errs = {};
  if (!values.fullName.trim()) {
    errs.fullName = 'Full name is required.';
  } else if (values.fullName.trim().length < 2) {
    errs.fullName = 'Enter at least 2 characters.';
  }
  if (!values.email.trim()) {
    errs.email = 'Email is required.';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
    errs.email = 'Enter a valid email address.';
  }
  if (!values.password) {
    errs.password = 'Password is required.';
  } else if (values.password.length < 6) {
    errs.password = 'Password must be at least 6 characters.';
  }
  if (values.confirmPassword !== values.password) {
    errs.confirmPassword = 'Passwords must match.';
  }
  return errs;
}

function validateFeedback(values) {
  const errs = {};
  if (!values.subject.trim()) errs.subject = 'Please pick a subject.';
  if (!values.message.trim()) {
    errs.message = 'Feedback message is required.';
  } else if (values.message.trim().length < 10) {
    errs.message = 'Please write at least 10 characters.';
  }
  return errs;
}

export default function Solution() {
  const [activeTab, setActiveTab] = useState('register');
  const [registerResult, setRegisterResult] = useState(null);
  const [feedbackResult, setFeedbackResult] = useState(null);

  const onRegisterSubmit = useCallback((data) => {
    setRegisterResult({
      fullName: data.fullName,
      email: data.email,
      passwordLength: data.password.length,
    });
  }, []);

  const onFeedbackSubmit = useCallback((data) => {
    setFeedbackResult(data);
  }, []);

  const registerForm = useForm({
    initialValues: REGISTER_INITIAL,
    validate: validateRegister,
    onSubmit: onRegisterSubmit,
  });

  const feedbackForm = useForm({
    initialValues: FEEDBACK_INITIAL,
    validate: validateFeedback,
    onSubmit: onFeedbackSubmit,
  });

  return (
    <div className="demo-stack">
      <div className="demo-card">
        <div className="demo-between">
          <div>
            <h3 className="demo-title">Generic useForm Hook</h3>
            <p className="demo-subtitle" style={{ marginBottom: 0 }}>
              One reusable hook powers both Registration and Feedback forms with independent validation schemas.
            </p>
          </div>
          <div className="demo-row">
            <button
              className={`demo-pill-btn ${activeTab === 'register' ? 'active' : ''}`}
              onClick={() => setActiveTab('register')}
            >
              Registration Form
            </button>
            <button
              className={`demo-pill-btn ${activeTab === 'feedback' ? 'active' : ''}`}
              onClick={() => setActiveTab('feedback')}
            >
              Feedback Form
            </button>
          </div>
        </div>
      </div>

      {activeTab === 'register' ? (
        <div className="demo-card">
          <form onSubmit={registerForm.handleSubmit} className="demo-stack" noValidate>
            <div>
              <label className="demo-label" htmlFor="reg-name">Full Name</label>
              <input
                id="reg-name"
                name="fullName"
                className="demo-input"
                style={{ width: '100%' }}
                value={registerForm.values.fullName}
                onChange={registerForm.handleChange}
                onBlur={registerForm.handleBlur}
                placeholder="Jane Doe"
              />
              {registerForm.touched.fullName && registerForm.errors.fullName && (
                <div className="demo-error">{registerForm.errors.fullName}</div>
              )}
            </div>

            <div>
              <label className="demo-label" htmlFor="reg-email">Email</label>
              <input
                id="reg-email"
                name="email"
                type="email"
                className="demo-input"
                style={{ width: '100%' }}
                value={registerForm.values.email}
                onChange={registerForm.handleChange}
                onBlur={registerForm.handleBlur}
                placeholder="jane@example.com"
              />
              {registerForm.touched.email && registerForm.errors.email && (
                <div className="demo-error">{registerForm.errors.email}</div>
              )}
            </div>

            <div className="demo-grid">
              <div>
                <label className="demo-label" htmlFor="reg-pass">Password</label>
                <input
                  id="reg-pass"
                  name="password"
                  type="password"
                  className="demo-input"
                  style={{ width: '100%' }}
                  value={registerForm.values.password}
                  onChange={registerForm.handleChange}
                  onBlur={registerForm.handleBlur}
                  placeholder="Min 6 characters"
                />
                {registerForm.touched.password && registerForm.errors.password && (
                  <div className="demo-error">{registerForm.errors.password}</div>
                )}
              </div>

              <div>
                <label className="demo-label" htmlFor="reg-confirm">Confirm Password</label>
                <input
                  id="reg-confirm"
                  name="confirmPassword"
                  type="password"
                  className="demo-input"
                  style={{ width: '100%' }}
                  value={registerForm.values.confirmPassword}
                  onChange={registerForm.handleChange}
                  onBlur={registerForm.handleBlur}
                  placeholder="Repeat password"
                />
                {registerForm.touched.confirmPassword && registerForm.errors.confirmPassword && (
                  <div className="demo-error">{registerForm.errors.confirmPassword}</div>
                )}
              </div>
            </div>

            <div className="demo-row">
              <button type="submit" className="demo-btn demo-btn-primary">
                Create Account
              </button>
              <button
                type="button"
                className="demo-btn"
                onClick={() => {
                  registerForm.resetForm();
                  setRegisterResult(null);
                }}
              >
                Reset
              </button>
              <span className={`demo-badge ${registerForm.isValid ? 'demo-badge-green' : 'demo-badge-amber'}`}>
                {registerForm.isValid ? 'Ready to submit' : 'Has validation errors'}
              </span>
            </div>
          </form>

          {registerResult && (
            <div className="demo-alert demo-alert-success" style={{ marginTop: 14 }}>
              <strong>Account validated!</strong> Submitted payload:
              <pre className="demo-pre" style={{ marginTop: 8 }}>
                {JSON.stringify(registerResult, null, 2)}
              </pre>
            </div>
          )}
        </div>
      ) : (
        <div className="demo-card">
          <form onSubmit={feedbackForm.handleSubmit} className="demo-stack" noValidate>
            <div className="demo-grid">
              <div>
                <label className="demo-label" htmlFor="fb-subject">Subject</label>
                <select
                  id="fb-subject"
                  name="subject"
                  className="demo-select"
                  style={{ width: '100%' }}
                  value={feedbackForm.values.subject}
                  onChange={feedbackForm.handleChange}
                  onBlur={feedbackForm.handleBlur}
                >
                  <option value="Bug Report">Bug Report</option>
                  <option value="Feature Request">Feature Request</option>
                  <option value="General Praise">General Praise</option>
                </select>
                {feedbackForm.touched.subject && feedbackForm.errors.subject && (
                  <div className="demo-error">{feedbackForm.errors.subject}</div>
                )}
              </div>

              <div>
                <label className="demo-label" htmlFor="fb-rating">Rating</label>
                <select
                  id="fb-rating"
                  name="rating"
                  className="demo-select"
                  style={{ width: '100%' }}
                  value={feedbackForm.values.rating}
                  onChange={feedbackForm.handleChange}
                  onBlur={feedbackForm.handleBlur}
                >
                  {[5, 4, 3, 2, 1].map((n) => (
                    <option key={n} value={String(n)}>
                      {n} / 5 Stars
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="demo-label" htmlFor="fb-message">Message</label>
              <textarea
                id="fb-message"
                name="message"
                rows={4}
                className="demo-textarea"
                style={{ width: '100%' }}
                value={feedbackForm.values.message}
                onChange={feedbackForm.handleChange}
                onBlur={feedbackForm.handleBlur}
                placeholder="Share your feedback (at least 10 characters)..."
              />
              {feedbackForm.touched.message && feedbackForm.errors.message && (
                <div className="demo-error">{feedbackForm.errors.message}</div>
              )}
            </div>

            <div className="demo-row">
              <button type="submit" className="demo-btn demo-btn-primary">
                Send Feedback
              </button>
              <button
                type="button"
                className="demo-btn"
                onClick={() => {
                  feedbackForm.resetForm();
                  setFeedbackResult(null);
                }}
              >
                Reset
              </button>
            </div>
          </form>

          {feedbackResult && (
            <div className="demo-alert demo-alert-success" style={{ marginTop: 14 }}>
              <strong>Feedback sent!</strong>
              <pre className="demo-pre" style={{ marginTop: 8 }}>
                {JSON.stringify(feedbackResult, null, 2)}
              </pre>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
