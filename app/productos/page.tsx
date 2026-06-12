'use client';

import { ImageSlider } from '@/components/ImageSlider';
import { useLanguage } from '../context/LanguageContext';

const productosImages = [
  '/images/productos-1.jpeg',
  '/images/productos-2.jpeg',
  '/images/productos-3.jpeg',
  '/images/productos-4.jpeg',
  '/images/productos-5.jpeg',
  '/images/productos-6.jpeg',
  '/images/productos-7.jpeg',
  '/images/productos-8.jpeg',
  '/images/productos-9.jpeg',
  '/images/productos-10.jpeg',
  '/images/productos-11.jpeg',
];

const productos = [
  {
    key: 'paneles',
    label: 'productos.paneles',
    desc: 'productos.panelesDesc',
    catalogUrl: 'https://drive.google.com/file/d/1_catalogo_paneles/view?usp=sharing',
    // Ícono visual grande: Paneles/Estructuras Caladas
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v4a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v4a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v4a2 2 0 01-2 2H6a2 2 0 01-2-2v-4zM14 16a2 2 0 012-2h2a2 2 0 012 2v4a2 2 0 01-2 2h-2a2 2 0 01-2-2v-4z" />
      </svg>
    ),
    iconBg: 'bg-blue-500/10 text-blue-600 dark:text-blue-400',
  },
  {
    key: 'cuadros',
    label: 'productos.cuadros',
    desc: 'productos.cuadrosDesc',
    catalogUrl: 'https://drive.google.com/file/d/1_catalogo_cuadros/view?usp=sharing',
    // Ícono visual grande: Cuadros/Arte Metálico
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
      </svg>
    ),
    iconBg: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400',
  },
  {
    key: 'interiores',
    label: 'productos.interioresExteriores',
    desc: 'productos.interioresExteriorDesc',
    catalogUrl: 'https://drive.google.com/file/d/1_catalogo_interiores/view?usp=sharing',
    // Ícono visual grande: Casa/Interiores y Exteriores
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
      </svg>
    ),
    iconBg: 'bg-indigo-500/10 text-indigo-600 dark:text-indigo-400',
  },
];

export default function Productos() {
  return (
    <div className="w-full bg-neutral-50 dark:bg-slate-950 transition-colors duration-500 relative min-h-screen">
      
      {/* 1. HERO SECTION ENMERSIVO CON ESPACIO DESDE EL NAVBAR FIXED */}
      <section className="w-full h-[65vh] relative pt-0 overflow-hidden" aria-label="Galería de productos destacados">
        <ImageSlider images={productosImages} height="h-full" />
        {/* Capa de degradado unificada para amalgamar con el fondo líquido */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-neutral-50 dark:to-slate-950 z-20 pointer-events-none" />
      </section>

      {/* CONTENEDOR DE CONTENIDO PRINCIPAL */}
      <div className="relative z-30 bg-neutral-50 dark:bg-slate-950 transition-colors duration-500">
        
        {/* 2. ENCABEZADO DE SECCIÓN - TEXTO GRANDE Y AIRE VISUAL */}
        <section className="py-16 md:py-24 px-6 max-w-4xl mx-auto text-center" aria-labelledby="products-heading">
          <h1 id="products-heading" className="text-4xl md:text-7xl font-black tracking-tight text-neutral-900 dark:text-white">
            <ProductosTitulo />
          </h1>
          <div className="w-16 h-1 bg-slate-900 dark:bg-white mx-auto rounded-full mt-5" />
        </section>

        {/* 3. PRODUCTOS GRID: TARJETAS MAXIMIZADAS EN CONTRASTE */}
        <section className="pb-28 px-6">
          <div className="max-w-6xl mx-auto grid sm:grid-cols-2 md:grid-cols-3 gap-8 md:gap-12">
            {productos.map((producto) => (
              <ProductoCard key={producto.key} producto={producto} />
            ))}
          </div>
        </section>

      </div>
    </div>
  );
}

// COMPONENTE DE TARJETA ADAPTADO PARA LA TERCERA EDAD
function ProductoCard({ producto }: any) {
  return (
    <article className="relative bg-white dark:bg-slate-900/60 p-8 md:p-10 rounded-3xl border-2 border-neutral-200 dark:border-white/[0.04] shadow-[0_12px_40px_rgba(0,0,0,0.03)] dark:shadow-[0_12px_40px_rgba(0,0,0,0.25)] backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between min-h-[420px]">
      {/* Bisel reflectivo interno estilo Apple */}
      <div className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-white/40 to-transparent rounded-t-3xl" />
      
      <div className="space-y-6">
        {/* CONTENEDOR DE ÍCONO GIGANTE: Guía visual clave para evitar exceso de lectura */}
        <div className={`w-16 h-16 ${producto.iconBg} flex items-center justify-center rounded-2xl shadow-sm`}>
          {producto.icon}
        </div>
        
        {/* Título de Categoría en tamaño destacado */}
        <h3 className="text-2xl md:text-3xl font-black tracking-tight text-neutral-950 dark:text-white">
          <ClientText textKey={producto.label} />
        </h3>
        
        {/* DESCRIPCIÓN CON FUENTE GRANDE Y NEGRITA HIGHLIGHT (Fácil de leer para ojos cansados) */}
        <p className="text-neutral-800 dark:text-neutral-200 text-base md:text-lg leading-relaxed font-bold">
          <ClientText textKey={producto.desc} />
        </p>
      </div>

      {/* BOTÓN AZUL MARINO LLAMATIVO Y ANCHO EXTRA-CÓMODO */}
      <div className="pt-10">
        <a
          href={producto.catalogUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full inline-flex items-center justify-center gap-4 bg-slate-900 hover:bg-black text-sm font-black uppercase tracking-widest py-4.5 px-6 rounded-full border-2 border-white/10 shadow-[0_6px_20px_rgba(15,23,42,0.3)] transition-all duration-300 ease-out hover:scale-[1.02] active:scale-95 select-none text-white"
          aria-label={`Descargar catálogo en formato PDF para ${producto.key}`}
        >
          <span><ClientText textKey="productos.descargarCatalogo" /></span>
          {/* Icono de descarga con trazo más grueso para visibilidad */}
          <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
          </svg>
        </a>
      </div>
    </article>
  );
}

// ==========================================
// TRADUCCIONES NATIVAS
// ==========================================

function ProductosTitulo() {
  return <ClientText textKey="productos.titulo" />;
}

function ClientText({ textKey }: { textKey: string }) {
  return <ClientTextComponent textKey={textKey} />;
}

function ClientTextComponent({ textKey }: { textKey: string }) {
  const { t } = useLanguage();
  return <>{t(textKey)}</>;
}