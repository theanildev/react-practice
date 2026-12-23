import React from 'react';

function getInitials(name) {
  return name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();
}

export default function ProfileCard({
  name,
  role,
  experienceYears,
  isAvailable,
  skills,
  social,
}) {
  return (
    <div className="demo-card demo-stack">
      <div className="demo-between">
        <div className="demo-row">
          <div
            style={{
              width: 44,
              height: 44,
              borderRadius: '50%',
              backgroundColor: '#4f46e5',
              color: '#fff',
              display: 'grid',
              placeItems: 'center',
              fontWeight: 700,
              flexShrink: 0,
            }}
          >
            {getInitials(name)}
          </div>
          <div>
            <h4 className="demo-title" style={{ marginBottom: 2 }}>
              {name}
            </h4>
            <span className="demo-muted">{role}</span>
          </div>
        </div>

        <span
          className={`demo-badge ${isAvailable ? 'demo-badge-green' : 'demo-badge-slate'}`}
        >
          {isAvailable ? 'Available' : 'Busy'}
        </span>
      </div>

      {/* Number & object props */}
      <div className="demo-muted">
        <strong>{experienceYears}</strong> {experienceYears === 1 ? 'year' : 'years'} experience ·{' '}
        {social.city} · <code>{social.github}</code>
      </div>

      {/* Array prop mapped into badges */}
      <div className="demo-row">
        {skills.map((skill) => (
          <span key={skill} className="demo-badge">
            {skill}
          </span>
        ))}
      </div>
    </div>
  );
}
