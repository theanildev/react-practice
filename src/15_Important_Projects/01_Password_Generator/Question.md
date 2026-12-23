# Password Generator

**Topic:** 15_Important_Projects
**Difficulty:** Beginner
**Concepts:** Random Character Generation, Controlled Checkboxes & Sliders, Clipboard API, Strength Meter, History State

## Problem Statement
Build a configurable password generator with length slider (6–32), character set checkboxes, ambiguous character exclusion, strength meter, copy-to-clipboard button, and recent password history.

## Requirements
- Provide a length slider ranging from `6` to `32` (default `16`).
- Provide checkboxes for Uppercase, Lowercase, Numbers, Symbols, and **Exclude ambiguous characters** (`0, O, o, 1, l, I`).
- Prevent generating an empty character pool (disable or show alert if all 4 character sets are unchecked).
- Calculate and display a live password strength meter (`Weak`, `Fair`, `Good`, `Strong`).
- Support one-click **Copy** via `navigator.clipboard.writeText` with graceful fallback and temporary confirmation badge.
- Maintain a recent history list of the last 5 generated passwords with individual Copy buttons.

## Sample Input / Expected Output
| Settings | Expected Output |
| --- | --- |
| Length `16`, all 4 sets ON | 16-char mixed string · Strength: `Strong` |
| Length `8`, lowercase only | 8-char lowercase string · Strength: `Weak` |
| Exclude ambiguous ON | No `0`, `O`, `o`, `1`, `l`, or `I` characters appear |
| Click **Copy** | Button displays `Copied!` for ~1.8s |

## Key Concepts Explained
- **Pool Construction:** Assemble the active alphabet string dynamically from toggled options before sampling characters.
- **Cryptographic Randomness:** Prefer `window.crypto.getRandomValues` over `Math.random()` when available for stronger unpredictability.
- **Timer Cleanup:** Clear the `Copied!` feedback timeout on unmount to prevent updates on unmounted components.
