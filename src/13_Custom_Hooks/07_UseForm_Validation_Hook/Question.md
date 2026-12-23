# useForm Validation Custom Hook

**Topic:** 13_Custom_Hooks
**Difficulty:** Advanced
**Concepts:** Custom Hooks, Controlled Forms, Validation Schema, Touched State, Reusability

## Problem Statement
Create a generic `useForm` custom hook exposing `values`, `errors`, `touched`, `handleChange`, `handleBlur`, `handleSubmit`, and `resetForm`, and reuse it across two distinct forms.

## Requirements
- Create `useForm.js` accepting `{ initialValues, validate, onSubmit }`.
- Track `values`, `errors`, `touched`, and `submittedData` cleanly inside the hook.
- Validate on blur and on subsequent changes once a field has been touched, and mark all fields touched on submit so errors appear immediately.
- Reuse the exact same `useForm` hook for:
  1. **User Registration Form** (name, email, password, confirm password).
  2. **Feedback / Support Form** (subject, rating 1–5, message).
- Provide a **Reset** button powered by `resetForm` and display submitted JSON payloads safely upon successful submission.

## Sample Input / Expected Output
| Form | Input | Expected Behavior |
| --- | --- | --- |
| Registration | Submit empty form | Shows required errors on name, email, password, confirmPassword |
| Registration | Mismatched passwords | Displays `Passwords must match` under Confirm Password |
| Feedback | Message shorter than 10 chars | Blocks submit and displays inline error message |
| Valid Submit | Click Submit | Calls `onSubmit(values)` and shows green success banner |

## Key Concepts Explained
- **Inversion of Control:** By passing a custom `validate(values)` function, `useForm` stays completely agnostic to field names and business rules.
- **Touched Tracking:** Delaying error display until a field is blurred or submitted avoids shouting at users before they finish typing.
- **Curried Submit Handler:** `handleSubmit` prevents default browser reload, runs validation, and only invokes `onSubmit` when `Object.keys(nextErrors).length === 0`.
