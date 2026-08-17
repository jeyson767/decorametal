'use client';

import React, { Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { ProductGrid } from '@/components/catalog/ProductGrid';

function CatalogContent() {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get('categoria') || 'todos';

  return <ProductGrid initialCategory={initialCategory} />;
}

export default function ProductosPage() {
  return (
    <div className="w-full bg-neutral-50 dark:bg-slate-950 transition-colors duration-500 min-h-screen pt-24 sm:pt-28 pb-32">
      {/* Interactive Digital Catalog Grid with Direct Filters & Search */}
      <Suspense fallback={<div className="text-center py-20 font-bold text-neutral-400">Cargando catálogo digital...</div>}>
        <CatalogContent />
      </Suspense>
    </div>
  );
}