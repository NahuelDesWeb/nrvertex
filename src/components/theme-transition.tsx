"use client"

import React, { createContext, useContext, useState, useCallback, ReactNode } from 'react';

type ThemeTransitionContextType = {
  toggleTheme: (newTheme: string, callback: () => void) => void;
};

const ThemeTransitionContext = createContext<ThemeTransitionContextType | undefined>(undefined);

export const useThemeTransition = () => {
  const context = useContext(ThemeTransitionContext);
  if (!context) {
    throw new Error('useThemeTransition must be used within a ThemeTransition provider');
  }
  return context;
};

// @ts-ignore
interface ViewTransition {
  ready: Promise<void>;
}

// @ts-ignore
interface Document {
  startViewTransition(callback: () => void): ViewTransition;
}


export const ThemeTransition = ({ children }: { children?: ReactNode }) => {
  const toggleTheme = useCallback((newTheme: string, callback: () => void) => {
    if (!document.startViewTransition) {
      callback();
      return;
    }

    document.startViewTransition(() => {
      callback();
    });
  }, []);

  return (
    <ThemeTransitionContext.Provider value={{ toggleTheme }}>
      {children}
    </ThemeTransitionContext.Provider>
  );
};
