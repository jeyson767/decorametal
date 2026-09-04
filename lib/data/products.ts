import { ProductDesign, ProductCategory, ProductColor } from '../types/product';

export const PRODUCT_COLORS: ProductColor[] = [
  {
    id: 'negro-mate',
    name: { es: 'Negro Mate Texturizado', pt: 'Preto Fosco Texturizado' },
    hex: '#18181b',
  },
  {
    id: 'blanco-puro',
    name: { es: 'Blanco Puro Electrostático', pt: 'Branco Puro Eletrostático' },
    hex: '#f4f4f5',
  },
  {
    id: 'corten-oxido',
    name: { es: 'Acero Corten / Óxido Arquitectónico', pt: 'Aço Corten / Efeito Oxidado' },
    hex: '#9a3412',
  },
  {
    id: 'marron-bronce',
    name: { es: 'Marrón Bronce Metalizado', pt: 'Marrom Bronze Metalizado' },
    hex: '#78350f',
  },
  {
    id: 'galvanizado-natural',
    name: { es: 'Acero Galvanizado Natural', pt: 'Aço Galvanizado Natural' },
    hex: '#71717a',
  },
];

export const STANDARD_SIZES = [
  '1.00 × 1.20 m',
  '2.00 × 1.20 m',
  '3.00 × 1.20 m',
  'Medida personalizada / Sob medida',
];

// Colección EXCLUSIVA de productos con fotografías reales instaladas y fabricadas por DecoraMetal
export const ALL_PRODUCTS: ProductDesign[] = [
  {
    code: 'DM-01',
    name: {
      es: 'Panel aço Cortein para Terrazas y Exteriores', // correccion
      pt: 'Painel aço Cortein para Varandas e Exteriores', // correccion
    },
    category: 'organicos',
    type: 'panel',
    description: {
      es: 'Panel en acero galvanizado con acabado Corten arquitectónico, diseñado para cerramientos de terrazas, pérgolas y control solar.',
      pt: 'Painel em aço galvanizado com acabamento Corten arquitetônico, projetado para fechamentos de varandas, pérgolas e controle solar.',
    },
    image: '/images/1000055060.png',
    lifestyleImages: ['/images/1000055060.png', '/images/1000055065.png'],
    material: { es: 'Acero galvanizado de alta durabilidad', pt: 'Aço galvanizado de alta durabilidade' },
    thickness: '2.0 mm',
    cuttingMethod: { es: 'Corte láser CNC de fibra óptica', pt: 'Corte a laser CNC de fibra óptica' },
    finishes: [{ es: 'Pintura electrostática al horno / Efecto Corten', pt: 'Pintura eletrostática a pó / Efeito Corten' }],
    sizes: STANDARD_SIZES,
    weightApprox: '40–50 kg',
    applications: {
      es: ['Terrazas exteriores', 'Cerramientos perimetrales', 'Pérgolas y techos', 'Control solar'],
      pt: ['Varandas externas', 'Fechamentos perimétricos', 'Pérgolas e coberturas', 'Controle solar'],
    },
    featured: true,
  },
  {
    code: 'DM-02',
    name: {
      es: 'Celosía de Fachada Arquitectónica',
      pt: 'Painel de Fachada Arquitetônica',
    },
    category: 'modernos',
    type: 'panel',
    description: {
      es: 'Celosía metálica exterior de gran formato para fachadas comerciales y residenciales modernas con ventilación y paso de luz controlado.',
      pt: 'Brise metálico externo de grande formato para fachadas comerciais e residenciais modernas com ventilação e passagem de luz controlada.',
    },
    image: '/images/1000055122.jpg.jpeg',
    lifestyleImages: ['/images/1000055122.jpg.jpeg', '/images/1000060903.jpg.jpeg'],
    material: { es: 'Acero galvanizado anticorrosivo', pt: 'Aço galvanizado anticorrosivo' },
    thickness: '2.0 mm',
    cuttingMethod: { es: 'Corte láser CNC de alta precisión', pt: 'Corte a laser CNC de alta precisão' },
    finishes: [{ es: 'Pintura electrostática microtexturizada', pt: 'Pintura eletrostática microtexturizada' }],
    sizes: STANDARD_SIZES,
    weightApprox: '45–55 kg',
    applications: {
      es: ['Fachadas exteriores', 'Revestimientos arquitectónicos', 'Edificios comerciales', 'Celosías solares'],
      pt: ['Fachadas externas', 'Revestimentos arquitetônicos', 'Edifícios comerciais', 'Brises solares'],
    },
    featured: true,
  },
  {
    code: 'DM-03',
    name: {
      es: 'Divisor Geométrico de Sala y Ambientes',
      pt: 'Divisória Geométrica de Sala e Ambientes',
    },
    category: 'geometricos',
    type: 'panel',
    description: {
      es: 'Elegante divisor de ambientes con patrón semicircular geométrico, ideal para separar salas, comedores y halls sin perder iluminación.',
      pt: 'Elegante divisória de ambientes com padrão semicircular geométrico, ideal para separar salas, copas e halls sem perder luminosidade.',
    },
    image: '/images/1000055022.png',
    lifestyleImages: ['/images/1000055022.png'],
    material: { es: 'Acero galvanizado', pt: 'Aço galvanizado' },
    thickness: '2.0 mm',
    cuttingMethod: { es: 'Corte láser CNC', pt: 'Corte a laser CNC' },
    finishes: [{ es: 'Pintura electrostática negro mate / blanco', pt: 'Pintura eletrostática preto fosco / branco' }],
    sizes: STANDARD_SIZES,
    weightApprox: '42–48 kg',
    applications: {
      es: ['Separadores de sala', 'Comedores', 'Halls de entrada', 'Restaurantes'],
      pt: ['Divisórias de sala', 'Salas de jantar', 'Halls de entrada', 'Restaurantes'],
    },
    featured: true,
  },
  {
    code: 'DM-04',
    name: {
      es: 'Cerramiento Botánico para Jardín y Deck',
      pt: 'Fechamento Botânico para Jardim e Deck',
    },
    category: 'organicos',
    type: 'panel',
    description: {
      es: 'Cerramiento perimetral decorativo con diseño de hojas orgánicas, brindando privacidad y un aspecto natural y sofisticado en exteriores.',
      pt: 'Fechamento perimétrico decorativo com desenho de folhas orgânicas, proporcionando privacidade e um visual natural e sofisticado.',
    },
    image: '/images/1000055065.png',
    lifestyleImages: ['/images/1000055065.png', '/images/1000055060.png'],
    material: { es: 'Acero galvanizado para intemperie', pt: 'Aço galvanizado para intempérie' },
    thickness: '2.0 mm',
    cuttingMethod: { es: 'Corte láser CNC de fibra óptica', pt: 'Corte a laser CNC de fibra óptica' },
    finishes: [{ es: 'Pintura al horno resistente a rayos UV', pt: 'Pintura ao forno resistente a raios UV' }],
    sizes: STANDARD_SIZES,
    weightApprox: '40–50 kg',
    applications: {
      es: ['Cerramientos de jardín', 'Decks de piscina', 'Muros perimetrales', 'Terrazas'],
      pt: ['Fechamentos de jardim', 'Decks de piscina', 'Muros perimétricos', 'Varandas'],
    },
    featured: true,
  },
  {
    code: 'DM-05',
    name: {
      es: 'Fachada Comercial Iluminada de Alto Impacto',
      pt: 'Fachada Comercial Iluminada de Alto Impacto',
    },
    category: 'modernos',
    type: 'panel',
    description: {
      es: 'Revestimiento arquitectónico y fachada comercial con corte láser de precisión e iluminación nocturna para marcas y locales comerciales.',
      pt: 'Revestimento arquitetônico e fachada comercial com corte a laser de precisão e iluminação noturna para marcas e lojas.',
    },
    image: '/images/1000060903.jpg.jpeg',
    lifestyleImages: ['/images/1000060903.jpg.jpeg', '/images/1000060905.jpg.jpeg'],
    material: { es: 'Acero galvanizado estructural', pt: 'Aço galvanizado estrutural' },
    thickness: '2.0 mm',
    cuttingMethod: { es: 'Corte láser CNC industrial', pt: 'Corte a laser CNC industrial' },
    finishes: [{ es: 'Pintura electrostática al horno', pt: 'Pintura eletrostática ao forno' }],
    sizes: STANDARD_SIZES,
    weightApprox: '45–55 kg',
    applications: {
      es: ['Fachadas comerciales', 'Restaurantes', 'Hoteles', 'Tiendas retail'],
      pt: ['Fachadas comerciais', 'Restaurantes', 'Hotéis', 'Lojas de varejo'],
    },
    featured: true,
  },
  {
    code: 'DM-06',
    name: {
      es: 'Baranda y Escalera con Diseño Abstracto',
      pt: 'Guarda-Corpo e Escada com Design Abstrato',
    },
    category: 'abstractos',
    type: 'panel',
    description: {
      es: 'Paneles de protección y barandas para escaleras con patrón diagonal abstracto, combinando máxima seguridad estructural y diseño contemporáneo.',
      pt: 'Painéis de proteção e guarda-corpo para escadas com padrão diagonal abstrato, combinando segurança estrutural e design contemporâneo.',
    },
    image: '/images/1000055073.png',
    lifestyleImages: ['/images/1000055073.png'],
    material: { es: 'Acero galvanizado de alta resistencia', pt: 'Aço galvanizado de alta resistência' },
    thickness: '2.0 mm',
    cuttingMethod: { es: 'Corte láser CNC', pt: 'Corte a laser CNC' },
    finishes: [{ es: 'Negro mate texturizado', pt: 'Preto fosco texturizado' }],
    sizes: STANDARD_SIZES,
    weightApprox: '38–46 kg',
    applications: {
      es: ['Barandas de escalera', 'Pasamanos', 'Balcones residenciales', 'Mezzanines'],
      pt: ['Guarda-corpos de escada', 'Corrimãos', 'Varandas residenciais', 'Mezaninos'],
    },
    featured: true,
  },
  {
    code: 'DM-07',
    name: {
      es: 'Separador de Ambientes Follaje Botánico',
      pt: 'Divisória de Ambientes Folhagem Botânica',
    },
    category: 'organicos',
    type: 'panel',
    description: {
      es: 'Celosía decorativa con motivo de vegetación y hojas finamente caladas para divisiones ligeras y elegantes en salas y comedores.',
      pt: 'Brise decorativo com motivo de vegetação e folhas delicadamente vazadas para divisões leves e elegantes em salas.',
    },
    image: '/images/1000055121.png',
    lifestyleImages: ['/images/1000055121.png', '/images/1000055067.png'],
    material: { es: 'Acero galvanizado', pt: 'Aço galvanizado' },
    thickness: '2.0 mm',
    cuttingMethod: { es: 'Corte láser CNC de fibra óptica', pt: 'Corte a laser CNC de fibra óptica' },
    finishes: [{ es: 'Pintura electrostática al horno', pt: 'Pintura eletrostática ao forno' }],
    sizes: STANDARD_SIZES,
    weightApprox: '40–48 kg',
    applications: {
      es: ['Separadores de sala', 'Dormitorios', 'Spas y centros estéticos', 'Oficinas'],
      pt: ['Divisórias de sala', 'Dormitórios', 'Spas e clínicas', 'Escritórios'],
    },
    featured: true,
  },
  {
    code: 'DM-08',
    name: {
      es: 'Cuadro Retroiluminado Rosa de los Vientos',
      pt: 'Quadro Retroiluminado Rosa dos Ventos',
    },
    category: 'cuadros',
    type: 'cuadro',
    description: {
      es: 'Cuadro mural circular en metal con corte láser de la Rosa de los Vientos, preparado para retroiluminación LED cálida o fría.',
      pt: 'Quadro mural circular em metal com corte a laser da Rosa dos Ventos, preparado para retroiluminação LED quente ou fria.',
    },
    image: '/images/1000054843.png',
    lifestyleImages: ['/images/1000054843.png'],
    material: { es: 'Acero galvanizado', pt: 'Aço galvanizado' },
    thickness: '2.0 mm',
    cuttingMethod: { es: 'Corte láser CNC de precisión', pt: 'Corte a laser CNC de precisão' },
    finishes: [{ es: 'Negro mate / Bronce', pt: 'Preto fosco / Bronze' }],
    sizes: ['0.80 × 0.80 m', '1.00 × 1.00 m', '1.20 × 1.20 m', 'Medida personalizada'],
    weightApprox: '15–25 kg',
    applications: {
      es: ['Salas principales', 'Terrazas techadas', 'Lobbies', 'Dormitorios'],
      pt: ['Salas principais', 'Varandas cobertas', 'Lobbies', 'Dormitórios'],
    },
    featured: true,
  },
  {
    code: 'DM-09',
    name: {
      es: 'Cuadro Mural Árbol de la Vida',
      pt: 'Quadro Mural Árvore da Vida',
    },
    category: 'cuadros',
    type: 'cuadro',
    description: {
      es: 'Arte mural metálico en corte láser con diseño simbólico del Árbol de la Vida, acabado premium para interiores y exteriores.',
      pt: 'Arte mural metálica em corte a laser com design simbólico da Árvore da Vida, acabamento premium para interiores e exteriores.',
    },
    image: '/images/1000054842.png',
    lifestyleImages: ['/images/1000054842.png'],
    material: { es: 'Acero galvanizado', pt: 'Aço galvanizado' },
    thickness: '2.0 mm',
    cuttingMethod: { es: 'Corte láser CNC', pt: 'Corte a laser CNC' },
    finishes: [{ es: 'Pintura electrostática negro mate / dorado', pt: 'Pintura eletrostática preto fosco / dourado' }],
    sizes: ['0.80 × 0.80 m', '1.00 × 1.00 m', '1.20 × 1.20 m', 'Medida personalizada'],
    weightApprox: '15–22 kg',
    applications: {
      es: ['Salas de estar', 'Entradas principales', 'Terrazas', 'Paredes de acento'],
      pt: ['Salas de estar', 'Entradas principais', 'Varandas', 'Paredes de destaque'],
    },
    featured: true,
  },
  {
    code: 'DM-10',
    name: {
      es: 'Panel Escultura Metálica Decorativa',
      pt: 'Painel Escultura Metálica Decorativa',
    },
    category: 'cuadros',
    type: 'cuadro',
    description: {
      es: 'Pieza de arte mural escultórico en metal de gran formato para proyectos residenciales y recepciones hoteleras.',
      pt: 'Peça de arte mural escultórica em metal de grande formato para projetos residenciais e recepções de hotéis.',
    },
    image: '/images/1000054844.png',
    lifestyleImages: ['/images/1000054844.png'],
    material: { es: 'Acero galvanizado', pt: 'Aço galvanizado' },
    thickness: '2.0 mm',
    cuttingMethod: { es: 'Corte láser CNC', pt: 'Corte a laser CNC' },
    finishes: [{ es: 'Pintura al horno', pt: 'Pintura ao forno' }],
    sizes: ['1.00 × 1.00 m', '1.20 × 1.20 m', 'Medida personalizada'],
    weightApprox: '18–28 kg',
    applications: {
      es: ['Recepciones', 'Muros de sala', 'Halls de edificios', 'Restaurantes'],
      pt: ['Recepções', 'Muros de sala', 'Halls de edifícios', 'Restaurantes'],
    },
  },
  {
    code: 'DM-11',
    name: {
      es: 'Panel Moderno de Revestimiento Exterior',
      pt: 'Painel Moderno de Revestimento Externo',
    },
    category: 'modernos',
    type: 'panel',
    description: {
      es: 'Panel modular arquitectónico para revestimiento de muros ciegos, muros de ingreso y fachadas contemporáneas.',
      pt: 'Painel modular arquitetônico para revestimento de paredes cegas, muros de entrada e fachadas contemporâneas.',
    },
    image: '/images/1000054945.png',
    lifestyleImages: ['/images/1000054945.png'],
    material: { es: 'Acero galvanizado anticorrosivo', pt: 'Aço galvanizado anticorrosivo' },
    thickness: '2.0 mm',
    cuttingMethod: { es: 'Corte láser CNC', pt: 'Corte a laser CNC' },
    finishes: [{ es: 'Pintura electrostática al horno', pt: 'Pintura eletrostática ao forno' }],
    sizes: STANDARD_SIZES,
    weightApprox: '40–50 kg',
    applications: {
      es: ['Revestimiento de muros', 'Fachadas residenciales', 'Entradas vehiculares'],
      pt: ['Revestimento de paredes', 'Fachadas residenciais', 'Entradas veiculares'],
    },
  },
  {
    code: 'DM-12',
    name: {
      es: 'Celosía Geométrica Minimalista',
      pt: 'Brise Geométrico Minimalista',
    },
    category: 'geometricos',
    type: 'panel',
    description: {
      es: 'Celosía de módulos lineales para división visual y control de corrientes de aire en balcones y terrazas.',
      pt: 'Brise de módulos lineares para divisão visual e controle de ventilação em varandas e sacadas.',
    },
    image: '/images/1000054947.png',
    lifestyleImages: ['/images/1000054947.png'],
    material: { es: 'Acero galvanizado', pt: 'Aço galvanizado' },
    thickness: '2.0 mm',
    cuttingMethod: { es: 'Corte láser CNC', pt: 'Corte a laser CNC' },
    finishes: [{ es: 'Negro mate / Blanco puro', pt: 'Preto fosco / Branco puro' }],
    sizes: STANDARD_SIZES,
    weightApprox: '42–48 kg',
    applications: {
      es: ['Balcones', 'Terrazas', 'Separadores de ambientes', 'Jardines'],
      pt: ['Sacadas', 'Varandas', 'Divisórias de ambientes', 'Jardins'],
    },
  },
  {
    code: 'DM-13',
    name: {
      es: 'Pérgola y Techo Pergolado de Sombra',
      pt: 'Pérgola e Cobertura Vazada de Sombra',
    },
    category: 'modernos',
    type: 'panel',
    description: {
      es: 'Techo pergolado metálico con corte láser que proyecta sombras dinámicas y reduce la radiación solar directa.',
      pt: 'Cobertura de pérgola metálica com corte a laser que projeta sombras dinâmicas e reduz a incidência solar direta.',
    },
    image: '/images/1000054948.png',
    lifestyleImages: ['/images/1000054948.png'],
    material: { es: 'Acero galvanizado estructural', pt: 'Aço galvanizado estrutural' },
    thickness: '2.0 mm',
    cuttingMethod: { es: 'Corte láser CNC de fibra óptica', pt: 'Corte a laser CNC de fibra óptica' },
    finishes: [{ es: 'Pintura electrostática al horno resistente a la intemperie', pt: 'Pintura eletrostática resistente a intempéries' }],
    sizes: STANDARD_SIZES,
    weightApprox: '45–55 kg',
    applications: {
      es: ['Pérgolas de terraza', 'Cocheras', 'Patios interiores', 'Zonas de parrilla'],
      pt: ['Pérgolas de varanda', 'Garagens', 'Pátios internos', 'Áreas gourmet'],
    },
    featured: true,
  },
  {
    code: 'DM-14',
    name: {
      es: 'Panel de Sombra y Privacidad Perimetral',
      pt: 'Painel de Sombra e Privacidade Perimétrica',
    },
    category: 'modernos',
    type: 'panel',
    description: {
      es: 'Panel decorativo exterior para zonas de descanso, patios y cerramientos residenciales.',
      pt: 'Painel decorativo externo para áreas de descanso, pátios e fechamentos residenciais.',
    },
    image: '/images/1000054949.png',
    lifestyleImages: ['/images/1000054949.png'],
    material: { es: 'Acero galvanizado', pt: 'Aço galvanizado' },
    thickness: '2.0 mm',
    cuttingMethod: { es: 'Corte láser CNC', pt: 'Corte a laser CNC' },
    finishes: [{ es: 'Pintura electrostática', pt: 'Pintura eletrostática' }],
    sizes: STANDARD_SIZES,
    weightApprox: '40–48 kg',
    applications: {
      es: ['Patios', 'Terrazas', 'Muros divisorios', 'Jardines'],
      pt: ['Pátios', 'Varandas', 'Muros divisórios', 'Jardins'],
    },
  },
  {
    code: 'DM-15',
    name: {
      es: 'Panel Divisor Texturizado para Oficinas',
      pt: 'Painel Divisório Texturizado para Escritórios',
    },
    category: 'abstractos',
    type: 'panel',
    description: {
      es: 'Panel divisor para zonificación en oficinas, coworkings y salas de conferencias, combinando diseño y acústica.',
      pt: 'Painel divisório para zoneamento em escritórios, coworkings e salas de reunião, unindo design e acústica.',
    },
    image: '/images/1000054984.png',
    lifestyleImages: ['/images/1000054984.png'],
    material: { es: 'Acero galvanizado', pt: 'Aço galvanizado' },
    thickness: '2.0 mm',
    cuttingMethod: { es: 'Corte láser CNC', pt: 'Corte a laser CNC' },
    finishes: [{ es: 'Pintura electrostática al horno', pt: 'Pintura eletrostática ao forno' }],
    sizes: STANDARD_SIZES,
    weightApprox: '40–50 kg',
    applications: {
      es: ['Oficinas', 'Coworkings', 'Zonas de recepción', 'Salas de reuniones'],
      pt: ['Escritórios', 'Coworkings', 'Áreas de recepção', 'Salas de reunião'],
    },
  },
  {
    code: 'DM-16',
    name: {
      es: 'Muro Decorativo de Acento Interior',
      pt: 'Painel Decorativo de Destaque Interior',
    },
    category: 'geometricos',
    type: 'panel',
    description: {
      es: 'Revestimiento metálico para fondos de TV, muros principales y cabeceras con acabados satinados.',
      pt: 'Revestimento metálico para painéis de TV, paredes principais e cabeceiras com acabamento acetinado.',
    },
    image: '/images/1000054989.png',
    lifestyleImages: ['/images/1000054989.png'],
    material: { es: 'Acero galvanizado', pt: 'Aço galvanizado' },
    thickness: '2.0 mm',
    cuttingMethod: { es: 'Corte láser CNC', pt: 'Corte a laser CNC' },
    finishes: [{ es: 'Pintura electrostática negro mate / bronce', pt: 'Pintura eletrostática preto fosco / bronze' }],
    sizes: STANDARD_SIZES,
    weightApprox: '42–48 kg',
    applications: {
      es: ['Fondo de TV', 'Salas', 'Dormitorios', 'Lobbies'],
      pt: ['Painel de TV', 'Salas', 'Dormitórios', 'Lobbies'],
    },
  },
  {
    code: 'DM-17',
    name: {
      es: 'Celosía Urbana Geométrica',
      pt: 'Brise Urbano Geométrico',
    },
    category: 'geometricos',
    type: 'panel',
    description: {
      es: 'Panel con módulo geométrico repetitivo para fachadas, balcones y mamparas de diseño.',
      pt: 'Painel com módulo geométrico repetitivo para fachadas, sacadas e divisórias de design.',
    },
    image: '/images/1000054996.png',
    lifestyleImages: ['/images/1000054996.png'],
    material: { es: 'Acero galvanizado', pt: 'Aço galvanizado' },
    thickness: '2.0 mm',
    cuttingMethod: { es: 'Corte láser CNC', pt: 'Corte a laser CNC' },
    finishes: [{ es: 'Pintura al horno', pt: 'Pintura ao forno' }],
    sizes: STANDARD_SIZES,
    weightApprox: '40–48 kg',
    applications: {
      es: ['Fachadas', 'Balcones', 'Divisiones interiores'],
      pt: ['Fachadas', 'Sacadas', 'Divisões interiores'],
    },
  },
  {
    code: 'DM-18',
    name: {
      es: 'Panel Separador Visual para Coworking',
      pt: 'Painel Divisório Visual para Coworking',
    },
    category: 'abstractos',
    type: 'panel',
    description: {
      es: 'Mampara divisoria abstracta que delimita puestos de trabajo manteniendo la fluidez lumínica del espacio.',
      pt: 'Divisória abstrata que delimita estações de trabalho mantendo a fluidez lumínica do ambiente.',
    },
    image: '/images/1000055006.png',
    lifestyleImages: ['/images/1000055006.png'],
    material: { es: 'Acero galvanizado', pt: 'Aço galvanizado' },
    thickness: '2.0 mm',
    cuttingMethod: { es: 'Corte láser CNC', pt: 'Corte a laser CNC' },
    finishes: [{ es: 'Pintura electrostática', pt: 'Pintura eletrostática' }],
    sizes: STANDARD_SIZES,
    weightApprox: '40–50 kg',
    applications: {
      es: ['Coworking', 'Oficinas abiertas', 'Restaurantes'],
      pt: ['Coworking', 'Escritórios abertos', 'Restaurantes'],
    },
  },
  {
    code: 'DM-19',
    name: {
      es: 'Panel Dinámico para Fachadas y Muros',
      pt: 'Painel Dinâmico para Fachadas e Muros',
    },
    category: 'modernos',
    type: 'panel',
    description: {
      es: 'Celosía metálica para exteriores con sombras proyectadas dinámicas a lo largo del día.',
      pt: 'Brise metálico para exteriores com sombras projetadas dinâmicas ao longo do dia.',
    },
    image: '/images/1000055049.png',
    lifestyleImages: ['/images/1000055049.png'],
    material: { es: 'Acero galvanizado', pt: 'Aço galvanizado' },
    thickness: '2.0 mm',
    cuttingMethod: { es: 'Corte láser CNC', pt: 'Corte a laser CNC' },
    finishes: [{ es: 'Pintura electrostática al horno', pt: 'Pintura eletrostática ao forno' }],
    sizes: STANDARD_SIZES,
    weightApprox: '42–50 kg',
    applications: {
      es: ['Fachadas exteriores', 'Terrazas', 'Patios'],
      pt: ['Fachadas externas', 'Varandas', 'Pátios'],
    },
  },
  {
    code: 'DM-20',
    name: {
      es: 'Panel Decorativo para Jardines y Patios',
      pt: 'Painel Decorativo para Jardins e Pátios',
    },
    category: 'organicos',
    type: 'panel',
    description: {
      es: 'Muro divisorio decorativo con alta resistencia a la corrosión y humedad, ideal para jardineras y muros verdes.',
      pt: 'Muro divisório decorativo com alta resistência à corrosão e umidade, ideal para jardineiras e jardins verticais.',
    },
    image: '/images/1000055055.png',
    lifestyleImages: ['/images/1000055055.png'],
    material: { es: 'Acero galvanizado para intemperie', pt: 'Aço galvanizado para intempérie' },
    thickness: '2.0 mm',
    cuttingMethod: { es: 'Corte láser CNC', pt: 'Corte a laser CNC' },
    finishes: [{ es: 'Pintura electrostática resistente a rayos UV', pt: 'Pintura eletrostática resistente a raios UV' }],
    sizes: STANDARD_SIZES,
    weightApprox: '40–48 kg',
    applications: {
      es: ['Jardines', 'Muros verdes', 'Zonas de piscina', 'Patios'],
      pt: ['Jardins', 'Jardins verticais', 'Áreas de piscina', 'Pátios'],
    },
  },
  {
    code: 'DM-21',
    name: {
      es: 'Panel Lounge de Piedras Orgánicas',
      pt: 'Painel Lounge de Pedras Orgânicas',
    },
    category: 'organicos',
    type: 'panel',
    description: {
      es: 'Panel decorativo inspirado en formas de cantos rodados orgánicos, perfecto para zonas de chimenea, salas lounge y spas.',
      pt: 'Painel decorativo inspirado em seixos e formas orgânicas, perfeito para áreas de lareira, lounges e spas.',
    },
    image: '/images/1000055067.png',
    lifestyleImages: ['/images/1000055067.png'],
    material: { es: 'Acero galvanizado', pt: 'Aço galvanizado' },
    thickness: '2.0 mm',
    cuttingMethod: { es: 'Corte láser CNC de fibra óptica', pt: 'Corte a laser CNC de fibra óptica' },
    finishes: [{ es: 'Pintura electrostática al horno', pt: 'Pintura eletrostática ao forno' }],
    sizes: STANDARD_SIZES,
    weightApprox: '40–50 kg',
    applications: {
      es: ['Salas lounge', 'Áreas de chimenea', 'Dormitorios', 'Spas'],
      pt: ['Salas lounge', 'Áreas de lareira', 'Dormitórios', 'Spas'],
    },
    featured: true,
  },
  {
    code: 'DM-22',
    name: {
      es: 'Revestimiento Comercial Moderno',
      pt: 'Revestimento Comercial Moderno',
    },
    category: 'modernos',
    type: 'panel',
    description: {
      es: 'Revestimiento metálico de fachada para locales gastronómicos, boutiques y centros comerciales.',
      pt: 'Revestimento metálico de fachada para restaurantes, boutiques e centros comerciais.',
    },
    image: '/images/1000055094.png',
    lifestyleImages: ['/images/1000055094.png'],
    material: { es: 'Acero galvanizado estructural', pt: 'Aço galvanizado estrutural' },
    thickness: '2.0 mm',
    cuttingMethod: { es: 'Corte láser CNC', pt: 'Corte a laser CNC' },
    finishes: [{ es: 'Pintura electrostática', pt: 'Pintura eletrostática' }],
    sizes: STANDARD_SIZES,
    weightApprox: '45–55 kg',
    applications: {
      es: ['Restaurantes', 'Boutiques', 'Locales comerciales', 'Edificios'],
      pt: ['Restaurantes', 'Boutiques', 'Lojas comerciais', 'Edifícios'],
    },
  },
  {
    code: 'DM-23',
    name: {
      es: 'Celosía Vertical de Privacidad para Balcones',
      pt: 'Brise Vertical de Privacidade para Sacadas',
    },
    category: 'geometricos',
    type: 'panel',
    description: {
      es: 'Celosía con líneas verticales elegantes para cerramiento de balcones y división de terrazas en edificios residenciales.',
      pt: 'Brise com linhas verticais elegantes para fechamento de sacadas e divisão de varandas em edifícios residenciais.',
    },
    image: '/images/1000055104.png',
    lifestyleImages: ['/images/1000055104.png'],
    material: { es: 'Acero galvanizado', pt: 'Aço galvanizado' },
    thickness: '2.0 mm',
    cuttingMethod: { es: 'Corte láser CNC', pt: 'Corte a laser CNC' },
    finishes: [{ es: 'Pintura al horno negro mate / blanco', pt: 'Pintura ao forno preto fosco / branco' }],
    sizes: STANDARD_SIZES,
    weightApprox: '40–48 kg',
    applications: {
      es: ['Balcones', 'Terrazas', 'Cerramientos verticales', 'Edificios'],
      pt: ['Sacadas', 'Varandas', 'Fechamentos verticais', 'Edifícios'],
    },
  },
  {
    code: 'DM-24',
    name: {
      es: 'Panel Cabecera Decorativo para Dormitorio',
      pt: 'Painel Cabeceira Decorativo para Dormitório',
    },
    category: 'organicos',
    type: 'panel',
    description: {
      es: 'Panel metálico para respaldo de cama o cabecera con opción de retroiluminación LED para un ambiente cálido y sofisticado.',
      pt: 'Painel metálico para cabeceira de cama com opção de retroiluminação LED para um ambiente aconchegante e sofisticado.',
    },
    image: '/images/1000055105.png',
    lifestyleImages: ['/images/1000055105.png'],
    material: { es: 'Acero galvanizado', pt: 'Aço galvanizado' },
    thickness: '2.0 mm',
    cuttingMethod: { es: 'Corte láser CNC', pt: 'Corte a laser CNC' },
    finishes: [{ es: 'Pintura electrostática negro mate / bronce', pt: 'Pintura eletrostática preto fosco / bronze' }],
    sizes: STANDARD_SIZES,
    weightApprox: '38–46 kg',
    applications: {
      es: ['Cabeceras de cama', 'Dormitorios principales', 'Hoteles boutique'],
      pt: ['Cabeceiras de cama', 'Dormitórios principais', 'Hotéis boutique'],
    },
  },
  {
    code: 'DM-25',
    name: {
      es: 'Panel Abstracto para Interiores',
      pt: 'Painel Abstrato para Interiores',
    },
    category: 'abstractos',
    type: 'panel',
    description: {
      es: 'Panel decorativo con corte láser asimétrico para revestimiento de muros en salas, comedores y zonas de recepción.',
      pt: 'Painel decorativo com corte a laser assimétrico para revestimento de paredes em salas e recepções.',
    },
    image: '/images/1000055119.png',
    lifestyleImages: ['/images/1000055119.png'],
    material: { es: 'Acero galvanizado', pt: 'Aço galvanizado' },
    thickness: '2.0 mm',
    cuttingMethod: { es: 'Corte láser CNC', pt: 'Corte a laser CNC' },
    finishes: [{ es: 'Pintura electrostática', pt: 'Pintura eletrostática' }],
    sizes: STANDARD_SIZES,
    weightApprox: '40–48 kg',
    applications: {
      es: ['Salas', 'Comedores', 'Revestimiento mural', 'Oficinas'],
      pt: ['Salas', 'Salas de jantar', 'Revestimento mural', 'Escritórios'],
    },
  },
  {
    code: 'DM-26',
    name: {
      es: 'Mampara Corporativa de Privacidad',
      pt: 'Divisória Corporativa de Privacidade',
    },
    category: 'modernos',
    type: 'panel',
    description: {
      es: 'Mamparas divisorias para oficinas corporativas, clínicas, spas y áreas comerciales de atención al cliente.',
      pt: 'Divisórias para escritórios corporativos, clínicas, spas e áreas comerciais de atendimento ao cliente.',
    },
    image: '/images/1000060908.jpg.jpeg',
    lifestyleImages: ['/images/1000060908.jpg.jpeg'],
    material: { es: 'Acero galvanizado de alta resistencia', pt: 'Aço galvanizado de alta resistência' },
    thickness: '2.0 mm',
    cuttingMethod: { es: 'Corte láser CNC', pt: 'Corte a laser CNC' },
    finishes: [{ es: 'Pintura electrostática microtexturizada', pt: 'Pintura eletrostática microtexturizada' }],
    sizes: STANDARD_SIZES,
    weightApprox: '42–50 kg',
    applications: {
      es: ['Oficinas corporativas', 'Spas y estéticas', 'Clínicas', 'Bancos'],
      pt: ['Escritórios corporativos', 'Spas e estética', 'Clínicas', 'Bancos'],
    },
  },
  {
    code: 'DM-27',
    name: {
      es: 'Letrero y Escudo Corporativo CNC',
      pt: 'Letreiro e Brasão Corporativo CNC',
    },
    category: 'cuadros',
    type: 'cuadro',
    description: {
      es: 'Fabricación de logotipos, escudos y letras volumétricas en acero galvanizado con corte láser CNC para fachadas y recepciones.',
      pt: 'Fabricação de logotipos, brasões e letreiros em aço galvanizado com corte a laser CNC para fachadas e recepções.',
    },
    image: '/images/1000060904.jpg.jpeg',
    lifestyleImages: ['/images/1000060904.jpg.jpeg'],
    material: { es: 'Acero galvanizado', pt: 'Aço galvanizado' },
    thickness: '2.0 mm',
    cuttingMethod: { es: 'Corte láser CNC de alta definición', pt: 'Corte a laser CNC de alta definição' },
    finishes: [{ es: 'Pintura al horno personalizada', pt: 'Pintura ao forno personalizada' }],
    sizes: ['0.80 × 0.80 m', '1.00 × 1.00 m', 'Medida personalizada'],
    weightApprox: '15–25 kg',
    applications: {
      es: ['Logotipos corporativos', 'Recepciones', 'Fachadas de empresas'],
      pt: ['Logotipos corporativos', 'Recepções', 'Fachadas de empresas'],
    },
  },
  {
    code: 'DM-28',
    name: {
      es: 'Rótulo Comercial Retroiluminado',
      pt: 'Rótulo Comercial Retroiluminado',
    },
    category: 'cuadros',
    type: 'cuadro',
    description: {
      es: 'Rótulos y letreros exteriores en metal con iluminación frontal o posterior para máxima visibilidad comercial nocturna.',
      pt: 'Letreiros e rótulos externos em metal com iluminação frontal ou traseira para máxima visibilidade noturna.',
    },
    image: '/images/1000060905.jpg.jpeg',
    lifestyleImages: ['/images/1000060905.jpg.jpeg'],
    material: { es: 'Acero galvanizado anticorrosivo', pt: 'Aço galvanizado anticorrosivo' },
    thickness: '2.0 mm',
    cuttingMethod: { es: 'Corte láser CNC', pt: 'Corte a laser CNC' },
    finishes: [{ es: 'Pintura electrostática al horno', pt: 'Pintura eletrostática ao forno' }],
    sizes: ['1.00 × 0.60 m', '1.50 × 0.80 m', 'Medida personalizada'],
    weightApprox: '18–30 kg',
    applications: {
      es: ['Letreros comerciales', 'Restaurantes', 'Locales', 'Edificios'],
      pt: ['Letreiros comerciais', 'Restaurantes', 'Lojas', 'Edifícios'],
    },
  },
  {
    code: 'DM-29',
    name: {
      es: 'Fachada Comercial de Marca',
      pt: 'Fachada Comercial de Marca',
    },
    category: 'modernos',
    type: 'panel',
    description: {
      es: 'Revestimiento arquitectónico para fachadas corporativas con corte láser de patrones y logos integrados.',
      pt: 'Revestimento arquitetônico para fachadas corporativas com corte a laser de padrões e logotipos integrados.',
    },
    image: '/images/1000060907.jpg.jpeg',
    lifestyleImages: ['/images/1000060907.jpg.jpeg'],
    material: { es: 'Acero galvanizado estructural', pt: 'Aço galvanizado estrutural' },
    thickness: '2.0 mm',
    cuttingMethod: { es: 'Corte láser CNC industrial', pt: 'Corte a laser CNC industrial' },
    finishes: [{ es: 'Pintura electrostática', pt: 'Pintura eletrostática' }],
    sizes: STANDARD_SIZES,
    weightApprox: '45–55 kg',
    applications: {
      es: ['Fachadas comerciales', 'Concesionarias', 'Hoteles'],
      pt: ['Fachadas comerciais', 'Concessionárias', 'Hotéis'],
    },
  },
  {
    code: 'DM-30',
    name: {
      es: 'Panel de Corte Láser Pulido',
      pt: 'Painel de Corte a Laser Polido',
    },
    category: 'geometricos',
    type: 'panel',
    description: {
      es: 'Panel con acabado galvanizado pulido y corte láser de bordes lisos sin rebabas para aplicaciones de alta precisión.',
      pt: 'Painel com acabamento galvanizado polido e corte a laser de bordas limpas sem rebarbas.',
    },
    image: '/images/1000055131.jpg.jpeg',
    lifestyleImages: ['/images/1000055131.jpg.jpeg'],
    material: { es: 'Acero galvanizado', pt: 'Aço galvanizado' },
    thickness: '2.0 mm',
    cuttingMethod: { es: 'Corte láser CNC de fibra óptica', pt: 'Corte a laser CNC de fibra óptica' },
    finishes: [{ es: 'Galvanizado natural / Pintura electrostática', pt: 'Galvanizado natural / Pintura eletrostática' }],
    sizes: STANDARD_SIZES,
    weightApprox: '42–48 kg',
    applications: {
      es: ['Divisiones de ambientes', 'Fachadas', 'Muros decorativos'],
      pt: ['Divisórias de ambientes', 'Fachadas', 'Muros decorativos'],
    },
  },
  {
    code: 'DM-31',
    name: {
      es: 'Panel Decorativo Floral para Terrazas',
      pt: 'Painel Decorativo Floral para Varandas',
    },
    category: 'organicos',
    type: 'panel',
    description: {
      es: 'Diseño floral y hojas caladas en corte láser, ideal para terrazas, pérgolas y jardines residenciales.',
      pt: 'Design floral e folhas vazadas em corte a laser, ideal para varandas, pérgolas e jardins residenciais.',
    },
    image: '/images/1000045317.jpg.jpeg',
    lifestyleImages: ['/images/1000045317.jpg.jpeg'],
    material: { es: 'Acero galvanizado anticorrosivo', pt: 'Aço galvanizado anticorrosivo' },
    thickness: '2.0 mm',
    cuttingMethod: { es: 'Corte láser CNC', pt: 'Corte a laser CNC' },
    finishes: [{ es: 'Pintura electrostática al horno', pt: 'Pintura eletrostática ao forno' }],
    sizes: STANDARD_SIZES,
    weightApprox: '38–46 kg',
    applications: {
      es: ['Terrazas', 'Patios', 'Jardines', 'Muros exteriores'],
      pt: ['Varandas', 'Pátios', 'Jardins', 'Muros externos'],
    },
  },
];

// Métodos de consulta
export function getProductByCode(code: string): ProductDesign | undefined {
  const cleanCode = code.toUpperCase().trim();
  return ALL_PRODUCTS.find((p) => p.code.toUpperCase() === cleanCode);
}

export function getProductsByCategory(category: ProductCategory | 'todos'): ProductDesign[] {
  if (category === 'todos') return ALL_PRODUCTS;
  return ALL_PRODUCTS.filter((p) => p.category === category);
}

export function searchProducts(query: string, category?: string): ProductDesign[] {
  let list = ALL_PRODUCTS;
  if (category && category !== 'todos') {
    list = list.filter((p) => p.category === category);
  }
  if (!query.trim()) return list;

  const q = query.toLowerCase().trim();
  return list.filter(
    (p) =>
      p.code.toLowerCase().includes(q) ||
      p.name.es.toLowerCase().includes(q) ||
      p.name.pt.toLowerCase().includes(q) ||
      p.description.es.toLowerCase().includes(q) ||
      p.description.pt.toLowerCase().includes(q)
  );
}
