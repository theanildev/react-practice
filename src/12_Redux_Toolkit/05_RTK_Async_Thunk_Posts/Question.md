# RTK Async Thunk Posts

**Topic:** 12_Redux_Toolkit
**Difficulty:** Intermediate
**Concepts:** createAsyncThunk, extraReducers, pending / fulfilled / rejected, rejectWithValue

## Problem Statement
Use `createAsyncThunk` and `extraReducers` (`postsSlice.js` and `store.js`) with a simulated delay and error toggle to demonstrate `pending`, `fulfilled`, and `rejected` lifecycle states.

## Requirements
- Define `fetchPosts = createAsyncThunk('posts/fetchPosts', ...)` in `postsSlice.js` with a simulated network delay (~900ms).
- Accept `{ shouldFail }` parameter; when `true`, return `rejectWithValue('Simulated network error')`.
- Handle `fetchPosts.pending`, `fetchPosts.fulfilled`, and `fetchPosts.rejected` inside `extraReducers(builder)`.
- Track `status` (`'idle' | 'loading' | 'succeeded' | 'failed'`), `items`, `error`, and a `history` list of lifecycle transitions.
- Provide a toggle checkbox ("Simulate server error") and buttons to **Fetch Posts** and **Clear**.

## Sample Input / Expected Output
| Action | `status` Badge | UI Output |
| --- | --- | --- |
| Initial mount | `idle` | Prompt to click "Fetch Posts" |
| Click `Fetch Posts` | `loading` → `succeeded` | Loading alert briefly, then list of mock posts |
| Enable error toggle & fetch | `loading` → `failed` | Red error alert showing the rejected message |

## Key Concepts Explained
- **`createAsyncThunk`**: Automatically dispatches three standardized lifecycle actions: `pending`, `fulfilled`, and `rejected`.
- **`extraReducers` Builder**: Lets a slice respond cleanly to thunk actions (or actions owned by other slices).
- **`rejectWithValue`**: Passes a custom, serializable error message to `action.payload` inside the `rejected` reducer.
