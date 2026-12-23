# Registration Form Validation

**Topic:** 08_Forms_Validation
**Difficulty:** Intermediate
**Concepts:** Pure validation function, `touched` / `onBlur` UX, regex email check, cross-field matching

## Problem Statement
Validate a registration form across name, email, password, confirm password, and terms fields using touched/blur and submit-time feedback.

## Requirements
- Validate:
  - **Full Name:** required, minimum 2 characters.
  - **Email:** required, valid email format regex.
  - **Password:** minimum 8 characters, at least 1 uppercase letter and 1 number.
  - **Confirm Password:** must match Password.
  - **Terms:** checkbox must be accepted.
- Show field errors only after a field is blurred (`touched`) OR after the user submits the form.
- Mark all fields as touched on invalid submit so every missing requirement is highlighted immediately.
- Show a clean success state card with account summary and a button to register another user.

## Sample Input / Expected Output
- **Input:** Email `"bad-email"`, blur the field.
- **Output:** Inline error `Enter a valid email address.` appears right below Email.
- **Input:** Submit valid values with terms unchecked.
- **Output:** Terms error appears and form does not submit until checked.

## Key Concepts Explained
- **Pure `validate(values)` helper:** Computing all errors from the current values keeps validation deterministic and easy to test.
- **`touched` map:** Prevents overwhelming users with red errors before they finish typing in a field.
- **Cross-field validation:** Comparing `confirmPassword` against `password` inside the same function keeps both fields consistent.
