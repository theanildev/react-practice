# Character & Word Counter

**Topic:** 03_UseState
**Difficulty:** Intermediate
**Concepts:** Controlled textarea, derived metrics, character limit progress bar, warning/over-limit states

## Problem Statement
Build a live bio/post editor with a configurable character limit, visual progress bar, warning and over-limit states, plus real-time word and sentence counts.

## Requirements
- Keep the draft text and character limit controlled with `useState`.
- Compute live derived metrics on every render (no redundant state):
  - Characters used & remaining (negative when over limit)
  - Word count (ignore extra whitespace)
  - Sentence count (split on `.`, `!`, `?` ignoring empty chunks)
- Render a progress bar capped at `100%` width that changes color:
  - Normal (`< 80%`) → Indigo
  - Warning (`80%–100%`) → Amber
  - Over limit (`> 100%`) → Red
- Display a contextual alert when nearing or exceeding the limit, and disable the `"Publish Post"` button while empty or over limit.

## Sample Input / Expected Output
- **Input:** `"Learning React hooks! Building small projects every day."` with limit `120`
- **Output:** `56 / 120` chars (`64 remaining`), `8` words, `2` sentences, normal progress bar.

## Key Concepts Explained
- **Derived State Rule:** Do not store `wordCount` or `remaining` in separate `useState` hooks — compute them straight from `text` so they can never fall out of sync.
- **Boundary UX:** Visual progress bars and disabled submit states help users stay within form limits before submitting.
- **Safe Text Parsing:** `.trim().split(/\s+/).filter(Boolean)` accurately handles multiple spaces, newlines, and empty strings.
