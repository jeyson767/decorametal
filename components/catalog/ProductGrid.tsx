'use client';

import React, { useState, useEffect, useMemo } from 'react';
import { ProductDesign } from '@/lib/types/product';
import { ALL_PRODUCTS, searchProducts } from '@/lib/data/products';
import { ProductCard } from './ProductCard';
import { CategoryFilter } from './CategoryFilter';
import { ProductModal } from './ProductModal';
import { FavoritesDrawer } from './FavoritesDrawer';
import { useLanguage } from '@/app/context/LanguageContext';

const INITIAL_PAGE_SIZE = 24;
const LOAD_MORE_STEP = 24;

export const ProductGrid: React.FC<{ initialCategory?: string }> = ({ initialCategory = 'todos' }) => {
  const { t } = useLanguage();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [selectedType, setSelectedType] = useState('todos');
  const [visibleCount, setVisibleCount] = useState(INITIAL_PAGE_SIZE);

  const [activeModalProduct, setActiveModalProduct] = useState<ProductDesign | null>(null);
  const [favoriteCodes, setFavoriteCodes] = useState<string[]>([]);
  const [isFavoritesOpen, setIsFavoritesOpen] = useState(false);

  // Load favorites from localStorage on mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem('decorametal_favs');
      if (saved) {
        setFavoriteCodes(JSON.parse(saved));
      }
    } catch (e) {
      console.error('Error loading favorites from localStorage', e);
    }
  }, []);

  // Save favorites to localStorage
  const handleToggleFavorite = (code: string) => {
    setFavoriteCodes((prev) => {
      let updated: string[];
      if (prev.includes(code)) {
        updated = prev.filter((c) => c !== code);
      } else {
        updated = [...prev, code];
      }
      try {
        localStorage.setItem('decorametal_favs', JSON.stringify(updated));
      } catch (e) {
        console.error('Error saving favorites', e);
      }
      return updated;
    });
  };

  const handleClearAllFavorites = () => {
    setFavoriteCodes([]);
    try {
      localStorage.removeItem('decorametal_favs');
    } catch (e) {
      console.error('Error clearing favorites', e);
    }
  };

  // Filter products based on search query, category, and type
  const filteredProducts = useMemo(() => {
    let pool = searchProducts(searchQuery, selectedCategory);
    if (selectedType !== 'todos') {
      pool = pool.filter((p) => p.type === selectedType);
    }
    return pool;
  }, [searchQuery, selectedCategory, selectedType]);

  // Reset visible count on filter change
  useEffect(() => {
    setVisibleCount(INITIAL_PAGE_SIZE);
  }, [searchQuery, selectedCategory, selectedType]);

  const visibleProducts = useMemo(() => {
    return filteredProducts.slice(0, visibleCount);
  }, [filteredProducts, visibleCount]);

  const favoriteProducts = useMemo(() => {
    return ALL_PRODUCTS.filter((p) => favoriteCodes.includes(p.code));
  }, [favoriteCodes]);

  // Modal navigation (prev/next within current filtered list)
  const currentModalIndex = useMemo(() => {
    if (!activeModalProduct) return -1;
    return filteredProducts.findIndex((p) => p.code === activeModalProduct.code);
  }, [activeModalProduct, filteredProducts]);

  const handlePrevProduct = () => {
    if (currentModalIndex > 0) {
      setActiveModalProduct(filteredProducts[currentModalIndex - 1]);
    }
  };

  const handleNextProduct = () => {
    if (currentModalIndex < filteredProducts.length - 1) {
      setActiveModalProduct(filteredProducts[currentModalIndex + 1]);
    }
  };

  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
      {/* 1. Interactive Filters & Instant Search */}
      <CategoryFilter
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        selectedCategory={selectedCategory}
        onSelectCategory={setSelectedCategory}
        selectedType={selectedType}
        onSelectType={setSelectedType}
        totalResults={filteredProducts.length}
      />

      {/* 2. Responsive Product Cards Grid (4 cols desktop, 2-3 cols tablet, 1-2 cols mobile) */}
      {visibleProducts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 sm:gap-8">
          {visibleProducts.map((product) => (
            <ProductCard
              key={product.code}
              product={product}
              onSelect={setActiveModalProduct}
              isFavorite={favoriteCodes.includes(product.code)}
              onToggleFavorite={handleToggleFavorite}
            />
          ))}
        </div>
      ) : (
        <div className="py-20 text-center space-y-4 bg-white dark:bg-slate-900/60 rounded-3xl border border-neutral-200 dark:border-white/10 p-8">
          <div className="w-16 h-16 rounded-full bg-neutral-100 dark:bg-white/5 text-neutral-400 flex items-center justify-center mx-auto">
            <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
            </svg>
          </div>
          <h3 className="text-xl font-extrabold text-neutral-900 dark:text-white">
            {t('catalog.noResults')}
          </h3>
          <button
            onClick={() => {
              setSearchQuery('');
              setSelectedCategory('todos');
              setSelectedType('todos');
            }}
            className="px-6 py-2.5 rounded-full text-xs font-black uppercase tracking-wider bg-slate-950 dark:bg-white text-white dark:text-slate-950 hover:bg-neutral-800 transition-colors shadow-md"
          >
            {t('catalog.clearFilters')}
          </button>
        </div>
      )}

      {/* 3. Load More / Pagination Button */}
      {visibleCount < filteredProducts.length && (
        <div className="pt-8 text-center">
          <button
            onClick={() => setVisibleCount((prev) => prev + LOAD_MORE_STEP)}
            className="px-10 py-4 rounded-full text-sm font-black uppercase tracking-wider bg-white dark:bg-slate-900 text-slate-950 dark:text-white border-2 border-neutral-200 dark:border-white/10 hover:border-slate-950 dark:hover:border-white shadow-lg transition-all duration-300 hover:scale-105 active:scale-95 select-none"
          >
            Cargar Más Diseños ({filteredProducts.length - visibleCount} restantes)
          </button>
        </div>
      )}

      {/* 4. Floating Saved Favorites Pill */}
      {favoriteCodes.length > 0 && (
        <div className="fixed bottom-24 left-6 z-40">
          <button
            onClick={() => setIsFavoritesOpen(true)}
            className="flex items-center gap-3 px-5 py-3 rounded-full bg-rose-500 hover:bg-rose-600 active:scale-95 text-white font-black text-xs uppercase tracking-wider shadow-[0_8px_30px_rgba(244,63,94,0.45)] border border-white/20 transition-all select-none animate-in slide-in-from-bottom duration-300"
            aria-label="Abrir panel de diseños favoritos guardados"
          >
            <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
            <span>{t('catalog.myFavorites')}</span>
            <span className="w-6 h-6 rounded-full bg-white text-rose-600 font-extrabold flex items-center justify-center text-xs">
              {favoriteCodes.length}
            </span>
          </button>
        </div>
      )}

      {/* 5. Detail & WhatsApp Configurator Modal */}
      <ProductModal
        product={activeModalProduct}
        onClose={() => setActiveModalProduct(null)}
        onPrev={currentModalIndex > 0 ? handlePrevProduct : undefined}
        onNext={currentModalIndex < filteredProducts.length - 1 ? handleNextProduct : undefined}
        isFavorite={activeModalProduct ? favoriteCodes.includes(activeModalProduct.code) : false}
        onToggleFavorite={handleToggleFavorite}
      />

      {/* 6. Multi-Item Favorites Quote Drawer */}
      <FavoritesDrawer
        isOpen={isFavoritesOpen}
        onClose={() => setIsFavoritesOpen(false)}
        favorites={favoriteProducts}
        onRemoveFavorite={handleToggleFavorite}
        onClearAll={handleClearAllFavorites}
        onSelectProduct={setActiveModalProduct}
      />
    </div>
  );
};
