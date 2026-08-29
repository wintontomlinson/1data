import type { MetadataRoute } from 'next';
import { siteConfig } from '@/lib/site';

type Route = {
  path: string;
  changeFrequency: MetadataRoute.Sitemap[number]['changeFrequency'];
  priority: number;
  lastModified: string;
};

const routes: Route[] = [
  { path: '/', changeFrequency: 'weekly', priority: 1, lastModified: '2026-08-24' },
  { path: '/pricing', changeFrequency: 'weekly', priority: 0.9, lastModified: '2026-08-24' },
  { path: '/docs', changeFrequency: 'daily', priority: 0.8, lastModified: '2026-08-28' },
  { path: '/contact', changeFrequency: 'monthly', priority: 0.7, lastModified: '2026-08-10' },
  { path: '/company', changeFrequency: 'monthly', priority: 0.5, lastModified: '2026-08-10' },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((route) => ({
    url: new URL(route.path, siteConfig.url).toString(),
    lastModified: new Date(route.lastModified),
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
