import React, { Suspense, useEffect, useMemo, useState } from 'react';
import ErrorBoundary from './components/ErrorBoundary.jsx';
import MarkdownViewer from './components/MarkdownViewer.jsx';
import { buildQuestionCatalog } from './utils/questionLoader.js';

const { questions: ALL_QUESTIONS, topics: ALL_TOPICS } = buildQuestionCatalog();

const STORAGE_KEY_COMPLETED = 'react_practice_completed_v1';

function loadCompletedIds() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY_COMPLETED);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [selectedId, setSelectedId] = useState(ALL_QUESTIONS[0]?.id || '');
  const [activeTab, setActiveTab] = useState('preview'); // 'preview' | 'question' | 'code'
  const [searchTerm, setSearchTerm] = useState('');
  const [difficultyFilter, setDifficultyFilter] = useState('All');
  const [selectedTopic, setSelectedTopic] = useState('All');
  const [completedIds, setCompletedIds] = useState(loadCompletedIds);
  const [sourceCode, setSourceCode] = useState({});
  const [activeSourceFile, setActiveSourceFile] = useState('Solution.jsx');
  const [resetCount, setResetCount] = useState(0);
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const selectedQuestion = useMemo(
    () => ALL_QUESTIONS.find((q) => q.id === selectedId) || null,
    [selectedId]
  );

  // Persist practice progress in localStorage
  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY_COMPLETED, JSON.stringify(completedIds));
    } catch {
      // Ignore storage quota errors
    }
  }, [completedIds]);

  // Lazy-load the selected question's React component
  const LazySolution = useMemo(() => {
    if (!selectedQuestion) return null;
    return React.lazy(selectedQuestion.loadSolution);
  }, [selectedQuestion]);

  // Lazy-load raw source files whenever the user opens the Code tab
  useEffect(() => {
    if (!selectedQuestion || activeTab !== 'code') return;

    let cancelled = false;
    async function loadSources() {
      const entries = {};
      for (const file of selectedQuestion.sourceFiles) {
        entries[file.fileName] = await file.loadSource();
      }
      if (!cancelled) {
        setSourceCode(entries);
        setActiveSourceFile(selectedQuestion.sourceFiles[0]?.fileName || 'Solution.jsx');
      }
    }
    loadSources();

    return () => {
      cancelled = true;
    };
  }, [selectedQuestion, activeTab]);

  // Filter questions by search query, topic, and difficulty
  const filteredTopics = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();
    return ALL_TOPICS.filter((topic) => selectedTopic === 'All' || topic.folder === selectedTopic)
      .map((topic) => ({
        ...topic,
        questions: topic.questions.filter((q) => {
          const matchesDiff = difficultyFilter === 'All' || q.difficulty === difficultyFilter;
          const matchesQuery =
            !query ||
            q.title.toLowerCase().includes(query) ||
            q.topicTitle.toLowerCase().includes(query) ||
            q.questionFolder.toLowerCase().includes(query) ||
            q.summary.toLowerCase().includes(query);
          return matchesDiff && matchesQuery;
        }),
      }))
      .filter((topic) => topic.questions.length > 0);
  }, [searchTerm, difficultyFilter, selectedTopic]);

  const flatFiltered = useMemo(
    () => filteredTopics.flatMap((t) => t.questions),
    [filteredTopics]
  );

  const stats = useMemo(() => {
    const beginner = ALL_QUESTIONS.filter((q) => q.difficulty === 'Beginner').length;
    const intermediate = ALL_QUESTIONS.filter((q) => q.difficulty === 'Intermediate').length;
    const advanced = ALL_QUESTIONS.filter((q) => q.difficulty === 'Advanced').length;
    return { beginner, intermediate, advanced };
  }, []);

  function toggleCompleted(id) {
    setCompletedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  }

  function handleSelectQuestion(id) {
    setSelectedId(id);
    setResetCount(0);
    setActiveTab('preview');
  }

  function goRelative(offset) {
    const idx = flatFiltered.findIndex((q) => q.id === selectedId);
    if (idx === -1) {
      if (flatFiltered[0]) handleSelectQuestion(flatFiltered[0].id);
      return;
    }
    const next = flatFiltered[idx + offset];
    if (next) handleSelectQuestion(next.id);
  }

  const currentIdx = flatFiltered.findIndex((q) => q.id === selectedId);
  const isCompleted = selectedQuestion ? completedIds.includes(selectedQuestion.id) : false;

  return (
    <div className={`rp-shell ${sidebarOpen ? '' : 'rp-sidebar-collapsed'}`}>
      {/* Sidebar */}
      <aside className="rp-sidebar" aria-label="Practice topics navigation">
        <div className="rp-brand">
          <div className="rp-logo" aria-hidden="true">⚛</div>
          <div>
            <h1>React Practice Lab</h1>
            <p>
              {ALL_QUESTIONS.length} questions · {ALL_TOPICS.length} topics
            </p>
          </div>
        </div>

        <div className="rp-progress-box">
          <div className="rp-progress-meta">
            <span>Progress</span>
            <strong>
              {completedIds.length} / {ALL_QUESTIONS.length}
            </strong>
          </div>
          <div className="rp-progress-track">
            <div
              className="rp-progress-fill"
              style={{
                width: `${ALL_QUESTIONS.length ? (completedIds.length / ALL_QUESTIONS.length) * 100 : 0}%`,
              }}
            />
          </div>
          <div className="rp-stat-pills">
            <span className="diff-badge diff-beginner">{stats.beginner} Easy</span>
            <span className="diff-badge diff-intermediate">{stats.intermediate} Med</span>
            <span className="diff-badge diff-advanced">{stats.advanced} Adv</span>
          </div>
        </div>

        <div className="rp-filters">
          <input
            type="search"
            className="rp-search"
            placeholder="Search questions..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            aria-label="Search practice questions"
          />
          <div className="rp-filter-row">
            <select
              value={difficultyFilter}
              onChange={(e) => setDifficultyFilter(e.target.value)}
              aria-label="Filter by difficulty"
            >
              <option value="All">All Levels</option>
              <option value="Beginner">Beginner</option>
              <option value="Intermediate">Intermediate</option>
              <option value="Advanced">Advanced</option>
            </select>
            <select
              value={selectedTopic}
              onChange={(e) => setSelectedTopic(e.target.value)}
              aria-label="Filter by topic"
            >
              <option value="All">All Topics</option>
              {ALL_TOPICS.map((t) => (
                <option key={t.folder} value={t.folder}>
                  {t.folder.slice(0, 2)}. {t.title}
                </option>
              ))}
            </select>
          </div>
        </div>

        <nav className="rp-nav-list">
          {filteredTopics.length === 0 ? (
            <p className="rp-empty-nav">No matching questions found.</p>
          ) : (
            filteredTopics.map((topic) => (
              <div key={topic.folder} className="rp-topic-group">
                <div className="rp-topic-heading">
                  <span>{topic.folder}</span>
                  <span className="rp-topic-count">{topic.questions.length}</span>
                </div>
                {topic.questions.map((q) => {
                  const active = q.id === selectedId;
                  const done = completedIds.includes(q.id);
                  return (
                    <button
                      key={q.id}
                      className={`rp-question-item ${active ? 'active' : ''}`}
                      onClick={() => handleSelectQuestion(q.id)}
                    >
                      <span className={`rp-check-dot ${done ? 'done' : ''}`}>
                        {done ? '✓' : ''}
                      </span>
                      <span className="rp-q-label">{q.title}</span>
                      <span
                        className={`rp-mini-diff diff-${q.difficulty.toLowerCase()}`}
                        title={q.difficulty}
                      >
                        {q.difficulty[0]}
                      </span>
                    </button>
                  );
                })}
              </div>
            ))
          )}
        </nav>
      </aside>

      {/* Main Content */}
      <main className="rp-main">
        <header className="rp-topbar">
          <div className="rp-topbar-left">
            <button
              className="rp-icon-btn"
              onClick={() => setSidebarOpen((open) => !open)}
              title={sidebarOpen ? 'Hide sidebar' : 'Show sidebar'}
              aria-label="Toggle sidebar"
            >
              {sidebarOpen ? '◧' : '☰'}
            </button>
            {selectedQuestion ? (
              <div>
                <div className="rp-breadcrumb">
                  <span>src/{selectedQuestion.topicFolder}/</span>
                  <strong>{selectedQuestion.questionFolder}</strong>
                </div>
                <div className="rp-title-row">
                  <h2>{selectedQuestion.title}</h2>
                  <span
                    className={`diff-badge diff-${selectedQuestion.difficulty.toLowerCase()}`}
                  >
                    {selectedQuestion.difficulty}
                  </span>
                </div>
              </div>
            ) : (
              <h2>Select a question</h2>
            )}
          </div>

          {selectedQuestion && (
            <div className="rp-topbar-actions">
              <button
                className={`rp-btn ${isCompleted ? 'rp-btn-success' : 'rp-btn-secondary'}`}
                onClick={() => toggleCompleted(selectedQuestion.id)}
              >
                {isCompleted ? '✓ Completed' : 'Mark Complete'}
              </button>
              <button
                className="rp-btn rp-btn-secondary"
                onClick={() => goRelative(-1)}
                disabled={currentIdx <= 0}
              >
                ← Prev
              </button>
              <button
                className="rp-btn rp-btn-secondary"
                onClick={() => goRelative(1)}
                disabled={currentIdx === -1 || currentIdx >= flatFiltered.length - 1}
              >
                Next →
              </button>
            </div>
          )}
        </header>

        {selectedQuestion ? (
          <section className="rp-workspace">
            <div className="rp-tabs-bar">
              <div className="rp-tabs">
                <button
                  className={activeTab === 'preview' ? 'active' : ''}
                  onClick={() => setActiveTab('preview')}
                >
                  ▶ Live Solution
                </button>
                <button
                  className={activeTab === 'question' ? 'active' : ''}
                  onClick={() => setActiveTab('question')}
                >
                  📄 Question.md
                </button>
                <button
                  className={activeTab === 'code' ? 'active' : ''}
                  onClick={() => setActiveTab('code')}
                >
                  {'</>'} Source Code ({selectedQuestion.sourceFiles.length})
                </button>
              </div>
              {activeTab === 'preview' && (
                <button
                  className="rp-btn rp-btn-sm rp-btn-secondary"
                  onClick={() => setResetCount((c) => c + 1)}
                  title="Remount this component with fresh state"
                >
                  ↻ Reset Component
                </button>
              )}
            </div>

            <div className="rp-panel">
              {activeTab === 'preview' && (
                <div className="rp-preview-container">
                  {selectedQuestion.summary && (
                    <div className="rp-summary-banner">
                      <span>Goal:</span> {selectedQuestion.summary}
                    </div>
                  )}
                  <ErrorBoundary resetKey={`${selectedQuestion.id}-${resetCount}`}>
                    <Suspense
                      fallback={
                        <div className="rp-loading">Loading solution component...</div>
                      }
                    >
                      <div
                        className="rp-solution-sandbox"
                        key={`${selectedQuestion.id}-${resetCount}`}
                      >
                        {LazySolution && <LazySolution />}
                      </div>
                    </Suspense>
                  </ErrorBoundary>
                </div>
              )}

              {activeTab === 'question' && (
                <div className="rp-doc-container">
                  <MarkdownViewer content={selectedQuestion.markdown} />
                </div>
              )}

              {activeTab === 'code' && (
                <div className="rp-code-container">
                  <div className="rp-file-pills">
                    {selectedQuestion.sourceFiles.map((file) => (
                      <button
                        key={file.fileName}
                        className={activeSourceFile === file.fileName ? 'active' : ''}
                        onClick={() => setActiveSourceFile(file.fileName)}
                      >
                        {file.fileName}
                      </button>
                    ))}
                  </div>
                  <pre className="rp-code-block rp-source-pre">
                    <code>
                      {sourceCode[activeSourceFile] ?? 'Loading source code...'}
                    </code>
                  </pre>
                </div>
              )}
            </div>
          </section>
        ) : (
          <div className="rp-empty-state">Select a practice question from the sidebar.</div>
        )}
      </main>
    </div>
  );
}
