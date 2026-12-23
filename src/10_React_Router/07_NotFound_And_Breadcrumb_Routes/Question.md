# NotFound 404 and Breadcrumb Routes

**Topic:** 10_React_Router
**Difficulty:** Advanced
**Concepts:** Catch-All Route (*), Dynamic Breadcrumbs, useLocation, Multi-Level Routes, MemoryRouter

## Problem Statement
Create a multi-level documentation site with a catch-all `*` 404 page and an automatic breadcrumb trail computed from `useLocation().pathname`.

## Requirements
- Wrap the app in `<MemoryRouter>` starting at `/docs/react/hooks`.
- Build a reusable `Breadcrumbs.jsx` component that splits `location.pathname` into cumulative paths (`/` → `/docs` → `/docs/react` → `/docs/react/hooks`).
- Map URL segments to readable labels (with a capitalized fallback for unknown segments).
- Make every ancestor breadcrumb clickable while rendering the final segment as plain bold text.
- Define a catch-all `<Route path="*" element={<NotFoundPage />} />` showing the unknown path and quick links back to valid routes.

## Sample Input / Expected Output
| Current Path | Breadcrumb Trail | Page Rendered |
| --- | --- | --- |
| `/docs/react/hooks` | Home / Documentation / React / Hooks | Hooks guide |
| `/docs/redux` | Home / Documentation / Redux Toolkit | Redux guide |
| `/docs/unknown/page` | Home / Documentation / Unknown / Page | Styled 404 Not Found view |

## Key Concepts Explained
- **Dynamic Breadcrumbs**: Deriving navigation hierarchy straight from `pathname.split('/')` removes the need to manually hardcode trails inside every page.
- **Catch-All Route (`path="*"`)**: Matches any path not claimed by earlier sibling routes, providing a friendly 404 experience.
- **Cumulative Paths**: Reducing URL segments step by step produces exact parent links (`/docs`, `/docs/react`, etc.).
