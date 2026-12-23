# Language i18n Context

**Topic:** 11_Context_API
**Difficulty:** Intermediate
**Concepts:** Internationalization (i18n), Translation Dictionary, Helper Function t(), Context API

## Problem Statement
Create a `LanguageContext` that switches UI text live between English, Hindi, and Spanish dictionaries using a `t(key)` helper function.

## Requirements
- Store structured dictionaries for `en` (English), `hi` (Hindi), and `es` (Spanish) inside `LanguageContext.jsx`.
- Expose `lang`, `setLang`, `languages`, and a `t(key)` lookup helper with an English fallback.
- Provide language switcher pill buttons in a header component.
- Render multiple child sections (hero greeting, feature bullets, and action button) driven entirely by `t(key)`.
- Show a feedback counter/message when the translated action button is clicked.

## Sample Input / Expected Output
| Selected Language | Heading Text | Action Button |
| --- | --- | --- |
| English (`en`) | Welcome to React Practice | Get Started |
| Hindi (`hi`) | रिएक्ट प्रैक्टिस में आपका स्वागत है | शुरू करें |
| Spanish (`es`) | Bienvenido a React Practice | Comenzar |

## Key Concepts Explained
- **Centralized Dictionaries**: Keeping copy inside keyed objects per locale separates UI layout from translated text.
- **Fallback Resolution**: Returning `dict[lang][key] ?? dict.en[key] ?? key` guarantees missing keys never crash or render blank strings.
- **Live Re-rendering**: When `lang` changes inside Context, every component calling `useLanguage()` updates immediately.
