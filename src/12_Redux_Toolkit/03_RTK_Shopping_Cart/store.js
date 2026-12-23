import { configureStore } from '@reduxjs/toolkit';
import cartReducer from './cartSlice';

export function createCartStore() {
  return configureStore({
    reducer: {
      cart: cartReducer,
    },
  });
}
