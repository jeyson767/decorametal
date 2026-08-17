export type ProductCategory = 'geometricos' | 'modernos' | 'organicos' | 'abstractos' | 'cuadros';

export type ProductType = 'panel' | 'cuadro';

export interface ProductColor {
  id: string;
  name: {
    es: string;
    pt: string;
  };
  hex: string;
}

export interface ProductDesign {
  code: string; // e.g. "G-01", "M-05", "O-27", "A-15", "N-01"
  name: {
    es: string;
    pt: string;
  };
  category: ProductCategory;
  type: ProductType;
  image?: string; // Optional direct image path (e.g. for real metal art)
  lifestyleImages?: string[]; // Ambient photos of installed projects
  patternType: string; // Key for the SVG pattern generator
  description: {
    es: string;
    pt: string;
  };
  material?: {
    es: string;
    pt: string;
  };
  thickness?: string;
  cuttingMethod?: {
    es: string;
    pt: string;
  };
  sizes?: string[];
  finishes?: {
    es: string[];
    pt: string[];
  };
  weightApprox?: string;
  applications?: {
    es: string[];
    pt: string[];
  };
}

export interface QuoteSelection {
  code: string;
  size: string;
  color: string;
  finish: string;
  customNotes?: string;
}
