'use client';

import React, { useState, useMemo, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useLanguage } from '@/app/context/LanguageContext';

export const Navbar: React.FC = () => {
  const { language, setLanguage, t } = useLanguage();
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
    <header className="fixed top-0 left-0 w-full z-50 border-b px-6 md:px-12 flex items-center justify-between select-none bg-white/70 dark:bg-slate-950/40 border-neutral-200/50 dark:border-white/[0.08] shadow-[0_4px_30px_rgba(0,0,0,0.04)] backdrop-blur-2xl py-2">
      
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
      <nav className="hidden md:flex items-center gap-2 p-1.5 rounded-full border bg-neutral-200/50 dark:bg-white/[0.05] border-neutral-300/40 dark:border-white/[0.05] shadow-[inset_0_1px_1px_rgba(255,255,255,0.08)]">
        {navLinks.map((link) => {
          const isActive = pathname === link.href;
          return (
            <Link
              key={link.href}
              href={link.href}
              className={`text-[15px] font-extrabold tracking-wider uppercase px-7 py-3 rounded-full transition-all duration-300 ease-out active:scale-95 ${
                isActive
                  ? 'bg-slate-900 text-white shadow-[0_4px_12px_rgba(15,23,42,0.25)] border border-white/10' 
                  : 'text-neutral-700 dark:text-white/80 hover:text-slate-900 dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/5'
              }`}
            >
              {link.label}
            </Link>
          );
        })}
      </nav>

      {/* CONTROLES NATIVOS */}
      <div className="flex items-center gap-4 z-50">
        
        {/* SELECTOR DE IDIOMA */}
        <div className="flex p-0.5 rounded-full border bg-neutral-200/50 dark:bg-white/[0.05] border-neutral-300/40 dark:border-white/[0.05] shadow-[inset_0_1px_1px_rgba(255,255,255,0.08)]">
          <button
            onClick={() => setLanguage('es')}
            className={`px-4 py-2 rounded-full text-[13px] font-black tracking-wider transition-all duration-300 active:scale-95 ${
              language === 'es' 
                ? 'bg-slate-900 text-white shadow-sm' 
                : 'text-neutral-500 dark:text-white/60 hover:text-slate-900 dark:hover:text-white'
            }`}
            aria-label="Cambiar idioma a Español"
          >
            ES
          </button>
          <button
            onClick={() => setLanguage('pt')}
            className={`px-4 py-2 rounded-full text-[13px] font-black tracking-wider transition-all duration-300 active:scale-95 ${
              language === 'pt' 
                ? 'bg-slate-900 text-white shadow-sm' 
                : 'text-neutral-500 dark:text-white/60 hover:text-slate-900 dark:hover:text-white'
            }`}
            aria-label="Cambiar idioma a Portugués"
          >
            BR
          </button>
        </div>

        {/* BOTÓN MENÚ MÓVIL */}
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className={`md:hidden flex items-center gap-2.5 px-5 py-2.5 rounded-full border transition-all duration-300 active:scale-95 ${
            isMenuOpen 
              ? 'bg-slate-950 border-white/20 text-white shadow-lg' 
              : 'bg-slate-900 border-slate-900/10 text-white shadow-md hover:bg-black'
          }`}
          aria-label={isMenuOpen ? "Cerrar menú de navegación" : "Abrir menú de navegación"}
        >
          <span className="text-[13px] font-black tracking-wider uppercase pl-0.5">
            {isMenuOpen ? 'Cerrar' : 'Menú'}
          </span>
          <div className="flex flex-col justify-center items-center w-3.5 h-3 space-y-1">
            <span className={`block w-3.5 h-0.5 bg-white transition-all duration-300 ${isMenuOpen ? 'rotate-45 translate-y-1.5' : ''}`} />
            <span className={`block w-3.5 h-0.5 bg-white transition-all duration-300 ${isMenuOpen ? 'opacity-0' : ''}`} />
            <span className={`block w-3.5 h-0.5 bg-white transition-all duration-300 ${isMenuOpen ? '-rotate-45 -translate-y-1.5' : ''}`} />
          </div>
        </button>
      </div>

      {/* OVERLAY EXCLUSIVO MÓVIL OPTIMIZADO */}
      {/* 
        Ajustado únicamente para móvil (md:hidden). Ahora el contenedor empieza exactamente debajo de la barra base (top-[89px]) 
        y calcula el alto restante del viewport de manera exacta, protegiendo el Navbar de cristal original arriba.
      */}
      <div 
        className={`md:hidden fixed left-0 w-full z-40 bg-gradient-to-b from-slate-950/98 via-slate-900/98 to-slate-950/98 backdrop-blur-3xl transition-all duration-500 ease-in-out transform border-t border-white/[0.05] ${
          isMenuOpen 
            ? 'top-[89px] h-[calc(100vh-89px)] translate-x-0 opacity-100' 
            : 'top-[89px] h-[calc(100vh-89px)] translate-x-full opacity-0 pointer-events-none'
        }`}
      >
        {/* Se redujo el padding superior de pt-28 a pt-6 para que las letras fluyan orgánicamente desde arriba */}
        <div className="flex flex-col justify-center h-full px-10 space-y-10 pt-6 pb-16">
          <nav className="space-y-3" aria-label="Menú móvil">
            {navLinks.map((link, index) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`flex items-center justify-between text-4xl font-extrabold tracking-tight border-b border-white/[0.06] py-3.5 transition-all duration-300 px-3 rounded-2xl transform ${
                    isMenuOpen ? 'translate-x-0 opacity-100' : 'translate-x-full opacity-0'
                  } ${isActive ? 'text-white font-black bg-white/5 shadow-sm' : 'text-neutral-400 hover:text-white active:bg-white/[0.05]'}`}
                  style={{ transitionDelay: `${index * 50}ms` }}
                  onClick={() => setIsMenuOpen(false)}
                >
                  <span>{link.label}</span>
                  <svg className={`w-6 h-6 transition-transform ${isActive ? 'text-white translate-x-1' : 'text-neutral-600'}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
                  </svg>
                </Link>
              );
            })}
          </nav>
          
          <div className="text-xs font-bold tracking-widest text-neutral-600 uppercase px-3">
            © 2026 DecoraMetal
          </div>
        </div>
      </div>
    </header>
  );
};