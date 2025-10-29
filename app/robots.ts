import { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:4086';

  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/client/', '/api/'],
    },
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
