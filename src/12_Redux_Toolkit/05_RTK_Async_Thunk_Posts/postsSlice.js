import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';

const SAMPLE_POSTS = [
  { id: 1, title: 'Understanding createAsyncThunk', author: 'Maya Patel', tag: 'RTK' },
  { id: 2, title: 'Handling Loading & Error States Cleanly', author: 'Daniel Kim', tag: 'Async' },
  { id: 3, title: 'Why extraReducers Uses the Builder Callback', author: 'Sofia Garcia', tag: 'Patterns' },
  { id: 4, title: 'Canceling Stale Requests in Thunks', author: 'Liam Brooks', tag: 'Advanced' },
];

function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

// Simulated async API call with controllable failure mode
export const fetchPosts = createAsyncThunk('posts/fetchPosts', async ({ shouldFail = false } = {}, { rejectWithValue }) => {
  await delay(900);
  if (shouldFail) {
    return rejectWithValue('Simulated 503 error: unable to load posts right now.');
  }
  return SAMPLE_POSTS;
});

const postsSlice = createSlice({
  name: 'posts',
  initialState: {
    items: [],
    status: 'idle',
    error: null,
    transitions: [],
  },
  reducers: {
    clearPosts: (state) => {
      state.items = [];
      state.status = 'idle';
      state.error = null;
      state.transitions = [];
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchPosts.pending, (state) => {
        state.status = 'loading';
        state.error = null;
        state.transitions.push(`pending @ ${new Date().toLocaleTimeString()}`);
      })
      .addCase(fetchPosts.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.items = action.payload;
        state.transitions.push(`fulfilled (${action.payload.length} posts) @ ${new Date().toLocaleTimeString()}`);
      })
      .addCase(fetchPosts.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload || action.error.message || 'Unknown error';
        state.transitions.push(`rejected @ ${new Date().toLocaleTimeString()}`);
      });
  },
});

export const { clearPosts } = postsSlice.actions;
export default postsSlice.reducer;
