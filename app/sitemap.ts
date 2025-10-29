import { MetadataRoute } from 'next';
import { i18n } from './i18n/config';

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:4086';
  
  const pages = [
    '',
    '/soluciones',
    '/casos',
    '/productos-ia',
    '/recursos',
    '/partners',
    '/nosotros',
    '/contacto',
  ];

  const sitemapEntries: MetadataRoute.Sitemap = [];

  i18n.locales.forEach((locale) => {
    pages.forEach((page) => {
      sitemapEntries.push({
        url: `${siteUrl}/${locale}${page}`,
        lastModified: new Date(),
        changeFrequency: page === '' ? 'daily' : 'weekly',
        priority: page === '' ? 1 : 0.8,
      });
    });
  });

  return sitemapEntries;
}
