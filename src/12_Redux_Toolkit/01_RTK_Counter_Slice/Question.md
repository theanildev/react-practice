# Redux Toolkit Counter Slice

**Topic:** 12_Redux_Toolkit
**Difficulty:** Beginner
**Concepts:** createSlice, configureStore, Provider, useSelector, useDispatch

## Problem Statement
Create an isolated Redux Toolkit counter using `createSlice` and `configureStore` supporting `increment`, `decrement`, `incrementByAmount`, and `reset` actions.

## Requirements
- Define `counterSlice.js` with `value: 0` initial state and reducers: `increment`, `decrement`, `incrementByAmount`, and `reset`.
- Create an isolated store factory in `store.js` using `configureStore`.
- Wrap the UI in `<Provider store={store}>` inside `Solution.jsx`.
- Allow users to step by `+1`, `−1`, add a custom numeric amount, or reset back to `0`.
- Display the last dispatched action payload for learning visibility.

## Sample Input / Expected Output
| Action Dispatched | Previous Value | Next Value |
| --- | --- | --- |
| `counter/increment` | 0 | 1 |
| `counter/incrementByAmount(5)` | 1 | 6 |
| `counter/decrement` | 6 | 5 |
| `counter/reset` | 5 | 0 |

## Key Concepts Explained
- **`createSlice`**: Generates action creators and reducer logic together, eliminating switch statements and manual action type constants.
- **Immer Integration**: Inside `createSlice` reducers, writing `state.value += 1` is safe because Immer converts mutations into immutable updates behind the scenes.
- **Isolated Store**: Creating the store with `configureStore` per practice folder keeps every example completely self-contained.
