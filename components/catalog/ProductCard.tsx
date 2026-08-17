'use client';

import React from 'react';
import Image from 'next/image';
import { ProductDesign } from '@/lib/types/product';
import { useLanguage } from '@/app/context/LanguageContext';

interface ProductCardProps {
  product: ProductDesign;
  onSelect: (product: ProductDesign) => void;
  isFavorite: boolean;
  onToggleFavorite: (code: string) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onSelect,
  isFavorite,
  onToggleFavorite,
}) => {
  const { language, t } = useLanguage();
  const title = product.name[language] || product.name.es;
  const isCuadro = product.type === 'cuadro';

  return (
    <article className="group relative bg-white dark:bg-slate-900/80 rounded-3xl border border-neutral-200/80 dark:border-white/[0.08] shadow-[0_4px_20px_rgba(0,0,0,0.03)] dark:shadow-[0_4px_24px_rgba(0,0,0,0.2)] hover:shadow-[0_16px_36px_rgba(0,0,0,0.08)] dark:hover:shadow-[0_16px_40px_rgba(0,0,0,0.35)] transition-all duration-300 hover:-translate-y-1.5 flex flex-col justify-between overflow-hidden">
      {/* Top Bar: Code Badge + Favorite Heart Button */}
      <div className="absolute top-4 left-4 right-4 z-20 flex items-center justify-between pointer-events-none">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-black tracking-wider uppercase bg-slate-950/90 dark:bg-white text-white dark:text-slate-950 shadow-md backdrop-blur-md">
          {product.code}
        </span>

        <button
          onClick={(e) => {
            e.stopPropagation();
            onToggleFavorite(product.code);
          }}
          className={`pointer-events-auto w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 active:scale-90 backdrop-blur-md shadow-md ${
            isFavorite
              ? 'bg-rose-500 text-white shadow-rose-500/30'
              : 'bg-white/80 dark:bg-slate-900/80 text-neutral-600 dark:text-neutral-300 hover:text-rose-500 hover:bg-white'
          }`}
          title={isFavorite ? t('catalog.removeFromFavorites') : t('catalog.addToFavorites')}
          aria-label={`${isFavorite ? 'Quitar' : 'Guardar'} ${product.code} en favoritos`}
        >
          <svg
            className={`w-5 h-5 transition-transform ${isFavorite ? 'scale-110 fill-current' : 'fill-none'}`}
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2.2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
            />
          </svg>
        </button>
      </div>

      {/* Visual Design Container: REAL PHOTOGRAPH NEVER CROPPED (object-fit: contain) */}
      <div
        onClick={() => onSelect(product)}
        className="cursor-pointer relative w-full aspect-[4/5] bg-gradient-to-b from-neutral-100/90 to-neutral-200/50 dark:from-slate-950/70 dark:to-slate-900/90 flex items-center justify-center p-5 sm:p-6 overflow-hidden group-hover:bg-neutral-100 transition-colors"
      >
        <Image
          src={product.image || '/images/1000055060.png'}
          alt={`${title} - ${product.code}`}
          width={450}
          height={450}
          className="w-full h-full object-contain object-center drop-shadow-md transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />

        {/* Real photo indicator */}
        <div className="absolute bottom-3 left-3 z-10">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-bold bg-emerald-500/90 text-white shadow-sm backdrop-blur-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
            Proyecto Real
          </span>
        </div>
      </div>

      {/* Product Information */}
      <div className="p-5 sm:p-6 flex flex-col justify-between flex-grow gap-4">
        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-xs font-bold text-neutral-500 dark:text-neutral-400 uppercase tracking-wider">
            <span>{t(`catalog.${product.category}`)}</span>
            <span className="text-[11px] lowercase tracking-normal bg-neutral-200/60 dark:bg-white/10 px-2 py-0.5 rounded-full">
              {isCuadro ? t('catalog.typeCuadros') : t('catalog.typePanels')}
            </span>
          </div>

          <h3
            onClick={() => onSelect(product)}
            className="cursor-pointer text-lg sm:text-xl font-black text-neutral-900 dark:text-white tracking-tight group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors line-clamp-1"
          >
            {title}
          </h3>

          <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-300 line-clamp-2 leading-relaxed font-medium">
            {product.description[language] || product.description.es}
          </p>
        </div>

        {/* Action Buttons */}
        <div className="pt-2 flex items-center gap-2">
          <button
            onClick={() => onSelect(product)}
            className="flex-1 inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-xs sm:text-sm font-extrabold uppercase tracking-wider bg-slate-900 hover:bg-black dark:bg-white dark:hover:bg-neutral-100 text-white dark:text-slate-950 shadow-sm transition-all duration-200 active:scale-95 select-none"
            aria-label={`Ver detalles y cotizar diseño ${product.code}`}
          >
            <span>{t('catalog.viewDesign')}</span>
            <svg className="w-4 h-4 text-emerald-400 dark:text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
            </svg>
          </button>
        </div>
      </div>
    </article>
  );
};
