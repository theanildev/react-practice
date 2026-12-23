import { createSlice } from '@reduxjs/toolkit';

const filtersSlice = createSlice({
  name: 'filters',
  initialState: {
    search: '',
    category: 'All',
    threshold: 10,
    lowStockOnly: false,
  },
  reducers: {
    setSearch: (state, action) => {
      state.search = action.payload;
    },
    setCategory: (state, action) => {
      state.category = action.payload;
    },
    setThreshold: (state, action) => {
      state.threshold = Math.max(1, Number(action.payload) || 1);
    },
    setLowStockOnly: (state, action) => {
      state.lowStockOnly = action.payload;
    },
  },
});

export const { setSearch, setCategory, setThreshold, setLowStockOnly } = filtersSlice.actions;
export default filtersSlice.reducer;
