'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { useLanguage } from '@/app/context/LanguageContext';

interface ImageSliderProps {
  images: string[];
  height?: string;
  objectFit?: 'contain' | 'cover';
  showOverlay?: boolean;
  className?: string;
  rounded?: string;
}

export const ImageSlider: React.FC<ImageSliderProps> = ({
  images,
  height = "h-full",
  objectFit = "cover",
  showOverlay = true,
  className = "",
  rounded = "rounded-none",
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const { t } = useLanguage();

  useEffect(() => {
    if (images.length <= 1) return;
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, 6500); // Transición suave cada 6.5 segundos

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

  const seoKeywords = [
    "Paneles decorativos metálicos de alta gama y corte láser arquitectónico",
    "Cuadros de metal de diseño exclusivo y estructuras personalizadas",
    "Soluciones de decoración industrial premium para interiores y exteriores",
    "Acabados metalúrgicos y revestimientos arquitectónicos con estándar de exportación"
  ];

  return (
    <div className={`w-full ${height} relative left-0 top-0 z-10 select-none ${className}`}>
      <div className={`relative w-full h-full overflow-hidden bg-slate-950 ${rounded}`}>
        
        {/* CAROUSEL IMAGES COMPONENT */}
        <div className="relative w-full h-full" role="region" aria-label="Carrusel de imágenes de proyectos">
          {images.map((image, index) => (
            <div
              key={index}
              className={`absolute inset-0 transition-all duration-700 ease-in-out ${
                index === currentIndex 
                  ? 'opacity-100 scale-100 z-10' 
                  : 'opacity-0 scale-98 pointer-events-none z-0'
              }`}
            >
              {objectFit === 'contain' ? (
                <>
                  {/* Fondo ambiental difuminado con degradado suave */}
                  <div className="absolute inset-0 overflow-hidden pointer-events-none">
                    <Image
                      src={image}
                      alt="Ambiente de fondo"
                      fill
                      className="object-cover blur-2xl opacity-35 scale-110"
                      aria-hidden="true"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-slate-950/60" />
                  </div>

                  {/* Imagen principal 100% en tamaño completo sin cortes */}
                  <div className="relative w-full h-full flex items-center justify-center p-3 sm:p-6 lg:p-8">
                    <Image
                      src={image}
                      alt={`DecoraMetal - ${seoKeywords[index] || 'Diseño exclusivo en metal'} - Proyecto ${index + 1}`}
                      fill
                      className="object-contain object-center drop-shadow-[0_20px_50px_rgba(0,0,0,0.8)]"
                      priority={index === 0}
                      loading={index === 0 ? undefined : "lazy"}
                      sizes="(max-width: 1024px) 100vw, 800px"
                    />
                  </div>
                </>
              ) : (
                <Image
                  src={image}
                  alt={`DecoraMetal - ${seoKeywords[index] || 'Diseño exclusivo en metal'} - Proyecto ${index + 1}`}
                  fill
                  className="object-cover object-center"
                  priority={index === 0}
                  loading={index === 0 ? undefined : "lazy"}
                  sizes="100vw"
                />
              )}

              {/* Degradado perimetral refinado estilo cine / galería */}
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,rgba(2,6,23,0.6)_100%)] pointer-events-none" />

              {showOverlay && objectFit === 'cover' && (
                <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/30 pointer-events-none" />
              )}
            </div>
          ))}
        </div>

        {/* BOTONES DE NAVEGACIÓN */}
        {images.length > 1 && (
          <>
            <button
              onClick={goToPrevious}
              className="absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 z-30 bg-black/50 hover:bg-black/80 text-white backdrop-blur-xl w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center rounded-full transition-all duration-300 border border-white/20 shadow-xl active:scale-90"
              aria-label="Diapositiva anterior"
            >
              <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            
            <button
              onClick={goToNext}
              className="absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 z-30 bg-black/50 hover:bg-black/80 text-white backdrop-blur-xl w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center rounded-full transition-all duration-300 border border-white/20 shadow-xl active:scale-90"
              aria-label="Siguiente diapositiva"
            >
              <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </>
        )}

        {/* INDICADORES DE PUNTOS SEGMENTADOS */}
        {images.length > 1 && (
          <div className="absolute bottom-5 left-1/2 -translate-x-1/2 z-30 flex gap-2 bg-black/50 px-3 py-1.5 rounded-full border border-white/10 backdrop-blur-md shadow-md">
            {images.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`h-1.5 rounded-full transition-all duration-500 ${
                  index === currentIndex 
                    ? 'w-7 bg-white shadow-sm' 
                    : 'w-2 bg-white/40 hover:bg-white/70'
                }`}
                aria-label={`Ir a diseño o acabado metálico ${index + 1}`}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};