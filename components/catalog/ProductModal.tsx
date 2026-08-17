'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ProductDesign } from '@/lib/types/product';
import { PRODUCT_COLORS, STANDARD_SIZES } from '@/lib/data/products';
import { useLanguage, WHATSAPP_NUMBERS } from '@/app/context/LanguageContext';

interface ProductModalProps {
  product: ProductDesign | null;
  onClose: () => void;
  onPrev?: () => void;
  onNext?: () => void;
  isFavorite: boolean;
  onToggleFavorite: (code: string) => void;
}

export const ProductModal: React.FC<ProductModalProps> = ({
  product,
  onClose,
  onPrev,
  onNext,
  isFavorite,
  onToggleFavorite,
}) => {
  const { language, t } = useLanguage();

  const [selectedSize, setSelectedSize] = useState<string>(STANDARD_SIZES[1]);
  const [selectedColor, setSelectedColor] = useState<string>(PRODUCT_COLORS[0].id);
  const [activePhotoIndex, setActivePhotoIndex] = useState<number>(0);

  // Reset states when product changes
  useEffect(() => {
    if (product) {
      const defaultSizes = product.sizes || STANDARD_SIZES;
      setSelectedSize(defaultSizes[1] || defaultSizes[0]);
      setSelectedColor(PRODUCT_COLORS[0].id);
      setActivePhotoIndex(0);
    }
  }, [product]);

  // Keyboard navigation & body scroll lock
  useEffect(() => {
    if (!product) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft' && onPrev) onPrev();
      if (e.key === 'ArrowRight' && onNext) onNext();
    };

    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [product, onClose, onPrev, onNext]);

  if (!product) return null;

  const title = product.name[language] || product.name.es;
  const description = product.description[language] || product.description.es;
  const material = product.material ? (product.material[language] || product.material.es) : t('catalog.materialValue');
  const cutting = product.cuttingMethod ? (product.cuttingMethod[language] || product.cuttingMethod.es) : t('catalog.cuttingValue');
  const applications = product.applications ? (product.applications[language] || product.applications.es) : [];
  const sizes = product.sizes || STANDARD_SIZES;

  const currentColorObj = PRODUCT_COLORS.find((c) => c.id === selectedColor) || PRODUCT_COLORS[0];
  const currentColorName = currentColorObj.name[language] || currentColorObj.name.es;

  // Combine product image and lifestyle images into gallery
  const galleryImages = product.lifestyleImages && product.lifestyleImages.length > 0
    ? product.lifestyleImages
    : (product.image ? [product.image] : ['/images/1000055060.png']);

  const currentImage = galleryImages[activePhotoIndex] || galleryImages[0];

  // WhatsApp Quote Link Generator
  const generateWhatsAppLink = () => {
    const country = language === 'pt' ? 'brasil' : 'peru';
    const phoneNumber = WHATSAPP_NUMBERS[country];

    const message = language === 'pt'
      ? `Olá DecoraMetal! Gostaria de cotizar o design ${product.code} (${title}).\n\n📐 Medida: ${selectedSize}\n🎨 Cor/Acabamento: ${currentColorName}\n🔩 Material: ${material}\n\nGostaria de saber o valor, prazo de fabricação e disponibilidade. Muito obrigado!`
      : `¡Hola DecoraMetal! Quisiera cotizar el diseño ${product.code} (${title}).\n\n📐 Medida: ${selectedSize}\n🎨 Color/Acabado: ${currentColorName}\n🔩 Material: ${material}\n\nQuisiera conocer el precio, tiempo de fabricación y disponibilidad. ¡Muchas gracias!`;

    return `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/80 backdrop-blur-md animate-in fade-in duration-200 overflow-y-auto"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-5xl bg-white dark:bg-slate-900 rounded-3xl border border-neutral-200 dark:border-white/10 shadow-[0_24px_80px_rgba(0,0,0,0.5)] overflow-hidden flex flex-col my-auto max-h-[92vh]"
      >
        {/* Top Header Bar */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-neutral-200/80 dark:border-white/10 bg-neutral-50/80 dark:bg-slate-950/80 backdrop-blur-md">
          <div className="flex items-center gap-3">
            <span className="px-3.5 py-1 rounded-full text-xs font-black tracking-wider uppercase bg-slate-950 dark:bg-white text-white dark:text-slate-950">
              {product.code}
            </span>
            <span className="text-xs font-bold uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
              {t(`catalog.${product.category}`)}
            </span>
          </div>

          <div className="flex items-center gap-2">
            {/* Direct URL button */}
            <Link
              href={`/productos/${product.code.toLowerCase()}`}
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold text-neutral-700 dark:text-neutral-300 hover:bg-neutral-200 dark:hover:bg-white/10 transition-colors"
              title="Abrir enlace permanente de este diseño"
            >
              <span>{t('catalog.directUrl')}</span>
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" />
              </svg>
            </Link>

            {/* Favorite toggle */}
            <button
              onClick={() => onToggleFavorite(product.code)}
              className={`w-9 h-9 rounded-full flex items-center justify-center transition-all ${
                isFavorite
                  ? 'bg-rose-500 text-white'
                  : 'bg-neutral-200/80 dark:bg-white/10 text-neutral-600 dark:text-neutral-300 hover:text-rose-500'
              }`}
              title={isFavorite ? t('catalog.removeFromFavorites') : t('catalog.addToFavorites')}
            >
              <svg className={`w-4 h-4 ${isFavorite ? 'fill-current' : 'fill-none'}`} viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
            </button>

            {/* Close modal */}
            <button
              onClick={onClose}
              className="w-9 h-9 rounded-full bg-neutral-200/80 dark:bg-white/10 text-neutral-600 dark:text-neutral-300 hover:bg-slate-900 hover:text-white dark:hover:bg-white dark:hover:text-slate-950 flex items-center justify-center transition-colors"
              aria-label="Cerrar modal"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>

        {/* Modal Body: Left Visual + Right Configurator */}
        <div className="flex-1 overflow-y-auto p-6 md:p-8 grid md:grid-cols-12 gap-8">
          {/* Left Column: Visual Showcase Real Photograph */}
          <div className="md:col-span-6 flex flex-col gap-4">
            {/* Uncropped Visual Canvas */}
            <div className="relative w-full aspect-[4/5] bg-gradient-to-b from-neutral-100 to-neutral-200/70 dark:from-slate-950 dark:to-slate-900 rounded-3xl border border-neutral-200 dark:border-white/10 flex items-center justify-center p-6 overflow-hidden shadow-inner">
              <Image
                src={currentImage}
                alt={`${title} - ${product.code}`}
                width={600}
                height={600}
                className="w-full h-full object-contain object-center drop-shadow-xl"
              />
            </div>

            {/* Photo thumbnails (if multiple real photos) */}
            {galleryImages.length > 1 && (
              <div className="flex items-center justify-center gap-3">
                {galleryImages.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActivePhotoIndex(idx)}
                    className={`relative w-16 h-16 rounded-xl overflow-hidden border-2 transition-all ${
                      activePhotoIndex === idx
                        ? 'border-emerald-500 scale-105 shadow-md'
                        : 'border-transparent opacity-70 hover:opacity-100'
                    }`}
                  >
                    <Image src={img} alt="Thumbnail" fill className="object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right Column: Specifications & Quote Configurator */}
          <div className="md:col-span-6 flex flex-col justify-between gap-6">
            <div className="space-y-6">
              <div>
                <h2 id="modal-title" className="text-2xl sm:text-3xl font-black text-neutral-900 dark:text-white tracking-tight">
                  {title}
                </h2>
                <p className="text-sm text-neutral-600 dark:text-neutral-300 font-medium leading-relaxed mt-2">
                  {description}
                </p>
              </div>

              {/* Size Selector */}
              <div className="space-y-3">
                <label className="text-xs font-black uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
                  {t('catalog.selectSize')}
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {sizes.map((size) => {
                    const isSelected = selectedSize === size;
                    return (
                      <button
                        key={size}
                        onClick={() => setSelectedSize(size)}
                        className={`p-3 rounded-2xl text-xs sm:text-sm font-extrabold transition-all border text-left ${
                          isSelected
                            ? 'bg-slate-950 dark:bg-white text-white dark:text-slate-950 border-slate-950 dark:border-white shadow-sm'
                            : 'bg-neutral-50 dark:bg-slate-800/60 text-neutral-700 dark:text-neutral-300 border-neutral-200 dark:border-white/10 hover:border-neutral-400'
                        }`}
                      >
                        {size}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Color & Finish Selector */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-black uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
                    {t('catalog.selectColor')}
                  </label>
                  <span className="text-xs font-bold text-neutral-800 dark:text-neutral-200">
                    {currentColorName}
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  {PRODUCT_COLORS.map((color) => {
                    const isSelected = selectedColor === color.id;
                    return (
                      <button
                        key={color.id}
                        onClick={() => setSelectedColor(color.id)}
                        className={`w-9 h-9 rounded-full border-2 transition-all flex items-center justify-center ${
                          isSelected
                            ? 'border-slate-950 dark:border-white scale-110 shadow-md ring-2 ring-emerald-500/50'
                            : 'border-white/40 opacity-80 hover:opacity-100 hover:scale-105'
                        }`}
                        style={{ backgroundColor: color.hex }}
                        title={color.name[language] || color.name.es}
                      />
                    );
                  })}
                </div>
              </div>

              {/* Technical Specifications Summary */}
              <div className="p-4 rounded-2xl bg-neutral-100/80 dark:bg-slate-950/60 border border-neutral-200 dark:border-white/[0.06] space-y-2 text-xs">
                <div className="flex justify-between py-1 border-b border-neutral-200 dark:border-white/[0.06]">
                  <span className="font-bold text-neutral-500 dark:text-neutral-400">{t('catalog.materialLabel')}:</span>
                  <span className="font-extrabold text-neutral-900 dark:text-white text-right">{material}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-neutral-200 dark:border-white/[0.06]">
                  <span className="font-bold text-neutral-500 dark:text-neutral-400">{t('catalog.thicknessLabel')}:</span>
                  <span className="font-extrabold text-neutral-900 dark:text-white">{product.thickness || '2.0 mm'}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-neutral-200 dark:border-white/[0.06]">
                  <span className="font-bold text-neutral-500 dark:text-neutral-400">{t('catalog.cuttingLabel')}:</span>
                  <span className="font-extrabold text-neutral-900 dark:text-white">{cutting}</span>
                </div>
                <div className="flex justify-between py-1">
                  <span className="font-bold text-neutral-500 dark:text-neutral-400">{t('catalog.weightLabel')}:</span>
                  <span className="font-extrabold text-neutral-900 dark:text-white">{product.weightApprox || '40–50 kg'}</span>
                </div>
              </div>
            </div>

            {/* CTA Button: Quote this Design on WhatsApp */}
            <div className="pt-2">
              <a
                href={generateWhatsAppLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-4.5 px-6 rounded-2xl bg-emerald-500 hover:bg-emerald-600 active:scale-95 text-white font-black text-sm uppercase tracking-wider shadow-[0_8px_30px_rgba(16,185,129,0.35)] flex items-center justify-center gap-3 transition-all duration-200 select-none"
              >
                <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24">
                  <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.713-1.455L0 24zm6.59-4.846c1.66.986 3.292 1.493 4.793 1.495 5.482 0 9.943-4.44 9.947-9.925.002-2.657-1.023-5.152-2.887-7.016C16.58 1.848 14.09 .82 11.439.817c-5.484 0-9.946 4.44-9.95 9.927-.001 1.761.488 3.42 1.417 4.908L1.82 21.086l5.772-1.51l.055-.022z" />
              </svg>
              <span>{t('catalog.quoteDesign')}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Navigation Footer */}
      <div className="flex items-center justify-between px-6 py-3 border-t border-neutral-200/80 dark:border-white/10 bg-neutral-50/80 dark:bg-slate-950/80 text-xs font-extrabold uppercase tracking-wider">
        {onPrev ? (
          <button
            onClick={onPrev}
            className="flex items-center gap-2 text-neutral-600 dark:text-neutral-400 hover:text-slate-950 dark:hover:text-white transition-colors"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
            </svg>
            <span>{t('catalog.prev')}</span>
          </button>
        ) : <div />}

        {onNext ? (
          <button
            onClick={onNext}
            className="flex items-center gap-2 text-neutral-600 dark:text-neutral-400 hover:text-slate-950 dark:hover:text-white transition-colors"
          >
            <span>{t('catalog.next')}</span>
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
            </svg>
          </button>
        ) : <div />}
      </div>
    </div>
  </div>
  );
};
