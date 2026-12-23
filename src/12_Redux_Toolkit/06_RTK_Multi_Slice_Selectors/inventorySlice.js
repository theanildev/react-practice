import { createSlice } from '@reduxjs/toolkit';

const inventorySlice = createSlice({
  name: 'inventory',
  initialState: {
    items: [
      { id: 'SKU-101', name: 'Mechanical Switches', category: 'Components', stock: 4, unitPrice: 12 },
      { id: 'SKU-102', name: 'Keycap Set PBT', category: 'Accessories', stock: 18, unitPrice: 35 },
      { id: 'SKU-103', name: 'USB-C Coiled Cable', category: 'Accessories', stock: 6, unitPrice: 24 },
      { id: 'SKU-104', name: 'Aluminum Frame', category: 'Components', stock: 2, unitPrice: 68 },
      { id: 'SKU-105', name: 'Desk Mat XL', category: 'Workspace', stock: 15, unitPrice: 22 },
      { id: 'SKU-106', name: 'Wrist Rest Gel', category: 'Workspace', stock: 8, unitPrice: 19 },
    ],
  },
  reducers: {
    restockItem: (state, action) => {
      const { id, amount } = action.payload;
      const item = state.items.find((i) => i.id === id);
      if (item) {
        item.stock += amount;
      }
    },
  },
});

export const { restockItem } = inventorySlice.actions;
export default inventorySlice.reducer;
