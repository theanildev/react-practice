# React Practice & Revision Lab (`react-practice`)

A complete, portable **React JS practice and revision repository** built with **Vite + React (JavaScript)** containing **105 curated coding questions** across **15 core topics**, progressing from **Beginner → Intermediate → Advanced**.

Every question lives in its own isolated folder with a detailed `Question.md`, a working runnable `Solution.jsx`, helper components/slices/hooks where needed, and clear beginner-friendly comments. You can explore and run every solution interactively from the built-in **Practice Dashboard**.

---

## Features

- **105 Practice Questions** across 15 structured topic folders inside `src/`.
- **Interactive Practice Dashboard** (`src/App.jsx`):
  - Sidebar grouped by topic folder (`01_JSX` → `15_Important_Projects`).
  - Live search across titles, folders, and problem summaries.
  - Filter by difficulty (`Beginner`, `Intermediate`, `Advanced`) or topic.
  - Three focused tabs per question: **Live Solution**, **Question.md**, and **Source Code**.
  - Progress tracking saved in browser `localStorage`.
  - **Reset Component** button to remount any solution with fresh state.
  - **ErrorBoundary** isolation so one error never crashes the dashboard.
- **Full Isolation**:
  - React Router demos use `<MemoryRouter>` so they never alter the app URL.
  - Redux Toolkit demos create isolated `configureStore` instances inside their own folders.
  - Context API demos scope providers locally.
  - `useEffect` timers, listeners, and `document.title` changes clean up on unmount.
  - API Fetching demos work both live (`jsonplaceholder.typicode.com`) and offline with built-in mock fallbacks.

---

## Topic Structure (`src/`)

| # | Folder | Focus Area | Questions |
|---|---|---|---|
| 01 | `01_JSX` | Expressions, attributes, fragments, student table, conditional JSX, escaping, `React.createElement` | 7 |
| 02 | `02_Props` | Profile cards, destructuring, defaults, `children`, callbacks, button variants, render props | 7 |
| 03 | `03_UseState` | Counter with limits, password toggle, theme toggler, word counter, reactions, color picker, undo/redo | 7 |
| 04 | `04_UseEffect` | Digital clock, stopwatch with laps, title sync, resize tracker, localStorage sync, debounce, countdown | 7 |
| 05 | `05_Event_Handling` | Click/double-click, keyboard shortcuts, hover tooltips, bubbling/`stopPropagation`, copy, drag & drop, OTP input | 7 |
| 06 | `06_Conditional_Rendering` | Auth greeting, age checker, plan lookup, banners, onboarding stepper, RBAC view, async state machine | 7 |
| 07 | `07_List_Rendering` | Product list, Todo CRUD, search & sort, category filter, nested comments, pagination, key bug demo | 7 |
| 08 | `08_Forms_Validation` | Contact form, checkbox/radio, registration validation, password meter, dynamic fields, card formatter, wizard | 7 |
| 09 | `09_API_Fetching` | `fetch` users, `axios` posts, loading/error/retry, `AbortController`, CRUD with Axios, `Promise.allSettled`, cache | 7 |
| 10 | `10_React_Router` | `MemoryRouter`, `useParams`, nested routes + `Outlet`, `useSearchParams`, `useNavigate`, protected routes, 404/breadcrumbs | 7 |
| 11 | `11_Context_API` | Theme manager, auth context, i18n switcher, cart context, toast queue, split contexts, undoable settings | 7 |
| 12 | `12_Redux_Toolkit` | Counter slice, todo slice, shopping cart, employee leave management, `createAsyncThunk`, multi-slice selectors, middleware | 7 |
| 13 | `13_Custom_Hooks` | `useToggle`/`useCounter`, `useLocalStorage`, `useDebounce`, `useFetch`, `usePrevious`/`useHover`, `useWindowSize`, `useForm` | 7 |
| 14 | `14_JavaScript` | Promises, `async/await`, array methods, rest/spread, closures/scope, debounce/throttle, DOM manipulation (`useRef`) | 7 |
| 15 | `15_Important_Projects` | Password generator, expense tracker, weather dashboard, quiz timer, Kanban board, Markdown notes, mini store cart | 7 |

---

## Project Root Structure

```text
react-practice/
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
├── .gitignore
├── README.md
├── scripts/
│   ├── verify.mjs          # Checks structure, imports, exports, isolation, and secrets
│   └── ssr-smoke-test.mjs  # Smoke-tests rendering solutions with Vite + ReactDOMServer
└── src/
    ├── main.jsx
    ├── App.jsx             # Interactive Practice Dashboard
    ├── index.css           # Shared dashboard & demo component styles
    ├── components/
    │   ├── ErrorBoundary.jsx
    │   └── MarkdownViewer.jsx
    ├── utils/
    │   └── questionLoader.js
    ├── 01_JSX/
    │   ├── 01_Hello_JSX_Expressions/
    │   │   ├── Question.md
    │   │   └── Solution.jsx
    │   └── ...
    ├── 02_Props/
    ├── ...
    └── 15_Important_Projects/
```

---

## Prerequisites & Portability

To download, open, and run this project on **any compatible computer** (Windows, macOS, or Linux):

1. **Software required:**
   - [Node.js](https://nodejs.org/) v18+ (includes `npm`)
   - [Git](https://git-scm.com/)
   - [Visual Studio Code](https://code.visualstudio.com/) (recommended)
2. **Internet access:**
   - Required once to clone the repo from GitHub and run `npm install`.
   - After installation, the dashboard and **all 105 practice questions work offline** (live API demos automatically support mock fallback data).

---

## Download, Open & Run Commands

Replace `<YOUR_GITHUB_USERNAME>` with the GitHub account where you publish the repository:

```bash
# 1. Clone the repository (shortest standard Git command)
git clone https://github.com/<YOUR_GITHUB_USERNAME>/react-practice.git

# 2. Open the downloaded folder in VS Code Explorer
code react-practice

# 3. Inside VS Code Terminal (or any terminal in react-practice), install packages
cd react-practice
npm install

# 4. Start the local Vite development server
npm run dev
```

Then open the URL printed by Vite (typically `http://localhost:5173`).

---

## Available npm Scripts

| Command | Description |
|---|---|
| `npm run dev` | Starts the Vite development server with Hot Module Replacement |
| `npm run build` | Creates an optimized production build inside `dist/` |
| `npm run preview` | Serves the production build locally for inspection |
| `npm run verify` | Validates all 15 topics, 100+ questions, imports, exports, isolation, and safety checks |

---

## Installed Dependencies

- **Runtime:** `react`, `react-dom`, `react-router-dom`, `axios`, `@reduxjs/toolkit`, `react-redux`
- **Dev:** `vite`, `@vitejs/plugin-react`

---

## License

Intended for personal React JS learning, practice, interview revision, and permitted assessments.
