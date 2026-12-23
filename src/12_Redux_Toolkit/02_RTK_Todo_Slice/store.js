import { configureStore } from '@reduxjs/toolkit';
import todosReducer from './todosSlice';

export function createTodosStore() {
  return configureStore({
    reducer: {
      todos: todosReducer,
    },
  });
}
