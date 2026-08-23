import './globals.css';
import ChatwootLoader from './ChatwootLoader'
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { AuthProvider } from '@/lib/auth-context';

const inter = Inter({ subsets: ['latin'], display: 'swap', variable: '--font-inter' });

export const metadata: Metadata = {
  metadataBase: new URL('https://propostas-comerciais-saas.vercel.app'),
  title: {
    default: 'Propostas.ai — Propostas comerciais profissionais geradas por IA em minutos',
    template: '%s | Propostas.ai',
  },
  description:
    'Crie propostas comerciais profissionais em minutos com Inteligência Artificial. Geração por IA, PDFs profissionais, assinatura digital, CRM, analytics e compartilhamento por link.',
  keywords: [
    'propostas comerciais',
    'geração de propostas com IA',
    'propostas com inteligência artificial',
    'assinatura digital',
    'CRM de vendas',
    'software de propostas',
    'proposta comercial automática',
    'PDF profissional',
  ],
  authors: [{ name: 'Propostas.ai' }],
  creator: 'Propostas.ai',
  publisher: 'Propostas.ai',
  alternates: {
    canonical: 'https://propostas-comerciais-saas.vercel.app',
  },
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    url: 'https://propostas-comerciais-saas.vercel.app',
    siteName: 'Propostas.ai',
    title: 'Propostas.ai — Propostas comerciais profissionais geradas por IA em minutos',
    description:
      'Crie propostas comerciais profissionais em minutos com Inteligência Artificial. Geração por IA, PDFs profissionais, assinatura digital, CRM, analytics e compartilhamento por link.',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Propostas.ai — Propostas comerciais com IA',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Propostas.ai — Propostas comerciais com IA',
    description:
      'Crie propostas comerciais profissionais em minutos com Inteligência Artificial.',
    images: ['/og-image.png'],
    creator: '@propora',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  manifest: '/manifest.webmanifest',
  icons: {
    icon: '/logo.svg',
    apple: '/logo.svg',
  },
  category: 'technology',
};

export const viewport = {
  themeColor: '#0d0b16',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'Propostas.ai',
  applicationCategory: 'BusinessApplication',
  operatingSystem: 'Web',
  description:
    'Plataforma SaaS para geração de propostas comerciais profissionais com Inteligência Artificial.',
  offers: {
    '@type': 'Offer',
    price: '0',
    priceCurrency: 'BRL',
  },
  publisher: {
    '@type': 'Organization',
    name: 'Propostas.ai',
  },
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: '4.9',
    ratingCount: '1280',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR" className={inter.variable}>
      <body className={inter.className}>
        <AuthProvider>{children}</AuthProvider>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      <ChatwootLoader /></body>
    </html>
  );
}
