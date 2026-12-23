# Weather Dashboard (Mock Dataset)

**Topic:** 15_Important_Projects
**Difficulty:** Intermediate
**Concepts:** Search & Quick Selection, Unit Conversion (°C/°F), Conditional Styling, Local Dataset Architecture

## Problem Statement
Build an interactive weather dashboard with city search, quick-pick city pills, °C/°F unit conversion, current conditions card, and a 5-day forecast grid backed by a rich local dataset (no API key required).

## Requirements
- Include a local dataset covering at least 6 diverse cities (e.g., Tokyo, London, New York, San Francisco, Sydney, Bengaluru).
- Provide a search form (case-insensitive matching by city or country) plus quick-select pill buttons.
- Provide a `°C` / `°F` toggle that accurately converts current temperature, feels-like temperature, and 5-day highs/lows.
- Show humidity, wind speed, UV index, pressure, and a 5-day forecast grid with weather icons and condition labels.
- Gracefully show an info alert if a searched city is not in the dataset.

## Sample Input / Expected Output
| City | Unit | Displayed Temp |
| --- | --- | --- |
| `London` | `°C` | `14°C` (Rainy / Overcast) |
| `London` | `°F` | `57°F` (converted via `C × 9/5 + 32`) |
| `Atlantis` | Either | Alert: `City not found. Try one of the quick-pick cities.` |

## Key Concepts Explained
- **Mock-First UI Development:** Developing against a well-structured local dataset lets you iterate rapidly on UX and formatting before wiring a real API key.
- **Pure Conversion Helpers:** Store canonical temperatures in Celsius inside data and convert strictly at render time (`formatTemp(c, unit)`).
