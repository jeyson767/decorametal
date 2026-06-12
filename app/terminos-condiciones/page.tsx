'use client';

import { useLanguage } from '../context/LanguageContext';
import { useState, useEffect } from 'react';

export default function TerminosCondiciones() {
  const { language } = useLanguage();
  const [fechaActualizacion, setFechaActualizacion] = useState('');

  // Previene de forma segura fallos de hidratación (Hydration Mismatch) en el SSR de Next.js
  useEffect(() => {
    setFechaActualizacion(new Date('2026-06-12').toLocaleDateString(language === 'pt' ? 'pt-BR' : 'es-ES'));
  }, [language]);

  const content = {
    es: {
      title: 'Términos y Condiciones',
      subtitle: 'Marco legal regulatorio para el uso del sitio web de DecoraMetal y la adquisición de productos.',
      sections: [
        {
          heading: '1. Aceptación de Términos',
          content: 'Al acceder y utilizar este sitio web de DecoraMetal, usted acepta cumplir con estos términos y condiciones. Si no está de acuerdo con alguna parte de estos términos, le solicitamos que no continúe utilizando nuestro sitio.',
        },
        {
          heading: '2. Uso de Licencia',
          content: 'Se le otorga una licencia limitada, no exclusiva y revocable para ver y usar este sitio web únicamente para propósitos personales y no comerciales. Está prohibido: reproducir, distribuir, transmitir o vender el contenido sin permiso previo.',
        },
        {
          heading: '3. Descargo de Responsabilidad',
          content: 'Este sitio web y su contenido se proporcionan "tal cual" sin garantías de ningún tipo. DecoraMetal no garantiza la precisión, integridad o utilidad del contenido. Usted utiliza este sitio bajo su propio riesgo.',
        },
        {
          heading: '4. Limitación de Responsabilidad',
          content: 'En ningún caso DecoraMetal será responsable por daños indirectos, incidentales, especiales o consecuentes que surjan del uso o la imposibilidad de usar nuestro sitio web o sus servicios.',
        },
        {
          heading: '5. Productos y Servicios',
          content: 'Los precios, disponibilidad y especificaciones de nuestros productos y servicios están sujetos a cambios sin previo aviso. Las imágenes del sitio son de carácter ilustrativo. Los productos finales pueden variar ligeramente.',
        },
        {
          heading: '6. Propiedad Intelectual',
          content: 'Todo el contenido del sitio, incluyendo textos, gráficos, logotipos y imágenes, está protegido por derechos de autor. No se permite la reproducción o uso sin consentimiento expreso de DecoraMetal.',
        },
        {
          heading: '7. Enlaces Externos',
          content: 'Este sitio puede contener enlaces a sitios externos. DecoraMetal no es responsable por el contenido, precisión o prácticas de privacidad de sitios externos. El uso de estos enlaces está bajo su propio riesgo.',
        },
        {
          heading: '8. Cambios en los Términos',
          content: 'DecoraMetal se reserva el derecho de modificar estos términos en cualquier momento. Los cambios serán efectivos inmediatamente después de su publicación. El uso continuado del sitio implica aceptación de los nuevos términos.',
        },
        {
          heading: '9. Ley Aplicable',
          content: 'Estos términos se rigen por las leyes de los países donde operamos: Brasil y Perú. Cualquier disputa será resuelta de acuerdo con las leyes aplicables.',
        },
        {
          heading: '10. Contacto',
          content: 'Para preguntas sobre estos términos y condiciones, contáctenos a través de la página de contacto de nuestro sitio web.',
        },
      ],
    },
    pt: {
      title: 'Termos e Condições',
      subtitle: 'Estrutura legal regulatória para o uso do site da DecoraMetal e aquisição de produtos.',
      sections: [
        {
          heading: '1. Aceitação dos Termos',
          content: 'Ao acessar e usar este site da DecoraMetal, você concorda em cumprir com estes termos e condições. Se você não concorda com qualquer parte destes termos, solicitamos que não continue usando nosso site.',
        },
        {
          heading: '2. Licença de Uso',
          content: 'Você recebe uma licença limitada, não exclusiva e revogável para visualizar e usar este site apenas para fins pessoais e não comerciais. É proibido: reproduzir, distribuir, transmitir ou vender o conteúdo sem permissão prévia.',
        },
        {
          heading: '3. Isenção de Responsabilidade',
          content: 'Este site e seu conteúdo são fornecidos "no estado em que se encontram" sem nenhuma garantia. A DecoraMetal não garante a precisão, integridade ou utilidade do conteúdo. Você usa este site por sua conta e risco.',
        },
        {
          heading: '4. Limitação de Responsabilidade',
          content: 'A DecoraMetal não será responsável por danos indiretos, incidentais, especiais ou conseqüentes que resultem do uso ou da impossibilidade de usar nosso site ou serviços.',
        },
        {
          heading: '5. Produtos e Serviços',
          content: 'Os preços, disponibilidade e especificações de nossos produtos e serviços estão sujeitos a alterações sem aviso prévio. As imagens do site são ilustrativas. Os produtos finais podem variar ligeiramente.',
        },
        {
          heading: '6. Propriedade Intelectual',
          content: 'Todo o conteúdo do site, incluindo textos, gráficos, logotipos e imagens, está protegido por direitos autorais. A reprodução ou uso sem consentimento expresso da DecoraMetal é proibida.',
        },
        {
          heading: '7. Links Externos',
          content: 'Este site pode conter links para sites externos. A DecoraMetal não é responsável pelo conteúdo, precisão ou práticas de privacidade de sites externos. O uso desses links é por sua conta e risco.',
        },
        {
          heading: '8. Alterações nos Termos',
          content: 'A DecoraMetal se reserva o direito de modificar estes termos a qualquer momento. As alterações serão efetivas imediatamente após sua publicação. O uso continuado do site implica aceitação dos novos termos.',
        },
        {
          heading: '9. Lei Aplicável',
          content: 'Estes termos são regidos pelas leis dos países onde operamos: Brasil e Peru. Qualquer disputa será resolvida de acordo com as internacionais aplicáveis.',
        },
        {
          heading: '10. Contato',
          content: 'Para dúvidas sobre estes termos e condições, entre em contato conosco através da página de contato de nosso site.',
        },
      ],
    },
  };

  const data = content[language === 'pt' ? 'pt' : 'es'];

  return (
    // ESTRUCTURA BASE INMERSIVA: pt-32 evita colisiones con el Navbar iOS Liquid translúcido
    <div className="w-full min-h-screen bg-gradient-to-b from-neutral-50 to-neutral-100 dark:from-slate-950 dark:to-slate-900 text-neutral-900 dark:text-neutral-100 transition-colors duration-500 pt-32 pb-24 px-4 sm:px-6">
      <div className="max-w-4xl mx-auto">
        
        {/* ENCABEZADO PRINCIPAL - SEO SEMÁNTICO */}
        <header className="text-center mb-16 space-y-4">
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-neutral-900 dark:text-white">
            {data.title}
          </h1>
          <p className="text-base md:text-lg text-neutral-500 dark:text-neutral-400 max-w-2xl mx-auto font-medium">
            {data.subtitle}
          </p>
          <div className="w-12 h-[3px] bg-slate-900 dark:bg-white mx-auto rounded-full pt-0" />
        </header>

        {/* LISTADO DE ARTÍCULOS EN CRISTAL LÍQUIDO */}
        <main className="space-y-6" aria-label="Cláusulas de términos y condiciones de uso">
          {data.sections.map((section, index) => (
            <article 
              key={index}
              className="relative bg-white/60 dark:bg-slate-900/20 p-6 md:p-8 rounded-3xl border border-white/20 dark:border-white/[0.03] shadow-[0_8px_32px_rgba(0,0,0,0.01)] backdrop-blur-xl transition-all duration-300 hover:shadow-[0_12px_40px_rgba(0,0,0,0.03)]"
            >
              {/* Bisel superior interno de iluminación Apple */}
              <div className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-white/30 to-transparent rounded-t-3xl" />
              
              <div className="space-y-3">
                <h2 className="text-xl md:text-2xl font-bold text-neutral-950 dark:text-white tracking-tight">
                  {section.heading}
                </h2>
                <p className="text-neutral-600 dark:text-neutral-300 leading-relaxed font-normal text-sm md:text-base">
                  {section.content}
                </p>
              </div>
            </article>
          ))}
        </main>

        {/* FOOTER DOCUMENTAL LEGAL */}
        <footer className="mt-16 pt-8 border-t border-neutral-200/60 dark:border-white/5 text-center text-xs md:text-sm font-medium tracking-wide text-neutral-400 dark:text-neutral-500">
          <p>
            {language === 'pt' ? 'Última atualização' : 'Última actualización'}: {fechaActualizacion || '12/06/2026'}
          </p>
        </footer>

      </div>
    </div>
  );
}