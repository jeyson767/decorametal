'use client';

import React from 'react';
import { useLanguage, WHATSAPP_NUMBERS } from '@/app/context/LanguageContext';

export const InstallationSection: React.FC = () => {
  const { language, t } = useLanguage();

  const steps = [
    { num: '01', title: t('installation.step1Title'), desc: t('installation.step1Desc') },
    { num: '02', title: t('installation.step2Title'), desc: t('installation.step2Desc') },
    { num: '03', title: t('installation.step3Title'), desc: t('installation.step3Desc') },
    { num: '04', title: t('installation.step4Title'), desc: t('installation.step4Desc') },
    { num: '05', title: t('installation.step5Title'), desc: t('installation.step5Desc') },
    { num: '06', title: t('installation.step6Title'), desc: t('installation.step6Desc') },
  ];

  const handleInstallationWhatsApp = () => {
    const country = language === 'pt' ? 'brasil' : 'peru';
    const phoneNumber = WHATSAPP_NUMBERS[country];
    const message = language === 'pt'
      ? 'Olá DecoraMetal! Gostaria de solicitar informações e orçamento para instalação profissional de painéis decorativos.'
      : '¡Hola DecoraMetal! Quisiera solicitar información y cotización para el servicio de instalación profesional de paneles decorativos.';

    return `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
  };

  return (
    <section className="py-24 px-6 md:px-12 bg-white dark:bg-slate-950 transition-colors duration-500">
      <div className="max-w-7xl mx-auto space-y-16">
        {/* Section Header */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <span className="px-4 py-1.5 rounded-full text-xs font-black tracking-widest uppercase bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
            {t('home.installationHeading')}
          </span>
          <h2 className="text-3xl sm:text-5xl md:text-6xl font-black tracking-tight text-neutral-900 dark:text-white">
            Montaje Ágil y Preciso en 6 Pasos
          </h2>
          <p className="text-base sm:text-xl text-neutral-600 dark:text-neutral-300 font-medium leading-relaxed">
            {t('home.installationSub')}
          </p>
        </div>

        {/* 6 Steps Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {steps.map((step, idx) => (
            <div
              key={idx}
              className="relative p-8 rounded-3xl bg-neutral-50 dark:bg-slate-900/60 border border-neutral-200/80 dark:border-white/[0.08] shadow-[0_8px_30px_rgba(0,0,0,0.03)] hover:border-neutral-400 dark:hover:border-white/30 transition-all duration-300 flex flex-col justify-between space-y-6"
            >
              <div className="flex items-center justify-between">
                <span className="text-4xl font-black text-slate-950/20 dark:text-white/20">
                  {step.num}
                </span>
                <div className="w-8 h-8 rounded-full bg-slate-950 dark:bg-white text-white dark:text-slate-950 font-black text-xs flex items-center justify-center">
                  ✓
                </div>
              </div>
              <div className="space-y-2">
                <h3 className="text-xl font-black text-neutral-900 dark:text-white tracking-tight">
                  {step.title}
                </h3>
                <p className="text-sm text-neutral-600 dark:text-neutral-300 font-medium leading-relaxed">
                  {step.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Professional Installation CTA Banner */}
        <div className="p-8 sm:p-12 rounded-3xl bg-gradient-to-r from-slate-950 via-slate-900 to-slate-950 text-white border border-white/10 shadow-[0_16px_50px_rgba(0,0,0,0.3)] flex flex-col md:flex-row items-center justify-between gap-8 text-center md:text-left">
          <div className="space-y-2 max-w-xl">
            <h3 className="text-2xl sm:text-3xl font-black tracking-tight">
              {language === 'pt' ? 'Prefere instalação profissional e garantida?' : '¿Prefieres instalación profesional y garantizada?'}
            </h3>
            <p className="text-sm sm:text-base text-neutral-300 font-medium">
              {language === 'pt'
                ? 'Nossa equipe especializada realiza a montagem com precisão milimétrica e fixação estrutural segura.'
                : 'Nuestro equipo técnico especializado realiza el montaje con precisión milimétrica y fijación estructural certificada.'}
            </p>
          </div>

          <a
            href={handleInstallationWhatsApp()}
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-4.5 rounded-full bg-emerald-500 hover:bg-emerald-600 active:scale-95 text-white font-black text-xs sm:text-sm uppercase tracking-widest shadow-[0_8px_30px_rgba(16,185,129,0.4)] transition-all duration-200 whitespace-nowrap"
          >
            {t('home.installationBtn')}
          </a>
        </div>
      </div>
    </section>
  );
};
