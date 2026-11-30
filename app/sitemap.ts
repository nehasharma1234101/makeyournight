import type { MetadataRoute } from 'next';
import { ROOT_PAGES, PROFILE_PAGES } from '@/data/pages';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://makeurnight.com';
  const lastModified = new Date('2026-11-26');

  const rootEntries: MetadataRoute.Sitemap = Object.keys(ROOT_PAGES).map((slug) => ({
    url: slug === 'index' ? `${baseUrl}/` : `${baseUrl}/${slug}`,
    lastModified,
    changeFrequency: 'daily',
    priority: slug === 'index' ? 1.0 : slug.startsWith('escorts-in-') ? 0.9 : 0.95,
  }));

  const profileEntries: MetadataRoute.Sitemap = Object.keys(PROFILE_PAGES).map((slug) => ({
    url: `${baseUrl}/escort/${slug}`,
    lastModified,
    changeFrequency: 'weekly',
    priority: 0.85,
  }));

  return [...rootEntries, ...profileEntries];
}
