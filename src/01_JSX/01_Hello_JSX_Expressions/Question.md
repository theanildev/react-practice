# Hello JSX Expressions

**Topic:** 01_JSX
**Difficulty:** Beginner
**Concepts:** JSX expressions (`{}`), template literals, arithmetic, helper functions, date formatting

## Problem Statement
Build a greeting card that renders dynamic JavaScript expressions including arithmetic, template literals, and formatted current date values inside JSX.

## Requirements
- Display a personalized greeting message built with a template literal and a time-based helper function.
- Show dynamic calculations inside JSX curly braces (e.g., course progress percentage and remaining lessons).
- Format and display the current date using `Date.prototype.toLocaleDateString`.
- Render a small list of quick highlights using standard JavaScript expressions.
- Provide simple inputs to customize the learner name and completed lessons so the JSX expressions update live.

## Sample Input / Expected Output
- **Input:** Name = `"Aarav Sharma"`, Completed Lessons = `7` of `12`, Today's Date = system date
- **Output:**
  - Heading: `"Good Morning/Afternoon/Evening, Aarav Sharma!"`
  - Progress: `"7 / 12 lessons completed (58%)"` with `"5 lessons remaining"`
  - Formatted date badge (e.g., `"Wednesday, December 23, 2026"`)
  - Welcome sentence created via a template literal

## Key Concepts Explained
- **Curly Braces `{}` in JSX:** Any valid JavaScript *expression* (values, variables, math, function calls, ternaries) can be embedded inside JSX curly braces.
- **Statements vs. Expressions:** Statements like `if`, `for`, or `switch` cannot go directly inside `{}`; compute them in variables or helper functions first.
- **Template Literals:** Backtick strings like `` `Hello, ${name}!` `` combine static text and variables cleanly.
- **Formatting Values:** Transforming dates and percentages with built-in JS methods keeps JSX readable and declarative.
