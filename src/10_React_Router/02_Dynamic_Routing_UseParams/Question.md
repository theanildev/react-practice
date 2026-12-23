# Dynamic Routing with useParams

**Topic:** 10_React_Router
**Difficulty:** Beginner
**Concepts:** Dynamic Segments, useParams, Link, Fallback View, MemoryRouter

## Problem Statement
Create a course directory that navigates to `/courses/:id` where `useParams()` extracts the course ID to show full details or a Not Found fallback.

## Requirements
- Wrap the app in `<MemoryRouter>` starting at `/courses`.
- Display a grid of courses where each card links to `/courses/:id`.
- Read the `:id` segment inside the detail component using `useParams()`.
- Render full course metadata (title, instructor, level, duration, summary) when a matching course exists.
- Render a clear **Course Not Found** fallback view with a button back to the directory when an unknown ID is visited (include a test link like `/courses/999`).

## Sample Input / Expected Output
| Route | Expected Output |
| --- | --- |
| `/courses` | List of 4 available courses with "View Details" links |
| `/courses/react-101` | Full detail card for "React Fundamentals" |
| `/courses/999` | Alert showing "Course not found" for ID `999` and a Back link |

## Key Concepts Explained
- **Dynamic Route Segments (`:id`)**: Prefixing a path segment with `:` tells React Router to treat that portion of the URL as a named variable.
- **`useParams()`**: Returns an object mapping each dynamic segment name in the matched route to its current string value from the URL.
- **Graceful Fallbacks**: Because URL parameters can hold any string, always check whether the lookup succeeded before rendering item properties.
