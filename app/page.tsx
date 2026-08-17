'use client';

import React from 'react';
import Link from 'next/link';
import { ImageSlider } from '@/components/ImageSlider';
import { CategoriesSection } from '@/components/sections/CategoriesSection';
import { ApplicationsSection } from '@/components/sections/ApplicationsSection';
import { useLanguage, WHATSAPP_NUMBERS } from './context/LanguageContext';

const heroImages = [
  '/images/1000055060.png',      // Terraza exterior en acero corten
  '/images/1000055122.jpg.jpeg', // Fachada moderna con celosía exterior
  '/images/1000055022.png',      // Divisor de ambientes geométrico en sala
  '/images/1000055065.png',      // Cerramiento exterior en terraza y deck
  '/images/1000060903.jpg.jpeg', // Fachada comercial iluminada
  '/images/1000055073.png',      // Baranda y escalera residencial abstracta
  '/images/1000055121.png',      // Divisor botánico orgánico
  '/images/1000054843.png',      // Rosa de los vientos retroiluminada
  '/images/1000054948.png',      // Pérgola y techo pergolado
  '/images/1000055067.png',      // Panel lounge orgánico
];

export default function Home() {
  const { language, t } = useLanguage();

  const handleHeroWhatsApp = () => {
    const country = language === 'pt' ? 'brasil' : 'peru';
    const phoneNumber = WHATSAPP_NUMBERS[country];
    const message = language === 'pt'
      ? 'Olá DecoraMetal! Gostaria de receber uma cotação personalizada para painéis decorativos em corte a laser.'
      : '¡Hola DecoraMetal! Quisiera recibir una cotización personalizada para paneles decorativos en corte láser.';

    return `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
  };

  return (
    <div className="w-full bg-neutral-50 dark:bg-slate-950 transition-colors duration-500 relative min-h-screen selection:bg-slate-900 selection:text-white">
      
      {/* 1. HERO SECTION: 2 COLUMNAS ADAPTATIVO A MODO OSCURO Y CLARO */}
      <section className="w-full min-h-[92vh] lg:min-h-screen relative pt-28 pb-16 lg:py-24 flex items-center justify-center overflow-hidden bg-neutral-50 dark:bg-slate-950 transition-colors duration-500" aria-label="Introducción principal">
        
        {/* Iluminación ambiental sutil y rejilla arquitectónica */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(16,185,129,0.12),rgba(255,255,255,0))] dark:bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(16,185,129,0.18),rgba(255,255,255,0))] pointer-events-none" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#00000008_1px,transparent_1px),linear-gradient(to_bottom,#00000008_1px,transparent_1px)] dark:bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center relative z-20">
          
          {/* LADO IZQUIERDO: TÍTULO, SUBTÍTULO, CTAS Y TRUST BADGES */}
          <div className="lg:col-span-6 xl:col-span-6 space-y-7 sm:space-y-8 text-left">
            
            {/* Top Official Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-black tracking-widest uppercase bg-emerald-500/10 text-emerald-700 dark:bg-white/10 dark:text-white backdrop-blur-md border border-emerald-500/20 dark:border-white/15 shadow-sm">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>{t('home.heroBadge')}</span>
              <span>•</span>
              <span>Colección Oficial</span>
            </div>

            {/* Title: PANELES DECORATIVOS METÁLICOS */}
            <h1 className="text-4xl sm:text-6xl xl:text-7xl font-black text-neutral-950 dark:text-white tracking-tight leading-[1.06] uppercase">
              {t('home.heroTitle')}
            </h1>
            
            {/* Subtitle */}
            <p className="text-base sm:text-xl text-neutral-600 dark:text-neutral-300 font-medium leading-relaxed max-w-xl">
              {t('home.heroSubtitle')}
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
              <Link
                href="/productos"
                className="inline-flex items-center justify-center gap-3 px-8 py-4.5 text-sm md:text-base font-black uppercase tracking-wider text-white bg-slate-950 hover:bg-black dark:bg-slate-900 dark:hover:bg-black rounded-2xl border border-white/20 shadow-[0_8px_30px_rgba(0,0,0,0.25)] transition-all duration-300 hover:scale-[1.02] active:scale-95 select-none text-center"
              >
                <span>{t('home.heroBtnCatalog')}</span>
                <svg className="w-5 h-5 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                </svg>
              </Link>

              <a
                href={handleHeroWhatsApp()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-3 px-8 py-4.5 text-sm md:text-base font-black uppercase tracking-wider text-white bg-emerald-500 hover:bg-emerald-600 rounded-2xl shadow-[0_8px_30px_rgba(16,185,129,0.35)] transition-all duration-300 hover:scale-[1.02] active:scale-95 select-none text-center"
              >
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                  <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.713-1.455L0 24zm6.59-4.846c1.66.986 3.292 1.493 4.793 1.495 5.482 0 9.943-4.44 9.947-9.925.002-2.657-1.023-5.152-2.887-7.016C16.58 1.848 14.09 .82 11.439.817c-5.484 0-9.946 4.44-9.95 9.927-.001 1.761.488 3.42 1.417 4.908L1.82 21.086l5.772-1.51l.055-.022zM17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.272-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.67-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.076 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347" />
                </svg>
                <span>{t('home.heroBtnQuote')}</span>
              </a>
            </div>

            {/* Trust Badges */}
            <div className="flex flex-wrap items-center gap-2.5 pt-2 text-xs font-bold text-neutral-700 dark:text-neutral-300">
              <span className="flex items-center gap-1.5 bg-white dark:bg-white/[0.06] px-3.5 py-2 rounded-xl border border-neutral-200/80 dark:border-white/10 shadow-sm backdrop-blur-md">
                <span className="text-emerald-500 font-extrabold">✓</span> {t('home.trust1')}
              </span>
              <span className="flex items-center gap-1.5 bg-white dark:bg-white/[0.06] px-3.5 py-2 rounded-xl border border-neutral-200/80 dark:border-white/10 shadow-sm backdrop-blur-md">
                <span className="text-emerald-500 font-extrabold">✓</span> {t('home.trust2')}
              </span>
              <span className="flex items-center gap-1.5 bg-white dark:bg-white/[0.06] px-3.5 py-2 rounded-xl border border-neutral-200/80 dark:border-white/10 shadow-sm backdrop-blur-md">
                <span className="text-emerald-500 font-extrabold">✓</span> {t('home.trust3')}
              </span>
              <span className="flex items-center gap-1.5 bg-white dark:bg-white/[0.06] px-3.5 py-2 rounded-xl border border-neutral-200/80 dark:border-white/10 shadow-sm backdrop-blur-md">
                <span className="text-emerald-500 font-extrabold">✓</span> {t('home.trust4')}
              </span>
            </div>
          </div>

          {/* LADO DERECHO: SLIDER DE IMÁGENES EN TAMAÑO COMPLETO CON DEGRADADO */}
          <div className="lg:col-span-6 xl:col-span-6 w-full">
            <div className="relative rounded-3xl sm:rounded-[2.5rem] p-2 bg-gradient-to-b from-neutral-200/80 via-neutral-100/50 to-transparent dark:from-white/15 dark:via-white/5 dark:to-transparent border border-neutral-300/80 dark:border-white/15 shadow-[0_20px_50px_rgba(0,0,0,0.08)] dark:shadow-[0_25px_70px_rgba(0,0,0,0.7)] backdrop-blur-md overflow-hidden">
              <div className="relative w-full h-[380px] sm:h-[480px] lg:h-[540px] rounded-2xl sm:rounded-[2rem] overflow-hidden bg-neutral-900 dark:bg-slate-950">
                <ImageSlider
                  images={heroImages}
                  height="h-full"
                  objectFit="contain"
                  showOverlay={false}
                  rounded="rounded-2xl sm:rounded-[2rem]"
                />
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* 2. CATEGORIES BENTO GRID */}
      <CategoriesSection />

      {/* 3. APPLICATIONS SECTION */}
      <ApplicationsSection />

      {/* 4. QUIÉNES SOMOS A UN LADO + MISIÓN Y VISIÓN AL OTRO */}
      <section className="py-24 md:py-32 px-6 lg:px-12 bg-neutral-100/60 dark:bg-slate-900/40 border-t border-neutral-200/80 dark:border-white/[0.06] transition-colors duration-500" aria-labelledby="seccion-quienes">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          
          {/* LADO IZQUIERDO: QUIÉNES SOMOS */}
          <div className="lg:col-span-6 space-y-6 text-left">
            <span className="px-4 py-1.5 rounded-full text-xs font-black tracking-widest uppercase bg-slate-950 dark:bg-white text-white dark:text-slate-950 shadow-sm inline-block">
              {t('home.quienesSomos')}
            </span>
            <h2 id="seccion-quienes" className="text-3xl sm:text-5xl font-black text-neutral-950 dark:text-white tracking-tight leading-tight">
              {t('home.quienesTemaTitulo')}
            </h2>
            <div className="w-16 h-1.5 bg-emerald-500 rounded-full" />
            <p className="text-base sm:text-xl text-neutral-700 dark:text-neutral-300 leading-relaxed font-medium pt-2">
              {t('home.quienesDescripcion')}
            </p>
          </div>

          {/* LADO DERECHO: MISIÓN Y VISIÓN */}
          <div className="lg:col-span-6 space-y-6">
            {/* Misión */}
            <article className="p-7 sm:p-8 rounded-3xl bg-white dark:bg-slate-900 border border-neutral-200/80 dark:border-white/[0.08] shadow-[0_10px_35px_rgba(0,0,0,0.03)] dark:shadow-[0_10px_35px_rgba(0,0,0,0.25)] space-y-4 hover:-translate-y-1 transition-all duration-300">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center rounded-2xl">
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M11 3.055A9.003 9.003 0 1020.945 13H11V3.055z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M20.488 9H15V3.512A9.025 9.025 0 0120.488 9z" />
                  </svg>
                </div>
                <h3 className="text-2xl font-black text-neutral-900 dark:text-white tracking-tight">
                  {t('home.mision')}
                </h3>
              </div>
              <p className="text-neutral-600 dark:text-neutral-300 leading-relaxed font-medium text-base">
                {t('home.misionDescripcion')}
              </p>
            </article>

            {/* Visión */}
            <article className="p-7 sm:p-8 rounded-3xl bg-white dark:bg-slate-900 border border-neutral-200/80 dark:border-white/[0.08] shadow-[0_10px_35px_rgba(0,0,0,0.03)] dark:shadow-[0_10px_35px_rgba(0,0,0,0.25)] space-y-4 hover:-translate-y-1 transition-all duration-300">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-blue-500/10 text-blue-600 dark:text-blue-400 flex items-center justify-center rounded-2xl">
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                  </svg>
                </div>
                <h3 className="text-2xl font-black text-neutral-900 dark:text-white tracking-tight">
                  {t('home.vision')}
                </h3>
              </div>
              <p className="text-neutral-600 dark:text-neutral-300 leading-relaxed font-medium text-base">
                {t('home.visionDescripcion')}
              </p>
            </article>
          </div>

        </div>
      </section>

    </div>
  );
}