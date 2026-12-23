# Checkbox Radio Preferences

**Topic:** 08_Forms_Validation
**Difficulty:** Beginner
**Concepts:** Multi-select checkbox arrays, radio button groups, boolean toggle, controlled summary

## Problem Statement
Manage multi-select checkboxes, a radio button group, and a notification toggle in React state with a live summary readout.

## Requirements
- Track selected interests as an array of strings updated immutably on checkbox toggle.
- Track preferred plan/theme cadence via a controlled radio group (`name` + `checked={value === opt}`).
- Track a boolean `notificationsEnabled` toggle checkbox.
- Display a live summary readout card (and JSON state snapshot) showing all chosen preferences.
- Include **Select All Interests** and **Clear Interests** helper buttons.

## Sample Input / Expected Output
- **Input:** Check `React` and `Testing`, choose radio `Weekly Digest`, turn notifications `ON`.
- **Output:** Summary displays badges `[React, Testing]`, cadence `Weekly Digest`, and green badge `Notifications Enabled`.

## Key Concepts Explained
- **Checkbox arrays:** To add an item, use `[...prev, value]`. To remove it, use `prev.filter((item) => item !== value)`.
- **Radio groups:** Share a single `name` attribute and compare `checked={selected === option.value}` against one state variable.
- **Boolean toggles:** Use `e.target.checked` (not `e.target.value`) for checkboxes.
