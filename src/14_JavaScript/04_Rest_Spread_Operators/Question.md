# Rest and Spread Operators

**Topic:** 14_JavaScript
**Difficulty:** Intermediate
**Concepts:** Spread Operator (`...`), Rest Parameters, Destructuring Rest, Immutable Nested Updates

## Problem Statement
Create an interactive playground demonstrating array spreading, nested immutable object updates, function rest parameters, and destructuring rest elements.

## Requirements
- **Array Spread:** Add/prepend/merge items into an immutable array without mutating the original array.
- **Nested Object Spread:** Update a nested user field (`user.address.city` and `user.theme`) immutably while keeping sibling properties intact.
- **Function Rest Parameters:** Accept comma-separated numbers, pass them into `sumAll(...nums)`, and display the sum, count, and average.
- **Destructuring Rest:** Split `[first, second, ...others]` from a list of skills and `{ name, ...metadata }` from an object.

## Sample Input / Expected Output
| Pattern | Example | Result |
| --- | --- | --- |
| Array spread | `[...['React', 'JS'], 'TS']` | `['React', 'JS', 'TS']` |
| Nested object spread | `{ ...user, address: { ...user.address, city: 'Austin' } }` | Updates city without mutating `user` |
| Rest parameter | `sumAll(10, 20, 30, 40)` | Sum = `100`, Count = `4` |
| Destructuring rest | `const [first, ...rest] = skills` | `first` separated from remaining array |

## Key Concepts Explained
- **Same Syntax, Opposite Jobs:** *Spread* expands an iterable/object into elements/properties; *Rest* gathers remaining items into an array or object.
- **Shallow Copy Warning:** `{ ...user }` only copies top-level keys; nested objects must also be spread when updated in React state.
- **Immutability Enables Change Detection:** React compares object references (`Object.is`), so returning a new object guarantees UI re-renders.
