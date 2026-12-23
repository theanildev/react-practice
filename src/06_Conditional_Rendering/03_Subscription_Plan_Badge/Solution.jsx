import React, { useState } from 'react';

/**
 * Object lookup map replacing chained if/else or switch statements.
 */
const PLAN_CONFIG = {
  free: {
    name: 'Free',
    tagline: 'Great for exploring basics and personal experiments.',
    badgeText: 'Starter',
    badgeClass: 'demo-badge-slate',
    accentColor: '#64748b',
    monthlyPrice: 0,
    ctaLabel: 'Continue on Free',
    features: [
      'Up to 3 active sandboxes',
      'Community forum support',
      'Basic local progress saving',
    ],
  },
  pro: {
    name: 'Pro',
    tagline: 'Ideal for developers building production portfolios.',
    badgeText: 'Most Popular',
    badgeClass: 'demo-badge',
    accentColor: '#4f46e5',
    monthlyPrice: 19,
    ctaLabel: 'Upgrade to Pro',
    features: [
      'Unlimited sandboxes & projects',
      'Email support within 24 hours',
      'Cloud sync across devices',
      'Exportable certificates',
    ],
  },
  enterprise: {
    name: 'Enterprise',
    tagline: 'Built for engineering teams and bootcamps at scale.',
    badgeText: 'Team & SLA',
    badgeClass: 'demo-badge-green',
    accentColor: '#059669',
    monthlyPrice: 79,
    ctaLabel: 'Contact Sales',
    features: [
      'SSO & role-based access control',
      'Dedicated Slack channel & SLA',
      'Team progress analytics dashboard',
      'Custom private exercises',
      'Quarterly architecture reviews',
    ],
  },
};

const PLAN_KEYS = Object.keys(PLAN_CONFIG);

export default function Solution() {
  const [selectedPlan, setSelectedPlan] = useState('pro');
  const [billing, setBilling] = useState('monthly');

  // Safe object lookup with a fallback to avoid undefined crashes.
  const plan = PLAN_CONFIG[selectedPlan] || PLAN_CONFIG.free;
  const isAnnual = billing === 'annual';
  const displayedPrice = isAnnual
    ? Math.round(plan.monthlyPrice * 0.8)
    : plan.monthlyPrice;

  return (
    <div className="demo-stack">
      <div className="demo-card">
        <div className="demo-between" style={{ marginBottom: 14 }}>
          <div>
            <h3 className="demo-title">Subscription Plan Badge</h3>
            <p className="demo-subtitle">
              Uses an object lookup dictionary (<code>PLAN_CONFIG[selectedPlan]</code>) to render each tier.
            </p>
          </div>
          <label className="demo-row" style={{ cursor: 'pointer', fontSize: 13 }}>
            <input
              type="checkbox"
              checked={isAnnual}
              onChange={(e) => setBilling(e.target.checked ? 'annual' : 'monthly')}
            />
            Annual Billing
            <span className="demo-badge demo-badge-green">Save 20%</span>
          </label>
        </div>

        <div className="demo-row" style={{ marginBottom: 16 }}>
          {PLAN_KEYS.map((key) => (
            <button
              key={key}
              type="button"
              className={`demo-pill-btn ${selectedPlan === key ? 'active' : ''}`}
              onClick={() => setSelectedPlan(key)}
            >
              {PLAN_CONFIG[key].name}
            </button>
          ))}
        </div>

        <div
          className="demo-card-muted"
          style={{
            borderTop: `4px solid ${plan.accentColor}`,
            padding: 20,
          }}
        >
          <div className="demo-between" style={{ marginBottom: 8 }}>
            <div>
              <h4 style={{ margin: 0, fontSize: 22 }}>{plan.name} Plan</h4>
              <p className="demo-muted" style={{ margin: '4px 0 0' }}>
                {plan.tagline}
              </p>
            </div>
            <span className={`demo-badge ${plan.badgeClass}`}>{plan.badgeText}</span>
          </div>

          <div style={{ margin: '16px 0' }}>
            <span style={{ fontSize: 36, fontWeight: 800, color: plan.accentColor }}>
              ${displayedPrice}
            </span>
            <span className="demo-muted"> / month</span>
            {isAnnual && plan.monthlyPrice > 0 && (
              <div className="demo-muted" style={{ fontSize: 12 }}>
                Billed annually (${displayedPrice * 12}/year — normally ${plan.monthlyPrice}/mo)
              </div>
            )}
          </div>

          <ul style={{ margin: '0 0 18px', paddingLeft: 20 }}>
            {plan.features.map((feature) => (
              <li key={feature} style={{ marginBottom: 6, fontSize: 14 }}>
                {feature}
              </li>
            ))}
          </ul>

          <button
            type="button"
            className="demo-btn"
            style={{ background: plan.accentColor, color: '#fff', borderColor: plan.accentColor }}
          >
            {plan.ctaLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
