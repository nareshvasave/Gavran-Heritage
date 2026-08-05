import { MetadataRoute } from 'next';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://gavranheritage.com';

  const routes = [
    '',
    '/shop',
    '/about',
    '/quality',
    '/impact',
    '/gallery',
    '/recipes',
    '/blog',
    '/contact',
    '/wholesale',
    '/careers',
    '/leadership',
    '/track',
    '/privacy-policy',
    '/terms',
    '/refund-policy',
    '/shipping-policy',
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === '' || route === '/shop' ? 'daily' : 'weekly',
    priority: route === '' ? 1 : route === '/shop' ? 0.9 : 0.8,
  }));
}
