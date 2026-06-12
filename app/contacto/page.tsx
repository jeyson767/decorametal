'use client';

import { useLanguage } from '../context/LanguageContext';
import { useState } from 'react';
import { WHATSAPP_NUMBERS } from '@/app/context/LanguageContext'; // Asegúrate de que la ruta a tus números sea la correcta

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
    },
    peru: {
      pais: t('contacto.peru'),
      telefono: t('contacto.perutlf'),
      email: t('contacto.perumail'),
      direccion: t('contacto.perudir'),
    },
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormState((prev) => ({ ...prev, [name]: value }));
  };

  // NUEVA LÓGICA DE ENVÍO A WHATSAPP
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // 1. Obtener el número telefónico asignado al país activo
    const targetPhoneNumber = WHATSAPP_NUMBERS[activeCountry];

    // 2. Construir la plantilla del mensaje de manera estructurada según el idioma actual
    const introText = language === 'pt' 
      ? 'Olá DecoraMetal! Novo formulário de contato recebido:' 
      : '¡Hola DecoraMetal! Nuevo formulario de contacto recibido:';

    const labelNombre = language === 'pt' ? 'Nome' : 'Nombre';
    const labelTelefono = language === 'pt' ? 'Telefone' : 'Teléfono';

    const whatsappMessage = `${introText}
    
👤 *${labelNombre}:* ${formState.nombre}
✉️ *Email:* ${formState.email}
📞 *${labelTelefono}:* ${formState.telefono || 'No especificado'}
💬 *${t('contacto.mensaje')}:* ${formState.mensaje}`;

    // 3. Codificar el texto para la URL de la API de WhatsApp
    const encodedMessage = encodeURIComponent(whatsappMessage);
    const whatsappUrl = `https://wa.me/${954995089}?text=${encodedMessage}`;

    // 4. Abrir el chat en una pestaña nueva de manera segura
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');

    // 5. Flujo de éxito visual en la interfaz del formulario
    setSubmitMessage(t('contacto.gracias'));
    setFormState({ nombre: '', email: '', telefono: '', mensaje: '' });
    setTimeout(() => setSubmitMessage(''), 4000);
  };

  const current = activeCountry === 'brasil' ? contactoInfo.brasil : contactoInfo.peru;

  return (
    <div className="w-full bg-gradient-to-b from-neutral-50 to-neutral-100 dark:from-slate-950 dark:to-slate-900 transition-colors duration-500 pt-40 pb-24 min-h-screen">
      
      {/* SECCIÓN DE TÍTULO GIGANTE Y LIMPIO */}
      <section className="max-w-4xl mx-auto text-center px-6 mb-12" aria-labelledby="contact-heading">
        <h1 id="contact-heading" className="text-4xl md:text-7xl font-black tracking-tight text-neutral-900 dark:text-white">
          {t('contacto.titulo')}
        </h1>
        <div className="w-16 h-1 bg-slate-900 dark:bg-white mx-auto rounded-full mt-5" />
      </section>

      {/* CONTENEDOR CENTRAL */}
      <section className="max-w-6xl mx-auto px-6">
        
        {/* CONTROL DE PESTAÑAS ANCHO Y CÓMODO PARA EL CLICK */}
        <div className="flex bg-neutral-200/60 dark:bg-white/[0.04] p-1.5 rounded-2xl border-2 border-neutral-300/40 dark:border-white/[0.03] max-w-md mx-auto mb-14 shadow-[inset_0_1px_2px_rgba(0,0,0,0.05)] backdrop-blur-md">
          <button
            type="button"
            onClick={() => setActiveCountry('brasil')}
            className={`flex-1 flex items-center justify-center gap-3 py-3.5 rounded-xl text-base font-black tracking-wider uppercase transition-all duration-300 active:scale-95 ${
              activeCountry === 'brasil'
                ? 'bg-slate-900 text-white shadow-md'
                : 'text-neutral-600 dark:text-neutral-400 hover:text-slate-900 dark:hover:text-white'
            }`}
            aria-label="Ver datos de contacto de Brasil"
          >
            <span className="text-xl">🇧🇷</span> {t('contacto.brasil')}
          </button>
          <button
            type="button"
            onClick={() => setActiveCountry('peru')}
            className={`flex-1 flex items-center justify-center gap-3 py-3.5 rounded-xl text-base font-black tracking-wider uppercase transition-all duration-300 active:scale-95 ${
              activeCountry === 'peru'
                ? 'bg-slate-900 text-white shadow-md'
                : 'text-neutral-600 dark:text-neutral-400 hover:text-slate-900 dark:hover:text-white'
            }`}
            aria-label="Ver datos de contacto de Perú"
          >
            <span className="text-xl">🇵🇪</span> {t('contacto.peru')}
          </button>
        </div>

        {/* DISTRIBUCIÓN EN TARJETAS DE ALTO CONTRASTE */}
        <div className="grid md:grid-cols-12 gap-8 md:gap-12 items-start">
          
          {/* INFORMACIÓN DE CONTACTO DE LA SEDE SELECCIONADA */}
          <div className="relative md:col-span-5 bg-white dark:bg-slate-900/60 p-8 md:p-10 rounded-3xl border-2 border-neutral-200 dark:border-white/[0.04] shadow-[0_12px_40px_rgba(0,0,0,0.03)] dark:shadow-[0_12px_40px_rgba(0,0,0,0.25)] backdrop-blur-xl transition-all duration-300">
            <div className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-white/40 to-transparent rounded-t-3xl" />
            
            <h2 className="text-3xl md:text-4xl font-black mb-8 text-neutral-900 dark:text-white tracking-tight border-b-2 border-neutral-200/50 dark:border-white/5 pb-5">
              {current.pais}
            </h2>
            
            <div className="space-y-8">
              {/* Bloque Teléfono */}
              <div className="space-y-1.5">
                <span className="text-xs md:text-sm font-black uppercase tracking-widest text-neutral-400 dark:text-neutral-500">{t('contacto.telefono')}</span>
                <p className="text-2xl text-neutral-950 dark:text-white font-black">{current.telefono}</p>
              </div>
              
              {/* Bloque Correo */}
              <div className="space-y-1.5">
                <span className="text-xs md:text-sm font-black uppercase tracking-widest text-neutral-400 dark:text-neutral-500">{t('contacto.email')}</span>
                <div>
                  <a 
                    href={`mailto:${current.email}`} 
                    className="text-2xl text-slate-900 dark:text-blue-400 font-black hover:underline underline-offset-4 break-all transition-colors"
                  >
                    {current.email}
                  </a>
                </div>
              </div>
              
              {/* Bloque Dirección */}
              <div className="space-y-1.5">
                <span className="text-xs md:text-sm font-black uppercase tracking-widest text-neutral-400 dark:text-neutral-500">{t('contacto.direccion')}</span>
                <p className="text-xl text-neutral-800 dark:text-neutral-200 leading-relaxed font-bold">{current.direccion}</p>
              </div>
            </div>
          </div>

          {/* FORMULARIO DE ALTA VISIBILIDAD */}
          <div className="md:col-span-7 relative bg-white dark:bg-slate-900/60 p-8 md:p-10 rounded-3xl border-2 border-neutral-200 dark:border-white/[0.04] shadow-[0_12px_40px_rgba(0,0,0,0.03)] dark:shadow-[0_12px_40px_rgba(0,0,0,0.25)] backdrop-blur-xl transition-all duration-500">
            
            <h3 className="text-2xl md:text-3xl font-black mb-6 text-neutral-900 dark:text-white tracking-tight">
              {t('contacto.formularioContacto')}
            </h3>
            
            {submitMessage && (
              <div className="mb-6 p-4 bg-emerald-500/10 border-2 border-emerald-500/20 text-emerald-700 dark:text-emerald-400 rounded-2xl text-base font-bold animate-fade-in">
                ✓ {submitMessage}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Input Nombre */}
              <div className="space-y-2">
                <label htmlFor="nombre" className="text-xs md:text-sm font-black uppercase tracking-widest text-neutral-600 dark:text-neutral-400 pl-1">
                  {t('contacto.nombre')}
                </label>
                <input
                  type="text"
                  id="nombre"
                  name="nombre"
                  value={formState.nombre}
                  onChange={handleInputChange}
                  required
                  className="w-full px-5 py-4 border-2 border-neutral-200 dark:border-white/[0.06] rounded-2xl focus:outline-none focus:ring-4 focus:ring-slate-900/10 dark:focus:ring-white/5 text-neutral-900 dark:text-white bg-white/50 dark:bg-slate-950/40 text-lg font-bold placeholder-neutral-400 transition-all duration-200"
                  placeholder="Escribe tu nombre completo"
                />
              </div>

              {/* Input Email */}
              <div className="space-y-2">
                <label htmlFor="email" className="text-xs md:text-sm font-black uppercase tracking-widest text-neutral-600 dark:text-neutral-400 pl-1">
                  Email Corporativo
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formState.email}
                  onChange={handleInputChange}
                  required
                  className="w-full px-5 py-4 border-2 border-neutral-200 dark:border-white/[0.06] rounded-2xl focus:outline-none focus:ring-4 focus:ring-slate-900/10 dark:focus:ring-white/5 text-neutral-900 dark:text-white bg-white/50 dark:bg-slate-950/40 text-lg font-bold placeholder-neutral-400 transition-all duration-200"
                  placeholder="ejemplo@empresa.com"
                />
              </div>

              {/* Input Teléfono */}
              <div className="space-y-2">
                <label htmlFor="telefono" className="text-xs md:text-sm font-black uppercase tracking-widest text-neutral-600 dark:text-neutral-400 pl-1">
                  {t('contacto.telefono')}
                </label>
                <input
                  type="tel"
                  id="telefono"
                  name="telefono"
                  value={formState.telefono}
                  onChange={handleInputChange}
                  className="w-full px-5 py-4 border-2 border-neutral-200 dark:border-white/[0.06] rounded-2xl focus:outline-none focus:ring-4 focus:ring-slate-900/10 dark:focus:ring-white/5 text-neutral-900 dark:text-white bg-white/50 dark:bg-slate-950/40 text-lg font-bold placeholder-neutral-400 transition-all duration-200"
                  placeholder="Número de contacto con código de área"
                />
              </div>

              {/* Input Mensaje */}
              <div className="space-y-2">
                <label htmlFor="mensaje" className="text-xs md:text-sm font-black uppercase tracking-widest text-neutral-600 dark:text-neutral-400 pl-1">
                  {t('contacto.mensaje')}
                </label>
                <textarea
                  id="mensaje"
                  name="mensaje"
                  value={formState.mensaje}
                  onChange={handleInputChange}
                  required
                  rows={4}
                  className="w-full px-5 py-4 border-2 border-neutral-200 dark:border-white/[0.06] rounded-2xl focus:outline-none focus:ring-4 focus:ring-slate-900/10 dark:focus:ring-white/5 text-neutral-900 dark:text-white bg-white/50 dark:bg-slate-950/40 text-lg font-bold placeholder-neutral-400 transition-all duration-200 resize-none h-36"
                  placeholder="Describe detalladamente los requerimientos de tu proyecto o paneles metálicos..."
                />
              </div>

              {/* BOTÓN DE ACCIÓN EXTRA ANCHO */}
              <div className="pt-4">
                <button
                  type="submit"
                  className="w-full bg-slate-900 hover:bg-black text-white text-sm font-black uppercase tracking-widest py-4.5 px-6 rounded-full border-2 border-white/10 shadow-[0_6px_20px_rgba(15,23,42,0.3)] transition-all duration-300 ease-out hover:scale-[1.01] active:scale-95 select-none"
                >
                  {t('contacto.enviar')}
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}