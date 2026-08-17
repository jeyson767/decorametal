import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { LanguageProvider } from './context/LanguageContext'
import { ThemeProvider } from './context/ThemeContext'
import { Navbar } from '@/components/Navbar'
import { Footer } from '@/components/Footer'
import { WhatsAppButton } from '@/components/WhatsAppButton'
import { PdfFloatingButton } from '@/components/PdfFloatingButton'
import './globals.css'

// Configuración de fuentes estilo tipografía nativa de Apple
const geistSans = Geist({
  subsets: ["latin"],
  variable: "--font-geist-sans",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
});

// MARCO DE SEO TÉCNICO INTERNACIONAL DE ALTA FIDELIDAD
export const metadata: Metadata = {
  metadataBase: new URL('https://decorametal.shop'), // Evita errores de URL relativas en el rastreador de Google
  title: 'DecoraMetal - Paneles Decorativos Metálicos Premium',
  description: 'Paneles decorativos metálicos de diseño, cuadros de metal exclusivos y servicios industriales de corte láser. Soluciones premium de decoración arquitectónica para interiores y exteriores en Brasil y Perú.',
  keywords: ['decoración metálica', 'paneles decorativos', 'cuadros metal', 'corte láser', 'estructuras metálicas', 'paneles calados', 'arquitectura en metal', 'DecoraMetal', 'Brasil', 'Perú', 'decorametal.shop'],
  authors: [{ name: 'DecoraMetal' }],
  creator: 'DecoraMetal',
  publisher: 'DecoraMetal',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-snippet': -1,
      'max-image-preview': 'large',
      'max-video-preview': -1,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'es_ES',
    url: 'https://decorametal.shop',
    siteName: 'DecoraMetal',
    title: 'DecoraMetal - Paneles Decorativos Metálicos Premium',
    description: 'Soluciones estéticas y arquitectónicas en metal con acabado de alta gama para proyectos residenciales y comerciales.',
    images: [
      {
        url: 'https://decorametal.shop/logo.png',
        width: 1200,
        height: 630,
        alt: 'DecoraMetal - Paneles Decorativos Metálicos Premium',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'DecoraMetal - Paneles Decorativos Metálicos Premium',
    description: 'Decoración arquitectónica y metalúrgica premium para interiores y exteriores.',
    images: ['https://decorametal.shop/logo.png'],
  },
  icons: {
    icon: [
      {
        url: '/logo.png',
        type: 'image/svg+xml',
      },
    ],
    apple: '/logo.png',
  },
  alternates: {
    canonical: 'https://decorametal.shop',
    languages: {
      'es-ES': 'https://decorametal.shop',
      'pt-BR': 'https://decorametal.shop',
    },
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    // 'scroll-smooth' e inyección de variables de tipografía fluida
    <html lang="es" className={`dark ${geistSans.variable} ${geistMono.variable} scroll-smooth`}>
      <head>
        {/* CORRECCIÓN DE SEO: Estructura Schema.org apuntando al dominio correcto (.shop) */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Organization',
              name: 'DecoraMetal',
              url: 'https://decorametal.shop',
              logo: 'https://decorametal.shop/logo.png',
              description: 'Paneles decorativos metálicos premium y soluciones de decoración arquitectónica para interiores y exteriores.',
              sameAs: [
                'https://www.facebook.com/decorametal',
                'https://www.instagram.com/decorametal',
              ],
              areaServed: [
                {
                  '@type': 'Country',
                  name: 'Brazil',
                },
                {
                  '@type': 'Country',
                  name: 'Peru',
                },
              ],
              contactPoint: {
                '@type': 'ContactPoint',
                contactType: 'Customer Service',
                telephone: '+55 (11) 98765-4321',
                areaServed: ['Brazil', 'Peru'],
              },
            }),
          }}
        />
      </head>
      {/* CAPA DE CUERPO INTEGRADA:
          - Eliminamos paddings y márgenes disruptivos en el techo.
          - 'font-sans' hereda directamente la optimización de Geist (tipo tipografía San Francisco de iOS).
          - Transiciones fluidas en el fondo para soportar la refracción del cristal líquido.
      */}
      <body className="font-sans antialiased bg-white dark:bg-slate-950 text-black dark:text-white relative flex flex-col min-h-screen transition-colors duration-500 m-0 p-0">
        <ThemeProvider>
          <LanguageProvider>
            {/* El Navbar flotará sobre el main inmersivo gracias a la configuración de cristal líquido */}
            <Navbar />
            
            {/* MAIN INMERSIVO: 'pt-0' asegura que el ImageSlider suba hasta el pixel cero sin bloques blancos */}
            <main className="relative flex-grow pt-0 w-full overflow-hidden">
              {children}
            </main>
            
            <Footer />
            <WhatsAppButton />
            <PdfFloatingButton />
          </LanguageProvider>
        </ThemeProvider>
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}