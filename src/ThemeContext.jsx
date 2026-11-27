import { flushSync } from 'react-dom';
import { createContext, useContext, useEffect, useState } from 'react';

const ThemeContext = createContext(null);

function getSystemTheme() {
  return window.matchMedia('(prefers-color-scheme: dark)').matches
    ? 'dark'
    : 'light';
}

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('portfolio-theme') || 'system';
  });

  const [systemTheme, setSystemTheme] = useState(getSystemTheme);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');

    const handleChange = (event) => {
      setSystemTheme(event.matches ? 'dark' : 'light');
    };

    mediaQuery.addEventListener('change', handleChange);

    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  const activeTheme = theme === 'system' ? systemTheme : theme;

  const changeTheme = (nextTheme, event) => {
  const button = document.querySelector('.theme-toggle');
  const rect = button?.getBoundingClientRect();

  if (rect) {
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;

    document.documentElement.style.setProperty('--theme-reveal-x', `${x}px`);
    document.documentElement.style.setProperty('--theme-reveal-y', `${y}px`);
  }

  if (!document.startViewTransition) {
    setTheme(nextTheme);
    return;
  }

  document.startViewTransition(() => {
    flushSync(() => {
      setTheme(nextTheme);
    });
  });
};

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', activeTheme);
    localStorage.setItem('portfolio-theme', theme);
  }, [theme, activeTheme]);

  return (
    <ThemeContext.Provider value={{ theme, setTheme, changeTheme, activeTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}