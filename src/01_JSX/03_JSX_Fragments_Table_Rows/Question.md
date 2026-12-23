# JSX Fragments & Table Rows

**Topic:** 01_JSX
**Difficulty:** Beginner
**Concepts:** `React.Fragment`, shorthand `<>...</>`, keyed fragments, valid HTML table structure

## Problem Statement
Use shorthand fragments and keyed `<React.Fragment>` elements to render grouped table rows without introducing invalid wrapper `<div>` elements inside `<tbody>`.

## Requirements
- Render a reusable header/cell pair using shorthand fragment syntax `<>...</>`.
- Render grouped category rows (each category has a group header row followed by its item rows) using `<React.Fragment key={group.id}>`.
- Provide a toggle to expand/collapse individual groups or show/hide category header rows.
- Include a brief side-by-side explanation of why wrapping `<tr>` elements in a `<div>` breaks HTML table validity.

## Sample Input / Expected Output
- **Input:** Grouped catalog with categories `"Produce"`, `"Bakery"`, and `"Dairy"`
- **Output:**
  - Clean `<table>` where `<tbody>` contains only direct `<tr>` children
  - Zero extra wrapper `<div>` nodes inside the DOM table body
  - Ability to filter/toggle groups cleanly without React key warnings

## Key Concepts Explained
- **Single Root Element Rule:** A component or `.map()` callback must return a single root node. Fragments group siblings without adding an extra DOM element.
- **Shorthand `<>...</>`:** Concise syntax for grouping children when no `key` prop is needed.
- **Keyed `<React.Fragment key={id}>`:** Shorthand syntax cannot accept attributes. Whenever you return a fragment inside `.map()`, use the full `<React.Fragment key={...}>` form.
- **Semantic HTML:** Inside `<tr>`, `<thead>`, `<tbody>`, or `<dl>`, inserting a `<div>` produces invalid HTML and causes React hydration/DOM nesting warnings.
