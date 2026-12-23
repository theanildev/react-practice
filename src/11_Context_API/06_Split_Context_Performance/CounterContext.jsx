import React, { createContext, useContext, useReducer } from 'react';

// Separate contexts prevent dispatch-only consumers from subscribing to count updates
const CounterStateContext = createContext(null);
const CounterDispatchContext = createContext(null);

function counterReducer(state, action) {
  switch (action.type) {
    case 'increment':
      return { count: state.count + 1 };
    case 'decrement':
      return { count: state.count - 1 };
    case 'add5':
      return { count: state.count + 5 };
    case 'reset':
      return { count: 0 };
    default:
      return state;
  }
}

export function CounterProvider({ children }) {
  const [state, dispatch] = useReducer(counterReducer, { count: 0 });

  return (
    <CounterDispatchContext.Provider value={dispatch}>
      <CounterStateContext.Provider value={state}>{children}</CounterStateContext.Provider>
    </CounterDispatchContext.Provider>
  );
}

export function useCounterState() {
  const ctx = useContext(CounterStateContext);
  if (ctx === null) {
    throw new Error('useCounterState must be used inside a <CounterProvider>.');
  }
  return ctx;
}

export function useCounterDispatch() {
  const ctx = useContext(CounterDispatchContext);
  if (ctx === null) {
    throw new Error('useCounterDispatch must be used inside a <CounterProvider>.');
  }
  return ctx;
}
