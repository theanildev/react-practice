import React, { createContext, useContext, useMemo, useReducer } from 'react';

export const DEFAULT_SETTINGS = {
  fontSize: 14,
  density: 'normal',
  accent: '#4f46e5',
};

const initialState = {
  past: [],
  present: DEFAULT_SETTINGS,
};

function settingsReducer(state, action) {
  switch (action.type) {
    case 'UPDATE_SETTING': {
      const { key, value } = action.payload;
      // Avoid polluting the undo stack if nothing actually changed
      if (state.present[key] === value) return state;
      return {
        past: [...state.past, state.present],
        present: { ...state.present, [key]: value },
      };
    }
    case 'UNDO': {
      if (state.past.length === 0) return state;
      const previous = state.past[state.past.length - 1];
      return {
        past: state.past.slice(0, -1),
        present: previous,
      };
    }
    case 'RESET': {
      const isDefault =
        state.present.fontSize === DEFAULT_SETTINGS.fontSize &&
        state.present.density === DEFAULT_SETTINGS.density &&
        state.present.accent === DEFAULT_SETTINGS.accent;
      if (isDefault && state.past.length === 0) return state;
      return {
        past: [...state.past, state.present],
        present: DEFAULT_SETTINGS,
      };
    }
    default:
      return state;
  }
}

const SettingsContext = createContext(null);

export function SettingsProvider({ children }) {
  const [state, dispatch] = useReducer(settingsReducer, initialState);

  const value = useMemo(
    () => ({
      settings: state.present,
      canUndo: state.past.length > 0,
      historyCount: state.past.length,
      updateSetting: (key, value) => dispatch({ type: 'UPDATE_SETTING', payload: { key, value } }),
      undo: () => dispatch({ type: 'UNDO' }),
      reset: () => dispatch({ type: 'RESET' }),
    }),
    [state]
  );

  return <SettingsContext.Provider value={value}>{children}</SettingsContext.Provider>;
}

export function useSettings() {
  const ctx = useContext(SettingsContext);
  if (!ctx) {
    throw new Error('useSettings must be used inside a <SettingsProvider>.');
  }
  return ctx;
}
