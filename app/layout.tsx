import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { AuthProvider } from '@/lib/auth-context';

const inter = Inter({ subsets: ['latin'], display: 'swap', variable: '--font-inter' });

export const metadata: Metadata = {
  metadataBase: new URL('https://propora.ai'),
  title: {
    default: 'Propora — Propostas comerciais profissionais geradas por IA em minutos',
    template: '%s | Propora',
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
  authors: [{ name: 'Propora' }],
  creator: 'Propora',
  publisher: 'Propora',
  alternates: {
    canonical: 'https://propora.ai',
  },
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    url: 'https://propora.ai',
    siteName: 'Propora',
    title: 'Propora — Propostas comerciais profissionais geradas por IA em minutos',
    description:
      'Crie propostas comerciais profissionais em minutos com Inteligência Artificial. Geração por IA, PDFs profissionais, assinatura digital, CRM, analytics e compartilhamento por link.',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Propora — Propostas comerciais com IA',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Propora — Propostas comerciais com IA',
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
    icon: '/favicon.ico',
    apple: '/apple-icon.png',
  },
  category: 'technology',
};

export const viewport = {
  themeColor: '#000000',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'Propora',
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
    name: 'Propora',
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
      </body>
    </html>
  );
}
