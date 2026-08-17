'use client';

import React from 'react';
import Image from 'next/image';
import { ProductDesign } from '@/lib/types/product';
import { useLanguage, WHATSAPP_NUMBERS } from '@/app/context/LanguageContext';

interface FavoritesDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  favorites: ProductDesign[];
  onRemoveFavorite: (code: string) => void;
  onClearAll: () => void;
  onSelectProduct: (product: ProductDesign) => void;
}

export const FavoritesDrawer: React.FC<FavoritesDrawerProps> = ({
  isOpen,
  onClose,
  favorites,
  onRemoveFavorite,
  onClearAll,
  onSelectProduct,
}) => {
  const { language, t } = useLanguage();

  if (!isOpen) return null;

  const generateMultiQuoteWhatsApp = () => {
    const country = language === 'pt' ? 'brasil' : 'peru';
    const phoneNumber = WHATSAPP_NUMBERS[country];

    const codesList = favorites
      .map((p) => `• ${p.code} (${p.name[language] || p.name.es})`)
      .join('\n');

    const message = language === 'pt'
      ? `Olá DecoraMetal! Gostaria de solicitar um orçamento para os seguintes designs selecionados no catálogo web:\n\n${codesList}\n\nGostaria de saber opções de medidas, acabamentos, prazos e valores para este lote. Muito obrigado!`
      : `¡Hola DecoraMetal! Quisiera solicitar una cotización para los siguientes diseños seleccionados en el catálogo web:\n\n${codesList}\n\nQuisiera conocer opciones de medidas, acabados, tiempos de entrega y precios para este lote. ¡Muchas gracias!`;

    return `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-sm animate-in fade-in duration-200"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="favorites-title"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md bg-white dark:bg-slate-900 h-full shadow-[0_0_60px_rgba(0,0,0,0.4)] flex flex-col justify-between overflow-hidden animate-in slide-in-from-right duration-300 border-l border-neutral-200 dark:border-white/10"
      >
        {/* Drawer Header */}
        <div className="p-6 border-b border-neutral-200 dark:border-white/10 flex items-center justify-between bg-neutral-50 dark:bg-slate-950">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-rose-500/10 text-rose-500 flex items-center justify-center">
              <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
              </svg>
            </div>
            <div>
              <h3 id="favorites-title" className="text-lg font-black text-neutral-900 dark:text-white tracking-tight">
                {t('catalog.myFavorites')}
              </h3>
              <p className="text-xs text-neutral-500 font-bold">
                {favorites.length} {t('catalog.selectedCount')}
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-neutral-200/70 dark:bg-white/10 text-neutral-600 dark:text-neutral-300 hover:bg-slate-950 hover:text-white dark:hover:bg-white dark:hover:text-slate-950 flex items-center justify-center transition-colors"
            aria-label="Cerrar favoritos"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Drawer Body: List of selected designs */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {favorites.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center p-6 space-y-4">
              <div className="w-16 h-16 rounded-full bg-neutral-100 dark:bg-white/5 text-neutral-400 flex items-center justify-center">
                <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
                </svg>
              </div>
              <p className="text-sm font-semibold text-neutral-500 leading-relaxed max-w-xs">
                {t('catalog.emptyFavorites')}
              </p>
            </div>
          ) : (
            favorites.map((product) => (
              <div
                key={product.code}
                className="group relative p-3 rounded-2xl bg-neutral-50 dark:bg-slate-950/60 border border-neutral-200 dark:border-white/10 flex items-center gap-4 hover:border-neutral-400 dark:hover:border-white/30 transition-all"
              >
                {/* Thumbnail Preview */}
                <div
                  onClick={() => {
                    onSelectProduct(product);
                    onClose();
                  }}
                  className="cursor-pointer relative w-16 h-16 rounded-xl bg-neutral-200/70 dark:bg-slate-900 flex items-center justify-center overflow-hidden flex-shrink-0"
                >
                  <Image
                    src={product.image || '/images/1000055060.png'}
                    alt={product.code}
                    width={64}
                    height={64}
                    className="w-full h-full object-contain p-1"
                  />
                </div>

                {/* Details */}
                <div
                  onClick={() => {
                    onSelectProduct(product);
                    onClose();
                  }}
                  className="cursor-pointer flex-1 min-w-0"
                >
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-black tracking-wider uppercase bg-slate-950 dark:bg-white text-white dark:text-slate-950 px-2 py-0.5 rounded-md">
                      {product.code}
                    </span>
                    <span className="text-[11px] font-bold text-neutral-400 uppercase truncate">
                      {t(`catalog.${product.category}`)}
                    </span>
                  </div>
                  <h4 className="text-sm font-extrabold text-neutral-900 dark:text-white truncate mt-1">
                    {product.name[language] || product.name.es}
                  </h4>
                </div>

                {/* Delete button */}
                <button
                  onClick={() => onRemoveFavorite(product.code)}
                  className="p-2 text-neutral-400 hover:text-rose-500 transition-colors"
                  title={t('catalog.removeFromFavorites')}
                  aria-label={`Eliminar ${product.code} de favoritos`}
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                </button>
              </div>
            ))
          )}
        </div>

        {/* Drawer Footer: Consolidated Quote Action */}
        {favorites.length > 0 && (
          <div className="p-6 border-t border-neutral-200 dark:border-white/10 bg-neutral-50 dark:bg-slate-950 space-y-3">
            <a
              href={generateMultiQuoteWhatsApp()}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-4 px-6 rounded-2xl bg-emerald-500 hover:bg-emerald-600 active:scale-95 text-white font-black text-xs sm:text-sm uppercase tracking-wider shadow-[0_8px_24px_rgba(16,185,129,0.35)] flex items-center justify-center gap-3 transition-all duration-200 text-center"
            >
              <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.713-1.455L0 24zm6.59-4.846c1.66.986 3.292 1.493 4.793 1.495 5.482 0 9.943-4.44 9.947-9.925.002-2.657-1.023-5.152-2.887-7.016C16.58 1.848 14.09 .82 11.439.817c-5.484 0-9.946 4.44-9.95 9.927-.001 1.761.488 3.42 1.417 4.908L1.82 21.086l5.772-1.51l.055-.022z" />
              </svg>
              <span>{t('catalog.quoteFavorites')}</span>
            </a>

            <button
              onClick={onClearAll}
              className="w-full text-center text-xs font-bold text-neutral-400 hover:text-rose-500 transition-colors py-1"
            >
              {t('catalog.clearAllFavorites')}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
