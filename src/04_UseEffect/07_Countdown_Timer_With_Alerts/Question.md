# Countdown Timer With Alerts

**Topic:** 04_UseEffect
**Difficulty:** Advanced
**Concepts:** `useEffect`, state transitions, interval cleanup, progress calculation, document title alert

## Problem Statement
Build a configurable countdown/Pomodoro timer with presets (1m, 5m, 25m, or custom seconds), start/pause/reset controls, a progress bar, and a visual completion alert.

## Requirements
- Provide quick preset buttons (`10s` demo, `1m`, `5m`, `25m`) plus a custom seconds input and Apply button.
- Support Start / Pause / Reset controls and clearly display remaining time in `MM:SS`.
- Render a smooth progress bar showing percentage elapsed from start to `00:00`.
- Stop the countdown automatically at `0`, show a visual completion alert banner, and temporarily highlight `document.title` with `Time's up!`.
- Clean up both the `setInterval` and restore the original `document.title` on unmount.
- Disable editing presets/custom input accidentally without resetting the current run state cleanly.

## Sample Input / Expected Output
| User Action | Expected Output |
| --- | --- |
| Click **10s Demo** then **Start** | Counts down from `00:10` to `00:00`, progress bar fills to `100%` |
| Timer reaches `00:00` | Status switches to `Completed`, green/amber alert banner appears, tab title flashes `Time's up!` |
| Enter `90` seconds and click **Apply** | Resets timer cleanly to `01:30` |

## Key Concepts Explained
- **State-driven timer termination:** Separating the tick (`remainingSeconds - 1`) from the completion state (`isCompleted = true`) keeps effect logic clean and prevents negative countdown values.
- **Multiple side effects, clean separation:** One effect manages the interval timer; a second effect syncs the browser tab title and restores it when unmounted.
- **Clamping derived metrics:** Computing `progressPercent` with `Math.min(100, Math.max(0, ...))` prevents division-by-zero or CSS width overflow.
