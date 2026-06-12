'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';

type Theme = 'light' | 'dark';

interface ThemeContextType {
  theme: Theme;
  setTheme: (theme: Theme) => void;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Para un comportamiento iOS Liquid puro, detectamos el estado inicial de forma segura
  const [theme, setThemeState] = useState<Theme>('light');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // 1. Verificar preferencia guardada o la configuración nativa del sistema del usuario
    const savedTheme = localStorage.getItem('decorametal-theme') as Theme | null;
    
    let activeTheme: Theme = 'light';

    if (savedTheme) {
      activeTheme = savedTheme;
    } else {
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      activeTheme = prefersDark ? 'dark' : 'light';
    }

    setThemeState(activeTheme);
    applyTheme(activeTheme);
    setMounted(true);
  }, []);

  const applyTheme = (newTheme: Theme) => {
    if (typeof window === 'undefined') return;
    
    const root = document.documentElement;
    localStorage.setItem('decorametal-theme', newTheme);
    
    // Activar clases dinámicas
    if (newTheme === 'dark') {
      root.classList.add('dark');
      root.style.colorScheme = 'dark'; // Optimización de renderizado nativo para iOS Safari
    } else {
      root.classList.remove('dark');
      root.style.colorScheme = 'light';
    }

    // iOS LIQUID EFFECT: Forzar una transición ultra suave en las propiedades de cristal y fondos
    root.classList.add('transition-background-colors', 'duration-700', 'ease-in-out');
  };

  const setTheme = (newTheme: Theme) => {
    setThemeState(newTheme);
    applyTheme(newTheme);
  };

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setThemeState(newTheme);
    applyTheme(newTheme);
  };

  return (
    <ThemeContext.Provider value={{ theme, setTheme, toggleTheme }}>
      {/* 
        SEO TÉCNICO COMPORTAMIENTO: 
        Para evitar penalizaciones de CLS (Cumulative Layout Shift) en las auditorías de Google,
        mantenemos la visibilidad oculta temporalmente si está cargando en SSR y el cliente requiere mutar el DOM.
      */}
      <div className={`w-full min-h-screen ${!mounted ? 'opacity-0' : 'opacity-100 transition-opacity duration-300'}`}>
        {children}
      </div>
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within ThemeProvider');
  }
  return context;
};