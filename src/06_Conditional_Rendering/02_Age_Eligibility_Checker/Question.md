# Age Eligibility Checker

**Topic:** 06_Conditional_Rendering
**Difficulty:** Beginner
**Concepts:** multi-branch `if / else if / else`, early returns, numeric input validation, conditional badges

## Problem Statement
Evaluate a numeric age input using multi-branch `if / else` logic to render eligibility details for minor, learner permit, voting, and senior perk tiers.

## Requirements
- Accept an age value via a numeric input (plus quick preset buttons for testing edge cases).
- Use an explicit helper function with `if / else if / else` branches returning the matching eligibility card data.
- Handle empty or invalid inputs gracefully (negative numbers or values above `120`).
- Display eligibility badges for:
  - Under 16: Minor (no driving permit yet)
  - 16–17: Learner Permit Eligible
  - 18–64: Full Voting & Adult Privileges
  - 65+: Senior Perks & Discounts Eligible
- Render a small checklist showing which individual milestones (`Learner Permit`, `Voting`, `Senior Perks`) are unlocked.

## Sample Input / Expected Output
| Age Input | Expected Branch |
| --- | --- |
| `12` | Minor — under 16 |
| `16` | Learner Permit eligible (voting still locked) |
| `24` | Adult — Voting & Driving eligible |
| `70` | Senior Perks unlocked |
| `-5` or empty | Validation prompt asking for age `0–120` |

## Key Concepts Explained
- **Guard clauses first:** Checking for blank or out-of-range inputs at the top keeps the remaining `if / else if` branches flat and readable.
- **Boundary testing:** Presets like `15`, `16`, `18`, and `65` let learners quickly verify off-by-one boundaries (`>=` vs `>`).
- **Avoid deep nested ternaries:** When there are 3+ mutually exclusive cases, extracting a helper with `if / else` is much clearer than chaining `? : ? :`.
