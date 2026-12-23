# User Profile Card

**Topic:** 02_Props
**Difficulty:** Beginner
**Concepts:** Passing props, primitive props, array & object props, component reusability

## Problem Statement
Build a reusable `ProfileCard` component that accepts string, number, boolean, array, and object props to render distinct user profiles.

## Requirements
- Create a `ProfileCard.jsx` helper component that accepts:
  - `name` (string) and `role` (string)
  - `experienceYears` (number)
  - `isAvailable` (boolean)
  - `skills` (array of strings)
  - `social` (object containing `city` and `github`)
- Render at least 3 profile cards in a responsive grid using `demo-grid`.
- Display an availability badge (`Available` vs `Busy`) controlled by the boolean prop.
- Never mutate incoming props inside `ProfileCard`.

## Sample Input / Expected Output
- **Input:** `{ name: "Maya Patel", role: "UI Engineer", experienceYears: 4, isAvailable: true, skills: ["React", "CSS", "Figma"], social: { city: "Bengaluru", github: "@mayap" } }`
- **Output:** Styled card displaying avatar initials, name, role, `"4 yrs exp"`, green `"Available"` badge, skill badges, city, and GitHub handle.

## Key Concepts Explained
- **One-Way Data Flow:** Data flows from parent (`Solution`) down to child (`ProfileCard`) via props.
- **Any JS Value as a Prop:** Strings can use quotes (`name="Maya"`), while numbers, booleans, arrays, and objects must use curly braces (`experienceYears={4}`).
- **Read-Only Props:** Props are immutable. A child component should read them to compute UI, never reassign or modify them.
- **Reusability:** Defining the layout once in `ProfileCard` allows rendering unlimited user cards with consistent styling.
