# Student Information Table

**Topic:** 01_JSX
**Difficulty:** Beginner
**Concepts:** Lists & keys, derived calculations, helper components, conditional badges, summary rows

## Problem Statement
Render a complete Student Information Table showing roll number, name, subject marks, percentage, grade badge, pass/fail status, and a class average summary row.

## Requirements
- Create a reusable `StudentRow.jsx` helper component to render each student's row.
- Compute each student's total marks, percentage, letter grade (`A+`, `A`, `B`, `C`, `F`), and pass/fail status (fail if any subject is below `35` or percentage `< 40`).
- Style grade and pass/fail badges using the shared badge classes (`demo-badge-green`, `demo-badge-amber`, `demo-badge-red`).
- Include a table footer (`<tfoot>`) displaying the class average total, class average percentage, and pass count.
- Allow filtering by `All`, `Passed`, or `Failed` students.

## Sample Input / Expected Output
- **Input:** 5 students with marks in Math, Science, and English (out of 100 each)
- **Output:**
  - Clean table with roll number, name, 3 subject scores, total (`/300`), percentage (`%`), grade badge, and Pass/Fail badge
  - Footer row showing the class average across currently displayed students

## Key Concepts Explained
- **Component Extraction:** Moving row markup into `StudentRow.jsx` keeps `Solution.jsx` focused on data processing and layout.
- **Derived Data in Render:** Totals, percentages, and averages are calculated directly from the student array instead of stored redundantly in state.
- **Stable Keys:** Use each student's unique `rollNo` as the React `key` prop when mapping rows.
- **Helper Functions for Grading:** Pure functions like `calculateGrade(percentage)` make business rules easy to read and reuse.
