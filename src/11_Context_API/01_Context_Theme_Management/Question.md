# Context Theme Management

**Topic:** 11_Context_API
**Difficulty:** Beginner
**Concepts:** createContext, useContext, Custom Hook, Provider, Scoped Theming

## Problem Statement
Create a `ThemeContext` supporting Light, Dark, and Ocean themes with a custom `useTheme()` hook shared across Header, Card, and Footer child components.

## Requirements
- Define `ThemeContext`, `ThemeProvider`, and a guarded `useTheme()` hook in `ThemeContext.jsx`.
- Support three distinct palettes: `light`, `dark`, and `ocean`.
- Pass theme tokens and a `setTheme` setter through context without prop drilling.
- Consume `useTheme()` independently inside `ThemeHeader`, `ThemeCard`, and `ThemeFooter`.
- Scope the visual theme changes strictly to the demo container so the surrounding dashboard stays unaffected.

## Sample Input / Expected Output
| Selected Theme | Expected Result |
| --- | --- |
| `Light` | Crisp white surface, dark slate text, indigo accent |
| `Dark` | Deep slate background, light text, cyan accent |
| `Ocean` | Soft sky/teal gradient surface, deep navy text, teal accent |

## Key Concepts Explained
- **`createContext` & `Provider`**: Broadcasts shared state to every descendant component inside its tree without passing props through intermediate layers.
- **Custom Context Hook (`useTheme`)**: Encapsulates `useContext` and throws a clear error if a component forgets to render inside `<ThemeProvider>`.
- **Design Tokens**: Storing palette values in a single theme object keeps every child component visually synchronized.
