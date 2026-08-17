'use client';

import React from 'react';
import Image from 'next/image';
import { useLanguage } from '@/app/context/LanguageContext';

export const ApplicationsSection: React.FC = () => {
  const { t } = useLanguage();

  const applications = [
    {
      title: t('applications.sala'),
      desc: t('applications.salaDesc'),
      image: '/images/1000055022.png',
      tag: 'Interiorismo',
    },
    {
      title: t('applications.separadores'),
      desc: t('applications.separadoresDesc'),
      image: '/images/1000055121.png',
      tag: 'División Ligera',
    },
    {
      title: t('applications.fachadas'),
      desc: t('applications.fachadasDesc'),
      image: '/images/1000055122.jpg.jpeg',
      tag: 'Arquitectura Exterior',
    },
    {
      title: t('applications.comerciales'),
      desc: t('applications.comercialesDesc'),
      image: '/images/1000060903.jpg.jpeg',
      tag: 'Comercial & Retail',
    },
    {
      title: t('applications.oficina'),
      desc: t('applications.oficinaDesc'),
      image: '/images/1000060908.jpg.jpeg',
      tag: 'Corporativo & Spas',
    },
    {
      title: t('applications.dormitorio'),
      desc: t('applications.dormitorioDesc'),
      image: '/images/1000055067.png',
      tag: 'Residencial Premium',
    },
  ];

  return (
    <section className="py-24 px-6 md:px-12 bg-white dark:bg-slate-950 transition-colors duration-500">
      <div className="max-w-7xl mx-auto space-y-16">
        {/* Section Header */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <span className="px-4 py-1.5 rounded-full text-xs font-black tracking-widest uppercase bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
            {t('home.applicationsHeading')}
          </span>
          <h2 className="text-3xl sm:text-5xl md:text-6xl font-black tracking-tight text-neutral-900 dark:text-white">
            Soluciones para Cada Espacio
          </h2>
          <p className="text-base sm:text-xl text-neutral-600 dark:text-neutral-300 font-medium leading-relaxed">
            {t('home.applicationsSub')}
          </p>
        </div>

        {/* Applications Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {applications.map((app, index) => (
            <div
              key={index}
              className="group relative rounded-3xl overflow-hidden bg-neutral-100 dark:bg-slate-900/80 border border-neutral-200/80 dark:border-white/[0.08] shadow-[0_8px_30px_rgba(0,0,0,0.04)] dark:shadow-[0_8px_30px_rgba(0,0,0,0.2)] hover:shadow-[0_16px_40px_rgba(0,0,0,0.12)] transition-all duration-300 hover:-translate-y-1.5 flex flex-col"
            >
              {/* Ambient Photo Container */}
              <div className="relative w-full h-64 overflow-hidden">
                <Image
                  src={app.image}
                  alt={app.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                />
                <div className="absolute top-4 left-4 z-10">
                  <span className="px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider bg-slate-950/80 text-white backdrop-blur-md">
                    {app.tag}
                  </span>
                </div>
              </div>

              {/* Text Info */}
              <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between space-y-3">
                <div>
                  <h3 className="text-xl sm:text-2xl font-black text-neutral-900 dark:text-white tracking-tight group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                    {app.title}
                  </h3>
                  <p className="text-sm text-neutral-600 dark:text-neutral-300 font-medium leading-relaxed mt-2">
                    {app.desc}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
