'use client';

import { useLanguage } from '../context/LanguageContext';
import { useState, useEffect } from 'react';

export default function Privacidad() {
  const { language } = useLanguage();
  const [fechaActualizacion, setFechaActualizacion] = useState('');

  // Evita el Hydration Mismatch de Next.js renderizando la fecha de forma segura en el cliente
  useEffect(() => {
    setFechaActualizacion(new Date('2026-06-12').toLocaleDateString(language === 'pt' ? 'pt-BR' : 'es-ES'));
  }, [language]);

  const content = {
    es: {
      title: 'Política de Privacidad',
      subtitle: 'Tu privacidad y seguridad de datos son nuestra prioridad fundamental.',
      sections: [
        {
          heading: '1. Información que Recopilamos',
          content: 'En DecoraMetal recopilamos información personal que usted nos proporciona voluntariamente a través de formularios, correos electrónicos y llamadas telefónicas. Esta información puede incluir: nombre, correo electrónico, número de teléfono, dirección y mensajes de consulta.',
        },
        {
          heading: '2. Cómo Usamos Su Información',
          content: 'Utilizamos la información recopilada para: responder a sus consultas, proporcionar actualizaciones de productos, mejorar nuestros servicios, cumplir con obligaciones legales y enviarle información sobre ofertas especiales. Solo usaremos su información con su consentimiento.',
        },
        {
          heading: '3. Protección de Datos',
          content: 'Implementamos medidas de seguridad técnicas y administrativas para proteger su información personal contra acceso no autorizado, alteración o destrucción. Sin embargo, ningún sistema es completamente seguro.',
        },
        {
          heading: '4. Cookies',
          content: 'Nuestro sitio web utiliza cookies para mejorar su experiencia de navegación. Las cookies son archivos pequeños almacenados en su dispositivo. Puede desactivar las cookies en su navegador, pero esto puede afectar la funcionalidad del sitio.',
        },
        {
          heading: '5. Información de Terceros',
          content: 'No compartimos su información personal con terceros sin su consentimiento, excepto cuando sea requerido por ley o cuando sea necesario para proporcionar nuestros servicios.',
        },
        {
          heading: '6. Derechos del Usuario',
          content: 'Usted tiene derecho a: acceder a su información personal, solicitar correcciones, solicitar la eliminación de sus datos y oponerse al procesamiento de sus datos. Para ejercer estos derechos, contáctenos directamente.',
        },
        {
          heading: '7. Retención de Datos',
          content: 'Mantenemos su información personal solo durante el tiempo necesario para los fines para los cuales fue recopilada. Después, será eliminada de manera segura.',
        },
        {
          heading: '8. Enlaces Externos',
          content: 'Este sitio puede contener enlaces a sitios web de terceros. No somos responsables por sus prácticas de privacidad. Le recomendamos revisar sus políticas de privacidad.',
        },
        {
          heading: '9. Cambios en la Política',
          content: 'DecoraMetal puede actualizar esta política de privacidad en cualquier momento. Los cambios serán publicados en esta página con la fecha de actualización.',
        },
        {
          heading: '10. Contacto',
          content: 'Si tiene preguntas sobre nuestra política de privacidad, contáctenos a través de la información de contacto proporcionada en nuestro sitio web.',
        },
      ],
    },
    pt: {
      title: 'Política de Privacidade',
      subtitle: 'Sua privacidade e a segurança dos seus dados são nossa prioridade fundamental.',
      sections: [
        {
          heading: '1. Informações que Coletamos',
          content: 'Na DecoraMetal, coletamos informações pessoais que você nos fornece voluntariamente através de formulários, e-mails e chamadas telefônicas. Estas informações podem incluir: nome, e-mail, número de telefone, endereço e mensagens de consulta.',
        },
        {
          heading: '2. Como Usamos Suas Informações',
          content: 'Utilizamos as informações coletadas para: responder suas consultas, fornecer atualizações de produtos, melhorar nossos serviços, cumprir obrigações legais e enviar informações sobre ofertas especiais. Usaremos suas informações apenas com seu consentimento.',
        },
        {
          heading: '3. Proteção de Dados',
          content: 'Implementamos medidas de segurança técnicas e administrativas para proteger suas informações pessoais contra acesso não autorizado, alteração ou destruição. No entanto, nenhum sistema é completamente seguro.',
        },
        {
          heading: '4. Cookies',
          content: 'Nosso site usa cookies para melhorar sua experiência de navegação. Os cookies são pequenos arquivos armazenados no seu dispositivo. Você pode desativar cookies em seu navegador, mas isso pode afetar a funcionalidade do site.',
        },
        {
          heading: '5. Informações de Terceiros',
          content: 'Não compartilhamos suas informações pessoais com terceiros sem seu consentimento, exceto quando exigido por lei ou quando necessário para fornecer nossos serviços.',
        },
        {
          heading: '6. Direitos do Usuário',
          content: 'Você tem o direito de: acessar suas informações pessoais, solicitar correções, solicitar exclusão de seus dados e se opor ao processamento de seus dados. Para exercer esses direitos, entre em contato conosco diretamente.',
        },
        {
          heading: '7. Retenção de Dados',
          content: 'Mantemos suas informações pessoais apenas pelo tempo necessário para os fins para os quais foram coletadas. Depois, serão deletadas com segurança.',
        },
        {
          heading: '8. Links Externos',
          content: 'Este site pode conter links para sites de terceiros. Não somos responsáveis por suas práticas de privacidade. Recomendamos que você analise suas políticas de privacidade.',
        },
        {
          heading: '9. Alterações na Política',
          content: 'A DecoraMetal pode atualizar esta política de privacidade a qualquer momento. As alterações serão publicadas nesta página com a data de atualização.',
        },
        {
          heading: '10. Contato',
          content: 'Se você tiver dúvidas sobre nossa política de privacidade, entre em contato conosco através das informações de contato fornecidas em nosso site.',
        },
      ],
    },
  };

  const data = content[language === 'pt' ? 'pt' : 'es'];

  return (
    // SECCIÓN RAÍZ: Ajuste de padding top (pt-32) para que se mimetice suavemente debajo del Navbar iOS Liquid transparente
    <div className="w-full min-h-screen bg-gradient-to-b from-neutral-50 to-neutral-100 dark:from-slate-950 dark:to-slate-900 text-neutral-900 dark:text-neutral-100 transition-colors duration-500 pt-32 pb-24 px-4 sm:px-6">
      <div className="max-w-4xl mx-auto">
        
        {/* ENCABEZADO PRINCIPAL - SEO SEMÁNTICO */}
        <header className="text-center mb-16 space-y-4">
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-neutral-900 dark:text-white">
            {data.title}
          </h1>
          <p className="text-base md:text-lg text-neutral-500 dark:text-neutral-400 max-w-xl mx-auto font-medium">
            {data.subtitle}
          </p>
          <div className="w-12 h-[3px] bg-slate-900 dark:bg-white mx-auto rounded-full pt-0" />
        </header>
        
        {/* GRUPO DE SECCIONES CON DISEÑO DE CRISTAL LÍQUIDO */}
        <main className="space-y-6" aria-label="Secciones de la política de privacidad">
          {data.sections.map((section, index) => (
            <article 
              key={index} 
              className="relative bg-white/60 dark:bg-slate-900/20 p-6 md:p-8 rounded-3xl border border-white/20 dark:border-white/[0.03] shadow-[0_8px_32px_rgba(0,0,0,0.01)] backdrop-blur-xl transition-all duration-300 hover:shadow-[0_12px_40px_rgba(0,0,0,0.03)]"
            >
              {/* Reflejo de borde superior brillante estilo Apple */}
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

        {/* PIE DE PÁGINA DE DOCUMENTO - ESTILO SISTEMA APPLE */}
        <footer className="mt-16 pt-8 border-t border-neutral-200/60 dark:border-white/5 text-center text-xs md:text-sm font-medium tracking-wide text-neutral-400 dark:text-neutral-500">
          <p>
            {language === 'pt' ? 'Última atualização' : 'Última actualización'}: {fechaActualizacion || '12/06/2026'}
          </p>
        </footer>
      </div>
    </div>
  );
}