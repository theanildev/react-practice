import { createSlice, nanoid } from '@reduxjs/toolkit';

const initialState = {
  items: [
    { id: 't1', text: 'Read createSlice documentation', completed: true },
    { id: 't2', text: 'Dispatch actions from React component', completed: false },
    { id: 't3', text: 'Test All / Active / Done filter pills', completed: false },
  ],
  filter: 'all',
};

const todosSlice = createSlice({
  name: 'todos',
  initialState,
  reducers: {
    addTodo: {
      reducer: (state, action) => {
        state.items.unshift(action.payload);
      },
      // prepare lets us generate IDs cleanly before reaching the reducer
      prepare: (text) => ({
        payload: {
          id: nanoid(),
          text: text.trim(),
          completed: false,
        },
      }),
    },
    toggleTodo: (state, action) => {
      const todo = state.items.find((item) => item.id === action.payload);
      if (todo) {
        todo.completed = !todo.completed;
      }
    },
    removeTodo: (state, action) => {
      state.items = state.items.filter((item) => item.id !== action.payload);
    },
    setFilter: (state, action) => {
      state.filter = action.payload;
    },
    clearCompleted: (state) => {
      state.items = state.items.filter((item) => !item.completed);
    },
  },
});

export const { addTodo, toggleTodo, removeTodo, setFilter, clearCompleted } = todosSlice.actions;
export default todosSlice.reducer;
