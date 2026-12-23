import { configureStore } from '@reduxjs/toolkit';
import postsReducer from './postsSlice';

export function createPostsStore() {
  return configureStore({
    reducer: {
      posts: postsReducer,
    },
  });
}
