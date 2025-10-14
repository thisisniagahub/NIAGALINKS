import { useEffect, useState } from 'react';

/**
 * Dark Mode Hook
 * Manages dark mode state with localStorage and system preferences
 */
export const useDarkMode = () => {
  const [darkMode, setDarkMode] = useState(false);
  const [systemPreference, setSystemPreference] = useState(false);

  // Check system preference
  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    setSystemPreference(mediaQuery.matches);

    const handler = (e) => setSystemPreference(e.matches);
    mediaQuery.addEventListener('change', handler);

    return () => mediaQuery.removeEventListener('change', handler);
  }, []);

  // Load dark mode preference from localStorage
  useEffect(() => {
    const savedMode = localStorage.getItem('darkMode');

    if (savedMode !== null) {
      setDarkMode(savedMode === 'true');
    } else {
      // Use system preference if no saved preference
      setDarkMode(systemPreference);
    }
  }, [systemPreference]);

  // Apply dark mode class to document
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  // Toggle dark mode
  const toggleDarkMode = () => {
    const newMode = !darkMode;
    setDarkMode(newMode);
    localStorage.setItem('darkMode', String(newMode));
  };

  // Set dark mode explicitly
  const setDarkModeExplicit = (value) => {
    setDarkMode(value);
    localStorage.setItem('darkMode', String(value));
  };

  return {
    darkMode,
    toggleDarkMode,
    setDarkMode: setDarkModeExplicit,
    systemPreference,
  };
};
