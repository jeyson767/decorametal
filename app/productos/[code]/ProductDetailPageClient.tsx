'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ProductDesign } from '@/lib/types/product';
import { PRODUCT_COLORS, STANDARD_SIZES } from '@/lib/data/products';
import { useLanguage, WHATSAPP_NUMBERS } from '@/app/context/LanguageContext';

interface Props {
  product: ProductDesign;
  prevProductCode?: string;
  nextProductCode?: string;
}

export const ProductDetailPageClient: React.FC<Props> = ({
  product,
  prevProductCode,
  nextProductCode,
}) => {
  const { language, t } = useLanguage();

  const defaultSizes = product.sizes || STANDARD_SIZES;
  const [selectedSize, setSelectedSize] = useState<string>(defaultSizes[1] || defaultSizes[0]);
  const [selectedColor, setSelectedColor] = useState<string>(PRODUCT_COLORS[0].id);
  const [activePhotoIndex, setActivePhotoIndex] = useState<number>(0);
  const [isFavorite, setIsFavorite] = useState(false);

  // Sync favorites with localStorage
  useEffect(() => {
    try {
      const saved = localStorage.getItem('decorametal_favs');
      if (saved) {
        const codes: string[] = JSON.parse(saved);
        setIsFavorite(codes.includes(product.code));
      }
    } catch (e) {
      console.error(e);
    }
  }, [product.code]);

  const toggleFavorite = () => {
    try {
      const saved = localStorage.getItem('decorametal_favs');
      let codes: string[] = saved ? JSON.parse(saved) : [];
      if (codes.includes(product.code)) {
        codes = codes.filter((c) => c !== product.code);
        setIsFavorite(false);
      } else {
        codes.push(product.code);
        setIsFavorite(true);
      }
      localStorage.setItem('decorametal_favs', JSON.stringify(codes));
    } catch (e) {
      console.error(e);
    }
  };

  const title = product.name[language] || product.name.es;
  const description = product.description[language] || product.description.es;
  const material = product.material ? (product.material[language] || product.material.es) : t('catalog.materialValue');
  const cutting = product.cuttingMethod ? (product.cuttingMethod[language] || product.cuttingMethod.es) : t('catalog.cuttingValue');
  const applications = product.applications ? (product.applications[language] || product.applications.es) : [];
  const finishes = product.finishes ? (product.finishes[language] || product.finishes.es) : [];

  const currentColorObj = PRODUCT_COLORS.find((c) => c.id === selectedColor) || PRODUCT_COLORS[0];
  const currentColorName = currentColorObj.name[language] || currentColorObj.name.es;

  // Real photos gallery
  const galleryImages = product.lifestyleImages && product.lifestyleImages.length > 0
    ? product.lifestyleImages
    : (product.image ? [product.image] : ['/images/1000055060.png']);

  const currentImage = galleryImages[activePhotoIndex] || galleryImages[0];

  // WhatsApp Quote Link
  const generateWhatsAppLink = () => {
    const country = language === 'pt' ? 'brasil' : 'peru';
    const phoneNumber = WHATSAPP_NUMBERS[country];

    const message = language === 'pt'
      ? `Olá DecoraMetal! Gostaria de cotizar o design ${product.code} (${title}).\n\n📐 Medida: ${selectedSize}\n🎨 Cor/Acabamento: ${currentColorName}\n🔩 Material: ${material}\n🔗 Link do Produto: https://decorametal.shop/productos/${product.code.toLowerCase()}\n\nGostaria de saber o valor, prazo de fabricação e disponibilidade. Muito obrigado!`
      : `¡Hola DecoraMetal! Quisiera cotizar el diseño ${product.code} (${title}).\n\n📐 Medida: ${selectedSize}\n🎨 Color/Acabado: ${currentColorName}\n🔩 Material: ${material}\n🔗 Enlace del Producto: https://decorametal.shop/productos/${product.code.toLowerCase()}\n\nQuisiera conocer el precio, tiempo de fabricación y disponibilidad. ¡Muchas gracias!`;

    return `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
  };

  return (
    <div className="w-full bg-neutral-50 dark:bg-slate-950 transition-colors duration-500 min-h-screen pt-28 pb-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Navigation Breadcrumb & Back button */}
        <div className="flex items-center justify-between text-xs sm:text-sm font-extrabold uppercase tracking-wider text-neutral-500 dark:text-neutral-400 border-b border-neutral-200/80 dark:border-white/[0.08] pb-6">
          <div className="flex items-center gap-2">
            <Link href="/productos" className="hover:text-slate-950 dark:hover:text-white flex items-center gap-1">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
              </svg>
              <span>{t('nav.productos')}</span>
            </Link>
            <span>/</span>
            <span className="text-slate-950 dark:text-white font-black">{product.code}</span>
          </div>

          <div className="flex items-center gap-3">
            {prevProductCode && (
              <Link
                href={`/productos/${prevProductCode.toLowerCase()}`}
                className="px-3 py-1.5 rounded-full bg-white dark:bg-slate-900 border border-neutral-200 dark:border-white/10 hover:border-slate-950 dark:hover:border-white transition-all flex items-center gap-1.5 shadow-sm"
              >
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
                </svg>
                <span>{prevProductCode}</span>
              </Link>
            )}
            {nextProductCode && (
              <Link
                href={`/productos/${nextProductCode.toLowerCase()}`}
                className="px-3 py-1.5 rounded-full bg-white dark:bg-slate-900 border border-neutral-200 dark:border-white/10 hover:border-slate-950 dark:hover:border-white transition-all flex items-center gap-1.5 shadow-sm"
              >
                <span>{nextProductCode}</span>
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
                </svg>
              </Link>
            )}
          </div>
        </div>

        {/* Main Product Showcase Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Visual Canvas & Gallery */}
          <div className="lg:col-span-6 space-y-6">
            {/* Main Uncropped Canvas Container */}
            <div className="relative w-full aspect-[4/5] bg-gradient-to-b from-neutral-100 to-neutral-200/70 dark:from-slate-950 dark:to-slate-900 rounded-3xl border border-neutral-200/80 dark:border-white/10 flex items-center justify-center p-8 overflow-hidden shadow-[0_16px_50px_rgba(0,0,0,0.06)] dark:shadow-[0_16px_50px_rgba(0,0,0,0.3)]">
              {/* Architectural grid background */}
              <div className="absolute inset-0 bg-[linear-gradient(to_right,#0000000a_1px,transparent_1px),linear-gradient(to_bottom,#0000000a_1px,transparent_1px)] dark:bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />

              {/* Floating Favorite Button */}
              <div className="absolute top-6 right-6 z-20">
                <button
                  onClick={toggleFavorite}
                  className={`w-12 h-12 rounded-full flex items-center justify-center transition-all shadow-md active:scale-90 backdrop-blur-md ${
                    isFavorite
                      ? 'bg-rose-500 text-white shadow-rose-500/30'
                      : 'bg-white/80 dark:bg-slate-900/80 text-neutral-600 dark:text-neutral-300 hover:text-rose-500'
                  }`}
                  title={isFavorite ? t('catalog.removeFromFavorites') : t('catalog.addToFavorites')}
                >
                  <svg className={`w-6 h-6 ${isFavorite ? 'fill-current' : 'fill-none'}`} viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                  </svg>
                </button>
              </div>

              <Image
                src={currentImage}
                alt={`${title} - ${product.code}`}
                width={800}
                height={800}
                priority
                className="w-full h-full object-contain object-center drop-shadow-2xl"
              />
            </div>

            {/* Photo Carousel Thumbnails */}
            {galleryImages.length > 1 && (
              <div className="flex items-center gap-3 overflow-x-auto pb-2">
                {galleryImages.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActivePhotoIndex(idx)}
                    className={`relative w-20 h-20 rounded-2xl overflow-hidden border-2 transition-all flex-shrink-0 ${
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

          {/* Right Column: Information, Configurator & Quote Generator */}
          <div className="lg:col-span-6 space-y-8">
            {/* Header info */}
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <span className="px-4 py-1.5 rounded-full text-sm font-black tracking-wider uppercase bg-slate-950 dark:bg-white text-white dark:text-slate-950 shadow-sm">
                  {product.code}
                </span>
                <span className="text-xs font-black uppercase tracking-widest text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 px-3 py-1 rounded-full">
                  {t(`catalog.${product.category}`)}
                </span>
              </div>

              <h1 className="text-3xl sm:text-5xl font-black text-neutral-900 dark:text-white tracking-tight leading-tight">
                {title}
              </h1>

              <p className="text-base sm:text-lg text-neutral-600 dark:text-neutral-300 font-medium leading-relaxed">
                {description}
              </p>
            </div>

            {/* Size Selector */}
            <div className="space-y-3 pt-2">
              <label className="text-xs font-black uppercase tracking-widest text-neutral-500 dark:text-neutral-400">
                {t('catalog.selectSize')}
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {defaultSizes.map((size) => {
                  const isSelected = selectedSize === size;
                  return (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`p-4 rounded-2xl text-xs sm:text-sm font-black transition-all border text-left flex items-center justify-between ${
                        isSelected
                          ? 'bg-slate-950 dark:bg-white text-white dark:text-slate-950 border-slate-950 dark:border-white shadow-md'
                          : 'bg-white dark:bg-slate-900/80 text-neutral-700 dark:text-neutral-300 border-neutral-200 dark:border-white/10 hover:border-neutral-400'
                      }`}
                    >
                      <span>{size}</span>
                      {isSelected && <span className="text-emerald-500 dark:text-emerald-600 font-extrabold text-sm">✓</span>}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Color & Finish Selector */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <label className="text-xs font-black uppercase tracking-widest text-neutral-500 dark:text-neutral-400">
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
                      className={`w-11 h-11 rounded-full border-2 transition-all flex items-center justify-center ${
                        isSelected
                          ? 'border-slate-950 dark:border-white scale-110 shadow-lg ring-2 ring-emerald-500/50'
                          : 'border-white/40 opacity-80 hover:opacity-100 hover:scale-105'
                      }`}
                      style={{ backgroundColor: color.hex }}
                      title={color.name[language] || color.name.es}
                    />
                  );
                })}
              </div>
            </div>

            {/* Primary Action Button: WhatsApp Quote */}
            <div className="pt-4">
              <a
                href={generateWhatsAppLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-5 px-8 rounded-2xl bg-emerald-500 hover:bg-emerald-600 active:scale-95 text-white font-black text-sm uppercase tracking-widest shadow-[0_12px_40px_rgba(16,185,129,0.4)] flex items-center justify-center gap-3 transition-all duration-300 select-none text-center"
              >
                <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24">
                  <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.713-1.455L0 24zm6.59-4.846c1.66.986 3.292 1.493 4.793 1.495 5.482 0 9.943-4.44 9.947-9.925.002-2.657-1.023-5.152-2.887-7.016C16.58 1.848 14.09 .82 11.439.817c-5.484 0-9.946 4.44-9.95 9.927-.001 1.761.488 3.42 1.417 4.908L1.82 21.086l5.772-1.51l.055-.022zM17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.272-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.67-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.076 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347" />
                </svg>
                <span>{t('catalog.quoteDesign')}</span>
              </a>
            </div>

            {/* Technical Specification Matrix */}
            <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-neutral-200 dark:border-white/10 space-y-3 text-xs sm:text-sm shadow-sm">
              <h3 className="text-base font-black text-neutral-900 dark:text-white tracking-tight border-b border-neutral-200 dark:border-white/10 pb-2">
                {t('catalog.specsTitle')}
              </h3>

              <div className="flex justify-between py-2 border-b border-neutral-100 dark:border-white/[0.04]">
                <span className="font-bold text-neutral-500 dark:text-neutral-400">{t('catalog.materialLabel')}:</span>
                <span className="font-black text-neutral-900 dark:text-white text-right">{material}</span>
              </div>
              <div className="flex justify-between py-2 border-b border-neutral-100 dark:border-white/[0.04]">
                <span className="font-bold text-neutral-500 dark:text-neutral-400">{t('catalog.thicknessLabel')}:</span>
                <span className="font-black text-neutral-900 dark:text-white">{product.thickness || '2.0 mm'}</span>
              </div>
              <div className="flex justify-between py-2 border-b border-neutral-100 dark:border-white/[0.04]">
                <span className="font-bold text-neutral-500 dark:text-neutral-400">{t('catalog.cuttingLabel')}:</span>
                <span className="font-black text-neutral-900 dark:text-white">{cutting}</span>
              </div>
              <div className="flex justify-between py-2 border-b border-neutral-100 dark:border-white/[0.04]">
                <span className="font-bold text-neutral-500 dark:text-neutral-400">{t('catalog.weightLabel')}:</span>
                <span className="font-black text-neutral-900 dark:text-white">{product.weightApprox || '40–50 kg'}</span>
              </div>

              {applications.length > 0 && (
                <div className="pt-2 space-y-1.5">
                  <span className="font-bold text-neutral-500 dark:text-neutral-400 block">{t('catalog.applicationsLabel')}:</span>
                  <div className="flex flex-wrap gap-2 pt-1">
                    {applications.map((app, idx) => (
                      <span key={idx} className="px-3 py-1 rounded-lg bg-neutral-100 dark:bg-slate-800 font-bold text-xs text-neutral-700 dark:text-neutral-300">
                        {app}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
