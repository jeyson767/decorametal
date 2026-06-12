'use client';

import * as React from 'react';
import {
  ThemeProvider as NextThemesProvider,
  type ThemeProviderProps,
} from 'next-themes';

export function ThemeProvider({ children, ...props }: ThemeProviderProps) {
  const [mounted, setMounted] = React.useState(false);

  // Forzar la sincronización nativa en el cliente al montar el componente
  React.useEffect(() => {
    setMounted(true);
    
    if (typeof window !== 'undefined') {
      const root = document.documentElement;
      // iOS LIQUID: Inyectamos clases de transición fluida global para los cambios de cristal y opacidades
      root.classList.add('transition-background-colors', 'duration-700', 'ease-in-out');
    }
  }, []);

  // Siempre renderizar el Provider estructural en SSR para evitar inconsistencias en el árbol de componentes de Next.js
  return (
    <NextThemesProvider 
      attribute="class" // Habilita las variantes dinámicas 'dark:' de Tailwind CSS
      defaultTheme="light"
      enableSystem={true} // Sincroniza automáticamente con el esquema nativo de iOS / macOS
      {...props}
    >
      {/* SEO TÉCNICO & CORE WEB VITALS:
        Mantenemos una opacidad suave temporal mientras el cliente determina la preferencia del sistema.
        Esto elimina de raíz el salto brusco de color (CLS - Cumulative Layout Shift), garantizando 
        la máxima puntuación en las auditorías de Google Lighthouse.
      */}
      <div className={`w-full min-h-screen ${!mounted ? 'opacity-0' : 'opacity-100 transition-opacity duration-300'}`}>
        {children}
      </div>
    </NextThemesProvider>
  );
}