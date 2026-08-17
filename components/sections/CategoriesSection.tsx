'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useLanguage } from '@/app/context/LanguageContext';

export const CategoriesSection: React.FC = () => {
  const { t } = useLanguage();

  const categories = [
    {
      id: 'geometricos',
      title: t('catalog.geometricos'),
      desc: t('catalog.geometricosDesc'),
      image: '/images/1000055022.png',
      count: 'Colección Geométrica',
      href: '/productos?categoria=geometricos',
      colSpan: 'md:col-span-7',
    },
    {
      id: 'modernos',
      title: t('catalog.modernos'),
      desc: t('catalog.modernosDesc'),
      image: '/images/1000054948.png',
      count: 'Colección Moderna',
      href: '/productos?categoria=modernos',
      colSpan: 'md:col-span-5',
    },
    {
      id: 'organicos',
      title: t('catalog.organicos'),
      desc: t('catalog.organicosDesc'),
      image: '/images/1000055067.png',
      count: 'Colección Orgánica',
      href: '/productos?categoria=organicos',
      colSpan: 'md:col-span-5',
    },
    {
      id: 'abstractos',
      title: t('catalog.abstractos'),
      desc: t('catalog.abstractosDesc'),
      image: '/images/1000055073.png',
      count: 'Colección Abstracta',
      href: '/productos?categoria=abstractos',
      colSpan: 'md:col-span-7',
    },
    {
      id: 'cuadros',
      title: t('catalog.cuadros'),
      desc: t('catalog.cuadrosDesc'),
      image: '/images/1000054842.png',
      count: 'Arte Mural & Cuadros',
      href: '/productos?categoria=cuadros',
      colSpan: 'md:col-span-12',
    },
  ];

  return (
    <section className="py-24 px-6 md:px-12 bg-neutral-100/60 dark:bg-slate-900/40 border-t border-neutral-200/80 dark:border-white/[0.06] transition-colors duration-500">
      <div className="max-w-7xl mx-auto space-y-16">
        {/* Section Header */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <span className="px-4 py-1.5 rounded-full text-xs font-black tracking-widest uppercase bg-slate-900 dark:bg-white text-white dark:text-slate-950 shadow-sm">
            {t('home.categoriesHeading')}
          </span>
          <h2 className="text-3xl sm:text-5xl md:text-6xl font-black tracking-tight text-neutral-900 dark:text-white">
            Explora Nuestras Colecciones
          </h2>
          <p className="text-base sm:text-xl text-neutral-600 dark:text-neutral-300 font-medium leading-relaxed">
            {t('home.categoriesSub')}
          </p>
        </div>

        {/* Categories Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          {categories.map((cat) => (
            <Link
              key={cat.id}
              href={cat.href}
              className={`group relative rounded-3xl overflow-hidden min-h-[380px] sm:min-h-[440px] border border-neutral-200/80 dark:border-white/10 shadow-[0_8px_30px_rgba(0,0,0,0.06)] dark:shadow-[0_8px_30px_rgba(0,0,0,0.3)] hover:shadow-[0_20px_50px_rgba(0,0,0,0.15)] transition-all duration-500 hover:-translate-y-1.5 flex flex-col justify-end p-8 sm:p-10 ${cat.colSpan}`}
            >
              {/* Background Project Image */}
              <div className="absolute inset-0 z-0">
                <Image
                  src={cat.image}
                  alt={cat.title}
                  fill
                  className="object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                />
                {/* Gradient overlays for contrast and readability */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/60 to-black/20 z-10" />
              </div>

              {/* Card Content */}
              <div className="relative z-20 space-y-4 max-w-xl">
                <span className="inline-block px-3.5 py-1 rounded-full text-xs font-black tracking-wider uppercase bg-white/20 text-white backdrop-blur-md border border-white/20">
                  {cat.count}
                </span>

                <h3 className="text-2xl sm:text-4xl font-black text-white tracking-tight group-hover:text-emerald-400 transition-colors">
                  {cat.title}
                </h3>

                <p className="text-sm sm:text-base text-neutral-200 font-medium leading-relaxed drop-shadow-sm line-clamp-2">
                  {cat.desc}
                </p>

                <div className="pt-2">
                  <span className="inline-flex items-center gap-3 px-6 py-3 rounded-full text-xs sm:text-sm font-black uppercase tracking-wider bg-white text-slate-950 group-hover:bg-emerald-400 group-hover:text-slate-950 shadow-md transition-all duration-300">
                    <span>EXPLORAR COLECCIÓN</span>
                    <svg className="w-4 h-4 text-slate-950 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                    </svg>
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};
