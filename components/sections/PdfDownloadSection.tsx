'use client';

import React from 'react';
import { useLanguage } from '@/app/context/LanguageContext';

export const PdfDownloadSection: React.FC = () => {
  const { t } = useLanguage();

  return (
    <section className="py-20 px-6 md:px-12 bg-white dark:bg-slate-950 border-t border-neutral-200/80 dark:border-white/[0.06] transition-colors duration-500">
      <div className="max-w-4xl mx-auto text-center space-y-10">
        <div className="space-y-3">
          <span className="px-4 py-1.5 rounded-full text-xs font-black tracking-widest uppercase bg-neutral-200/60 dark:bg-white/10 text-neutral-800 dark:text-neutral-200">
            Material Complementario
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-neutral-900 dark:text-white">
            {t('home.pdfHeading')}
          </h2>
          <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-400 font-medium">
            {t('home.pdfSub')}
          </p>
        </div>

        <div className="grid sm:grid-cols-2 gap-6 max-w-2xl mx-auto">
          {/* Spanish PDF */}
          <a
            href="/catalogs/Catalogo_Paneles.pdf"
            target="_blank"
            rel="noopener noreferrer"
            download="Catalogo_DecoraMetal_Espanol.pdf"
            className="group p-6 rounded-3xl bg-neutral-50 dark:bg-slate-900/80 border-2 border-neutral-200 dark:border-white/10 hover:border-slate-950 dark:hover:border-white shadow-sm hover:shadow-md transition-all duration-300 flex flex-col items-center justify-center space-y-4 active:scale-95"
          >
            <div className="w-14 h-14 rounded-2xl bg-red-500/10 text-red-600 dark:text-red-400 flex items-center justify-center text-2xl group-hover:scale-110 transition-transform">
              📄
            </div>
            <div className="space-y-1">
              <span className="text-sm font-black text-neutral-900 dark:text-white uppercase tracking-wider block">
                {t('home.pdfEs')}
              </span>
              <span className="text-xs text-neutral-500 font-bold">Edición Perú / Internacional • PDF</span>
            </div>
          </a>

          {/* Portuguese PDF */}
          <a
            href="/catalogs/Catalogo_Paneles.pdf"
            target="_blank"
            rel="noopener noreferrer"
            download="Catalogo_DecoraMetal_Portugues.pdf"
            className="group p-6 rounded-3xl bg-neutral-50 dark:bg-slate-900/80 border-2 border-neutral-200 dark:border-white/10 hover:border-slate-950 dark:hover:border-white shadow-sm hover:shadow-md transition-all duration-300 flex flex-col items-center justify-center space-y-4 active:scale-95"
          >
            <div className="w-14 h-14 rounded-2xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center text-2xl group-hover:scale-110 transition-transform">
              📄
            </div>
            <div className="space-y-1">
              <span className="text-sm font-black text-neutral-900 dark:text-white uppercase tracking-wider block">
                {t('home.pdfPt')}
              </span>
              <span className="text-xs text-neutral-500 font-bold">Edição Brasil • PDF</span>
            </div>
          </a>
        </div>
      </div>
    </section>
  );
};
