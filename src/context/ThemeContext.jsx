import React, { createContext, useContext, useState, useEffect } from 'react';

const ThemeContext = createContext();

export const ACCENT_COLORS = [
  { id: 'red', name: 'Classic Red', hex: '#DC2626', previewBg: 'bg-red-600' },
  { id: 'brown', name: 'Classic Brown', hex: '#9A6E5C', previewBg: 'bg-amber-800' },
  { id: 'blue', name: 'Royal Blue', hex: '#3B82F6', previewBg: 'bg-blue-500' },
  { id: 'purple', name: 'Cyber Purple', hex: '#A855F7', previewBg: 'bg-purple-500' },
  { id: 'green', name: 'Emerald Green', hex: '#10B981', previewBg: 'bg-emerald-500' },
  { id: 'cyan', name: 'Neon Cyan', hex: '#06B6D4', previewBg: 'bg-cyan-500' },
];

export const THEME_PRESETS = [
  { id: 'classic-red', name: '🌹 Classic Red', class: 'preset-classic-red', dark: true, bg: '#1a0c0e', accentId: 'red' },
  { id: 'classic-brown', name: '☕ Classic Brown', class: 'preset-classic-brown', dark: true, bg: '#19120f', accentId: 'brown' },
  { id: 'classic-white', name: '⚪ Classic White', class: 'preset-classic-white', dark: false, bg: '#ffffff', accentId: 'blue' },
  { id: 'midnight', name: '🌙 Midnight Dark', class: 'preset-midnight', dark: true, bg: '#090d16', accentId: 'blue' },
];

export function ThemeProvider({ children }) {
  const [mode, setMode] = useState(() => localStorage.getItem('findio_theme_mode') || 'dark');
  const [accent, setAccent] = useState(() => localStorage.getItem('findio_theme_accent') || 'brown');
  const [preset, setPreset] = useState(() => localStorage.getItem('findio_theme_preset') || 'classic-brown');

  useEffect(() => {
    localStorage.setItem('findio_theme_mode', mode);
    const root = document.documentElement;

    if (mode === 'dark') {
      root.classList.add('dark');
      root.classList.remove('light');
    } else if (mode === 'light') {
      root.classList.remove('dark');
      root.classList.add('light');
    } else {
      const isSysDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      if (isSysDark) {
        root.classList.add('dark');
        root.classList.remove('light');
      } else {
        root.classList.remove('dark');
        root.classList.add('light');
      }
    }
  }, [mode]);

  useEffect(() => {
    localStorage.setItem('findio_theme_accent', accent);
    document.documentElement.setAttribute('data-accent', accent);
  }, [accent]);

  useEffect(() => {
    localStorage.setItem('findio_theme_preset', preset);
    const body = document.body;
    THEME_PRESETS.forEach((p) => body.classList.remove(p.class));
    const activeP = THEME_PRESETS.find((p) => p.id === preset);
    if (activeP) {
      body.classList.add(activeP.class);
    }
  }, [preset]);

  const applyPreset = (presetId) => {
    const found = THEME_PRESETS.find((p) => p.id === presetId);
    if (found) {
      setPreset(found.id);
      setMode(found.dark ? 'dark' : 'light');
      if (found.accentId) {
        setAccent(found.accentId);
      }
    }
  };

  return (
    <ThemeContext.Provider
      value={{
        mode,
        setMode,
        accent,
        setAccent,
        preset,
        setPreset,
        applyPreset,
        ACCENT_COLORS,
        THEME_PRESETS,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
