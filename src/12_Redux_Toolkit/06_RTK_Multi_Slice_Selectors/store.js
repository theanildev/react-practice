import { configureStore } from '@reduxjs/toolkit';
import authReducer from './authSlice';
import filtersReducer from './filtersSlice';
import inventoryReducer from './inventorySlice';

export function createMultiSliceStore() {
  return configureStore({
    reducer: {
      auth: authReducer,
      filters: filtersReducer,
      inventory: inventoryReducer,
    },
  });
}
