import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const LABEL_MAP = {
  docs: 'Documentation',
  react: 'React',
  hooks: 'Hooks',
  router: 'Router',
  redux: 'Redux Toolkit',
};

function formatSegment(segment) {
  if (LABEL_MAP[segment]) return LABEL_MAP[segment];
  return segment.charAt(0).toUpperCase() + segment.slice(1).replace(/-/g, ' ');
}

/**
 * Automatically builds a clickable breadcrumb trail from the current pathname.
 */
export default function Breadcrumbs() {
  const { pathname } = useLocation();
  const segments = pathname.split('/').filter(Boolean);

  return (
    <nav aria-label="Breadcrumb" className="demo-row" style={{ gap: 6, fontSize: 13 }}>
      {segments.length === 0 ? (
        <strong>Home</strong>
      ) : (
        <Link to="/" style={{ color: '#4f46e5', textDecoration: 'none' }}>
          Home
        </Link>
      )}

      {segments.map((segment, index) => {
        const pathTo = `/${segments.slice(0, index + 1).join('/')}`;
        const isLast = index === segments.length - 1;

        return (
          <React.Fragment key={pathTo}>
            <span className="demo-muted">/</span>
            {isLast ? (
              <strong>{formatSegment(segment)}</strong>
            ) : (
              <Link to={pathTo} style={{ color: '#4f46e5', textDecoration: 'none' }}>
                {formatSegment(segment)}
              </Link>
            )}
          </React.Fragment>
        );
      })}
    </nav>
  );
}
