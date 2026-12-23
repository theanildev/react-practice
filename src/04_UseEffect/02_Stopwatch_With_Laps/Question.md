# Stopwatch With Laps

**Topic:** 04_UseEffect
**Difficulty:** Beginner
**Concepts:** `useEffect`, `setInterval`, `useRef`, elapsed time calculation, derived delta times

## Problem Statement
Build an accurate stopwatch with Start, Pause, Reset, and Lap controls that displays `MM:SS.cs` time and logs each lap with its split delta.

## Requirements
- Format elapsed time as `MM:SS.cs` (minutes, seconds, centiseconds) using a helper module.
- Anchor elapsed timing against `Date.now()` so the stopwatch stays accurate even if timer ticks are slightly delayed.
- Clean up the active interval whenever paused, reset, or unmounted.
- Record laps showing Lap #, Lap Split (`+MM:SS.cs`), and Total Time (`MM:SS.cs`).
- Highlight the fastest and slowest laps once at least two laps are recorded.
- Disable **Lap** when the stopwatch has not started or is paused with zero elapsed time, and disable **Reset** when already at zero and stopped.

## Sample Input / Expected Output
| User Action | Expected Output |
| --- | --- |
| Click **Start** | Display begins counting smoothly (e.g. `00:01.42`) |
| Click **Lap** at `00:03.20` | Adds Lap #1 with Split `00:03.20` and Total `00:03.20` |
| Click **Lap** at `00:08.70` | Adds Lap #2 with Split `00:05.50` and Total `00:08.70` |
| Click **Pause** then **Reset** | Time resets to `00:00.00` and lap list clears |

## Key Concepts Explained
- **Avoiding timer drift:** Calling `elapsed += 10` inside `setInterval(..., 10)` drifts badly because browsers throttle timers. Storing `startTimeRef.current = Date.now() - elapsedMs` guarantees real wall-clock accuracy.
- **Ref vs State:** `startTimeRef` holds mutable timing metadata that should not trigger re-renders when assigned, while `elapsedMs` lives in state to drive the visible readout.
- **Effect cleanup:** Returning `() => clearInterval(id)` prevents leaked background intervals when pausing or navigating away.
