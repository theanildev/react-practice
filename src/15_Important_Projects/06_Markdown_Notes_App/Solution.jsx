import React, { useState, useMemo, useEffect } from 'react';

const STORAGE_KEY = 'rp_15_notes';

const INITIAL_NOTES = [
  {
    id: 1,
    title: 'React Hooks Cheat Sheet',
    tags: ['react', 'hooks'],
    updatedAt: '2026-04-06',
    body: `# React Hooks Notes

Remember the **two rules of hooks**:
- Only call hooks at the top level
- Only call hooks from React functions

> Custom hooks start with \`use\` so React can lint them safely.

## Quick Snippet
\`\`\`js
const [open, setOpen] = useState(false);
\`\`\`
`,
  },
  {
    id: 2,
    title: 'Weekend Project Ideas',
    tags: ['ideas', 'frontend'],
    updatedAt: '2026-04-05',
    body: `## Ideas to Build
- Expense tracker with *category charts*
- Markdown journal saved to **localStorage**
- Pomodoro timer with audio alerts

### Next Step
Pick one idea and sketch the component tree first!
`,
  },
];

function loadNotes() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return INITIAL_NOTES;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : INITIAL_NOTES;
  } catch {
    return INITIAL_NOTES;
  }
}

/**
 * Safely converts inline **bold**, *italic*, and `code` tokens into React elements.
 * Uses pure JSX elements so user content is automatically escaped by React.
 */
function renderInlineTokens(text) {
  const parts = text.split(/(`[^`]+`|\*\*[^*]+\*\*|\*[^*]+\*)/g);
  return parts.map((part, idx) => {
    if (part.startsWith('`') && part.endsWith('`') && part.length >= 2) {
      return (
        <code key={idx} className="rp-inline-code">
          {part.slice(1, -1)}
        </code>
      );
    }
    if (part.startsWith('**') && part.endsWith('**') && part.length >= 4) {
      return <strong key={idx}>{part.slice(2, -2)}</strong>;
    }
    if (part.startsWith('*') && part.endsWith('*') && part.length >= 2) {
      return <em key={idx}>{part.slice(1, -1)}</em>;
    }
    return part;
  });
}

function SafeMarkdownPreview({ content }) {
  const lines = content.replace(/\r\n/g, '\n').split('\n');
  const elements = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];

    if (line.trim().startsWith('```')) {
      const codeLines = [];
      i += 1;
      while (i < lines.length && !lines[i].trim().startsWith('```')) {
        codeLines.push(lines[i]);
        i += 1;
      }
      elements.push(
        <pre key={`code-${i}`} className="demo-pre" style={{ margin: '10px 0' }}>
          <code>{codeLines.join('\n')}</code>
        </pre>
      );
      i += 1;
      continue;
    }

    if (line.startsWith('### ')) {
      elements.push(<h4 key={i} style={{ margin: '12px 0 6px' }}>{renderInlineTokens(line.slice(4))}</h4>);
      i += 1;
      continue;
    }
    if (line.startsWith('## ')) {
      elements.push(<h3 key={i} style={{ margin: '14px 0 6px' }}>{renderInlineTokens(line.slice(3))}</h3>);
      i += 1;
      continue;
    }
    if (line.startsWith('# ')) {
      elements.push(<h2 key={i} style={{ margin: '0 0 10px', borderBottom: '1px solid var(--border)', paddingBottom: 6 }}>{renderInlineTokens(line.slice(2))}</h2>);
      i += 1;
      continue;
    }

    if (/^[-*]\s+/.test(line.trim())) {
      const items = [];
      while (i < lines.length && /^[-*]\s+/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^[-*]\s+/, ''));
        i += 1;
      }
      elements.push(
        <ul key={`ul-${i}`} style={{ margin: '8px 0', paddingLeft: 20 }}>
          {items.map((item, idx) => (
            <li key={idx}>{renderInlineTokens(item)}</li>
          ))}
        </ul>
      );
      continue;
    }

    if (line.trim().startsWith('> ')) {
      elements.push(
        <blockquote key={i} className="rp-blockquote">
          {renderInlineTokens(line.trim().slice(2))}
        </blockquote>
      );
      i += 1;
      continue;
    }

    if (!line.trim()) {
      i += 1;
      continue;
    }

    elements.push(<p key={i} style={{ margin: '8px 0' }}>{renderInlineTokens(line)}</p>);
    i += 1;
  }

  return <div>{elements.length ? elements : <span className="demo-muted">Start typing Markdown on the left...</span>}</div>;
}

export default function Solution() {
  const [notes, setNotes] = useState(loadNotes);
  const [activeId, setActiveId] = useState(() => loadNotes()[0]?.id ?? null);
  const [search, setSearch] = useState('');
  const [tagFilter, setTagFilter] = useState('All');

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
    } catch {
      // Ignore storage quota issues
    }
  }, [notes]);

  const allTags = useMemo(() => {
    const set = new Set();
    notes.forEach((n) => n.tags.forEach((t) => set.add(t)));
    return ['All', ...Array.from(set)];
  }, [notes]);

  const filteredNotes = useMemo(() => {
    const q = search.trim().toLowerCase();
    return notes.filter((note) => {
      const matchesTag = tagFilter === 'All' || note.tags.includes(tagFilter);
      const matchesSearch =
        !q ||
        note.title.toLowerCase().includes(q) ||
        note.body.toLowerCase().includes(q) ||
        note.tags.some((t) => t.toLowerCase().includes(q));
      return matchesTag && matchesSearch;
    });
  }, [notes, search, tagFilter]);

  const activeNote = notes.find((n) => n.id === activeId) || filteredNotes[0] || null;

  const createNote = () => {
    const next = {
      id: Date.now(),
      title: 'Untitled Note',
      tags: ['notes'],
      updatedAt: new Date().toISOString().slice(0, 10),
      body: '# Untitled Note\n\nWrite your **Markdown** thoughts here!\n',
    };
    setNotes((prev) => [next, ...prev]);
    setActiveId(next.id);
    setTagFilter('All');
    setSearch('');
  };

  const updateActive = (patch) => {
    if (!activeNote) return;
    const today = new Date().toISOString().slice(0, 10);
    setNotes((prev) =>
      prev.map((note) => (note.id === activeNote.id ? { ...note, ...patch, updatedAt: today } : note))
    );
  };

  const deleteNote = (id) => {
    setNotes((prev) => {
      const next = prev.filter((n) => n.id !== id);
      if (activeId === id) {
        setActiveId(next[0]?.id ?? null);
      }
      return next;
    });
  };

  return (
    <div className="demo-stack">
      <div className="demo-card">
        <div className="demo-between">
          <div>
            <h3 className="demo-title">Markdown Notes App (Safe Pure-React Preview)</h3>
            <p className="demo-subtitle" style={{ marginBottom: 0 }}>
              Persisted under <code>rp_15_notes</code> and rendered cleanly into escaped React JSX elements.
            </p>
          </div>
          <button className="demo-btn demo-btn-primary demo-btn-sm" onClick={createNote}>
            + New Note
          </button>
        </div>

        <div className="demo-row" style={{ marginTop: 12 }}>
          <input
            className="demo-input"
            style={{ flex: 1, minWidth: 200 }}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search notes or tags..."
          />
          <div className="demo-row" style={{ gap: 6 }}>
            {allTags.map((tag) => (
              <button
                key={tag}
                className={`demo-pill-btn ${tagFilter === tag ? 'active' : ''}`}
                onClick={() => setTagFilter(tag)}
              >
                {tag === 'All' ? 'All' : `#${tag}`}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Note selector pills */}
      <div className="demo-row">
        {filteredNotes.length === 0 ? (
          <div className="demo-alert demo-alert-info" style={{ width: '100%' }}>
            No notes match your search or tag filter.
          </div>
        ) : (
          filteredNotes.map((note) => (
            <button
              key={note.id}
              className={`demo-btn demo-btn-sm ${activeNote?.id === note.id ? 'demo-btn-primary' : ''}`}
              onClick={() => setActiveId(note.id)}
            >
              {note.title || 'Untitled'}
            </button>
          ))
        )}
      </div>

      {activeNote && (
        <div className="demo-card demo-stack">
          <div className="demo-row" style={{ alignItems: 'flex-end' }}>
            <div style={{ flex: 2, minWidth: 180 }}>
              <label className="demo-label" htmlFor="md-title">Title</label>
              <input
                id="md-title"
                className="demo-input"
                style={{ width: '100%' }}
                value={activeNote.title}
                onChange={(e) => updateActive({ title: e.target.value })}
              />
            </div>
            <div style={{ flex: 1, minWidth: 160 }}>
              <label className="demo-label" htmlFor="md-tags">Tags (comma separated)</label>
              <input
                id="md-tags"
                className="demo-input"
                style={{ width: '100%' }}
                value={activeNote.tags.join(', ')}
                onChange={(e) =>
                  updateActive({
                    tags: e.target.value
                      .split(',')
                      .map((t) => t.trim().toLowerCase())
                      .filter(Boolean),
                  })
                }
              />
            </div>
            <button
              className="demo-btn demo-btn-danger demo-btn-sm"
              onClick={() => deleteNote(activeNote.id)}
            >
              Delete Note
            </button>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
              gap: 14,
            }}
          >
            <div>
              <div className="demo-label">Markdown Editor</div>
              <textarea
                className="demo-textarea"
                rows={12}
                style={{ width: '100%', fontFamily: 'var(--font-mono)', fontSize: 13 }}
                value={activeNote.body}
                onChange={(e) => updateActive({ body: e.target.value })}
              />
            </div>

            <div>
              <div className="demo-between" style={{ marginBottom: 4 }}>
                <span className="demo-label" style={{ marginBottom: 0 }}>Live Preview</span>
                <span className="demo-muted" style={{ fontSize: 11 }}>Updated {activeNote.updatedAt}</span>
              </div>
              <div
                className="demo-card-muted"
                style={{ minHeight: 238, maxHeight: 340, overflowY: 'auto', fontSize: 14 }}
              >
                <SafeMarkdownPreview content={activeNote.body} />
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
