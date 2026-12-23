# Show / Hide Password Input

**Topic:** 03_UseState
**Difficulty:** Beginner
**Concepts:** Controlled input, boolean toggle state, dynamic `type` attribute, Clipboard API feedback

## Problem Statement
Build a controlled password input with a show/hide visibility toggle, a copy-to-clipboard button with feedback, and a live empty/filled status badge.

## Requirements
- Keep the password string controlled with `value` and `onChange` tied to `useState`.
- Toggle the input's `type` dynamically between `"password"` and `"text"`.
- Show a live status badge indicating whether the field is `Empty` or `Filled (N chars)`.
- Provide a `Copy` button (disabled when empty) that copies the password using `navigator.clipboard.writeText` with graceful fallback and temporary `"Copied!"` feedback.
- Include a `Clear` button to reset the field.

## Sample Input / Expected Output
- **Input:** User types `"React@2026"` and clicks `"Show"`
- **Output:**
  - Input masks characters when hidden and reveals `"React@2026"` when shown
  - Status badge displays `"Filled (10 chars)"`
  - Clicking `"Copy"` updates the button label to `"Copied!"` briefly

## Key Concepts Explained
- **Controlled Inputs:** React state is the single source of truth — `value={password}` displays state and `onChange` updates it on every keystroke.
- **Boolean Toggling:** Use `setShowPassword((prev) => !prev)` to flip visibility reliably.
- **Dynamic Attributes:** Switching `type={showPassword ? 'text' : 'password'}` lets users inspect sensitive text without leaving the field.
