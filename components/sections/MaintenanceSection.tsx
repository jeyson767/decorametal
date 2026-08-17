'use client';

import React from 'react';
import { useLanguage } from '@/app/context/LanguageContext';

export const MaintenanceSection: React.FC = () => {
  const { t } = useLanguage();

  const tips = [
    { text: t('maintenance.tip1'), icon: '💧' },
    { text: t('maintenance.tip2'), icon: '🚫' },
    { text: t('maintenance.tip3'), icon: '🔍' },
    { text: t('maintenance.tip4'), icon: '🛡️' },
    { text: t('maintenance.tip5'), icon: '☀️' },
  ];

  return (
    <section className="py-24 px-6 md:px-12 bg-neutral-100/60 dark:bg-slate-900/40 border-t border-neutral-200/80 dark:border-white/[0.06] transition-colors duration-500">
      <div className="max-w-7xl mx-auto space-y-16">
        {/* Section Header */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <span className="px-4 py-1.5 rounded-full text-xs font-black tracking-widest uppercase bg-slate-900 dark:bg-white text-white dark:text-slate-950 shadow-sm">
            {t('home.maintenanceHeading')}
          </span>
          <h2 className="text-3xl sm:text-5xl md:text-6xl font-black tracking-tight text-neutral-900 dark:text-white">
            Cuidado y Conservación del Acabado
          </h2>
          <p className="text-base sm:text-xl text-neutral-600 dark:text-neutral-300 font-medium leading-relaxed">
            {t('home.maintenanceSub')}
          </p>
        </div>

        {/* Tips list in cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {tips.map((tip, idx) => (
            <div
              key={idx}
              className="p-6 rounded-3xl bg-white dark:bg-slate-950/70 border border-neutral-200/80 dark:border-white/10 shadow-[0_8px_30px_rgba(0,0,0,0.03)] flex items-start gap-4"
            >
              <span className="text-2xl p-3 rounded-2xl bg-neutral-100 dark:bg-slate-900 flex-shrink-0">
                {tip.icon}
              </span>
              <p className="text-sm text-neutral-700 dark:text-neutral-300 font-bold leading-relaxed pt-1">
                {tip.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
