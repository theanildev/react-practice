# Password Strength Meter

**Topic:** 08_Forms_Validation
**Difficulty:** Intermediate
**Concepts:** Derived scoring, regex rule array, visual progress bar, show/hide password toggle

## Problem Statement
Evaluate password strength in real time with a visual score bar and interactive rule checklist.

## Requirements
- Evaluate 5 rules: **8+ characters**, **uppercase letter**, **lowercase letter**, **number**, and **symbol**.
- Render a live progress bar colored and labeled by score (`Very Weak`, `Weak`, `Fair`, `Good`, `Strong`).
- Display a checklist showing pass/fail indicators for each rule.
- Include a **Show / Hide** toggle for the password input and a **Copy** or **Clear** helper button.

## Sample Input / Expected Output
- **Input:** `"abc"`
- **Output:** 1/5 rules met (lowercase only) → red bar (`Weak`).
- **Input:** `"React#2026"`
- **Output:** 5/5 rules met → green bar (`Strong`) with all checklist items passing.

## Key Concepts Explained
- **Data-driven rule definitions:** Keeping rules in an array of `{ id, label, test }` objects avoids repetitive `if/else` chains.
- **Derived strength score:** Calculate score directly from `password` during render — no extra `useState` or `useEffect` needed!
- **Accessible toggles:** Switch `<input type={visible ? 'text' : 'password'}>` with a clear button label.
