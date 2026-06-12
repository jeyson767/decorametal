'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { useLanguage } from '@/app/context/LanguageContext';

interface ImageSliderProps {
  images: string[];
  height?: string; // Permitimos heredar alturas dinámicas proporcionales de subpáginas
}

export const ImageSlider: React.FC<ImageSliderProps> = ({ images, height = "h-full" }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const { t } = useLanguage();

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, 10000); // Transición fluida cada 10 segundos

    return () => clearInterval(interval);
  }, [images.length]);

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
  };

  const goToPrevious = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + images.length) % images.length);
  };

  const goToNext = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
  };

  // Diccionario estratégico de palabras clave para potenciar la indexación semántica en Google
  const seoKeywords = [
    "Paneles decorativos metálicos de alta gama y corte láser arquitectónico",
    "Cuadros de metal de diseño exclusivo y estructuras personalizadas",
    "Soluciones de decoración industrial premium para interiores y exteriores",
    "Acabados metalúrgicos y revestimientos arquitectónicos con estándar de exportación"
  ];

  return (
    // Estructura adaptativa de refracción continua de bordes
    <div className={`w-full ${height} relative left-0 top-0 z-10 select-none`}>
      {/* Contenedor unificado de cristal líquido */}
      <div className="relative w-full h-full overflow-hidden bg-neutral-900">
        
        {/* CAROUSEL IMAGES COMPONENT */}
        <div className="relative w-full h-full" role="region" aria-label="Carrusel de imágenes de proyectos">
          {images.map((image, index) => (
            <div
              key={index}
              className={`absolute inset-0 transition-all duration-1000 ease-in-out transform ${
                index === currentIndex 
                  ? 'opacity-100 scale-100' 
                  : 'opacity-0 scale-105 pointer-events-none' // El sutil zoom-out emula las transiciones fluidas de Apple
              }`}
            >
              <Image
                src={image}
                // SEO TÉCNICO COMPLETO: Asignación dinámica de palabras clave por slide para Google Imágenes
                alt={`DecoraMetal - ${seoKeywords[index] || 'Diseño exclusivo en metal'} - Proyecto ${index + 1}`}
                fill
                className="object-cover"
                // OPTIMIZACIÓN LCP EXTREMA: Precarga prioritaria inmediata en el primer pixel de renderizado
                priority={index === 0}
                loading={index === 0 ? undefined : "lazy"}
                sizes="100vw"
              />
              {/* Capa de gradiente líquido superior e inferior estilo iOS para asegurar la legibilidad del texto */}
              <div className="absolute inset-0 bg-gradient-to-b from-black/45 via-transparent to-black/30 pointer-events-none" />
            </div>
          ))}
        </div>

        {/* BOTONES DE NAVEGACIÓN (Estilo Control de Sistema iOS) */}
        <button
          onClick={goToPrevious}
          className="absolute left-6 top-1/2 -translate-y-1/2 z-30 bg-white/10 hover:bg-white/20 text-white backdrop-blur-xl w-12 h-12 flex items-center justify-center rounded-full transition-all duration-300 border border-white/10 shadow-[0_4px_12px_rgba(0,0,0,0.15)] active:scale-90 text-2xl font-light"
          aria-label="Diapositiva anterior"
        >
          <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        
        <button
          onClick={goToNext}
          className="absolute right-6 top-1/2 -translate-y-1/2 z-30 bg-white/10 hover:bg-white/20 text-white backdrop-blur-xl w-12 h-12 flex items-center justify-center rounded-full transition-all duration-300 border border-white/10 shadow-[0_4px_12px_rgba(0,0,0,0.15)] active:scale-90 text-2xl font-light"
          aria-label="Siguiente diapositiva"
        >
          <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5l7 7-7 7" />
          </svg>
        </button>

        {/* INDICADORES DE PUNTOS ALARGADOS SEGMENTADOS ESTILO TIMELINE DE iOS */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-30 flex gap-2.5 bg-black/20 px-3 py-1.5 rounded-full border border-white/5 backdrop-blur-md shadow-sm">
          {images.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`h-1.5 rounded-full transition-all duration-500 ${
                index === currentIndex 
                  ? 'w-7 bg-white shadow-sm' 
                  : 'w-2 bg-white/40 hover:bg-white/60'
              }`}
              aria-label={`Ir a diseño o acabado metálico ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
};