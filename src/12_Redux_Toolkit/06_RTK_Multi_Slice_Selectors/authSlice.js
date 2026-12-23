import { createSlice } from '@reduxjs/toolkit';

const authSlice = createSlice({
  name: 'auth',
  initialState: {
    userName: 'Elena Vance',
    role: 'Manager',
  },
  reducers: {
    toggleRole: (state) => {
      state.role = state.role === 'Manager' ? 'Viewer' : 'Manager';
    },
  },
});

export const { toggleRole } = authSlice.actions;
export default authSlice.reducer;
