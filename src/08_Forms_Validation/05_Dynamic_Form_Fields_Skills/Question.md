# Dynamic Form Fields Skills

**Topic:** 08_Forms_Validation
**Difficulty:** Intermediate
**Concepts:** Dynamic array state, per-row validation, unique row IDs, JSON preview

## Problem Statement
Allow users to dynamically add and remove skill and proficiency rows with per-row validation and a live JSON output preview.

## Requirements
- Store rows as an array of objects: `{ id, name, level }`.
- Support clicking **+ Add Skill** to append a new blank row and **Remove** to delete any row (keep at least 1 row).
- Validate each row: skill name is required and duplicate skill names (case-insensitive) should show an inline error.
- Display validation messages directly beneath the offending row after submission.
- Show a live formatted JSON preview of the current rows array.

## Sample Input / Expected Output
- **Input:** Two rows both named `"React"` (any casing).
- **Output:** Submitting flags the duplicate row with `Duplicate skill name.` and prevents submission until resolved.
- **Input:** Valid unique skills `React (Advanced)` and `CSS (Intermediate)`.
- **Output:** Green confirmation alert and clean JSON array preview.

## Key Concepts Explained
- **Row keys:** Generate a stable ID (e.g., via counter ref) for each row so removing row #1 never scrambles input state in row #2.
- **Immutable row edits:** Update a single field using `.map((row) => row.id === id ? { ...row, [field]: value } : row)`.
- **Cross-row validation:** Build a frequency map (or `Set`) of lowercased skill names to detect duplicates cleanly.
