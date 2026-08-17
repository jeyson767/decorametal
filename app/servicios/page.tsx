'use client';

import React from 'react';
import { ImageSlider } from '@/components/ImageSlider';
import { useLanguage, WHATSAPP_NUMBERS } from '../context/LanguageContext';

const serviciosImages = [
  '/images/1000114495.jpg.jpeg', // Taller de fabricación y corte láser CNC
  '/images/1000114498.jpg.jpeg', // Procesamiento de chapa y maquinaria
  '/images/1000055131.jpg.jpeg', // Corte láser de precisión en acero
  '/images/1000114499.jpg.jpeg', // Calibración milimétrica CNC
  '/images/1000114500.jpg.jpeg', // Estructuras y planchas galvanizadas
  '/images/1000054861.png',      // Letrero comercial de corte láser
  '/images/1000054863.png',      // Estructura metálica arquitectónica
  '/images/1000060904.jpg.jpeg', // Letrero corporativo de precisión
  '/images/1000060905.jpg.jpeg', // Fachada y letrero comercial iluminado
  '/images/1000060910.jpg.jpeg', // Detalle de corte láser industrial
  '/images/1000060911.jpg.jpeg', // Estructuras y montajes de metal
];

const servicios = [
  {
    key: 'planos',
    label: 'servicios.planos',
    desc: 'servicios.planosDesc',
    serviceNameEs: 'Planos y Diseño CNC',
    serviceNamePt: 'Plantas e Design CNC',
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 4ll-6-3" />
      </svg>
    ),
    iconBg: 'bg-blue-500/10 text-blue-600 dark:text-blue-400',
  },
  {
    key: 'laser',
    label: 'servicios.cortesLaser',
    desc: 'servicios.cortesLaserDesc',
    serviceNameEs: 'Corte Láser de Precisión',
    serviceNamePt: 'Corte a Laser de Precisão',
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M14.121 14.121L19 19m-7-7l7-7m-7 7l-2.879 2.879M12 12L9.121 9.121m0 5.758a3 3 0 11-4.243-4.243 3 3 0 014.243 4.243z" />
      </svg>
    ),
    iconBg: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400',
  },
  {
    key: 'estructuras',
    label: 'servicios.estructuras',
    desc: 'servicios.estructurasDesc',
    serviceNameEs: 'Estructuras y Plegado',
    serviceNamePt: 'Estruturas e Dobra',
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
      </svg>
    ),
    iconBg: 'bg-indigo-500/10 text-indigo-600 dark:text-indigo-400',
  },
];

export default function Servicios() {
  const { language, t } = useLanguage();

  const country = language === 'pt' ? 'brasil' : 'peru';
  const phoneNumber = WHATSAPP_NUMBERS[country];

  const handleGeneralServiceWhatsApp = () => {
    const message = language === 'pt'
      ? 'Olá DecoraMetal! Gostaria de consultar sobre os serviços de corte a laser, projetos e estruturas metálicas.'
      : '¡Hola DecoraMetal! Quisiera consultar sobre los servicios de corte láser, planos y estructuras metálicas.';
    return `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
  };

  return (
    <div className="w-full bg-neutral-50 dark:bg-slate-950 transition-colors duration-500 relative min-h-screen selection:bg-slate-900 selection:text-white">
      
      {/* 1. HERO SECTION: 2 COLUMNAS (TÍTULO Y TEXTO A UN LADO + SLIDER DE IMÁGENES AL OTRO) */}
      <section className="w-full min-h-[88vh] lg:min-h-screen relative pt-28 pb-16 lg:py-24 flex items-center justify-center overflow-hidden bg-neutral-50 dark:bg-slate-950 transition-colors duration-500" aria-label="Nuestros servicios especializados">
        
        {/* Fondo con iluminación ambiental de lujo y rejilla sutil */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(16,185,129,0.12),rgba(255,255,255,0))] dark:bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(16,185,129,0.18),rgba(255,255,255,0))] pointer-events-none" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#00000008_1px,transparent_1px),linear-gradient(to_bottom,#00000008_1px,transparent_1px)] dark:bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center relative z-20">
          
          {/* LADO IZQUIERDO: TÍTULO, SUBTÍTULO, CTAS Y TRUST BADGES */}
          <div className="lg:col-span-6 xl:col-span-6 space-y-7 sm:space-y-8 text-left">
            
            {/* Badge de Sección */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-black tracking-widest uppercase bg-emerald-500/10 text-emerald-700 dark:bg-white/10 dark:text-white backdrop-blur-md border border-emerald-500/20 dark:border-white/15 shadow-sm">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>DECORA METAL INDUSTRIAL</span>
              <span>•</span>
              <span>SERVICIOS CNC</span>
            </div>

            {/* Title: NUESTROS SERVICIOS ESPECIALIZADOS */}
            <h1 className="text-4xl sm:text-6xl xl:text-7xl font-black text-neutral-950 dark:text-white tracking-tight leading-[1.06] uppercase">
              {t('servicios.titulo')}
            </h1>
            
            {/* Subtitle */}
            <p className="text-base sm:text-xl text-neutral-600 dark:text-neutral-300 font-medium leading-relaxed max-w-xl">
              {language === 'pt'
                ? 'Engenharia de corte a laser CNC, modelagem em CAD e fabricação de estruturas metálicas de alta precisão para arquitetura e indústria.'
                : 'Ingeniería de corte láser CNC, modelado en CAD y fabricación de estructuras metálicas de alta precisión para arquitectura e industria.'}
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
              <a
                href={handleGeneralServiceWhatsApp()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-3 px-8 py-4.5 text-sm md:text-base font-black uppercase tracking-wider text-white bg-emerald-500 hover:bg-emerald-600 rounded-2xl shadow-[0_8px_30px_rgba(16,185,129,0.35)] transition-all duration-300 hover:scale-[1.02] active:scale-95 select-none text-center"
              >
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                  <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.713-1.455L0 24zm6.59-4.846c1.66.986 3.292 1.493 4.793 1.495 5.482 0 9.943-4.44 9.947-9.925.002-2.657-1.023-5.152-2.887-7.016C16.58 1.848 14.09 .82 11.439.817c-5.484 0-9.946 4.44-9.95 9.927-.001 1.761.488 3.42 1.417 4.908L1.82 21.086l5.772-1.51l.055-.022zM17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.272-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.67-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.076 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347" />
                </svg>
                <span>COTIZAR PROYECTO</span>
              </a>

              <a
                href="#servicios-detalle"
                className="inline-flex items-center justify-center gap-3 px-8 py-4.5 text-sm md:text-base font-black uppercase tracking-wider text-white bg-slate-950 hover:bg-black dark:bg-slate-900 dark:hover:bg-black rounded-2xl border border-white/20 shadow-[0_8px_30px_rgba(0,0,0,0.25)] transition-all duration-300 hover:scale-[1.02] active:scale-95 select-none text-center"
              >
                <span>VER SERVICIOS</span>
                <svg className="w-5 h-5 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 13.5L12 21m0 0l-7.5-7.5M12 21V3" />
                </svg>
              </a>
            </div>

            {/* Trust Badges */}
            <div className="flex flex-wrap items-center gap-2.5 pt-2 text-xs font-bold text-neutral-700 dark:text-neutral-300">
              <span className="flex items-center gap-1.5 bg-white dark:bg-white/[0.06] px-3.5 py-2 rounded-xl border border-neutral-200/80 dark:border-white/10 shadow-sm backdrop-blur-md">
                <span className="text-emerald-500 font-extrabold">✓</span> Precisión Láser CNC
              </span>
              <span className="flex items-center gap-1.5 bg-white dark:bg-white/[0.06] px-3.5 py-2 rounded-xl border border-neutral-200/80 dark:border-white/10 shadow-sm backdrop-blur-md">
                <span className="text-emerald-500 font-extrabold">✓</span> Acero y Chapa
              </span>
              <span className="flex items-center gap-1.5 bg-white dark:bg-white/[0.06] px-3.5 py-2 rounded-xl border border-neutral-200/80 dark:border-white/10 shadow-sm backdrop-blur-md">
                <span className="text-emerald-500 font-extrabold">✓</span> Diseños Personalizados
              </span>
              <span className="flex items-center gap-1.5 bg-white dark:bg-white/[0.06] px-3.5 py-2 rounded-xl border border-neutral-200/80 dark:border-white/10 shadow-sm backdrop-blur-md">
                <span className="text-emerald-500 font-extrabold">✓</span> Atención Perú y Brasil
              </span>
            </div>
          </div>

          {/* LADO DERECHO: SLIDER DE IMÁGENES EN TAMAÑO COMPLETO CON DEGRADADO */}
          <div className="lg:col-span-6 xl:col-span-6 w-full">
            <div className="relative rounded-3xl sm:rounded-[2.5rem] p-2 bg-gradient-to-b from-neutral-200/80 via-neutral-100/50 to-transparent dark:from-white/15 dark:via-white/5 dark:to-transparent border border-neutral-300/80 dark:border-white/15 shadow-[0_20px_50px_rgba(0,0,0,0.08)] dark:shadow-[0_25px_70px_rgba(0,0,0,0.7)] backdrop-blur-md overflow-hidden">
              <div className="relative w-full h-[380px] sm:h-[480px] lg:h-[540px] rounded-2xl sm:rounded-[2rem] overflow-hidden bg-neutral-900 dark:bg-slate-950">
                <ImageSlider
                  images={serviciosImages}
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

      {/* 2. CONTENIDO PRINCIPAL: TARJETAS DE SERVICIOS CON ALTO CONTRASTE */}
      <section id="servicios-detalle" className="py-20 md:py-28 px-6 bg-neutral-100/60 dark:bg-slate-900/40 border-t border-neutral-200/80 dark:border-white/[0.06] transition-colors duration-500">
        <div className="max-w-6xl mx-auto space-y-12">
          
          <div className="text-center space-y-4 max-w-3xl mx-auto">
            <span className="px-4 py-1.5 rounded-full text-xs font-black tracking-widest uppercase bg-slate-900 dark:bg-white text-white dark:text-slate-950 shadow-sm">
              CATÁLOGO DE SERVICIOS
            </span>
            <h2 className="text-3xl sm:text-5xl font-black text-neutral-900 dark:text-white tracking-tight">
              Soluciones Metálicas Integrales
            </h2>
            <p className="text-base sm:text-lg text-neutral-600 dark:text-neutral-300 font-medium">
              Contamos con tecnología de punta y personal calificado para ejecutar proyectos desde el diseño inicial hasta la fabricación y montaje.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8 md:gap-10">
            {servicios.map((servicio) => (
              <ServicioCard key={servicio.key} servicio={servicio} />
            ))}
          </div>

        </div>
      </section>

    </div>
  );
}

// COMPONENTE DE TARJETA ADAPTADO PARA MÁXIMA LEGIBILIDAD
function ServicioCard({ servicio }: { servicio: (typeof servicios)[0] }) {
  const { language, t } = useLanguage();

  const title = t(servicio.label);
  const description = t(servicio.desc);
  const country = language === 'pt' ? 'brasil' : 'peru';
  const phoneNumber = WHATSAPP_NUMBERS[country];

  const serviceName = language === 'pt' ? servicio.serviceNamePt : servicio.serviceNameEs;
  const whatsappMessage = language === 'pt'
    ? `Olá DecoraMetal! Gostaria de solicitar informações e orçamento para o serviço de *${serviceName}*.`
    : `¡Hola DecoraMetal! Quisiera solicitar información y cotización para el servicio de *${serviceName}*.`;

  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(whatsappMessage)}`;

  return (
    <article
      id={servicio.key}
      className="relative bg-white dark:bg-slate-900 p-8 md:p-10 rounded-3xl border border-neutral-200/80 dark:border-white/[0.08] shadow-[0_10px_35px_rgba(0,0,0,0.04)] dark:shadow-[0_10px_40px_rgba(0,0,0,0.3)] backdrop-blur-xl transition-all duration-300 hover:-translate-y-1.5 flex flex-col justify-between min-h-[420px]"
    >
      <div className="space-y-6">
        {/* CONTENEDOR DE ÍCONO */}
        <div className={`w-16 h-16 ${servicio.iconBg} flex items-center justify-center rounded-2xl shadow-sm`}>
          {servicio.icon}
        </div>
        
        {/* Título de Servicio */}
        <h3 className="text-2xl md:text-3xl font-black tracking-tight text-neutral-950 dark:text-white">
          {title}
        </h3>
        
        {/* DESCRIPCIÓN */}
        <p className="text-neutral-700 dark:text-neutral-300 text-base leading-relaxed font-medium">
          {description}
        </p>
      </div>

      {/* BOTÓN COTIZAR POR WHATSAPP */}
      <div className="pt-8">
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full inline-flex items-center justify-center gap-3 bg-emerald-500 hover:bg-emerald-600 active:scale-95 text-xs sm:text-sm font-black uppercase tracking-wider py-4 px-6 rounded-2xl shadow-[0_6px_20px_rgba(16,185,129,0.3)] transition-all duration-200 select-none text-white text-center"
          aria-label={`Cotizar servicio de ${title}`}
        >
          <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
            <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.713-1.455L0 24zm6.59-4.846c1.66.986 3.292 1.493 4.793 1.495 5.482 0 9.943-4.44 9.947-9.925.002-2.657-1.023-5.152-2.887-7.016C16.58 1.848 14.09 .82 11.439.817c-5.484 0-9.946 4.44-9.95 9.927-.001 1.761.488 3.42 1.417 4.908L1.82 21.086l5.772-1.51l.055-.022zM17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.272-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.67-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.076 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347" />
          </svg>
          <span>COTIZAR SERVICIO</span>
        </a>
      </div>
    </article>
  );
}