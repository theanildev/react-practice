import { createSlice, nanoid } from '@reduxjs/toolkit';

const initialState = {
  items: [
    { id: 'tk-1', title: 'Inspect middleware pipeline', done: true },
    { id: 'tk-2', title: 'Dispatch a new task action', done: false },
  ],
};

const tasksSlice = createSlice({
  name: 'tasks',
  initialState,
  reducers: {
    addTask: (state, action) => {
      state.items.push({
        id: nanoid(6),
        title: action.payload.trim(),
        done: false,
      });
    },
    toggleTask: (state, action) => {
      const task = state.items.find((t) => t.id === action.payload);
      if (task) task.done = !task.done;
    },
    removeTask: (state, action) => {
      state.items = state.items.filter((t) => t.id !== action.payload);
    },
    resetTasks: () => initialState,
  },
});

export const { addTask, toggleTask, removeTask, resetTasks } = tasksSlice.actions;
export default tasksSlice.reducer;
