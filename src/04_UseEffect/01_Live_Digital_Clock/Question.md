# Live Digital Clock

**Topic:** 04_UseEffect
**Difficulty:** Beginner
**Concepts:** `useEffect`, `setInterval`, cleanup functions, conditional effects, date formatting

## Problem Statement
Build a real-time digital clock that updates every second using `setInterval`, toggles between 12-hour and 24-hour formats, and supports pausing and resuming.

## Requirements
- Display the current time and full date clearly inside a styled card.
- Update the clock every 1,000 ms using `setInterval` inside `useEffect`.
- Return a cleanup function calling `clearInterval` so no stray timers leak on unmount or pause.
- Provide a toggle between 12-hour (`AM`/`PM`) and 24-hour display formats.
- Provide a Pause / Resume button that stops or restarts the interval via the effect dependency array.
- Show a live status badge indicating whether the clock is running or paused.

## Sample Input / Expected Output
| User Action | Expected Output |
| --- | --- |
| Initial render | Displays current time (e.g. `14:05:09`), today's date, and `Running` badge |
| Toggle **12-Hour** | Time switches to `02:05:09 PM` without resetting or losing ticks |
| Click **Pause** | Interval clears, time freezes, badge switches to `Paused` |
| Click **Resume** | Immediately syncs to `new Date()` and resumes ticking every second |

## Key Concepts Explained
- **Effect cleanup:** Returning `() => clearInterval(timerId)` ensures React stops the previous timer before re-running the effect or unmounting the component.
- **Reactive dependencies:** Placing `[isRunning]` in the dependency array lets React declaratively start the interval when `isRunning` is `true` and clear it when `isRunning` becomes `false`.
- **Avoiding stale closures:** Reading `new Date()` inside the tick callback always gives the exact current wall-clock time instead of drifting by incrementing a counter.
