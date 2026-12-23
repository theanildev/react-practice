import { configureStore } from '@reduxjs/toolkit';
import counterReducer from './counterSlice';

// Factory ensures each mounted Solution instance gets its own isolated store
export function createCounterStore() {
  return configureStore({
    reducer: {
      counter: counterReducer,
    },
  });
}
