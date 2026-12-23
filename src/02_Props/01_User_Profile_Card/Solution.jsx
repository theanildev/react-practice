import React, { useState } from 'react';
import ProfileCard from './ProfileCard';

const TEAM_PROFILES = [
  {
    id: 1,
    name: 'Maya Patel',
    role: 'UI Engineer',
    experienceYears: 4,
    isAvailable: true,
    skills: ['React', 'CSS', 'Figma'],
    social: { city: 'Bengaluru', github: '@mayap' },
  },
  {
    id: 2,
    name: 'Daniel Kim',
    role: 'Full-Stack Developer',
    experienceYears: 6,
    isAvailable: false,
    skills: ['React', 'Node.js', 'SQL'],
    social: { city: 'Seoul', github: '@dkim' },
  },
  {
    id: 3,
    name: 'Sara Lopez',
    role: 'Frontend Intern',
    experienceYears: 1,
    isAvailable: true,
    skills: ['JavaScript', 'JSX', 'Git'],
    social: { city: 'Austin', github: '@saralopez' },
  },
];

export default function Solution() {
  const [onlyAvailable, setOnlyAvailable] = useState(false);

  const visibleProfiles = onlyAvailable
    ? TEAM_PROFILES.filter((profile) => profile.isAvailable)
    : TEAM_PROFILES;

  return (
    <div className="demo-stack">
      <div className="demo-between">
        <div>
          <h3 className="demo-title">Team Directory</h3>
          <p className="demo-subtitle" style={{ marginBottom: 0 }}>
            Passing string, number, boolean, array, and object props to <code>ProfileCard</code>.
          </p>
        </div>

        <button
          type="button"
          className={`demo-pill-btn ${onlyAvailable ? 'active' : ''}`}
          onClick={() => setOnlyAvailable((prev) => !prev)}
        >
          {onlyAvailable ? 'Showing Available Only' : 'Show Available Only'}
        </button>
      </div>

      <div className="demo-grid">
        {visibleProfiles.map((profile) => (
          <ProfileCard
            key={profile.id}
            name={profile.name}
            role={profile.role}
            experienceYears={profile.experienceYears}
            isAvailable={profile.isAvailable}
            skills={profile.skills}
            social={profile.social}
          />
        ))}
      </div>
    </div>
  );
}
