'use client';

import { ImageSlider } from '@/components/ImageSlider';
import { useLanguage } from '../context/LanguageContext';

const serviciosImages = [
  '/images/servicios-1.jpeg',
  '/images/servicios-2.jpeg',
  '/images/servicios-3.jpeg',
  '/images/servicios-4.jpeg',
  '/images/servicios-5.jpeg',
  '/images/servicios-6.jpeg',
  '/images/servicios-7.jpeg',
  '/images/servicios-8.jpeg',
  '/images/servicios-9.jpeg',
  '/images/servicios-10.jpeg',
  '/images/servicios-11.jpeg',
  '/images/servicios-12.jpeg',
  '/images/servicios-13.jpeg',
  '/images/servicios-14.jpeg',
  '/images/servicios-15.jpeg',
  '/images/servicios-16.jpeg',
];

const servicios = [
  {
    key: 'planos',
    label: 'servicios.planos',
    desc: 'servicios.planosDesc',
    catalogUrl: 'https://drive.google.com/file/d/1_catalogo_planos/view?usp=sharing',
    // Ícono visual grande: Planos / Diseño Técnico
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
    catalogUrl: 'https://drive.google.com/file/d/1_catalogo_laser/view?usp=sharing',
    // Ícono visual grande: Cortes Láser / Precisión Industrial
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
    catalogUrl: 'https://drive.google.com/file/d/1_catalogo_estructuras/view?usp=sharing',
    // Ícono visual grande: Estructuras Metálicas Robustas
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
      </svg>
    ),
    iconBg: 'bg-indigo-500/10 text-indigo-600 dark:text-indigo-400',
  },
];

export default function Servicios() {
  return (
    <div className="w-full bg-neutral-50 dark:bg-slate-950 transition-colors duration-500 relative min-h-screen">
      
      {/* 1. HERO SECTION INMERSIVO */}
      <section className="w-full h-[65vh] relative pt-0 overflow-hidden" aria-label="Galería de servicios industriales">
        <ImageSlider images={serviciosImages} height="h-full" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-neutral-50 dark:to-slate-950 z-20 pointer-events-none" />
      </section>

      {/* CONTENEDOR DE CONTENIDO PRINCIPAL */}
      <div className="relative z-30 bg-neutral-50 dark:bg-slate-950 transition-colors duration-500">
        
        {/* 2. ENCABEZADO DE SECCIÓN - TIPOGRAFÍA MAXIMIZADA */}
        <section className="py-16 md:py-24 px-6 max-w-4xl mx-auto text-center" aria-labelledby="services-heading">
          <h1 id="services-heading" className="text-4xl md:text-7xl font-black tracking-tight text-neutral-900 dark:text-white">
            <ServiciosTitulo />
          </h1>
          <div className="w-16 h-1 bg-slate-900 dark:bg-white mx-auto rounded-full mt-5" />
        </section>

        {/* 3. SERVICIOS GRID: TARJETAS CON ALTO CONTRASTE */}
        <section className="pb-28 px-6">
          <div className="max-w-6xl mx-auto grid sm:grid-cols-2 md:grid-cols-3 gap-8 md:gap-12">
            {servicios.map((servicio) => (
              <ServicioCard key={servicio.key} servicio={servicio} />
            ))}
          </div>
        </section>

      </div>
    </div>
  );
}

// COMPONENTE DE TARJETA ADAPTADO PARA MÁXIMA LEGIBILIDAD
function ServicioCard({ servicio }: any) {
  return (
    <article className="relative bg-white dark:bg-slate-900/60 p-8 md:p-10 rounded-3xl border-2 border-neutral-200 dark:border-white/[0.04] shadow-[0_12px_40px_rgba(0,0,0,0.03)] dark:shadow-[0_12px_40px_rgba(0,0,0,0.25)] backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between min-h-[420px]">
      {/* Bisel reflectivo superior estilo iOS */}
      <div className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-white/40 to-transparent rounded-t-3xl" />
      
      <div className="space-y-6">
        {/* CONTENEDOR DE ÍCONO GUÍA GIGANTE */}
        <div className={`w-16 h-16 ${servicio.iconBg} flex items-center justify-center rounded-2xl shadow-sm`}>
          {servicio.icon}
        </div>
        
        {/* Título de Servicio Destacado */}
        <h3 className="text-2xl md:text-3xl font-black tracking-tight text-neutral-950 dark:text-white">
          <ClientText textKey={servicio.label} />
        </h3>
        
        {/* DESCRIPCIÓN CON MÁXIMO CONTRASTE (Fácil de leer para ojos cansados) */}
        <p className="text-neutral-800 dark:text-neutral-200 text-base md:text-lg leading-relaxed font-bold">
          <ClientText textKey={servicio.desc} />
        </p>
      </div>

      {/* BOTÓN AZUL MARINO ANCHO Y CÓMODO */}
      <div className="pt-10">
        <a
          href={servicio.catalogUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full inline-flex items-center justify-center gap-4 bg-slate-900 hover:bg-black text-sm font-black uppercase tracking-widest py-4.5 px-6 rounded-full border-2 border-white/10 shadow-[0_6px_20px_rgba(15,23,42,0.3)] transition-all duration-300 ease-out hover:scale-[1.02] active:scale-95 select-none text-white"
          aria-label={`Descargar información detallada en PDF para el servicio de ${servicio.key}`}
        >
          <span><ClientText textKey="productos.descargarCatalogo" /></span>
          <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
          </svg>
        </a>
      </div>
    </article>
  );
}

// ==========================================
// ARQUITECTURA DE TRADUCCIÓN (I18N)
// ==========================================

function ServiciosTitulo() {
  return <ClientText textKey="servicios.titulo" />;
}

function ClientText({ textKey }: { textKey: string }) {
  return <ClientTextComponent textKey={textKey} />;
}

function ClientTextComponent({ textKey }: { textKey: string }) {
  const { t } = useLanguage();
  return <>{t(textKey)}</>;
}