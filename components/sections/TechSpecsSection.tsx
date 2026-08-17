'use client';

import React from 'react';
import { useLanguage } from '@/app/context/LanguageContext';
import { PRODUCT_COLORS, STANDARD_SIZES } from '@/lib/data/products';

export const TechSpecsSection: React.FC = () => {
  const { language, t } = useLanguage();

  const specs = [
    {
      label: t('catalog.materialLabel'),
      value: t('catalog.materialValue'),
      desc: language === 'pt' ? 'Alta resistência mecânica e durabilidade perante intempéries.' : 'Alta resistencia mecánica y máxima durabilidad ante la intemperie.',
      icon: (
        <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
        </svg>
      ),
    },
    {
      label: t('catalog.thicknessLabel'),
      value: '2.0 mm Estándar',
      desc: language === 'pt' ? 'Espessura calibrada de 2mm. Disponível também em 1.5mm e 3.0mm sob medida.' : 'Espesor calibrado de 2mm. Disponible también en 1.5mm y 3.0mm a pedido.',
      icon: (
        <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 10h16M4 14h16M4 18h16" />
        </svg>
      ),
    },
    {
      label: t('catalog.cuttingLabel'),
      value: t('catalog.cuttingValue'),
      desc: language === 'pt' ? 'Corte a laser de alta definição sem rebarbas com tolerância micrométrica.' : 'Corte láser de alta definición sin rebabas con tolerancia micrométrica.',
      icon: (
        <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      ),
    },
    {
      label: t('catalog.weightLabel'),
      value: '40 – 50 kg aprox.',
      desc: language === 'pt' ? 'Peso estimado para painéis de 2.00 × 1.20m em chapa de 2mm.' : 'Peso estimado para paneles de 2.00 × 1.20m en chapa de 2mm.',
      icon: (
        <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3" />
        </svg>
      ),
    },
  ];

  return (
    <section className="py-24 px-6 md:px-12 bg-neutral-100/70 dark:bg-slate-900/60 border-y border-neutral-200/80 dark:border-white/[0.06] transition-colors duration-500">
      <div className="max-w-7xl mx-auto space-y-16">
        {/* Section Header */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <span className="px-4 py-1.5 rounded-full text-xs font-black tracking-widest uppercase bg-slate-950 dark:bg-white text-white dark:text-slate-950 shadow-sm">
            {t('home.specsHeading')}
          </span>
          <h2 className="text-3xl sm:text-5xl md:text-6xl font-black tracking-tight text-neutral-900 dark:text-white">
            Ingeniería y Calidad de Materiales
          </h2>
          <p className="text-base sm:text-xl text-neutral-600 dark:text-neutral-300 font-medium leading-relaxed">
            {t('home.specsSub')}
          </p>
        </div>

        {/* 4 Pillars Specs Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {specs.map((spec, index) => (
            <div
              key={index}
              className="p-8 rounded-3xl bg-white dark:bg-slate-950/70 border border-neutral-200/80 dark:border-white/10 shadow-[0_8px_30px_rgba(0,0,0,0.03)] dark:shadow-[0_8px_30px_rgba(0,0,0,0.2)] flex flex-col justify-between space-y-6"
            >
              <div className="space-y-4">
                <div className="w-14 h-14 rounded-2xl bg-slate-950 dark:bg-white text-white dark:text-slate-950 flex items-center justify-center shadow-md">
                  {spec.icon}
                </div>
                <div>
                  <span className="text-xs font-black uppercase tracking-wider text-neutral-400">
                    {spec.label}
                  </span>
                  <h3 className="text-xl font-black text-neutral-900 dark:text-white tracking-tight mt-1">
                    {spec.value}
                  </h3>
                </div>
              </div>
              <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-300 font-medium leading-relaxed">
                {spec.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Dimensions & Colors Detail Breakdown */}
        <div className="grid md:grid-cols-2 gap-8 pt-4">
          {/* Sizes */}
          <div className="p-8 rounded-3xl bg-white dark:bg-slate-950/70 border border-neutral-200/80 dark:border-white/10 space-y-4">
            <h3 className="text-xl font-black text-neutral-900 dark:text-white tracking-tight flex items-center gap-3">
              <svg className="w-6 h-6 text-emerald-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 3.75v4.5m0-4.5h4.5m-4.5 0L9 9M3.75 20.25v-4.5m0 4.5h4.5m-4.5 0L9 15M20.25 3.75h-4.5m4.5 0v4.5m0-4.5L15 9m5.25 11.25h-4.5m4.5 0v-4.5m0 4.5L15 15" />
              </svg>
              <span>{t('catalog.sizesLabel')}</span>
            </h3>
            <div className="grid grid-cols-2 gap-3 pt-2">
              {STANDARD_SIZES.map((size, idx) => (
                <div key={idx} className="p-3.5 rounded-2xl bg-neutral-100 dark:bg-slate-900 font-bold text-xs sm:text-sm text-neutral-800 dark:text-neutral-200 border border-neutral-200/60 dark:border-white/[0.06]">
                  {size}
                </div>
              ))}
            </div>
          </div>

          {/* Colors */}
          <div className="p-8 rounded-3xl bg-white dark:bg-slate-950/70 border border-neutral-200/80 dark:border-white/10 space-y-4">
            <h3 className="text-xl font-black text-neutral-900 dark:text-white tracking-tight flex items-center gap-3">
              <svg className="w-6 h-6 text-emerald-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M4.098 19.902a3.75 3.75 0 005.304 0l6.401-6.402M6.75 21A3.75 3.75 0 013 17.25V4.125C3 3.504 3.504 3 4.125 3h5.25c.621 0 1.125.504 1.125 1.125v4.072M6.75 21a3.75 3.75 0 003.75-3.75V8.197M6.75 21h13.125c.621 0 1.125-.504 1.125-1.125v-5.25c0-.621-.504-1.125-1.125-1.125h-4.072M10.5 8.197l2.803-2.803a3.75 3.75 0 015.304 0l2.598 2.598a3.75 3.75 0 010 5.304l-2.803 2.803" />
              </svg>
              <span>{t('catalog.colorsLabel')}</span>
            </h3>
            <div className="flex flex-wrap gap-3 pt-2">
              {PRODUCT_COLORS.map((color) => (
                <div key={color.id} className="flex items-center gap-2.5 px-4 py-2.5 rounded-2xl bg-neutral-100 dark:bg-slate-900 border border-neutral-200/60 dark:border-white/[0.06]">
                  <span className="w-4 h-4 rounded-full border border-black/20 shadow-sm" style={{ backgroundColor: color.hex }} />
                  <span className="text-xs font-extrabold text-neutral-800 dark:text-neutral-200">
                    {color.name[language] || color.name.es}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
