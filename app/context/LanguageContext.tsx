'use client';

import React, { createContext, useContext, useState, ReactNode } from 'react';

type Language = 'es' | 'pt';

interface Translations {
  [key: string]: string | Translations;
}

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const translations: Record<Language, Translations> = {
  es: {
    // Navbar
    nav: {
      inicio: 'INICIO',
      productos: 'PRODUCTOS',
      servicios: 'SERVICIOS',
      contacto: 'CONTACTO',
    },
    // Inicio
    inicio: {
      sliderTitulo: "Diseño Exclusivo y Paneles Decorativos",
      sliderTituloLine1: "Diseño Exclusivo", // 👈 AGREGADO PARA EL HERO
      sliderTituloLine2: "y Paneles Decorativos", // 👈 AGREGADO PARA EL HERO
      sliderDescripcion: "Especialistas en estructuras metálicas y acabados industriales premium con estándar internacional.",
      sliderBoton: "Explorar Catálogo",
      quienesSomos: 'Quiénes Somos',
      quienesTemaTitulo: 'DecoraMetal - Excelencia en Decoración Metálica',
      quienesDescripcion:
        'En DecoraMetal, somos líderes en la creación de soluciones decorativas metálicas innovadoras y personalizadas. Con más de 10 años de experiencia, nos especializamos en diseños únicos que transforman espacios tanto residenciales como comerciales.',
      mision: 'Nuestra Misión',
      misionDescripcion:
        'Proporcionar soluciones decorativas metálicas de alta calidad que combinen elegancia, funcionalidad y sostenibilidad, superando las expectativas de nuestros clientes.',
      vision: 'Nuestra Visión',
      visionDescripcion:
        'Ser la empresa líder en innovación de decoración metálica en América Latina, reconocida por nuestro compromiso con la calidad y el diseño creativo.',
    },
    // Productos
    productos: {
      titulo: 'Nuestros Productos',
      paneles: 'Paneles',
      panelesDesc: 'Paneles decorativos metálicos de diseño moderno',
      cuadros: 'Cuadros',
      cuadrosDesc: 'Cuadros y marcos metálicos exclusivos',
      interioresExteriores: 'Interiores y Exteriores',
      interioresExteriorDesc: 'Soluciones para espacios interiores y exteriores',
      descargarCatalogo: 'Descargar Catálogo',
    },
    // Servicios
    servicios: {
      titulo: 'Nuestros Servicios',
      planos: 'Planos',
      planosDesc: 'Diseño y planificación de proyectos metálicos',
      cortesLaser: 'Cortes Láser',
      cortesLaserDesc: 'Corte de precisión con tecnología láser',
      estructuras: 'Estructuras Metálicas',
      estructurasDesc: 'Estructuras y marcos metálicos resistentes',
    },
    // Contacto
    contacto: {
      titulo: 'Contacto',
      brasil: 'Brasil',
      peru: 'Perú',
      telefono: 'Teléfono',
      email: 'Email',
      direccion: 'Dirección',
      formularioContacto: 'Formulario de Contacto',
      nombre: 'Nombre',
      mensaje: 'Mensaje',
      enviar: 'Enviar',
      gracias: 'Gracias por tu mensaje',
      brasiltlf: '+55 (11) 3000-0000',
      brasilmail: 'contato@decorametal.com.br',
      brasildir: 'São Paulo, Brasil',
      perutlf: '+51 954 995 089', // 👈 NÚMERO DE PERÚ FORMATEADO
      perumail: 'contacto@decorametal.shop', // 👈 CAMBIADO A TU DOMINIO REAL
      perudir: 'Ate, Lima, Perú', // 👈 UBICACIÓN CORPORATIVA REAL EN LIMA
    },
    // Footer
    footer: {
      description: 'Soluciones decorativas metálicas innovadoras para espacios residenciales y comerciales.',
      products: 'Productos',
      services: 'Servicios',
      legal: 'Legal',
      contact: 'Contacto',
      terms: 'Términos y Condiciones',
      privacy: 'Política de Privacidad',
      cookies: 'Política de Cookies',
      allRights: 'Todos los derechos reservados.',
      countries: 'Operamos en Brasil y Perú',
    },
    // Productos labels
    products: {
      panels: 'Paneles',
      frames: 'Cuadros',
      interiorExterior: 'Interiores y Exteriores',
    },
    // Servicios labels
    services: {
      plans: 'Planos',
      laserCut: 'Cortes Láser',
      structures: 'Estructuras Metálicas',
    },
  },

  pt: {
    // Navbar
    nav: {
      inicio: 'INÍCIO',
      productos: 'PRODUTOS',
      servicios: 'SERVIÇOS',
      contacto: 'CONTATO',
    },
    // Início
    inicio: {
      sliderTitulo: "Design Exclusivo e Painéis Decorativos",
      sliderTituloLine1: "Design Exclusivo", // 👈 AGREGADO PARA EL HERO
      sliderTituloLine2: "e Painéis Decorativos", // 👈 AGREGADO PARA EL HERO
      sliderDescripcion: "Especialistas em estruturas metálicas e acabamentos industriais premium com padrão internacional.",
      sliderBoton: "Explorar Catálogo",
      quienesSomos: 'Quem Somos',
      quienesTemaTitulo: 'DecoraMetal - Excelência em Decoração Metálica',
      quienesDescripcion:
        'Na DecoraMetal, somos líderes na criação de soluções decorativas metálicas inovadoras e personalizadas. Com mais de 10 anos de experiência, nos especializamos em designs exclusivos que transformam espaços residenciais e comerciais.',
      mision: 'Nossa Missão',
      misionDescripcion:
        'Fornecer soluções decorativas metálicas de alta qualidade que combinem elegância, funcionalidade e sustentabilidade, superando as expectativas dos nossos clientes.',
      vision: 'Nossa Visão',
      visionDescripcion:
        'Ser a empresa líder em inovação de decoração metálica na América Latina, reconhecida pelo nosso compromisso com qualidade e design criativo.',
    },
    // Produtos
    productos: {
      titulo: 'Nossos Produtos',
      paneles: 'Painéis',
      panelesDesc: 'Painéis decorativos metálicos de design moderno',
      cuadros: 'Quadros',
      cuadrosDesc: 'Quadros e molduras metálicas exclusivas',
      interioresExteriores: 'Interiores e Exteriores',
      interioresExteriorDesc: 'Soluções para espaços interiores e exteriores',
      descargarCatalogo: 'Baixar Catálogo',
    },
    // Serviços
    servicios: {
      titulo: 'Nossos Serviços',
      planos: 'Plantas',
      planosDesc: 'Design e planejamento de projetos metálicos',
      cortesLaser: 'Cortes a Laser',
      cortesLaserDesc: 'Corte de precisão com tecnologia laser',
      estructuras: 'Estruturas Metálicas',
      estructurasDesc: 'Estruturas e molduras metálicas resistentes',
    },
    // Contato
    contacto: {
      titulo: 'Contato',
      brasil: 'Brasil',
      peru: 'Peru',
      telefono: 'Telefone',
      email: 'Email',
      direccion: 'Endereço',
      formularioContacto: 'Formulário de Contato',
      nombre: 'Nome',
      mensaje: 'Mensagem',
      enviar: 'Enviar',
      gracias: 'Obrigado pela sua mensagem',
      brasiltlf: '+55 (11) 3000-0000',
      brasilmail: 'contato@decorametal.com.br',
      brasildir: 'São Paulo, Brasil',
      perutlf: '+51 954 995 089', // 👈 CORREGIDO PARA PORTUGUÉS
      perumail: 'contacto@decorametal.shop', // 👈 CORREGIDO PARA PORTUGUÉS
      perudir: 'Ate, Lima, Peru', // 👈 CORREGIDO PARA PORTUGUÉS
    },
    // Footer
    footer: {
      description: 'Soluções decorativas metálicas inovadoras para espaços residenciais e comerciais.',
      products: 'Produtos',
      services: 'Serviços',
      legal: 'Legal',
      contact: 'Contato',
      terms: 'Termos e Condições',
      privacy: 'Política de Privacidade',
      cookies: 'Política de Cookies',
      allRights: 'Todos os direitos reservados.',
      countries: 'Operamos no Brasil e Peru',
    },
    // Produtos labels
    products: {
      panels: 'Painéis',
      frames: 'Quadros',
      interiorExterior: 'Interiores e Exteriores',
    },
    // Serviços labels
    services: {
      plans: 'Plantas',
      laserCut: 'Cortes a Laser',
      structures: 'Estruturas Metálicas',
    },
    // WhatsApp
    whatsapp: {
      brasil: 'WhatsApp Brasil',
      peru: 'WhatsApp Perú',
      tooltip: 'Contactar por WhatsApp',
    },
  },
};

// WhatsApp numbers
export const WHATSAPP_NUMBERS = {
  brasil: '5511987654321', // +55 (11) 98765-4321
  peru: '51954995089', // Sincronizado correctamente con tu número de contacto real
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('es');

  const t = (key: string): string => {
    const keys = key.split('.');
    let value: any = translations[language];

    for (const k of keys) {
      if (value && typeof value === 'object' && k in value) {
        value = value[k];
      } else {
        return key;
      }
    }

    return typeof value === 'string' ? value : key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = (): LanguageContextType => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage debe ser usado dentro de LanguageProvider');
  }
  return context;
};