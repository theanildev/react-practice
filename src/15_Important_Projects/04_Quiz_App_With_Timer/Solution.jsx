import React, { useState, useEffect, useCallback } from 'react';

const QUESTION_SECONDS = 15;

const QUESTIONS = [
  {
    q: 'Which hook lets you preserve a mutable value across renders without causing re-renders?',
    options: ['useState', 'useRef', 'useMemo', 'useEffect'],
    answer: 1,
    explanation: 'useRef returns a mutable { current } object whose updates do not schedule a re-render.',
  },
  {
    q: 'What should a useEffect cleanup function return when subscribing to window events?',
    options: [
      'A function that removes the listener',
      'A Promise resolving to true',
      'The event object itself',
      'null or an empty array',
    ],
    answer: 0,
    explanation: 'Returning a cleanup function lets React detach event listeners before re-running or unmounting.',
  },
  {
    q: 'Why do React lists require a stable unique `key` prop?',
    options: [
      'To apply CSS styles automatically',
      'To help React reconcile which items changed, added, or moved',
      'To make JSON.stringify faster',
      'To enable TypeScript checking',
    ],
    answer: 1,
    explanation: 'Keys give sibling elements stable identity during diffing and prevent misplaced component state.',
  },
  {
    q: 'When does `useState(() => expensiveCompute())` run the initializer function?',
    options: [
      'On every re-render',
      'Only once on the initial render',
      'Whenever props change',
      'After the DOM paints',
    ],
    answer: 1,
    explanation: 'Passing a function to useState triggers lazy initialization, executing only on mount.',
  },
  {
    q: 'Which array method mutates the original array in place if you forget to copy it first?',
    options: ['map()', 'filter()', 'sort()', 'slice()'],
    answer: 2,
    explanation: 'Array.prototype.sort() mutates in place; always copy via [...arr].sort(...) in React.',
  },
  {
    q: 'What happens if you pass an empty dependency array `[]` to `useEffect`?',
    options: [
      'It runs on every render',
      'It never runs',
      'It runs only once after initial mount',
      'It runs only when state is null',
    ],
    answer: 2,
    explanation: 'An empty dependency array tells React the effect depends on no reactive values, so it runs once on mount.',
  },
  {
    q: 'Which React hook is best suited for memoizing an expensive derived calculation?',
    options: ['useMemo', 'useId', 'useLayoutEffect', 'useRef'],
    answer: 0,
    explanation: 'useMemo caches the computed return value until one of its dependencies changes.',
  },
  {
    q: 'What does calling `event.preventDefault()` inside a form `onSubmit` handler stop?',
    options: [
      'State updates inside the handler',
      'The browser’s default full-page reload/navigation',
      'All child button click events',
      'CSS focus outlines',
    ],
    answer: 1,
    explanation: 'preventDefault() stops native HTML form submission so React can handle data in JavaScript.',
  },
];

export default function Solution() {
  const [status, setStatus] = useState('intro'); // 'intro' | 'active' | 'finished'
  const [currentIdx, setCurrentIdx] = useState(0);
  const [timeLeft, setTimeLeft] = useState(QUESTION_SECONDS);
  const [selected, setSelected] = useState(null); // number | 'timeout' | null
  const [answers, setAnswers] = useState([]);

  const currentQuestion = QUESTIONS[currentIdx];

  const recordAnswer = useCallback(
    (choice) => {
      if (selected !== null) return;
      setSelected(choice);
      setAnswers((prev) => [
        ...prev,
        {
          questionIndex: currentIdx,
          choice,
          correct: choice === QUESTIONS[currentIdx].answer,
        },
      ]);
    },
    [currentIdx, selected]
  );

  // Per-question countdown timer with cleanup
  useEffect(() => {
    if (status !== 'active' || selected !== null) return undefined;

    if (timeLeft <= 0) {
      recordAnswer('timeout');
      return undefined;
    }

    const id = setInterval(() => {
      setTimeLeft((t) => (t <= 1 ? 0 : t - 1));
    }, 1000);

    return () => clearInterval(id);
  }, [status, selected, timeLeft, recordAnswer]);

  const startQuiz = () => {
    setStatus('active');
    setCurrentIdx(0);
    setTimeLeft(QUESTION_SECONDS);
    setSelected(null);
    setAnswers([]);
  };

  const handleNext = () => {
    if (currentIdx + 1 >= QUESTIONS.length) {
      setStatus('finished');
    } else {
      setCurrentIdx((idx) => idx + 1);
      setTimeLeft(QUESTION_SECONDS);
      setSelected(null);
    }
  };

  const score = answers.filter((a) => a.correct).length;
  const percentage = Math.round((score / QUESTIONS.length) * 100);

  if (status === 'intro') {
    return (
      <div className="demo-card" style={{ textAlign: 'center', padding: 32 }}>
        <h3 className="demo-title" style={{ fontSize: 22 }}>React Quiz Challenge</h3>
        <p className="demo-subtitle" style={{ maxWidth: 460, margin: '8px auto 20px' }}>
          Test your React fundamentals across <strong>{QUESTIONS.length} questions</strong>. You have{' '}
          <strong>{QUESTION_SECONDS} seconds</strong> per question, followed by a full Answer Review screen.
        </p>
        <button className="demo-btn demo-btn-primary" onClick={startQuiz}>
          Start Quiz
        </button>
      </div>
    );
  }

  if (status === 'finished') {
    const gradeBadge =
      percentage >= 80
        ? { cls: 'demo-badge-green', label: 'Excellent!' }
        : percentage >= 50
        ? { cls: 'demo-badge-amber', label: 'Solid Effort' }
        : { cls: 'demo-badge-red', label: 'Keep Practicing' };

    return (
      <div className="demo-stack">
        <div className="demo-card" style={{ textAlign: 'center' }}>
          <span className={`demo-badge ${gradeBadge.cls}`} style={{ marginBottom: 10 }}>
            {gradeBadge.label}
          </span>
          <h3 className="demo-title" style={{ fontSize: 26 }}>
            Score: {score} / {QUESTIONS.length} ({percentage}%)
          </h3>
          <p className="demo-subtitle">Review every question and explanation below.</p>
          <button className="demo-btn demo-btn-primary demo-btn-sm" onClick={startQuiz}>
            Retake Quiz
          </button>
        </div>

        <div className="demo-card demo-stack">
          <strong>Answer Review</strong>
          {QUESTIONS.map((q, idx) => {
            const record = answers.find((a) => a.questionIndex === idx);
            const userChoice = record?.choice;
            const isCorrect = record?.correct;
            return (
              <div
                key={idx}
                className="demo-card-muted"
                style={{
                  borderLeft: `4px solid ${isCorrect ? '#059669' : '#dc2626'}`,
                }}
              >
                <div className="demo-between" style={{ marginBottom: 6 }}>
                  <strong>Q{idx + 1}. {q.q}</strong>
                  <span className={`demo-badge ${isCorrect ? 'demo-badge-green' : 'demo-badge-red'}`}>
                    {userChoice === 'timeout' ? 'Timed Out' : isCorrect ? 'Correct' : 'Incorrect'}
                  </span>
                </div>
                <div style={{ fontSize: 13 }}>
                  <div>
                    Your answer:{' '}
                    <strong>
                      {userChoice === 'timeout'
                        ? 'None (Time expired)'
                        : q.options[userChoice] || '—'}
                    </strong>
                  </div>
                  {!isCorrect && (
                    <div style={{ color: 'var(--success)' }}>
                      Correct answer: <strong>{q.options[q.answer]}</strong>
                    </div>
                  )}
                  <div className="demo-muted" style={{ marginTop: 4 }}>{q.explanation}</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  const progressPct = ((currentIdx + (selected !== null ? 1 : 0)) / QUESTIONS.length) * 100;
  const timerColor = timeLeft <= 5 ? '#dc2626' : timeLeft <= 9 ? '#d97706' : '#059669';

  return (
    <div className="demo-stack">
      <div className="demo-card">
        <div className="demo-between" style={{ marginBottom: 8 }}>
          <span className="demo-badge">
            Question {currentIdx + 1} / {QUESTIONS.length}
          </span>
          <div className="demo-row">
            <span className="demo-badge demo-badge-green">Score: {score}</span>
            <span className="demo-badge" style={{ background: timerColor, color: '#fff' }}>
              ⏱ {timeLeft}s
            </span>
          </div>
        </div>

        {/* Quiz progress bar */}
        <div style={{ height: 7, background: '#e2e8f0', borderRadius: 999, overflow: 'hidden', marginBottom: 18 }}>
          <div
            style={{
              width: `${progressPct}%`,
              height: '100%',
              background: 'var(--primary)',
              transition: 'width 0.25s ease',
            }}
          />
        </div>

        <h3 className="demo-title" style={{ marginBottom: 16 }}>{currentQuestion.q}</h3>

        <div className="demo-stack" style={{ gap: 8 }}>
          {currentQuestion.options.map((opt, idx) => {
            const isPicked = selected === idx;
            const isAnswer = currentQuestion.answer === idx;
            let style = { justifyContent: 'flex-start', textAlign: 'left', padding: '11px 14px' };

            if (selected !== null) {
              if (isAnswer) {
                style = { ...style, background: '#ecfdf5', borderColor: '#059669', color: '#065f46' };
              } else if (isPicked && !isAnswer) {
                style = { ...style, background: '#fef2f2', borderColor: '#dc2626', color: '#991b1b' };
              }
            }

            return (
              <button
                key={idx}
                className="demo-btn"
                style={style}
                disabled={selected !== null}
                onClick={() => recordAnswer(idx)}
              >
                <strong>{String.fromCharCode(65 + idx)}.</strong> {opt}
              </button>
            );
          })}
        </div>

        {selected !== null && (
          <div
            className={`demo-alert ${selected === currentQuestion.answer ? 'demo-alert-success' : 'demo-alert-warning'}`}
            style={{ marginTop: 14 }}
          >
            <div style={{ marginBottom: 8 }}>
              <strong>
                {selected === 'timeout'
                  ? "Time's up! "
                  : selected === currentQuestion.answer
                  ? 'Correct! '
                  : 'Not quite. '}
              </strong>
              {currentQuestion.explanation}
            </div>
            <button className="demo-btn demo-btn-primary demo-btn-sm" onClick={handleNext}>
              {currentIdx + 1 >= QUESTIONS.length ? 'View Results & Review' : 'Next Question →'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
