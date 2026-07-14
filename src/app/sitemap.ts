import type { MetadataRoute } from 'next';
import { categories } from '@/data/methods';
import { guides } from '@/data/guides';
import { comparisons } from '@/data/comparisons';
import { articles } from '@/data/articles';

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://extraearnings.co';

export default function sitemap(): MetadataRoute.Sitemap {
  const homePages: MetadataRoute.Sitemap = [
    {
      url: SITE_URL,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 1,
    },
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

  const startGuidePages: MetadataRoute.Sitemap = [
    { url: `${SITE_URL}/es/empezar`, lastModified: new Date(), changeFrequency: 'monthly' as const, priority: 0.8 },
    { url: `${SITE_URL}/en/empezar`, lastModified: new Date(), changeFrequency: 'monthly' as const, priority: 0.8 },
  ];

  const guidePages: MetadataRoute.Sitemap = Object.keys(guides).flatMap((slug) => [
    { url: `${SITE_URL}/es/guia/${slug}`, lastModified: new Date(), changeFrequency: 'monthly' as const, priority: 0.7 },
    { url: `${SITE_URL}/en/guia/${slug}`, lastModified: new Date(), changeFrequency: 'monthly' as const, priority: 0.7 },
  ]);

  const comparisonPages: MetadataRoute.Sitemap = comparisons.flatMap((c) => [
    { url: `${SITE_URL}/es/comparativa/${c.slug}`, lastModified: new Date(), changeFrequency: 'monthly' as const, priority: 0.7 },
    { url: `${SITE_URL}/en/comparativa/${c.slug}`, lastModified: new Date(), changeFrequency: 'monthly' as const, priority: 0.7 },
  ]);

  const blogIndexPages: MetadataRoute.Sitemap = [
    { url: `${SITE_URL}/es/blog`, lastModified: new Date(), changeFrequency: 'weekly' as const, priority: 0.9 },
    { url: `${SITE_URL}/en/blog`, lastModified: new Date(), changeFrequency: 'weekly' as const, priority: 0.9 },
  ];

  const blogArticlePages: MetadataRoute.Sitemap = articles.flatMap((article) => [
    { url: `${SITE_URL}/es/blog/${article.slug}`, lastModified: new Date(article.updatedAt), changeFrequency: 'weekly' as const, priority: 0.8 },
    { url: `${SITE_URL}/en/blog/${article.slug}`, lastModified: new Date(article.updatedAt), changeFrequency: 'weekly' as const, priority: 0.8 },
  ]);

  const staticPages: MetadataRoute.Sitemap = [
    { url: `${SITE_URL}/es/privacy`, lastModified: new Date(), changeFrequency: 'yearly' as const, priority: 0.3 },
    { url: `${SITE_URL}/en/privacy`, lastModified: new Date(), changeFrequency: 'yearly' as const, priority: 0.3 },
  ];

  return [...homePages, ...startGuidePages, ...categoryPages, ...guidePages, ...comparisonPages, ...blogIndexPages, ...blogArticlePages, ...staticPages];
}
