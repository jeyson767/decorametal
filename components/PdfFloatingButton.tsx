'use client';

import React from 'react';
import { useLanguage } from '@/app/context/LanguageContext';

export const PdfFloatingButton: React.FC = () => {
  const { language } = useLanguage();

  const isPortuguese = language === 'pt';
  
  // Rutas oficiales a los archivos PDF reales de DecoraMetal
  const pdfUrl = isPortuguese 
    ? encodeURI('/catalogs/DECORAMETAL _PORTUGUES_PANELES.pdf') 
    : encodeURI('/catalogs/DECORAMETAL_ESPAÑOL_PANELES.pdf');

  const downloadFileName = isPortuguese 
    ? 'DECORAMETAL_PORTUGUES_PANELES.pdf' 
    : 'DECORAMETAL_ESPANOL_PANELES.pdf';

  const buttonText = 'Catálogo PDF';

  const subText = isPortuguese 
    ? '🇧🇷 Brasil' 
    : '🇵🇪 Español';

  return (
    <div className="fixed bottom-4 sm:bottom-6 left-3 sm:left-6 z-40 select-none flex items-center">
      <a
        href={pdfUrl}
        target="_blank"
        rel="noopener noreferrer"
        download={downloadFileName}
        className="group relative flex items-center gap-2 sm:gap-3 bg-slate-950/95 hover:bg-black dark:bg-white/95 dark:hover:bg-white text-white dark:text-slate-950 px-3 sm:px-4 py-2 sm:py-3 rounded-full border border-white/20 dark:border-slate-900/15 shadow-[0_10px_35px_rgba(0,0,0,0.4)] backdrop-blur-md transition-all duration-300 hover:scale-105 active:scale-95"
        title={isPortuguese ? 'Abrir / Baixar Catálogo Oficial em PDF (Edição Brasil)' : 'Abrir / Descargar Catálogo Oficial en PDF (Edición Español)'}
        aria-label={isPortuguese ? 'Baixar Catálogo em PDF' : 'Descargar Catálogo en PDF'}
      >
        {/* PDF Badge Icon with subtle pulse */}
        <div className="relative w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-rose-500 text-white flex items-center justify-center shadow-sm flex-shrink-0">
          <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-current" viewBox="0 0 24 24">
            <path d="M11.363 2c4.155 0 2.637 6 2.637 6s6-1.65 6 2.457v11.543h-16v-20h7.363zm.637-2h-10v24h20v-15.543l-10-8.457zm-1 9h-4v2h4v-2zm-4 4h12v-2h-12v2zm12 2h-12v2h12v-2z" />
          </svg>
          <span className="absolute -top-0.5 -right-0.5 w-2 sm:w-2.5 h-2 sm:h-2.5 rounded-full bg-emerald-400 border border-slate-950 animate-pulse" />
        </div>

        {/* Text */}
        <div className="flex flex-col text-left leading-tight pr-0.5">
          <span className="text-[11px] sm:text-xs font-black uppercase tracking-wider">
            {buttonText}
          </span>
          <span className="text-[10px] sm:text-[11px] font-bold text-neutral-300 dark:text-neutral-600">
            {subText}
          </span>
        </div>

        {/* Download arrow */}
        <div className="w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-white/10 dark:bg-slate-900/10 flex items-center justify-center group-hover:translate-y-0.5 transition-transform flex-shrink-0">
          <svg className="w-3 h-3 sm:w-3.5 sm:h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 13.5L12 21m0 0l-7.5-7.5M12 21V3" />
          </svg>
        </div>
      </a>
    </div>
  );
};
