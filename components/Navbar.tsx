'use client';

import React, { useState, useMemo, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useLanguage } from '@/app/context/LanguageContext';
import { useTheme } from '@/app/context/ThemeContext';

export const Navbar: React.FC = () => {
  const { language, setLanguage, t } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();

  const navLinks = useMemo(
    () => [
      { href: '/', label: t('nav.inicio') },
      { href: '/productos', label: t('nav.productos') },
      { href: '/servicios', label: t('nav.servicios') },
      { href: '/contacto', label: t('nav.contacto') },
    ],
    [language, t]
  );

  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isMenuOpen]);

  return (
    <header className="fixed top-0 left-0 w-full z-50 border-b px-4 sm:px-8 md:px-12 flex items-center justify-between select-none bg-white/80 dark:bg-slate-950/80 border-neutral-200/80 dark:border-white/[0.08] shadow-[0_4px_30px_rgba(0,0,0,0.04)] dark:shadow-[0_4px_30px_rgba(0,0,0,0.3)] backdrop-blur-2xl py-2 transition-colors duration-500">
      
      {/* LOGO TIENDA OFICIAL */}
      <Link 
        href="/" 
        className="flex items-center justify-center min-w-[70px] min-h-[70px] md:min-w-[100px] md:min-h-[100px] group transition-transform duration-300 active:scale-95 z-50 overflow-visible"
        title="DecoraMetal - Inicio"
      >
        <Image
          src="/logo.png"
          alt="DecoraMetal - Tienda oficial de diseño y decoración en metal"
          width={180}
          height={180}
          priority
          className="w-20 h-20 md:w-32 md:h-32 object-contain scale-125 md:scale-150 origin-left transition-all duration-500 ease-in-out drop-shadow-[0_4px_12px_rgba(0,0,0,0.12)] overflow-visible"
        />
      </Link>

      {/* NAVEGACIÓN DESKTOP */}
      <nav className="hidden md:flex items-center gap-1.5 p-1.5 rounded-full border bg-neutral-200/60 dark:bg-white/[0.05] border-neutral-300/50 dark:border-white/[0.06] shadow-sm">
        {navLinks.map((link) => {
          const isActive = pathname === link.href;
          return (
            <Link
              key={link.href}
              href={link.href}
              className={`text-[14px] lg:text-[15px] font-extrabold tracking-wider uppercase px-6 lg:px-7 py-2.5 rounded-full transition-all duration-300 ease-out active:scale-95 ${
                isActive
                  ? 'bg-slate-950 dark:bg-white text-white dark:text-slate-950 shadow-md' 
                  : 'text-neutral-700 dark:text-neutral-300 hover:text-slate-950 dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/10'
              }`}
            >
              {link.label}
            </Link>
          );
        })}
      </nav>

      {/* CONTROLES (TEMA + IDIOMA + MENÚ MÓVIL) */}
      <div className="flex items-center gap-2 sm:gap-3 z-50">
        
        {/* BOTÓN TOGGLE MODO OSCURO / CLARO */}
        <button
          onClick={toggleTheme}
          className="p-2.5 rounded-full border bg-neutral-200/60 dark:bg-white/[0.05] border-neutral-300/50 dark:border-white/[0.06] text-neutral-800 dark:text-neutral-200 hover:bg-neutral-300/60 dark:hover:bg-white/10 shadow-sm transition-all duration-300 active:scale-90"
          title={theme === 'dark' ? 'Cambiar a Modo Claro' : 'Cambiar a Modo Oscuro'}
          aria-label="Cambiar tema de color"
        >
          {theme === 'dark' ? (
            /* Sol para modo oscuro (cambiar a claro) */
            <svg className="w-5 h-5 text-amber-400 fill-current transition-transform duration-500 rotate-0" viewBox="0 0 24 24">
              <path d="M12 7c-2.76 0-5 2.24-5 5s2.24 5 5 5 5-2.24 5-5-2.24-5-5-5zM2 13h2c.55 0 1-.45 1-1s-.45-1-1-1H2c-.55 0-1 .45-1 1s.45 1 1 1zm18 0h2c.55 0 1-.45 1-1s-.45-1-1-1h-2c-.55 0-1 .45-1 1s.45 1 1 1zM11 2v2c0 .55.45 1 1 1s1-.45 1-1V2c0-.55-.45-1-1-1s-1 .45-1 1zm0 18v2c0 .55.45 1 1 1s1-.45 1-1v-2c0-.55-.45-1-1-1s-1 .45-1 1zM5.99 4.58c-.39-.39-1.03-.39-1.41 0s-.39 1.03 0 1.41l1.06 1.06c.39.39 1.03.39 1.41 0s.39-1.03 0-1.41L5.99 4.58zm12.37 12.37c-.39-.39-1.03-.39-1.41 0s-.39 1.03 0 1.41l1.06 1.06c.39.39 1.03.39 1.41 0s.39-1.03 0-1.41l-1.06-1.06zm1.06-10.96c.39-.39.39-1.03 0-1.41s-1.03-.39-1.41 0l-1.06 1.06c-.39.39-.39 1.03 0 1.41s1.03.39 1.41 0l1.06-1.06zM7.05 18.36c.39-.39.39-1.03 0-1.41s-1.03-.39-1.41 0l-1.06 1.06c-.39.39-.39 1.03 0 1.41s1.03.39 1.41 0l1.06-1.06z" />
            </svg>
          ) : (
            /* Luna para modo claro (cambiar a oscuro) */
            <svg className="w-5 h-5 text-slate-800 fill-current transition-transform duration-500 -rotate-12" viewBox="0 0 24 24">
              <path d="M12.3 2a10 10 0 0 0-.19 2 10 10 0 0 0 10 10c.69 0 1.36-.07 2-.19A10 10 0 1 1 12.3 2z" />
            </svg>
          )}
        </button>

        {/* SELECTOR DE IDIOMA */}
        <div className="flex p-0.5 rounded-full border bg-neutral-200/60 dark:bg-white/[0.05] border-neutral-300/50 dark:border-white/[0.06] shadow-sm">
          <button
            onClick={() => setLanguage('es')}
            className={`px-3.5 sm:px-4 py-2 rounded-full text-[12px] sm:text-[13px] font-black tracking-wider transition-all duration-300 active:scale-95 ${
              language === 'es' 
                ? 'bg-slate-950 dark:bg-white text-white dark:text-slate-950 shadow-sm' 
                : 'text-neutral-600 dark:text-neutral-400 hover:text-slate-950 dark:hover:text-white'
            }`}
            aria-label="Cambiar idioma a Español"
          >
            ES
          </button>
          <button
            onClick={() => setLanguage('pt')}
            className={`px-3.5 sm:px-4 py-2 rounded-full text-[12px] sm:text-[13px] font-black tracking-wider transition-all duration-300 active:scale-95 ${
              language === 'pt' 
                ? 'bg-slate-950 dark:bg-white text-white dark:text-slate-950 shadow-sm' 
                : 'text-neutral-600 dark:text-neutral-400 hover:text-slate-950 dark:hover:text-white'
            }`}
            aria-label="Cambiar idioma a Portugués"
          >
            BR
          </button>
        </div>

        {/* BOTÓN MENÚ MÓVIL */}
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className={`md:hidden flex items-center gap-2 px-4 py-2.5 rounded-full border transition-all duration-300 active:scale-95 ${
            isMenuOpen 
              ? 'bg-slate-950 dark:bg-white border-slate-800 dark:border-white/20 text-white dark:text-slate-950 shadow-lg' 
              : 'bg-slate-950 dark:bg-white text-white dark:text-slate-950 shadow-md hover:scale-105'
          }`}
          aria-label={isMenuOpen ? "Cerrar menú de navegación" : "Abrir menú de navegación"}
        >
          <span className="text-[12px] font-black tracking-wider uppercase">
            {isMenuOpen ? 'Cerrar' : 'Menú'}
          </span>
          <div className="flex flex-col justify-center items-center w-3.5 h-3 space-y-1">
            <span className={`block w-3.5 h-0.5 bg-current transition-all duration-300 ${isMenuOpen ? 'rotate-45 translate-y-1.5' : ''}`} />
            <span className={`block w-3.5 h-0.5 bg-current transition-all duration-300 ${isMenuOpen ? 'opacity-0' : ''}`} />
            <span className={`block w-3.5 h-0.5 bg-current transition-all duration-300 ${isMenuOpen ? '-rotate-45 -translate-y-1.5' : ''}`} />
          </div>
        </button>
      </div>

      {/* OVERLAY EXCLUSIVO MÓVIL OPTIMIZADO */}
      <div 
        className={`md:hidden fixed left-0 w-full z-40 bg-white/95 dark:bg-slate-950/95 backdrop-blur-3xl transition-all duration-500 ease-in-out transform border-t border-neutral-200/80 dark:border-white/[0.05] ${
          isMenuOpen 
            ? 'top-[80px] h-[calc(100vh-80px)] translate-x-0 opacity-100' 
            : 'top-[80px] h-[calc(100vh-80px)] translate-x-full opacity-0 pointer-events-none'
        }`}
      >
        <div className="flex flex-col justify-center h-full px-8 space-y-8 pt-4 pb-16">
          <nav className="space-y-3" aria-label="Menú móvil">
            {navLinks.map((link, index) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`flex items-center justify-between text-2xl sm:text-3xl font-black tracking-tight border-b border-neutral-200/80 dark:border-white/[0.06] py-3.5 transition-all duration-300 px-4 rounded-2xl ${
                    isActive 
                      ? 'text-slate-950 dark:text-white bg-neutral-200/60 dark:bg-white/10 shadow-sm' 
                      : 'text-neutral-600 dark:text-neutral-400 hover:text-slate-950 dark:hover:text-white active:bg-neutral-100 dark:active:bg-white/[0.05]'
                  }`}
                  style={{ transitionDelay: `${index * 40}ms` }}
                  onClick={() => setIsMenuOpen(false)}
                >
                  <span>{link.label}</span>
                  <svg className={`w-5 h-5 transition-transform ${isActive ? 'text-emerald-500 translate-x-1' : 'text-neutral-400'}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
                  </svg>
                </Link>
              );
            })}
          </nav>
          
          <div className="text-xs font-bold tracking-widest text-neutral-400 dark:text-neutral-500 uppercase px-4">
            © 2026 DecoraMetal • Brasil & Perú
          </div>
        </div>
      </div>
    </header>
  );
};