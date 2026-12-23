import React, { createContext, useContext, useMemo, useState } from 'react';

export const THEMES = {
  light: {
    id: 'light',
    label: 'Light',
    bg: '#f8fafc',
    surface: '#ffffff',
    text: '#0f172a',
    muted: '#475569',
    border: '#cbd5e1',
    accent: '#4f46e5',
  },
  dark: {
    id: 'dark',
    label: 'Dark',
    bg: '#0f172a',
    surface: '#1e293b',
    text: '#f8fafc',
    muted: '#cbd5e1',
    border: '#334155',
    accent: '#38bdf8',
  },
  ocean: {
    id: 'ocean',
    label: 'Ocean',
    bg: '#ecfeff',
    surface: '#cffafe',
    text: '#083344',
    muted: '#155e75',
    border: '#67e8f9',
    accent: '#0d9488',
  },
};

const ThemeContext = createContext(null);

export function ThemeProvider({ children }) {
  const [themeId, setThemeId] = useState('light');

  const value = useMemo(
    () => ({
      themeId,
      theme: THEMES[themeId],
      setTheme: setThemeId,
      availableThemes: Object.values(THEMES),
    }),
    [themeId]
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

/**
 * Custom hook that reads the active theme and warns if used outside ThemeProvider.
 */
export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error('useTheme must be used inside a <ThemeProvider>.');
  }
  return ctx;
}
