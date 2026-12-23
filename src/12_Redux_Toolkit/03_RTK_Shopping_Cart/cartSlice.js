import { createSlice } from '@reduxjs/toolkit';

export const COUPONS = {
  SAVE10: { code: 'SAVE10', rate: 0.1, label: '10% off subtotal' },
  REACT20: { code: 'REACT20', rate: 0.2, label: '20% off subtotal' },
};

const cartSlice = createSlice({
  name: 'cart',
  initialState: {
    items: [],
    appliedCoupon: null,
    couponError: '',
  },
  reducers: {
    addItem: (state, action) => {
      const existing = state.items.find((item) => item.id === action.payload.id);
      if (existing) {
        existing.qty += 1;
      } else {
        state.items.push({ ...action.payload, qty: 1 });
      }
    },
    incrementQty: (state, action) => {
      const item = state.items.find((i) => i.id === action.payload);
      if (item) item.qty += 1;
    },
    decrementQty: (state, action) => {
      const item = state.items.find((i) => i.id === action.payload);
      if (!item) return;
      if (item.qty === 1) {
        state.items = state.items.filter((i) => i.id !== action.payload);
      } else {
        item.qty -= 1;
      }
    },
    removeItem: (state, action) => {
      state.items = state.items.filter((i) => i.id !== action.payload);
    },
    applyCoupon: (state, action) => {
      const code = String(action.payload || '').trim().toUpperCase();
      if (!code) {
        state.couponError = 'Enter a coupon code (SAVE10 or REACT20).';
        return;
      }
      if (!COUPONS[code]) {
        state.couponError = `Invalid code "${code}". Try SAVE10 or REACT20.`;
        return;
      }
      state.appliedCoupon = code;
      state.couponError = '';
    },
    removeCoupon: (state) => {
      state.appliedCoupon = null;
      state.couponError = '';
    },
    clearCart: (state) => {
      state.items = [];
      state.appliedCoupon = null;
      state.couponError = '';
    },
  },
});

export const { addItem, incrementQty, decrementQty, removeItem, applyCoupon, removeCoupon, clearCart } =
  cartSlice.actions;

export default cartSlice.reducer;
