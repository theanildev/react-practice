# Controlled Contact Form

**Topic:** 08_Forms_Validation
**Difficulty:** Beginner
**Concepts:** Controlled components, single state object, dynamic change handler, form submit

## Problem Statement
Build a controlled contact form with name, email, topic select, and message textarea alongside a live preview card and submit summary.

## Requirements
- Store all fields (`name`, `email`, `topic`, `message`) in a single controlled state object.
- Use a shared `handleChange` handler referencing `e.target.name` and `e.target.value`.
- Display a live preview card updating on every keystroke.
- Show a submission summary banner when the form is submitted (preventing default page reload).
- Include a **Reset** button to clear the form and summary.

## Sample Input / Expected Output
- **Input:** Name `"Maya Lin"`, Email `"maya@example.com"`, Topic `"Support"`, Message `"Need help with billing."`
- **Output:** Live preview reflects all values immediately; submitting displays a green summary alert with the submitted timestamp.

## Key Concepts Explained
- **Controlled inputs:** React state is the single source of truth; the input renders `value={form.field}` and updates via `onChange`.
- **Computed property names:** `[name]: value` lets one handler serve text inputs, selects, and textareas cleanly.
- **`e.preventDefault()`:** Prevents the browser from refreshing the page on form submission.
