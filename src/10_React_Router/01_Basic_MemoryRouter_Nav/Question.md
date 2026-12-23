# Basic MemoryRouter Navigation

**Topic:** 10_React_Router
**Difficulty:** Beginner
**Concepts:** MemoryRouter, Routes, Route, NavLink, useLocation

## Problem Statement
Build a mini multi-page site with Home, About, and Contact views using `MemoryRouter`, `Routes`, `Route`, and active-styled `NavLink` components.

## Requirements
- Wrap the entire mini application in `<MemoryRouter>` so navigation stays strictly in memory and never alters the host dashboard URL.
- Provide navigation links for **Home** (`/`), **About** (`/about`), and **Contact** (`/contact`) using `NavLink`.
- Highlight the currently active navigation link using the `isActive` callback passed to `NavLink`.
- Display the current in-memory route path (e.g., `/about`) in a simulated URL badge.
- Render a dedicated component for each route inside `<Routes>`.

## Sample Input / Expected Output
| User Action | Simulated Route | Rendered Page |
| --- | --- | --- |
| Initial load | `/` | Home page welcome card; `Home` link is active |
| Click `About` | `/about` | About page mission and stack card; `About` link is active |
| Click `Contact` | `/contact` | Contact page info card; `Contact` link is active |

## Key Concepts Explained
- **`MemoryRouter`**: Keeps navigation history in an in-memory array instead of mutating the window URL. This is ideal for tests, embedded widgets, and interactive practice sandboxes.
- **`NavLink`**: A specialized `<Link>` that knows whether its `to` path matches the current URL. It accepts a function for `className` or `style` receiving `{ isActive }`.
- **`Routes` & `Route`**: Declaratively match the current location against defined paths and render the matching element.
- **`useLocation`**: Returns the current location object, including `pathname`, so the UI can reflect the active route.
