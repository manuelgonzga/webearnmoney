import type { MetadataRoute } from 'next';
import { categories } from '@/data/methods';
import { guides } from '@/data/guides';

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://extraearnings.co';

export default function sitemap(): MetadataRoute.Sitemap {
  const homePages: MetadataRoute.Sitemap = [
    {
      url: `${SITE_URL}/es`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 1,
    },
    {
      url: `${SITE_URL}/en`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 1,
    },
  ];

  const categoryPages: MetadataRoute.Sitemap = categories.flatMap((category) => [
    {
      url: `${SITE_URL}/es/${category.slugs.es}`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/en/${category.slugs.en}`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.8,
    },
  ]);

  const staticPages: MetadataRoute.Sitemap = [
    {
      url: `${SITE_URL}/es/privacy`,
      lastModified: new Date(),
      changeFrequency: 'yearly',
      priority: 0.3,
    },
    {
      url: `${SITE_URL}/en/privacy`,
      lastModified: new Date(),
      changeFrequency: 'yearly',
      priority: 0.3,
    },
  ];

  const guidePages: MetadataRoute.Sitemap = Object.keys(guides).flatMap((slug) => [
    { url: `${SITE_URL}/es/guia/${slug}`, lastModified: new Date(), changeFrequency: 'monthly' as const, priority: 0.7 },
    { url: `${SITE_URL}/en/guia/${slug}`, lastModified: new Date(), changeFrequency: 'monthly' as const, priority: 0.7 },
  ]);

  return [...homePages, ...categoryPages, ...guidePages, ...staticPages];
}
