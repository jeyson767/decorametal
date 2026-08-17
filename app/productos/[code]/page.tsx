import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ALL_PRODUCTS, getProductByCode } from '@/lib/data/products';
import { ProductDetailPageClient } from './ProductDetailPageClient';

interface Props {
  params: Promise<{
    code: string;
  }>;
}

export async function generateStaticParams() {
  return ALL_PRODUCTS.map((product) => ({
    code: product.code.toLowerCase(),
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const resolvedParams = await params;
  const product = getProductByCode(resolvedParams.code);

  if (!product) {
    return {
      title: 'Diseño no encontrado | DecoraMetal',
    };
  }

  const title = `${product.name.es} (${product.code}) | DecoraMetal Paneles Decorativos`;
  const description = `${product.description.es} Fabricado en acero galvanizado con corte láser CNC de precisión para interiores y exteriores.`;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: 'website',
      url: `https://decorametal.shop/productos/${product.code.toLowerCase()}`,
      images: [
        {
          url: product.image || (product.lifestyleImages && product.lifestyleImages[0]) || 'https://decorametal.shop/logo.png',
          width: 1200,
          height: 630,
          alt: `${product.name.es} - ${product.code}`,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [product.image || 'https://decorametal.shop/logo.png'],
    },
    alternates: {
      canonical: `https://decorametal.shop/productos/${product.code.toLowerCase()}`,
    },
  };
}

export default async function ProductDetailPage({ params }: Props) {
  const resolvedParams = await params;
  const product = getProductByCode(resolvedParams.code);

  if (!product) {
    notFound();
  }

  // Find index for prev/next navigation
  const currentIndex = ALL_PRODUCTS.findIndex((p) => p.code.toLowerCase() === resolvedParams.code.toLowerCase());
  const prevProduct = currentIndex > 0 ? ALL_PRODUCTS[currentIndex - 1] : null;
  const nextProduct = currentIndex < ALL_PRODUCTS.length - 1 ? ALL_PRODUCTS[currentIndex + 1] : null;

  return (
    <ProductDetailPageClient
      product={product}
      prevProductCode={prevProduct?.code}
      nextProductCode={nextProduct?.code}
    />
  );
}
