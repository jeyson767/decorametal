'use client';

import { ImageSlider } from '@/components/ImageSlider';
import { useLanguage } from './context/LanguageContext';

const heroImages = [
  '/images/hero-1.jpeg',
  '/images/hero-2.jpeg',
  '/images/hero-3.jpeg',
  '/images/hero-4.jpeg',
  '/images/hero-5.jpeg',
  '/images/hero-6.jpeg',
];

export default function Home() {
  const { t } = useLanguage();

  return (
    <div className="w-full bg-neutral-50 dark:bg-slate-950 transition-colors duration-100 relative min-h-screen selection:bg-slate-900 selection:text-white">
      
      {/* 1. HERO SECTION: ULTRA-CONTRASTADO PARA VISIBILIDAD INMEDIATA */}
      <section className="w-full h-screen relative pt-0 overflow-hidden" aria-label="Introducción principal">
        <ImageSlider images={heroImages} />

        {/* Incrementamos el oscurecimiento de fondo (bg-black/45) para que la letra blanca se lea sin esfuerzo */}
        <div className="absolute inset-0 z-20 flex flex-col justify-center items-center px-6 text-center bg-black/45 backdrop-blur-[1px]">
          <div className="max-w-5xl space-y-8 md:space-y-10 animate-fade-in flex flex-col items-center">
            
            {/* TÍTULO OPTIMIZADO: Fluido en móvil y completamente plano en una sola línea balanceada en escritorio */}
            <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black text-white tracking-tight leading-tight drop-shadow-[0_6px_16px_rgba(0,0,0,0.5)] max-w-md sm:max-w-none md:max-w-5xl mx-auto normal-case whitespace-normal">
              <span className="inline">{t('inicio.sliderTituloLine1')}</span>{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-200 via-indigo-100 to-white font-extrabold tracking-wide inline">
                {t('inicio.sliderTituloLine2')}
              </span>
            </h1>
            
            {/* SUBTÍTULO CONECTADO A TRADUCCIÓN */}
            <p className="text-lg sm:text-xl md:text-2xl lg:text-3xl text-neutral-100 max-w-3xl mx-auto font-bold drop-shadow-[0_2px_8px_rgba(0,0,0,0.5)] px-2 leading-relaxed">
              {t('inicio.sliderDescripcion')}
            </p>

            {/* BOTÓN DE ACCIÓN GIGANTE - REDIRECCIÓN A GOOGLE DRIVE */}
            <div className="pt-6">
              <a 
                href="https://drive.google.com/drive/folders/tu-enlace-ficticio-catalogo" 
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-4 px-10 py-5 text-sm md:text-base font-black uppercase tracking-widest text-white bg-slate-900 hover:bg-black rounded-full border-2 border-white/20 shadow-[0_6px_30px_rgba(0,0,0,0.4)] transition-all duration-300 ease-out hover:scale-105 active:scale-95 select-none"
                aria-label="Descargar o ver nuestro catálogo de productos decorativos en metal desde Google Drive"
              >
                <span>{t('inicio.sliderBoton')}</span>
                <svg className="w-5 h-5 animate-bounce" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* CONTENEDOR INTEGRADO */}
      <div id="productos" className="relative z-30 bg-white dark:bg-slate-950 transition-colors duration-500">
        
        {/* 2. QUIÉNES SOMOS */}
        <section className="py-24 md:py-36 px-6 max-w-4xl mx-auto" aria-labelledby="seccion-quienes">
          <div className="space-y-8">
            <h2 id="seccion-quienes" className="text-4xl md:text-6xl font-black text-center text-neutral-900 dark:text-white tracking-tight">
              <QuienesTitulo />
            </h2>
            <div className="w-16 h-1 bg-slate-900 dark:bg-white mx-auto rounded-full" />
            <p className="text-xl md:text-2xl text-neutral-700 dark:text-neutral-300 text-center leading-relaxed font-semibold max-w-3xl mx-auto px-2">
              <QuienesTexto />
            </p>
          </div>
        </section>

        {/* 3. MISIÓN Y VISIÓN */}
        <section className="py-20 md:py-32 px-6 bg-gradient-to-b from-neutral-100 to-neutral-200 dark:from-slate-900 dark:to-slate-950 border-t border-neutral-300/60 dark:border-slate-800/60 transition-colors duration-500">
          <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-10 md:gap-12">
            
            {/* TARJETA MISIÓN */}
            <article className="relative bg-white dark:bg-slate-900/60 p-10 rounded-3xl border-2 border-neutral-300/40 dark:border-white/[0.04] shadow-[0_12px_40px_rgba(0,0,0,0.04)] flex flex-col justify-between transition-all duration-300 hover:-translate-y-1">
              <div className="space-y-6">
                <div className="w-14 h-14 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center rounded-2xl">
                  <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M11 3.055A9.003 9.003 0 1020.945 13H11V3.055z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M20.488 9H15V3.512A9.025 9.025 0 0120.488 9z" />
                  </svg>
                </div>
                <h3 className="text-3xl font-black text-neutral-900 dark:text-white tracking-tight">
                  <MisionTitulo />
                </h3>
                <p className="text-neutral-700 dark:text-neutral-300 leading-relaxed text-lg font-bold">
                  <MisionTexto />
                </p>
              </div>
            </article>

            {/* TARJETA VISIÓN */}
            <article className="relative bg-white dark:bg-slate-900/60 p-10 rounded-3xl border-2 border-neutral-300/40 dark:border-white/[0.04] shadow-[0_12px_40px_rgba(0,0,0,0.04)] flex flex-col justify-between transition-all duration-300 hover:-translate-y-1">
              <div className="space-y-6">
                <div className="w-14 h-14 bg-blue-500/10 text-blue-600 dark:text-blue-400 flex items-center justify-center rounded-2xl">
                  <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                  </svg>
                </div>
                <h3 className="text-3xl font-black text-neutral-900 dark:text-white tracking-tight">
                  <VisionTitulo />
                </h3>
                <p className="text-neutral-700 dark:text-neutral-300 leading-relaxed text-lg font-bold">
                  <VisionTexto />
                </p>
              </div>
            </article>

          </div>
        </section>

      </div>
    </div>
  );
}

// ==========================================
// ARQUITECTURA DE TRADUCCIÓN NATIVA
// ==========================================

function QuienesTitulo() {
  return <ClientText textKey="inicio.quienesTemaTitulo" />;
}

function QuienesTexto() {
  return <ClientText textKey="inicio.quienesDescripcion" />;
}

function MisionTitulo() {
  return <ClientText textKey="inicio.mision" />;
}

function MisionTexto() {
  return <ClientText textKey="inicio.misionDescripcion" />;
}

function VisionTitulo() {
  return <ClientText textKey="inicio.vision" />;
}

function VisionTexto() {
  return <ClientText textKey="inicio.visionDescripcion" />;
}

function ClientText({ textKey }: { textKey: string }) {
  return <ClientTextComponent textKey={textKey} />;
}

function ClientTextComponent({ textKey }: { textKey: string }) {
  const { t } = useLanguage();
  return <>{t(textKey)}</>;
}