'use client';

import React, { createContext, useContext, useEffect } from 'react';
import type { StoreTheme } from '@/types';

interface ThemeContextType {
  theme: StoreTheme | null;
  setTheme: (theme: StoreTheme) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

interface ThemeProviderProps {
  children: React.ReactNode;
  initialTheme?: StoreTheme | null;
}

export function ThemeProvider({ children, initialTheme = null }: ThemeProviderProps) {
  const [theme, setThemeState] = React.useState<StoreTheme | null>(initialTheme);

  useEffect(() => {
    if (theme) {
      document.documentElement.style.setProperty('--store-primary', theme.primaryColor);
      document.documentElement.style.setProperty('--store-font', theme.fontFamily);
      document.documentElement.style.setProperty('--store-accent', theme.accentColor);
      document.documentElement.style.setProperty('--store-secondary', theme.secondaryColor);
      document.documentElement.style.setProperty('--store-font-heading', theme.fontHeading);
      document.documentElement.style.setProperty('--store-font-body', theme.fontBody);

      if (theme.customCss) {
        let styleEl = document.getElementById('store-custom-css');
        if (!styleEl) {
          styleEl = document.createElement('style');
          styleEl.id = 'store-custom-css';
          document.head.appendChild(styleEl);
        }
        styleEl.textContent = theme.customCss;
      }
    }

    return () => {
      const styleEl = document.getElementById('store-custom-css');
      if (styleEl) {
        styleEl.remove();
      }
    };
  }, [theme]);

  const setTheme = (newTheme: StoreTheme) => {
    setThemeState(newTheme);
  };

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}
