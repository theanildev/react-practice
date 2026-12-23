# Quiz App With Timer

**Topic:** 15_Important_Projects
**Difficulty:** Intermediate
**Concepts:** State Machine Flow, Countdown Timer (`setInterval`), Progress Bar, Answer Tracking, Review Screen

## Problem Statement
Create an 8-question React quiz application with a per-question countdown timer, progress bar, instant answer locking, final score breakdown, and a full Answer Review screen.

## Requirements
- Present 8 curated multiple-choice React questions covering hooks, JSX, state, effects, and performance.
- Run a 15-second countdown timer per question using `setInterval` with reliable cleanup on unmount or question change.
- Auto-record a timed-out entry and advance (or lock) when the timer hits `0`.
- Show a progress bar (`Question X of 8`) and live score badge.
- On completion, display percentage score, grade badge, **Retake Quiz** button, and a full **Answer Review** listing user answer vs correct answer and explanation for every question.

## Sample Input / Expected Output
| Quiz State | Display |
| --- | --- |
| Start screen | Quiz overview + **Start Quiz** button |
| Question active | 15s countdown bar (turns amber/red when `<= 5s`) + 4 choices |
| Timeout (`0s`) | Marks question as `Timed Out` and shows explanation before next step |
| Results screen | Final score (`X / 8`), percentage, and full Answer Review cards |

## Key Concepts Explained
- **Timer Safety:** Always clear intervals inside `useEffect` cleanup so background ticks never speed up or leak.
- **Explicit Screen States:** Modeling `status` as `'intro' | 'active' | 'finished'` keeps conditional rendering clean and bug-free.
