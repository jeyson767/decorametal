'use client';

import { useState } from 'react';
import { useLanguage, WHATSAPP_NUMBERS } from '../context/LanguageContext';

export default function Contacto() {
  const { t, language } = useLanguage();
  const [activeCountry, setActiveCountry] = useState<'brasil' | 'peru'>('brasil');
  const [formState, setFormState] = useState({
    nombre: '',
    email: '',
    telefono: '',
    mensaje: '',
  });
  const [submitMessage, setSubmitMessage] = useState('');

  const contactoInfo = {
    brasil: {
      pais: t('contacto.brasil'),
      telefono: t('contacto.brasiltlf'),
      email: t('contacto.brasilmail'),
      direccion: t('contacto.brasildir'),
      whatsapp: WHATSAPP_NUMBERS.brasil,
    },
    peru: {
      pais: t('contacto.peru'),
      telefono: t('contacto.perutlf'),
      email: t('contacto.perumail'),
      direccion: t('contacto.perudir'),
      whatsapp: WHATSAPP_NUMBERS.peru,
    },
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormState((prev) => ({ ...prev, [name]: value }));
  };

  // ENVÍO DIRECTO A WHATSAPP
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const targetPhoneNumber = WHATSAPP_NUMBERS[activeCountry];
    const introText = language === 'pt' 
      ? 'Olá DecoraMetal! Novo formulário de contato recebido pelo site:' 
      : '¡Hola DecoraMetal! Nuevo formulario de contacto recibido por la web:';

    const labelNombre = language === 'pt' ? 'Nome' : 'Nombre';
    const labelTelefono = language === 'pt' ? 'Telefone' : 'Teléfono';

    const whatsappMessage = `${introText}
    
👤 *${labelNombre}:* ${formState.nombre}
✉️ *Email:* ${formState.email}
📞 *${labelTelefono}:* ${formState.telefono || 'No especificado'}
💬 *${t('contacto.mensaje')}:* ${formState.mensaje}`;

    const encodedMessage = encodeURIComponent(whatsappMessage);
    const whatsappUrl = `https://wa.me/${targetPhoneNumber}?text=${encodedMessage}`;

    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');

    setSubmitMessage(t('contacto.gracias'));
    setFormState({ nombre: '', email: '', telefono: '', mensaje: '' });
    setTimeout(() => setSubmitMessage(''), 4000);
  };

  const current = activeCountry === 'brasil' ? contactoInfo.brasil : contactoInfo.peru;

  return (
    <div className="w-full bg-neutral-50 dark:bg-slate-950 transition-colors duration-500 relative min-h-screen pt-28 pb-32">
      
      {/* Luz ambiental de fondo */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(16,185,129,0.12),rgba(255,255,255,0))] pointer-events-none" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff04_1px,transparent_1px),linear-gradient(to_bottom,#ffffff04_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-5 sm:px-8 relative z-20 space-y-12">
        
        {/* 1. ENCABEZADO DE SECCIÓN PRINCIPAL */}
        <section className="text-center space-y-5 max-w-3xl mx-auto" aria-labelledby="contact-heading">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-black tracking-widest uppercase bg-slate-900 dark:bg-white text-white dark:text-slate-950 shadow-sm">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>{language === 'pt' ? 'Atendimento Personalizado' : 'Atención Personalizada'}</span>
            <span>•</span>
            <span>Brasil & Perú</span>
          </div>

          <h1 id="contact-heading" className="text-4xl sm:text-6xl md:text-7xl font-black tracking-tight text-neutral-900 dark:text-white leading-tight">
            {t('contacto.titulo')}
          </h1>

          <p className="text-base sm:text-xl text-neutral-600 dark:text-neutral-300 font-medium leading-relaxed max-w-2xl mx-auto">
            {language === 'pt'
              ? 'Converse diretamente com nossos especialistas para solicitar orçamentos rápidos de projetos e corte a laser.'
              : 'Comunícate directamente con nuestros especialistas para cotizaciones rápidas de proyectos y corte láser.'}
          </p>

          <div className="w-20 h-1.5 bg-emerald-500 mx-auto rounded-full mt-4" />
        </section>

        {/* 2. SELECTOR DE PAÍS (PESTAÑAS BRASIL / PERÚ) */}
        <div className="flex bg-neutral-200/70 dark:bg-slate-900 p-1.5 rounded-2xl border border-neutral-300/60 dark:border-white/10 max-w-md mx-auto shadow-sm backdrop-blur-md">
          <button
            type="button"
            onClick={() => setActiveCountry('brasil')}
            className={`flex-1 flex items-center justify-center gap-3 py-3.5 rounded-xl text-sm sm:text-base font-black tracking-wider uppercase transition-all duration-300 active:scale-95 ${
              activeCountry === 'brasil'
                ? 'bg-slate-950 dark:bg-white text-white dark:text-slate-950 shadow-md'
                : 'text-neutral-600 dark:text-neutral-400 hover:text-slate-950 dark:hover:text-white'
            }`}
            aria-label="Ver datos de contacto de Brasil"
          >
            <span className="text-xl">🇧🇷</span> {t('contacto.brasil')}
          </button>
          <button
            type="button"
            onClick={() => setActiveCountry('peru')}
            className={`flex-1 flex items-center justify-center gap-3 py-3.5 rounded-xl text-sm sm:text-base font-black tracking-wider uppercase transition-all duration-300 active:scale-95 ${
              activeCountry === 'peru'
                ? 'bg-slate-950 dark:bg-white text-white dark:text-slate-950 shadow-md'
                : 'text-neutral-600 dark:text-neutral-400 hover:text-slate-950 dark:hover:text-white'
            }`}
            aria-label="Ver datos de contacto de Perú"
          >
            <span className="text-xl">🇵🇪</span> {t('contacto.peru')}
          </button>
        </div>

        {/* 3. DISTRIBUCIÓN: INFORMACIÓN DE CONTACTO + FORMULARIO */}
        <div className="grid md:grid-cols-12 gap-8 md:gap-10 items-start">
          
          {/* TARJETA DE INFORMACIÓN DE CONTACTO */}
          <div className="md:col-span-5 bg-white dark:bg-slate-900/90 p-8 sm:p-10 rounded-3xl border border-neutral-200/80 dark:border-white/[0.08] shadow-[0_12px_40px_rgba(0,0,0,0.04)] dark:shadow-[0_12px_40px_rgba(0,0,0,0.3)] backdrop-blur-xl space-y-8">
            <div className="flex items-center justify-between border-b border-neutral-200 dark:border-white/10 pb-5">
              <h2 className="text-2xl sm:text-3xl font-black text-neutral-900 dark:text-white tracking-tight flex items-center gap-3">
                <span className="text-3xl">{activeCountry === 'brasil' ? '🇧🇷' : '🇵🇪'}</span>
                <span>{current.pais}</span>
              </h2>
              <span className="px-3 py-1 rounded-full text-xs font-black bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                Sede Activa
              </span>
            </div>
            
            <div className="space-y-6">
              {/* Teléfono */}
              <div className="space-y-1">
                <span className="text-xs font-black uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
                  {t('contacto.telefono')} / WhatsApp
                </span>
                <p className="text-xl sm:text-2xl text-neutral-950 dark:text-white font-black tracking-tight">
                  {current.telefono}
                </p>
              </div>
              
              {/* Correo Electrónico */}
              <div className="space-y-1">
                <span className="text-xs font-black uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
                  {t('contacto.email')}
                </span>
                <div>
                  <a 
                    href={`mailto:${current.email}`} 
                    className="text-lg sm:text-xl text-emerald-600 dark:text-emerald-400 font-extrabold hover:underline break-all transition-colors"
                  >
                    {current.email}
                  </a>
                </div>
              </div>
              
              {/* Dirección */}
              <div className="space-y-1">
                <span className="text-xs font-black uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
                  {t('contacto.direccion')}
                </span>
                <p className="text-base sm:text-lg text-neutral-800 dark:text-neutral-200 leading-relaxed font-semibold">
                  {current.direccion}
                </p>
              </div>

              {/* Botón directo de WhatsApp para este país */}
              <div className="pt-4 border-t border-neutral-100 dark:border-white/[0.06]">
                <a
                  href={`https://wa.me/${current.whatsapp}?text=${encodeURIComponent(
                    language === 'pt' 
                      ? 'Olá DecoraMetal! Gostaria de falar com um especialista.' 
                      : '¡Hola DecoraMetal! Quisiera hablar con un especialista.'
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-3 bg-emerald-500 hover:bg-emerald-600 active:scale-95 text-white text-xs sm:text-sm font-black uppercase tracking-wider py-4 px-6 rounded-2xl shadow-[0_6px_20px_rgba(16,185,129,0.35)] transition-all duration-200 select-none text-center"
                >
                  <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                    <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.713-1.455L0 24zm6.59-4.846c1.66.986 3.292 1.493 4.793 1.495 5.482 0 9.943-4.44 9.947-9.925.002-2.657-1.023-5.152-2.887-7.016C16.58 1.848 14.09 .82 11.439.817c-5.484 0-9.946 4.44-9.95 9.927-.001 1.761.488 3.42 1.417 4.908L1.82 21.086l5.772-1.51l.055-.022z" />
                  </svg>
                  <span>Chatear por WhatsApp</span>
                </a>
              </div>
            </div>
          </div>

          {/* FORMULARIO DE CONTACTO DIRECTO */}
          <div className="md:col-span-7 bg-white dark:bg-slate-900/90 p-8 sm:p-10 rounded-3xl border border-neutral-200/80 dark:border-white/[0.08] shadow-[0_12px_40px_rgba(0,0,0,0.04)] dark:shadow-[0_12px_40px_rgba(0,0,0,0.3)] backdrop-blur-xl">
            
            <h3 className="text-2xl sm:text-3xl font-black mb-6 text-neutral-900 dark:text-white tracking-tight">
              {t('contacto.formularioContacto')}
            </h3>
            
            {submitMessage && (
              <div className="mb-6 p-4 bg-emerald-500/10 border border-emerald-500/30 text-emerald-700 dark:text-emerald-400 rounded-2xl text-base font-bold animate-fade-in">
                ✓ {submitMessage}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Input Nombre */}
              <div className="space-y-1.5">
                <label htmlFor="nombre" className="text-xs font-black uppercase tracking-wider text-neutral-600 dark:text-neutral-400">
                  {t('contacto.nombre')} *
                </label>
                <input
                  type="text"
                  id="nombre"
                  name="nombre"
                  value={formState.nombre}
                  onChange={handleInputChange}
                  required
                  className="w-full px-5 py-3.5 border border-neutral-300 dark:border-white/10 rounded-2xl focus:outline-none focus:ring-2 focus:ring-emerald-500 text-neutral-900 dark:text-white bg-neutral-50 dark:bg-slate-950/60 text-base font-semibold placeholder-neutral-400 transition-all"
                  placeholder="Escribe tu nombre completo"
                />
              </div>

              {/* Input Email */}
              <div className="space-y-1.5">
                <label htmlFor="email" className="text-xs font-black uppercase tracking-wider text-neutral-600 dark:text-neutral-400">
                  Email *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formState.email}
                  onChange={handleInputChange}
                  required
                  className="w-full px-5 py-3.5 border border-neutral-300 dark:border-white/10 rounded-2xl focus:outline-none focus:ring-2 focus:ring-emerald-500 text-neutral-900 dark:text-white bg-neutral-50 dark:bg-slate-950/60 text-base font-semibold placeholder-neutral-400 transition-all"
                  placeholder="ejemplo@correo.com"
                />
              </div>

              {/* Input Teléfono */}
              <div className="space-y-1.5">
                <label htmlFor="telefono" className="text-xs font-black uppercase tracking-wider text-neutral-600 dark:text-neutral-400">
                  {t('contacto.telefono')}
                </label>
                <input
                  type="tel"
                  id="telefono"
                  name="telefono"
                  value={formState.telefono}
                  onChange={handleInputChange}
                  className="w-full px-5 py-3.5 border border-neutral-300 dark:border-white/10 rounded-2xl focus:outline-none focus:ring-2 focus:ring-emerald-500 text-neutral-900 dark:text-white bg-neutral-50 dark:bg-slate-950/60 text-base font-semibold placeholder-neutral-400 transition-all"
                  placeholder="+55 / +51 ..."
                />
              </div>

              {/* Input Mensaje */}
              <div className="space-y-1.5">
                <label htmlFor="mensaje" className="text-xs font-black uppercase tracking-wider text-neutral-600 dark:text-neutral-400">
                  {t('contacto.mensaje')} *
                </label>
                <textarea
                  id="mensaje"
                  name="mensaje"
                  value={formState.mensaje}
                  onChange={handleInputChange}
                  required
                  rows={4}
                  className="w-full px-5 py-3.5 border border-neutral-300 dark:border-white/10 rounded-2xl focus:outline-none focus:ring-2 focus:ring-emerald-500 text-neutral-900 dark:text-white bg-neutral-50 dark:bg-slate-950/60 text-base font-semibold placeholder-neutral-400 transition-all resize-none"
                  placeholder="Describe los detalles de tu proyecto o las medidas que necesitas cotizar..."
                />
              </div>

              {/* BOTÓN DE ENVÍO */}
              <div className="pt-3">
                <button
                  type="submit"
                  className="w-full bg-slate-950 hover:bg-black dark:bg-white dark:hover:bg-neutral-100 text-white dark:text-slate-950 text-sm font-black uppercase tracking-wider py-4.5 px-6 rounded-2xl shadow-md transition-all duration-200 active:scale-95 select-none"
                >
                  {t('contacto.enviar')}
                </button>
              </div>
            </form>
          </div>
        </div>

      </div>
    </div>
  );
}