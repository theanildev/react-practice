# JSX Card Composition Lab

**Topic:** 01_JSX
**Difficulty:** Advanced
**Concepts:** JSX compilation, `React.createElement`, nested element trees, live code generation

## Problem Statement
Create a live card builder that renders a preview card side by side with its equivalent JSX markup and compiled `React.createElement` call tree.

## Requirements
- Provide interactive controls for card title, body text, badge label, badge color theme, and optional action button text (plus a toggle to show/hide the badge and button).
- Render the actual live preview card using JSX.
- Display a dynamically generated JSX source code snippet reflecting the current settings.
- Display the equivalent compiled `React.createElement(type, props, ...children)` JavaScript output so learners see what Vite/Babel transforms JSX into under the hood.

## Sample Input / Expected Output
- **Input:** Title = `"React 18"`, Badge = `"New"`, Show Button = `true`, Button = `"Explore"`
- **Output:**
  - Live rendered card matching all configured properties
  - Formatted JSX code snippet matching the card structure
  - Formatted `React.createElement(...)` tree matching the exact props and nested children

## Key Concepts Explained
- **JSX Is Syntactic Sugar:** Browsers do not understand JSX directly. Compilers like Babel or SWC turn every JSX tag into a `React.createElement(type, props, ...children)` (or `_jsx`) call.
- **Props Object:** Attributes like `className="demo-card"` become `{ className: 'demo-card' }`. When there are no attributes, `null` is passed.
- **Conditional Children:** Expressions like `showBadge && <span ... />` compile directly into conditional arguments inside `React.createElement`.
- **Virtual DOM Elements:** Each call returns a lightweight JavaScript object describing what React should render.
