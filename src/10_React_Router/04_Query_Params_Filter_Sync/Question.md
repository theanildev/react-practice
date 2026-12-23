# Query Params Filter Sync

**Topic:** 10_React_Router
**Difficulty:** Intermediate
**Concepts:** useSearchParams, URL Query Strings, Controlled Filters, MemoryRouter

## Problem Statement
Create a job board that synchronizes its search text, department dropdown, and remote-only toggle with URL query parameters via `useSearchParams`.

## Requirements
- Wrap the app in `<MemoryRouter>` starting at `/jobs`.
- Read `q`, `dept`, and `remote` values directly from `useSearchParams()` so the URL is the single source of truth.
- Display a simulated address bar showing `location.pathname + location.search` (e.g., `/jobs?dept=Engineering&remote=true`).
- Update the search params cleanly when any filter changes, deleting empty keys so the query string stays tidy.
- Include a **Reset Filters** button that clears all query parameters.

## Sample Input / Expected Output
| Filter Change | Simulated URL | Filtered Result |
| --- | --- | --- |
| Select Department: `Engineering` | `/jobs?dept=Engineering` | Shows only Engineering roles |
| Check `Remote only` | `/jobs?dept=Engineering&remote=true` | Shows only remote Engineering roles |
| Click `Reset Filters` | `/jobs` | Displays all jobs |

## Key Concepts Explained
- **`useSearchParams()`**: Works like `useState` for the query string (`?key=value`), returning `[searchParams, setSearchParams]`.
- **Single Source of Truth**: Deriving filtered data straight from URL parameters ensures filters stay bookmarkable and shareable without duplicating state.
- **Clean Query Strings**: Removing keys with empty/default values prevents cluttered URLs like `?q=&dept=all&remote=false`.
