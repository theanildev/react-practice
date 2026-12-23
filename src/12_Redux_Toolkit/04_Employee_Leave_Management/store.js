import { configureStore } from '@reduxjs/toolkit';
import leaveReducer from './leaveSlice';

export function createLeaveStore() {
  return configureStore({
    reducer: {
      leave: leaveReducer,
    },
  });
}
