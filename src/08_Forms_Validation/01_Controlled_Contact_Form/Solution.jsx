import React, { useState } from 'react';

const INITIAL_FORM = {
  name: '',
  email: '',
  topic: 'General Inquiry',
  message: '',
};

const TOPICS = ['General Inquiry', 'Technical Support', 'Feature Request', 'Billing'];

export default function Solution() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [submitted, setSubmitted] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted({
      ...form,
      submittedAt: new Date().toLocaleTimeString(),
    });
  };

  const handleReset = () => {
    setForm(INITIAL_FORM);
    setSubmitted(null);
  };

  const isEmpty = !form.name.trim() && !form.email.trim() && !form.message.trim();

  return (
    <div className="demo-grid">
      {/* Left: Controlled Form */}
      <form onSubmit={handleSubmit} className="demo-card demo-stack">
        <div>
          <h3 className="demo-title">Contact Form</h3>
          <p className="demo-subtitle">Every field is controlled by a single React state object.</p>
        </div>

        <div>
          <label className="demo-label" htmlFor="cf-name">Full Name</label>
          <input
            id="cf-name"
            name="name"
            type="text"
            className="demo-input"
            style={{ width: '100%' }}
            placeholder="Jane Doe"
            value={form.name}
            onChange={handleChange}
            required
          />
        </div>

        <div>
          <label className="demo-label" htmlFor="cf-email">Email Address</label>
          <input
            id="cf-email"
            name="email"
            type="email"
            className="demo-input"
            style={{ width: '100%' }}
            placeholder="jane@example.com"
            value={form.email}
            onChange={handleChange}
            required
          />
        </div>

        <div>
          <label className="demo-label" htmlFor="cf-topic">Topic</label>
          <select
            id="cf-topic"
            name="topic"
            className="demo-select"
            style={{ width: '100%' }}
            value={form.topic}
            onChange={handleChange}
          >
            {TOPICS.map((topic) => (
              <option key={topic} value={topic}>
                {topic}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="demo-label" htmlFor="cf-message">Message</label>
          <textarea
            id="cf-message"
            name="message"
            rows={4}
            className="demo-textarea"
            style={{ width: '100%', resize: 'vertical' }}
            placeholder="Write your message here..."
            value={form.message}
            onChange={handleChange}
            required
          />
          <div className="demo-muted" style={{ textAlign: 'right', fontSize: 12 }}>
            {form.message.length} characters
          </div>
        </div>

        <div className="demo-row">
          <button type="submit" className="demo-btn demo-btn-primary">
            Send Message
          </button>
          <button type="button" className="demo-btn" onClick={handleReset}>
            Reset
          </button>
        </div>
      </form>

      {/* Right: Live Preview & Submit Summary */}
      <div className="demo-stack">
        <div className="demo-card-muted demo-stack">
          <div className="demo-between">
            <h4 className="demo-title" style={{ margin: 0 }}>Live Preview</h4>
            <span className="demo-badge">{form.topic}</span>
          </div>

          {isEmpty ? (
            <p className="demo-muted" style={{ margin: 0 }}>
              Start typing in the form to see a live preview of your message here.
            </p>
          ) : (
            <div className="demo-stack" style={{ gap: 6, fontSize: 14 }}>
              <div>
                <strong>From:</strong> {form.name || '—'}{' '}
                <span className="demo-muted">({form.email || 'no email'})</span>
              </div>
              <div>
                <strong>Topic:</strong> {form.topic}
              </div>
              <div className="demo-card" style={{ padding: 12, whiteSpace: 'pre-wrap' }}>
                {form.message || <span className="demo-muted">No message yet...</span>}
              </div>
            </div>
          )}
        </div>

        {submitted && (
          <div className="demo-alert demo-alert-success demo-stack" style={{ gap: 8 }}>
            <div>
              <strong>Message Submitted!</strong> ({submitted.submittedAt})
            </div>
            <pre className="demo-pre">{JSON.stringify(submitted, null, 2)}</pre>
          </div>
        )}
      </div>
    </div>
  );
}
