'use client';

import React, { createContext, useContext, useState, ReactNode } from 'react';

export type Language = 'es' | 'pt';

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
      productos: 'CATÁLOGO',
      servicios: 'SERVICIOS',
      contacto: 'CONTACTO',
      favoritos: 'MIS DISEÑOS',
    },
    // Hero & Home
    home: {
      heroBadge: 'Catálogo Oficial 2026',
      heroTitle: 'PANELES DECORATIVOS METÁLICOS',
      heroSubtitle: 'Diseños exclusivos en acero galvanizado con corte láser para transformar interiores, fachadas y espacios comerciales.',
      heroBtnCatalog: 'VER CATÁLOGO DIGITAL',
      heroBtnQuote: 'COTIZAR POR WHATSAPP',
      trust1: 'Acero Galvanizado',
      trust2: 'Corte Láser CNC',
      trust3: 'Medidas a Pedido',
      trust4: 'Pintura al Horno',
      categoriesHeading: 'FAMILIAS DE DISEÑO',
      categoriesSub: 'Explora nuestras colecciones exclusivas de corte láser de alto estándar',
      applicationsHeading: '¿DÓNDE PUEDES UTILIZARLOS?',
      applicationsSub: 'Soluciones arquitectónicas de alto impacto estético y funcional',
      specsHeading: 'ESPECIFICACIONES TÉCNICAS',
      specsSub: 'Máxima precisión industrial y durabilidad para interiores y exteriores',
      installationHeading: 'INSTALACIÓN SENCILLA',
      installationSub: 'Proceso de montaje y fijación en 6 sencillos pasos',
      installationBtn: 'SOLICITAR INSTALACIÓN PROFESIONAL',
      maintenanceHeading: 'RECOMENDACIONES DE MANTENIMIENTO',
      maintenanceSub: 'Pautas para garantizar la máxima durabilidad y conservación del acabado',
      pdfHeading: 'CATÁLOGOS EN PDF',
      pdfSub: 'Descarga el material de referencia oficial de DECORA METAL',
      pdfEs: '🇵🇪 DESCARGAR CATÁLOGO ESPAÑOL',
      pdfPt: '🇧🇷 DESCARGAR CATÁLOGO PORTUGUÊS',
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
    // Catálogo
    catalog: {
      title: 'Catálogo Digital 2026',
      subtitle: 'Colección completa de 186+ diseños en acero galvanizado con corte láser de precisión',
      searchPlaceholder: 'Buscar por código (ej. G-01, O-27, M-12, A-05, N-01)...',
      allCategories: 'Todos',
      geometricos: 'Geométricos',
      geometricosDesc: 'Diseños basados en líneas, simetría y patrones estructurados.',
      modernos: 'Modernos',
      modernosDesc: 'Diseños minimalistas, líneas limpias y elegancia contemporánea.',
      organicos: 'Orgánicos',
      organicosDesc: 'Formas botánicas, hojas naturales y composiciones fluidas.',
      abstractos: 'Abstractos',
      abstractosDesc: 'Formas libres, tramas paramétricas y dinamismo visual.',
      cuadros: 'Cuadros',
      cuadrosDesc: 'Arte mural, naturaleza, siluetas y piezas exclusivas.',
      typeAll: 'Todos',
      typePanels: 'Paneles',
      typeCuadros: 'Cuadros',
      viewDesign: 'Ver diseño',
      quoteDesign: 'COTIZAR ESTE DISEÑO',
      quickView: 'Vista Rápida',
      resultsCount: 'diseños disponibles',
      noResults: 'No se encontraron diseños que coincidan con la búsqueda.',
      clearFilters: 'Limpiar búsqueda y filtros',
      addToFavorites: 'Guardar favorito',
      removeFromFavorites: 'Quitar de favoritos',
      myFavorites: 'Mis Diseños Seleccionados',
      quoteFavorites: 'COTIZAR SELECCIONADOS POR WHATSAPP',
      emptyFavorites: 'Aún no has seleccionado ningún diseño. Haz clic en el corazón (♡) de cualquier diseño para agregarlo.',
      selectedCount: 'diseños seleccionados',
      clearAllFavorites: 'Vaciar selección',
      specsTitle: 'Especificaciones Técnicas',
      materialLabel: 'Material',
      materialValue: 'Acero galvanizado de alta resistencia',
      thicknessLabel: 'Espesor',
      thicknessValue: '2.0 mm estándar (1.5mm - 3.0mm disponibles)',
      cuttingLabel: 'Corte',
      cuttingValue: 'Corte láser CNC de fibra óptica',
      sizesLabel: 'Medidas disponibles',
      finishesLabel: 'Acabados disponibles',
      colorsLabel: 'Colores disponibles',
      weightLabel: 'Peso aproximado',
      weightValue: '40–50 kg (según medidas y espesor)',
      applicationsLabel: 'Aplicaciones recomendadas',
      selectSize: 'Selecciona una medida para tu cotización:',
      selectColor: 'Selecciona un color / acabado:',
      lifestylePhotos: 'Proyectos Reales y Ambientación',
      technicalView: 'Vista de Corte Láser / Blueprint',
      directUrl: 'Abrir Página Individual',
      prev: 'Diseño Anterior',
      next: 'Siguiente Diseño',
      whatsappGreeting: 'Hola DecoraMetal, quisiera cotizar el diseño',
      whatsappSize: 'Medida seleccionada',
      whatsappColor: 'Color seleccionado',
      whatsappFinish: 'Acabado',
      whatsappClosing: 'Quisiera conocer disponibilidad, tiempo de fabricación y precio. ¡Muchas gracias!',
      whatsappMultiGreeting: 'Hola DecoraMetal, quisiera cotizar estos diseños de su catálogo web:',
    },
    // Aplicaciones
    applications: {
      sala: 'Sala y Comedor',
      salaDesc: 'Paneles decorativos de pared y fondos visuales de gran impacto.',
      dormitorio: 'Dormitorios',
      dormitorioDesc: 'Cabeceras y divisores que aportan textura y calidez.',
      oficina: 'Oficinas y Corporativos',
      oficinaDesc: 'Mamparas caladas y letreros de marca de alto prestigio.',
      fachadas: 'Fachadas Exteriores',
      fachadasDesc: 'Revestimientos y celosías con protección ante intemperie.',
      separadores: 'Separadores de Ambientes',
      separadoresDesc: 'División sutil de áreas manteniendo iluminación y ventilación.',
      comerciales: 'Proyectos Comerciales',
      comercialesDesc: 'Restaurantes, hoteles, spas y centros comerciales.',
    },
    // Pasos de instalación
    installation: {
      step1Title: 'Preparar superficie',
      step1Desc: 'Verificar la nivelación, plomo y resistencia del muro o estructura de soporte.',
      step2Title: 'Medir y marcar',
      step2Desc: 'Trazar con precisión los puntos de anclaje según los orificios del panel.',
      step3Title: 'Colocar primer panel',
      step3Desc: 'Posicionar el primer módulo asegurando alineación vertical y horizontal.',
      step4Title: 'Fijar sólidamente',
      step4Desc: 'Insertar pernos de expansión o tornillería autorroscante según el tipo de muro.',
      step5Title: 'Ajustar uniones',
      step5Desc: 'Modular las juntas entre paneles consecutivos para continuidad del patrón.',
      step6Title: 'Realizar acabados',
      step6Desc: 'Colocar embellecedores, verificar fijaciones y limpiar el área de trabajo.',
    },
    // Mantenimiento
    maintenance: {
      tip1: 'Limpiar periódicamente con paño suave humedecido con agua y jabón neutro.',
      tip2: 'Evitar el uso de detergentes abrasivos, esponjas metálicas o solventes corrosivos.',
      tip3: 'Realizar inspecciones periódicas de los anclajes y pernos de fijación.',
      tip4: 'Evitar impactos fuertes o fricción con objetos punzocortantes.',
      tip5: 'En aplicaciones exteriores o costeras, revisar anualmente el sellado de juntas.',
    },
    // Contacto
    contacto: {
      titulo: 'Contacto y Atención Directa',
      brasil: 'Brasil',
      peru: 'Perú',
      telefono: 'Teléfono',
      email: 'Email',
      direccion: 'Dirección',
      formularioContacto: 'Formulario de Contacto',
      nombre: 'Nombre Completo',
      mensaje: 'Mensaje o Consulta',
      enviar: 'Enviar Consulta',
      gracias: 'Gracias por tu mensaje. Nos comunicaremos contigo a la brevedad.',
      brasiltlf: '+55 (15) 99841-2558',
      brasilmail: 'contato@decorametal.shop',
      brasildir: 'São Paulo, Brasil',
      perutlf: '+51 954 995 089',
      perumail: 'contacto@decorametal.shop',
      perudir: 'Ate, Lima, Perú',
    },
    // Footer
    footer: {
      description: 'Fabricación y diseño de paneles decorativos metálicos, cortes láser y arquitectura en metal de alta gama para Brasil y Perú.',
      products: 'Catálogo',
      services: 'Servicios',
      legal: 'Legal',
      contact: 'Contacto',
      terms: 'Términos y Condiciones',
      privacy: 'Política de Privacidad',
      cookies: 'Política de Cookies',
      allRights: 'Todos los derechos reservados.',
      countries: 'Operamos en Brasil y Perú',
    },
    // Servicios
    servicios: {
      titulo: 'Nuestros Servicios Especializados',
      planos: 'Planos y Diseño CNC',
      planosDesc: 'Diseño computarizado en CAD y modelado técnico para corte y plegado de metales de alta precisión.',
      cortesLaser: 'Corte Láser de Precisión',
      cortesLaserDesc: 'Tecnología de corte láser CNC en acero galvanizado, inox y chapa con tolerancias milimétricas.',
      estructuras: 'Estructuras y Plegado',
      estructurasDesc: 'Fabricación, plegado y ensamblaje de estructuras metálicas robustas para proyectos arquitectónicos.',
    },
    // Botones productos
    productos: {
      descargarCatalogo: 'Descargar Información',
    },
    whatsapp: {
      brasil: 'WhatsApp Brasil',
      peru: 'WhatsApp Perú',
      tooltip: 'Contactar por WhatsApp',
    },
  },

  pt: {
    // Navbar
    nav: {
      inicio: 'INÍCIO',
      productos: 'CATÁLOGO',
      servicios: 'SERVIÇOS',
      contacto: 'CONTATO',
      favoritos: 'MEUS DESIGNS',
    },
    // Hero & Home
    home: {
      heroBadge: 'Catálogo Oficial 2026',
      heroTitle: 'PAINÉIS DECORATIVOS METÁLICOS',
      heroSubtitle: 'Designs exclusivos em aço galvanizado com corte a laser para transformar interiores, fachadas e espaços comerciais.',
      heroBtnCatalog: 'VER CATÁLOGO DIGITAL',
      heroBtnQuote: 'COTIZAR PELO WHATSAPP',
      trust1: 'Aço Galvanizado',
      trust2: 'Corte a Laser CNC',
      trust3: 'Medidas Sob Encomenda',
      trust4: 'Pintura Eletrostática',
      categoriesHeading: 'FAMÍLIAS DE DESIGN',
      categoriesSub: 'Explore nossas coleções exclusivas de corte a laser de alto padrão',
      applicationsHeading: 'ONDE VOCÊ PODE UTILIZÁ-LOS?',
      applicationsSub: 'Soluções arquitetônicas de alto impacto estético e funcional',
      specsHeading: 'ESPECIFICAÇÕES TÉCNICAS',
      specsSub: 'Máxima precisão industrial e durabilidade para interiores e exteriores',
      installationHeading: 'INSTALAÇÃO SIMPLES',
      installationSub: 'Processo de montagem e fixação em 6 etapas claras',
      installationBtn: 'SOLICITAR INSTALAÇÃO PROFISSIONAL',
      maintenanceHeading: 'RECOMENDAÇÕES DE MANUTENÇÃO',
      maintenanceSub: 'Diretrizes para garantir a máxima durabilidade e conservação do acabamento',
      pdfHeading: 'CATÁLOGOS EM PDF',
      pdfSub: 'Baixe o material de referência oficial da DECORA METAL',
      pdfEs: '🇵🇪 BAIXAR CATÁLOGO EM ESPANHOL',
      pdfPt: '🇧🇷 BAIXAR CATÁLOGO EM PORTUGUÊS',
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
    // Catálogo
    catalog: {
      title: 'Catálogo Digital 2026',
      subtitle: 'Coleção completa de mais de 186 designs em aço galvanizado com corte a laser de precisão',
      searchPlaceholder: 'Buscar por código (ex. G-01, O-27, M-12, A-05, N-01)...',
      allCategories: 'Todos',
      geometricos: 'Geométricos',
      geometricosDesc: 'Designs baseados em linhas, simetria e padrões estruturados.',
      modernos: 'Modernos',
      modernosDesc: 'Designs minimalistas, linhas limpas e elegância contemporânea.',
      organicos: 'Orgânicos',
      organicosDesc: 'Formas botânicas, folhas naturais e composições fluidas.',
      abstractos: 'Abstratos',
      abstractosDesc: 'Formas livres, tramas paramétricas e dinamismo visual.',
      cuadros: 'Quadros',
      cuadrosDesc: 'Arte de parede, natureza, silhuetas e peças exclusivas.',
      typeAll: 'Todos',
      typePanels: 'Painéis',
      typeCuadros: 'Quadros',
      viewDesign: 'Ver design',
      quoteDesign: 'COTIZAR ESTE DESIGN',
      quickView: 'Visualização Rápida',
      resultsCount: 'designs disponíveis',
      noResults: 'Nenhum design encontrado para a busca realizada.',
      clearFilters: 'Limpar busca e filtros',
      addToFavorites: 'Salvar favorito',
      removeFromFavorites: 'Remover dos favoritos',
      myFavorites: 'Meus Designs Selecionados',
      quoteFavorites: 'COTIZAR SELECIONADOS PELO WHATSAPP',
      emptyFavorites: 'Você ainda não selecionou nenhum design. Clique no coração (♡) em qualquer design para adicioná-lo.',
      selectedCount: 'designs selecionados',
      clearAllFavorites: 'Limpar seleção',
      specsTitle: 'Especificações Técnicas',
      materialLabel: 'Material',
      materialValue: 'Aço galvanizado de alta resistência estrutural',
      thicknessLabel: 'Espessura',
      thicknessValue: '2.0 mm padrão (1.5mm - 3.0mm sob consulta)',
      cuttingLabel: 'Corte',
      cuttingValue: 'Corte a laser CNC de fibra óptica',
      sizesLabel: 'Medidas disponíveis',
      finishesLabel: 'Acabamentos disponíveis',
      colorsLabel: 'Cores disponíveis',
      weightLabel: 'Peso aproximado',
      weightValue: '40–50 kg (segundo medidas e espessura)',
      applicationsLabel: 'Aplicações recomendadas',
      selectSize: 'Selecione a medida para a cotação:',
      selectColor: 'Selecione a cor / acabamento:',
      lifestylePhotos: 'Fotos do Projeto Instalado',
      technicalView: 'Vista de Corte a Laser / Blueprint',
      directUrl: 'Abrir Página Individual',
      prev: 'Design Anterior',
      next: 'Próximo Design',
      whatsappGreeting: 'Olá DecoraMetal, gostaria de cotizar o design',
      whatsappSize: 'Medida selecionada',
      whatsappColor: 'Cor selecionada',
      whatsappFinish: 'Acabamento',
      whatsappClosing: 'Gostaria de saber disponibilidade, prazo de fabricação e preço. Muito obrigado!',
      whatsappMultiGreeting: 'Olá DecoraMetal, gostaria de cotizar estes designs do catálogo web:',
    },
    // Aplicações
    applications: {
      sala: 'Sala e Sala de Jantar',
      salaDesc: 'Painéis decorativos de parede e planos de fundo de grande impacto.',
      dormitorio: 'Quartos',
      dormitorioDesc: 'Cabeceiras e divisórias que agregam textura e sofisticação.',
      oficina: 'Escritórios e Corporativo',
      oficinaDesc: 'Divisórias vazadas e painéis de marca com alto prestígio.',
      fachadas: 'Fachadas Exteriores',
      fachadasDesc: 'Revestimentos e brises metálicos com alta resistência ao tempo.',
      separadores: 'Divisórias de Ambientes',
      separadoresDesc: 'Divisão sutil de áreas mantendo iluminação e ventilação natural.',
      comerciales: 'Projetos Comerciais',
      comercialesDesc: 'Restaurantes, hotéis, spas e centros comerciais.',
    },
    // Passos de instalação
    installation: {
      step1Title: 'Preparar a superfície',
      step1Desc: 'Verificar nivelamento, prumo e resistência da parede ou estrutura suporte.',
      step2Title: 'Medir e marcar',
      step2Desc: 'Traçar com precisão os pontos de fixação conforme os furos do painel.',
      step3Title: 'Posicionar o primeiro painel',
      step3Desc: 'Posicionar o módulo inicial garantindo perfeito alinhamento.',
      step4Title: 'Fixar firmemente',
      step4Desc: 'Inserir parafusos estruturais ou chumbadores conforme o tipo de base.',
      step5Title: 'Ajustar as junções',
      step5Desc: 'Modular as juntas entre módulos para garantir a continuidade do padrão.',
      step6Title: 'Realizar acabamento',
      step6Desc: 'Instalar acabamentos, verificar torque de fixação e limpar o painel.',
    },
    // Manutenção
    maintenance: {
      tip1: 'Limpar periodicamente com pano macio umedecido em água e sabão neutro.',
      tip2: 'Evitar produtos abrasivos, esponjas de aço ou solventes químicos agressivos.',
      tip3: 'Fazer inspeção anual dos pontos de ancoragem e parafusos de fixação.',
      tip4: 'Evitar impactos fortes ou atrito com objetos pontiagudos.',
      tip5: 'Em áreas externas ou litorâneas, revisar anualmente a vedação das juntas.',
    },
    // Contacto
    contacto: {
      titulo: 'Contato e Atendimento Direto',
      brasil: 'Brasil',
      peru: 'Peru',
      telefono: 'Telefone',
      email: 'Email',
      direccion: 'Endereço',
      formularioContacto: 'Formulário de Contato',
      nombre: 'Nome Completo',
      mensaje: 'Mensagem ou Consulta',
      enviar: 'Enviar Mensagem',
      gracias: 'Obrigado pela sua mensagem. Entraremos em contato em breve.',
      brasiltlf: '+55 (15) 99841-2558',
      brasilmail: 'contato@decorametal.shop',
      brasildir: 'São Paulo, Brasil',
      perutlf: '+51 954 995 089',
      perumail: 'contacto@decorametal.shop',
      perudir: 'Ate, Lima, Peru',
    },
    // Footer
    footer: {
      description: 'Fabricação e design de painéis decorativos metálicos, corte a laser e arquitetura em metal de alto padrão no Brasil e Peru.',
      products: 'Catálogo',
      services: 'Serviços',
      legal: 'Legal',
      contact: 'Contato',
      terms: 'Termos e Condições',
      privacy: 'Política de Privacidade',
      cookies: 'Política de Cookies',
      allRights: 'Todos os direitos reservados.',
      countries: 'Operamos no Brasil e Peru',
    },
    // Servicios
    servicios: {
      titulo: 'Nossos Serviços Especializados',
      planos: 'Plantas e Design CNC',
      planosDesc: 'Desenvolvimento em CAD e modelagem técnica 2D/3D para corte e dobra de metais de alta precisão.',
      cortesLaser: 'Corte a Laser de Precisão',
      cortesLaserDesc: 'Tecnologia de corte a laser CNC em aço galvanizado, inox e chapas com tolerâncias milimétricas.',
      estructuras: 'Estruturas e Dobra',
      estructurasDesc: 'Fabricação, dobra e montagem de estruturas metálicas robustas para projetos arquitetônicos.',
    },
    // Botões produtos
    productos: {
      descargarCatalogo: 'Baixar Informações',
    },
    whatsapp: {
      brasil: 'WhatsApp Brasil',
      peru: 'WhatsApp Peru',
      tooltip: 'Falar pelo WhatsApp',
    },
  },
};

// WhatsApp numbers with correct international dialing codes
export const WHATSAPP_NUMBERS = {
  brasil: '5515998412558',
  peru: '51954995089',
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