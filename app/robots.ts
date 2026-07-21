import type { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
    },
    sitemap: 'https://propostas-comerciais-saas.vercel.app/sitemap.xml',
    host: 'https://propostas-comerciais-saas.vercel.app',
  };
}
