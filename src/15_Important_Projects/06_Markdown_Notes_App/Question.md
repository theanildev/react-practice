# Markdown Notes App

**Topic:** 15_Important_Projects
**Difficulty:** Advanced
**Concepts:** Safe Pure-React Markdown Parsing, Split-Pane Editor, Tags, Search, `localStorage` Persistence

## Problem Statement
Build a split-pane Markdown notes manager with create, edit, delete, tag management, live search, `localStorage` persistence, and a safe pure-React preview (without `dangerouslySetInnerHTML`).

## Requirements
- Support creating new notes, editing title/tags/body, and deleting notes with clean active selection handling.
- Persist notes safely under namespaced key `rp_15_notes` wrapped in `try/catch`.
- Provide live search across note titles, bodies, and tags plus clickable tag filter pills.
- Render a split-pane layout: raw Markdown textarea on the left and a safe pure-React preview on the right supporting:
  - Headings (`#`, `##`, `###`)
  - Fenced code blocks (```` ``` ````)
  - Unordered lists (`- ` / `* `)
  - Blockquotes (`> `)
  - Inline **bold**, *italic*, and `` `code` ``.
- Never inject raw HTML strings anywhere.

## Sample Input / Expected Output
| Markdown Input | Rendered Output |
| --- | --- |
| `## Checklist` | `<h2>Checklist</h2>` React element |
| `- Buy milk` | `<ul><li>Buy milk</li></ul>` |
| ``Use **React** and `hooks` `` | Inline bold and code elements safely escaped |

## Key Concepts Explained
- **XSS-Free Rendering:** Converting Markdown tokens directly into React JSX elements keeps user input auto-escaped by React and completely eliminates `dangerouslySetInnerHTML` risks.
- **Responsive Split Pane:** Using CSS grid `repeat(auto-fit, minmax(260px, 1fr))` lets editor and preview sit side by side on desktop and stack naturally on mobile.
