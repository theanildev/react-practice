import { createSlice, nanoid } from '@reduxjs/toolkit';

const initialState = {
  balances: {
    Casual: 10,
    Sick: 8,
    Earned: 15,
  },
  filter: 'All',
  notice: '',
  requests: [
    {
      id: 'req-1',
      employee: 'Rohan Sharma',
      type: 'Casual',
      days: 2,
      reason: 'Family function out of town',
      status: 'Pending',
    },
    {
      id: 'req-2',
      employee: 'Neha Kulkarni',
      type: 'Sick',
      days: 1,
      reason: 'Flu recovery rest day',
      status: 'Approved',
    },
    {
      id: 'req-3',
      employee: 'Vikram Rao',
      type: 'Earned',
      days: 3,
      reason: 'Annual vacation',
      status: 'Rejected',
    },
  ],
};

const leaveSlice = createSlice({
  name: 'leave',
  initialState,
  reducers: {
    applyLeave: (state, action) => {
      const { employee, type, days, reason } = action.payload;
      const numDays = Number(days);
      if (numDays > state.balances[type]) {
        state.notice = `Cannot apply: only ${state.balances[type]} ${type} day(s) remaining.`;
        return;
      }
      state.requests.unshift({
        id: nanoid(),
        employee: employee.trim(),
        type,
        days: numDays,
        reason: reason.trim() || 'Personal request',
        status: 'Pending',
      });
      state.notice = '';
    },
    approveLeave: (state, action) => {
      const req = state.requests.find((r) => r.id === action.payload);
      if (!req || req.status !== 'Pending') return;
      if (state.balances[req.type] < req.days) {
        state.notice = `Insufficient ${req.type} balance to approve ${req.employee}'s request.`;
        return;
      }
      state.balances[req.type] -= req.days;
      req.status = 'Approved';
      state.notice = '';
    },
    rejectLeave: (state, action) => {
      const req = state.requests.find((r) => r.id === action.payload);
      if (!req || req.status !== 'Pending') return;
      req.status = 'Rejected';
      state.notice = '';
    },
    deletePendingRequest: (state, action) => {
      state.requests = state.requests.filter((r) => !(r.id === action.payload && r.status === 'Pending'));
    },
    setStatusFilter: (state, action) => {
      state.filter = action.payload;
    },
    clearNotice: (state) => {
      state.notice = '';
    },
  },
});

export const { applyLeave, approveLeave, rejectLeave, deletePendingRequest, setStatusFilter, clearNotice } =
  leaveSlice.actions;

export default leaveSlice.reducer;
