'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useLanguage } from '@/app/context/LanguageContext';

export const Footer: React.FC = () => {
  const { t } = useLanguage();
  const currentYear = 2026;

  return (
    <footer className="relative bg-slate-950 text-white pt-16 pb-8 border-t border-white/[0.06] select-none transition-colors duration-500">
      {/* Bisel superior brillante interno estilo Apple */}
      <div className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      
      <div className="mx-auto px-6 md:px-8 max-w-7xl">
        {/* CONTENIDO PRINCIPAL EN ARQUITECTURA SEMÁNTICA */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-12 gap-8 md:gap-12 mb-12">
          
          {/* SECCIÓN DE MARCA: LOGO ULTRA-MAXIMIZADO CON ILUMINACIÓN RADIAL */}
          {/* Eliminamos los textos repetidos observados en image_69f074.png para un minimalismo absoluto */}
          <div className="md:col-span-4 space-y-6 overflow-visible flex flex-col items-center sm:items-start">
            <Link 
              href="/" 
              className="flex items-center justify-center min-w-[140px] min-h-[140px] md:min-w-[180px] md:min-h-[180px] group transition-transform duration-300 active:scale-95 z-30 overflow-visible relative"
              title="DecoraMetal - Inicio"
            >
              {/* REFLECTOR RADIAL LÍQUIDO: Crea un halo de luz blanca suave de fondo */}
              {/* Esto hace que las partes oscuras del logotipo no se pierdan con el azul intenso de la web */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-40 h-40 bg-white/[0.08] blur-3xl rounded-full pointer-events-none mix-blend-screen" />
              
              <Image 
                src="/logo.png" 
                alt="DecoraMetal - Logotipo oficial" 
                width={220} 
                height={220} 
                priority
                className="w-32 h-32 md:w-44 md:h-44 object-contain scale-125 md:scale-150 origin-center sm:origin-left transition-all duration-500 ease-in-out drop-shadow-[0_4px_24px_rgba(255,255,255,0.08)] group-hover:scale-[1.35] group-hover:md:scale-[1.60] overflow-visible z-40"
              />
            </Link>
            
            {/* Descripción comercial con tipografía grande y legible para adultos mayores */}
            <p className="text-base text-slate-300 leading-relaxed font-bold max-w-sm text-center sm:text-left pt-2">
              {t('footer.description')}
            </p>
          </div>

          {/* PRODUCTOS */}
          <div className="md:col-span-2 pt-4 sm:pt-0">
            <h4 className="text-xs font-bold tracking-widest uppercase text-neutral-400 mb-4">{t('footer.products')}</h4>
            <ul className="space-y-2.5">
              <li>
                <Link href="/productos" className="text-sm font-medium text-slate-300 hover:text-white transition-colors duration-200">
                  {t('nav.productos')}
                </Link>
              </li>
              <li>
                <Link href="/productos#paneles" className="text-sm font-medium text-slate-300 hover:text-white transition-colors duration-200">
                  {t('products.panels')}
                </Link>
              </li>
              <li>
                <Link href="/productos#cuadros" className="text-sm font-medium text-slate-300 hover:text-white transition-colors duration-200">
                  {t('products.frames')}
                </Link>
              </li>
              <li>
                <Link href="/productos#interiores" className="text-sm font-medium text-slate-300 hover:text-white transition-colors duration-200">
                  {t('products.interiorExterior')}
                </Link>
              </li>
            </ul>
          </div>

          {/* SERVICIOS */}
          <div className="md:col-span-2">
            <h4 className="text-xs font-bold tracking-widest uppercase text-neutral-400 mb-4">{t('footer.services')}</h4>
            <ul className="space-y-2.5">
              <li>
                <Link href="/servicios" className="text-sm font-medium text-slate-300 hover:text-white transition-colors duration-200">
                  {t('nav.servicios')}
                </Link>
              </li>
              <li>
                <Link href="/servicios#planos" className="text-sm font-medium text-slate-300 hover:text-white transition-colors duration-200">
                  {t('services.plans')}
                </Link>
              </li>
              <li>
                <Link href="/servicios#laser" className="text-sm font-medium text-slate-300 hover:text-white transition-colors duration-200">
                  {t('services.laserCut')}
                </Link>
              </li>
              <li>
                <Link href="/servicios#estructuras" className="text-sm font-medium text-slate-300 hover:text-white transition-colors duration-200">
                  {t('services.structures')}
                </Link>
              </li>
            </ul>
          </div>

          {/* LEGAL & CONTACTO */}
          <div className="md:col-span-4">
            <h4 className="text-xs font-bold tracking-widest uppercase text-neutral-400 mb-4">{t('footer.legal')}</h4>
            <ul className="space-y-2.5">
              <li>
                <Link href="/terminos-condiciones" className="text-sm font-medium text-slate-300 hover:text-white transition-colors duration-200">
                  {t('footer.terms')}
                </Link>
              </li>
              <li>
                <Link href="/privacidad" className="text-sm font-medium text-slate-300 hover:text-white transition-colors duration-200">
                  {t('footer.privacy')}
                </Link>
              </li>
              <li>
                <Link href="/contacto" className="text-sm font-medium text-slate-300 hover:text-white transition-colors duration-200">
                  {t('footer.contact')}
                </Link>
              </li>
              <li>
                <Link href="/privacidad#cookies" className="text-sm font-medium text-slate-300 hover:text-white transition-colors duration-200">
                  {t('footer.cookies')}
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* LÍNEA DIVISORA SUTIL DE CRISTAL */}
        <div className="border-t border-white/[0.06] my-8"></div>

        {/* SECCIÓN INFERIOR COMPACTA */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
          
          {/* COPYRIGHT */}
          <div className="text-xs md:text-sm font-medium text-neutral-500 text-center md:text-left">
            <p>&copy; {currentYear} DecoraMetal. {t('footer.allRights')}</p>
          </div>

          {/* COBERTURA GEOGRÁFICA INTERNACIONAL */}
          <div className="text-xs md:text-sm font-semibold tracking-wide text-center text-neutral-400">
            <p className="inline-flex items-center gap-2">
              <span>🇧🇷 Brasil</span>
              <span className="text-white/20">|</span>
              <span>🇵🇪 Perú</span>
            </p>
          </div>
          {/* DESARROLLADO POR */}
          <div className="text-xs md:text-sm font-medium text-neutral-500 text-center md:text-right">
            <p>
              {t('Hecho por:')} <a href="https://www.linkedin.com/in/jeyson-coronado-alcantara-b821b227b" target="_blank" rel="noopener noreferrer" className="text-slate-300 hover:text-white transition-colors duration-200">
                Jeyson Coronado
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};