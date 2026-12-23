import { createSlice } from '@reduxjs/toolkit';

const counterSlice = createSlice({
  name: 'counter',
  initialState: {
    value: 0,
    lastAction: 'INIT',
  },
  reducers: {
    // Redux Toolkit uses Immer under the hood so direct assignments are safe
    increment: (state) => {
      state.value += 1;
      state.lastAction = 'counter/increment (+1)';
    },
    decrement: (state) => {
      state.value -= 1;
      state.lastAction = 'counter/decrement (-1)';
    },
    incrementByAmount: (state, action) => {
      const amount = Number(action.payload) || 0;
      state.value += amount;
      state.lastAction = `counter/incrementByAmount (${amount >= 0 ? '+' : ''}${amount})`;
    },
    reset: (state) => {
      state.value = 0;
      state.lastAction = 'counter/reset';
    },
  },
});

export const { increment, decrement, incrementByAmount, reset } = counterSlice.actions;
export default counterSlice.reducer;
