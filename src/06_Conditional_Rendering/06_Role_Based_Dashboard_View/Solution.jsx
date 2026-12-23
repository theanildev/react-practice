import React, { useState } from 'react';

const ROLE_PERMISSIONS = {
  viewer: {
    label: 'Viewer',
    badge: 'demo-badge-slate',
    summary: 'Read-only access. Action controls are hidden.',
    canEdit: false,
    canPublish: false,
    canDelete: false,
  },
  editor: {
    label: 'Editor',
    badge: 'demo-badge-amber',
    summary: 'Can edit titles and toggle published status.',
    canEdit: true,
    canPublish: true,
    canDelete: false,
  },
  admin: {
    label: 'Admin',
    badge: 'demo-badge-green',
    summary: 'Full permissions including permanent article deletion.',
    canEdit: true,
    canPublish: true,
    canDelete: true,
  },
};

const INITIAL_ARTICLES = [
  { id: 1, title: 'Understanding useEffect Cleanup', author: 'Maya', status: 'Published' },
  { id: 2, title: 'React Event Bubbling Guide', author: 'Liam', status: 'Draft' },
  { id: 3, title: 'Patterns for Conditional Rendering', author: 'Noah', status: 'Published' },
];

export default function Solution() {
  const [role, setRole] = useState('editor');
  const [articles, setArticles] = useState(INITIAL_ARTICLES);
  const [notice, setNotice] = useState('Switch roles above to see available controls update.');

  const perms = ROLE_PERMISSIONS[role] || ROLE_PERMISSIONS.viewer;

  const handleEdit = (article) => {
    const nextTitle = article.title.endsWith(' (Updated)')
      ? article.title.replace(' (Updated)', '')
      : `${article.title} (Updated)`;
    setArticles((prev) =>
      prev.map((item) => (item.id === article.id ? { ...item, title: nextTitle } : item))
    );
    setNotice(`${perms.label} edited "${article.title}".`);
  };

  const handleTogglePublish = (article) => {
    const nextStatus = article.status === 'Published' ? 'Draft' : 'Published';
    setArticles((prev) =>
      prev.map((item) => (item.id === article.id ? { ...item, status: nextStatus } : item))
    );
    setNotice(`${perms.label} set "${article.title}" to ${nextStatus}.`);
  };

  const handleDelete = (article) => {
    setArticles((prev) => prev.filter((item) => item.id !== article.id));
    setNotice(`${perms.label} deleted "${article.title}".`);
  };

  const handleRestore = () => {
    setArticles(INITIAL_ARTICLES);
    setNotice('Sample articles restored.');
  };

  return (
    <div className="demo-stack">
      <div className="demo-card">
        <div className="demo-between" style={{ marginBottom: 14 }}>
          <div>
            <h3 className="demo-title">Role-Based Dashboard View</h3>
            <p className="demo-subtitle">
              Controls appear or disappear dynamically based on the active permission map.
            </p>
          </div>
          <span className={`demo-badge ${perms.badge}`}>Active Role: {perms.label}</span>
        </div>

        <div className="demo-row" style={{ marginBottom: 14 }}>
          {Object.keys(ROLE_PERMISSIONS).map((key) => (
            <button
              key={key}
              type="button"
              className={`demo-pill-btn ${role === key ? 'active' : ''}`}
              onClick={() => {
                setRole(key);
                setNotice(`Switched view to ${ROLE_PERMISSIONS[key].label}.`);
              }}
            >
              {ROLE_PERMISSIONS[key].label}
            </button>
          ))}
        </div>

        <div className="demo-grid" style={{ marginBottom: 14 }}>
          <div className="demo-card-muted demo-between">
            <span>Edit</span>
            <span className={`demo-badge ${perms.canEdit ? 'demo-badge-green' : 'demo-badge-red'}`}>
              {perms.canEdit ? 'Allowed' : 'Hidden'}
            </span>
          </div>
          <div className="demo-card-muted demo-between">
            <span>Publish</span>
            <span className={`demo-badge ${perms.canPublish ? 'demo-badge-green' : 'demo-badge-red'}`}>
              {perms.canPublish ? 'Allowed' : 'Hidden'}
            </span>
          </div>
          <div className="demo-card-muted demo-between">
            <span>Delete</span>
            <span className={`demo-badge ${perms.canDelete ? 'demo-badge-green' : 'demo-badge-red'}`}>
              {perms.canDelete ? 'Allowed' : 'Hidden'}
            </span>
          </div>
        </div>

        <div className="demo-alert demo-alert-info" style={{ marginBottom: 14 }}>
          <strong>{perms.label}:</strong> {perms.summary} — <em>{notice}</em>
        </div>

        {articles.length === 0 ? (
          <div className="demo-card-muted" style={{ textAlign: 'center', padding: 24 }}>
            <p className="demo-muted" style={{ margin: '0 0 12px' }}>All articles were deleted.</p>
            <button type="button" className="demo-btn demo-btn-primary demo-btn-sm" onClick={handleRestore}>
              Restore Sample Articles
            </button>
          </div>
        ) : (
          <div className="demo-table-wrap">
            <table className="demo-table">
              <thead>
                <tr>
                  <th>Title</th>
                  <th>Author</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {articles.map((article) => (
                  <tr key={article.id}>
                    <td><strong>{article.title}</strong></td>
                    <td>{article.author}</td>
                    <td>
                      <span
                        className={`demo-badge ${
                          article.status === 'Published' ? 'demo-badge-green' : 'demo-badge-amber'
                        }`}
                      >
                        {article.status}
                      </span>
                    </td>
                    <td>
                      {!perms.canEdit && !perms.canPublish && !perms.canDelete ? (
                        <span className="demo-muted">View Only</span>
                      ) : (
                        <div className="demo-row">
                          {perms.canEdit && (
                            <button
                              type="button"
                              className="demo-btn demo-btn-sm"
                              onClick={() => handleEdit(article)}
                            >
                              Edit
                            </button>
                          )}
                          {perms.canPublish && (
                            <button
                              type="button"
                              className="demo-btn demo-btn-sm demo-btn-primary"
                              onClick={() => handleTogglePublish(article)}
                            >
                              {article.status === 'Published' ? 'Unpublish' : 'Publish'}
                            </button>
                          )}
                          {perms.canDelete && (
                            <button
                              type="button"
                              className="demo-btn demo-btn-sm demo-btn-danger"
                              onClick={() => handleDelete(article)}
                            >
                              Delete
                            </button>
                          )}
                        </div>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
