'use client';

import React from 'react';
import { ProductCategory, ProductType } from '@/lib/types/product';
import { useLanguage } from '@/app/context/LanguageContext';

interface CategoryFilterProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  selectedCategory: string;
  onSelectCategory: (cat: string) => void;
  selectedType: string;
  onSelectType: (type: string) => void;
  totalResults: number;
}

const CATEGORIES: { id: string; key: string }[] = [
  { id: 'todos', key: 'catalog.allCategories' },
  { id: 'geometricos', key: 'catalog.geometricos' },
  { id: 'modernos', key: 'catalog.modernos' },
  { id: 'organicos', key: 'catalog.organicos' },
  { id: 'abstractos', key: 'catalog.abstractos' },
  { id: 'cuadros', key: 'catalog.cuadros' },
];

export const CategoryFilter: React.FC<CategoryFilterProps> = ({
  searchQuery,
  onSearchChange,
  selectedCategory,
  onSelectCategory,
  selectedType,
  onSelectType,
  totalResults,
}) => {
  const { t } = useLanguage();

  return (
    <div className="w-full space-y-6 select-none">
      {/* 1. Instant Code & Keyword Search Bar */}
      <div className="relative max-w-3xl mx-auto">
        <div className="relative flex items-center">
          <div className="absolute left-5 text-neutral-400 dark:text-neutral-500 pointer-events-none">
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
            </svg>
          </div>

          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder={t('catalog.searchPlaceholder')}
            className="w-full pl-14 pr-12 py-4.5 rounded-full text-base sm:text-lg font-semibold bg-white dark:bg-slate-900 border-2 border-neutral-200 dark:border-white/10 text-neutral-900 dark:text-white placeholder:text-neutral-400 dark:placeholder:text-neutral-500 shadow-[0_8px_30px_rgba(0,0,0,0.04)] dark:shadow-[0_8px_30px_rgba(0,0,0,0.3)] focus:border-slate-900 dark:focus:border-white focus:outline-none transition-all duration-300"
            aria-label="Buscar diseños por código o descripción"
          />

          {searchQuery && (
            <button
              onClick={() => onSearchChange('')}
              className="absolute right-4 p-2 text-neutral-400 hover:text-neutral-700 dark:hover:text-white transition-colors"
              title="Borrar búsqueda"
              aria-label="Limpiar búsqueda"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          )}
        </div>
      </div>

      {/* 2. Category Filter Pills */}
      <div className="flex items-center justify-center flex-wrap gap-2 sm:gap-3 pt-2">
        {CATEGORIES.map((cat) => {
          const isActive = selectedCategory === cat.id;
          return (
            <button
              key={cat.id}
              onClick={() => onSelectCategory(cat.id)}
              className={`px-5 sm:px-6 py-2.5 sm:py-3 rounded-full text-xs sm:text-sm font-extrabold uppercase tracking-wider transition-all duration-200 active:scale-95 border ${
                isActive
                  ? 'bg-slate-950 dark:bg-white text-white dark:text-slate-950 border-slate-950 dark:border-white shadow-md'
                  : 'bg-white dark:bg-slate-900/80 text-neutral-700 dark:text-neutral-300 border-neutral-200/80 dark:border-white/10 hover:bg-neutral-100 dark:hover:bg-white/10'
              }`}
            >
              {t(cat.key)}
            </button>
          );
        })}
      </div>

      {/* 3. Secondary Type Filter & Results Counter */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2 border-t border-neutral-200/60 dark:border-white/[0.06] text-xs sm:text-sm">
        {/* Type toggle */}
        <div className="flex items-center gap-1.5 p-1 rounded-full bg-neutral-200/60 dark:bg-white/[0.06] border border-neutral-300/40 dark:border-white/[0.06]">
          {[
            { id: 'todos', label: t('catalog.typeAll') },
            { id: 'panel', label: t('catalog.typePanels') },
            { id: 'cuadro', label: t('catalog.typeCuadros') },
          ].map((type) => {
            const isTypeActive = selectedType === type.id;
            return (
              <button
                key={type.id}
                onClick={() => onSelectType(type.id)}
                className={`px-4 py-1.5 rounded-full font-bold uppercase tracking-wider text-xs transition-all ${
                  isTypeActive
                    ? 'bg-white dark:bg-slate-900 text-slate-950 dark:text-white shadow-sm'
                    : 'text-neutral-600 dark:text-neutral-400 hover:text-slate-950 dark:hover:text-white'
                }`}
              >
                {type.label}
              </button>
            );
          })}
        </div>

        {/* Counter */}
        <div className="text-neutral-600 dark:text-neutral-400 font-bold">
          <span className="text-slate-950 dark:text-white font-extrabold text-base">{totalResults}</span>{' '}
          <span>{t('catalog.resultsCount')}</span>
        </div>
      </div>
    </div>
  );
};
