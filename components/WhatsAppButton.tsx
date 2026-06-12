'use client';

import React, { useState } from 'react';
import { useLanguage } from '@/app/context/LanguageContext';
import { WHATSAPP_NUMBERS } from '@/app/context/LanguageContext';

export const WhatsAppButton: React.FC = () => {
  const { language, t } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);

  const handleWhatsApp = (country: 'brasil' | 'peru') => {
    const phoneNumber = WHATSAPP_NUMBERS[country];
    const message = language === 'pt' 
      ? 'Olá! Gostaria de mais informações sobre os produtos e servicios da DecoraMetal.'
      : '¡Hola! Me gustaría más información sobre los productos y servicios de DecoraMetal.';
    
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${954995089}?text=${encodedMessage}`;
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    setIsOpen(false);
  };

  return (
    // CAMBIO CLAVE: Estructura vertical (flex-col) centrada para que todo se alinee hacia abajo
    <div className="fixed bottom-6 right-6 z-40 select-none flex flex-col items-center gap-2">
      
      {/* MENÚ DE SELECCIÓN - SE DESPLIEGA HACIA ARRIBA PERFECTAMENTE */}
      {isOpen && (
        <div 
          className="absolute bottom-24 right-0 bg-white dark:bg-slate-900 rounded-2xl border-2 border-emerald-500/30 p-3 w-60 shadow-[0_16px_48px_rgba(0,0,0,0.2)] transition-all duration-300 animate-in fade-in slide-in-from-bottom-4"
          role="menu"
          aria-label="Seleccionar canal de WhatsApp por país"
        >
          <p className="text-[13px] font-black uppercase tracking-wider text-emerald-600 dark:text-emerald-400 px-3 pt-1 pb-2">
            {language === 'pt' ? 'Escolha o seu país:' : 'Selecciona tu país:'}
          </p>

          <div className="flex flex-col gap-1">
            {/* Botón Brasil */}
            <button
              onClick={() => handleWhatsApp('brasil')}
              className="w-full flex items-center justify-between px-3.5 py-3.5 text-left bg-neutral-50 dark:bg-white/5 hover:bg-emerald-50 dark:hover:bg-emerald-950/30 rounded-xl transition-all duration-200 active:scale-95 group border border-transparent hover:border-emerald-500/20"
              role="menuitem"
            >
              <div className="flex items-center gap-3">
                <span className="text-2xl filter drop-shadow-sm">🇧🇷</span>
                <span className="text-[15px] font-bold text-neutral-800 dark:text-neutral-200 group-hover:text-emerald-600 dark:group-hover:text-emerald-400">
                  {t('whatsapp.brasil')}
                </span>
              </div>
              <svg className="w-5 h-5 text-neutral-400 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
              </svg>
            </button>

            {/* Botón Perú */}
            <button
              onClick={() => handleWhatsApp('peru')}
              className="w-full flex items-center justify-between px-3.5 py-3.5 text-left bg-neutral-50 dark:bg-white/5 hover:bg-emerald-50 dark:hover:bg-emerald-950/30 rounded-xl transition-all duration-200 active:scale-95 group border border-transparent hover:border-emerald-500/20"
              role="menuitem"
            >
              <div className="flex items-center gap-3">
                <span className="text-2xl filter drop-shadow-sm">🇵🇪</span>
                <span className="text-[15px] font-bold text-neutral-800 dark:text-neutral-200 group-hover:text-emerald-600 dark:group-hover:text-emerald-400">
                  {t('whatsapp.peru')}
                </span>
              </div>
              <svg className="w-5 h-5 text-neutral-400 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>
      )}

      {/* CÁPSULA DEL BOTÓN PRINCIPAL VERDE */}
      <div className="relative w-14 h-14 md:w-16 md:h-16 order-1">
        <span className="absolute inset-0 rounded-full bg-emerald-500 opacity-75 animate-ping pointer-events-none" />
        
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="w-full h-full bg-emerald-500 hover:bg-emerald-600 text-white rounded-full shadow-[0_4px_24px_rgba(16,185,129,0.45)] transition-all duration-300 transform hover:scale-105 active:scale-90 flex items-center justify-center relative z-50 border border-white/20"
          title={t('whatsapp.tooltip')}
          aria-label="Abrir canales oficiales de atención por WhatsApp"
          aria-expanded={isOpen}
        >
          {isOpen ? (
            <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg
              className="w-7 h-7 md:w-8 md:h-8 transition-transform duration-300"
              fill="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.713-1.455L0 24zm6.59-4.846c1.66.986 3.292 1.493 4.793 1.495 5.482 0 9.943-4.44 9.947-9.925.002-2.657-1.023-5.152-2.887-7.016C16.58 1.848 14.09 .82 11.439.817c-5.484 0-9.946 4.44-9.95 9.927-.001 1.761.488 3.42 1.417 4.908L1.82 21.086l5.772-1.51l.055-.022zM17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.272-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.67-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.076 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347" />
            </svg>
          )}
        </button>
      </div>

      {/* CORREGIDO: Ahora el letrero se renderiza ABAJO (order-2) de forma totalmente centrada */}
      {/* Su ancho es perfecto, simétrico y jamás volverá a tapar tu nombre a la izquierda */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`order-2 bg-emerald-500 text-white font-black text-[12px] tracking-widest px-3 py-1.5 rounded-full shadow-md transition-all duration-300 hover:bg-emerald-600 active:scale-95 border border-white/20 uppercase text-center ${
          isOpen ? 'opacity-0 scale-90 pointer-events-none' : 'opacity-100 scale-100'
        }`}
      >
        {language === 'pt' ? 'Dúvidas?' : '¿Ayuda?'}
      </button>

    </div>
  );
};