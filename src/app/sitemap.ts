import type { MetadataRoute } from 'next';
import { categories, getAppBySlug } from '@/data/methods';
import { guides } from '@/data/guides';
import { comparisons } from '@/data/comparisons';
import { articles } from '@/data/articles';

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://extraearnings.co';

// Fecha de última revisión del contenido que no lleva su propio `updatedAt`
// (portada, categorías, guías, comparativas y páginas estáticas). Se pone a
// mano al tocar ese contenido: con `new Date()` el sitemap declaraba las 120+
// páginas como modificadas en cada deploy y los buscadores acaban ignorando
// la señal por completo.
const CONTENT_REVISED = new Date('2026-08-08');

export default function sitemap(): MetadataRoute.Sitemap {
  // La raíz sin idioma redirige (307) a /es o /en según el navegador, así que
  // no se lista: un sitemap con redirecciones es una señal negativa.
  const homePages: MetadataRoute.Sitemap = [
    {
      url: `${SITE_URL}/es`,
      lastModified: CONTENT_REVISED,
      changeFrequency: 'weekly',
      priority: 1,
    },
    {
      url: `${SITE_URL}/en`,
      lastModified: CONTENT_REVISED,
      changeFrequency: 'weekly',
      priority: 1,
    },
  ];

  const categoryPages: MetadataRoute.Sitemap = categories.flatMap((category) => [
    {
      url: `${SITE_URL}/es/${category.slugs.es}`,
      lastModified: CONTENT_REVISED,
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/en/${category.slugs.en}`,
      lastModified: CONTENT_REVISED,
      changeFrequency: 'weekly',
      priority: 0.8,
    },
  ]);

  const startGuidePages: MetadataRoute.Sitemap = [
    { url: `${SITE_URL}/es/empezar`, lastModified: CONTENT_REVISED, changeFrequency: 'monthly' as const, priority: 0.8 },
    { url: `${SITE_URL}/en/empezar`, lastModified: CONTENT_REVISED, changeFrequency: 'monthly' as const, priority: 0.8 },
  ];

  // A guide page only renders when the slug is BOTH a listed app and has guide
  // content; anything else 404s. Mirror that here so the sitemap never advertises
  // dead URLs.
  const guidePages: MetadataRoute.Sitemap = categories
    .flatMap((category) => category.apps)
    .filter((app) => guides[app.slug])
    .flatMap((app) => [
      { url: `${SITE_URL}/es/guia/${app.slug}`, lastModified: CONTENT_REVISED, changeFrequency: 'monthly' as const, priority: 0.7 },
      { url: `${SITE_URL}/en/guia/${app.slug}`, lastModified: CONTENT_REVISED, changeFrequency: 'monthly' as const, priority: 0.7 },
    ]);

  // A comparison page 404s unless both compared apps are still listed.
  const comparisonPages: MetadataRoute.Sitemap = comparisons
    .filter((c) => getAppBySlug(c.app1Slug) && getAppBySlug(c.app2Slug))
    .flatMap((c) => [
      { url: `${SITE_URL}/es/comparativa/${c.slug}`, lastModified: CONTENT_REVISED, changeFrequency: 'monthly' as const, priority: 0.7 },
      { url: `${SITE_URL}/en/comparativa/${c.slug}`, lastModified: CONTENT_REVISED, changeFrequency: 'monthly' as const, priority: 0.7 },
    ]);

  // El índice del blog cambia cuando cambia el artículo más reciente.
  const latestArticleUpdate = articles.reduce(
    (latest, article) => {
      const updated = new Date(article.updatedAt);
      return updated > latest ? updated : latest;
    },
    new Date(0)
  );

  const blogIndexPages: MetadataRoute.Sitemap = [
    { url: `${SITE_URL}/es/blog`, lastModified: latestArticleUpdate, changeFrequency: 'weekly' as const, priority: 0.9 },
    { url: `${SITE_URL}/en/blog`, lastModified: latestArticleUpdate, changeFrequency: 'weekly' as const, priority: 0.9 },
  ];

  const blogArticlePages: MetadataRoute.Sitemap = articles.flatMap((article) => [
    { url: `${SITE_URL}/es/blog/${article.slug}`, lastModified: new Date(article.updatedAt), changeFrequency: 'weekly' as const, priority: 0.8 },
    { url: `${SITE_URL}/en/blog/${article.slug}`, lastModified: new Date(article.updatedAt), changeFrequency: 'weekly' as const, priority: 0.8 },
  ]);

  const toolsPages: MetadataRoute.Sitemap = [
    { url: `${SITE_URL}/es/herramientas`, lastModified: CONTENT_REVISED, changeFrequency: 'weekly' as const, priority: 0.8 },
    { url: `${SITE_URL}/en/herramientas`, lastModified: CONTENT_REVISED, changeFrequency: 'weekly' as const, priority: 0.8 },
  ];

  const staticPages: MetadataRoute.Sitemap = [
    { url: `${SITE_URL}/es/about`, lastModified: CONTENT_REVISED, changeFrequency: 'yearly' as const, priority: 0.4 },
    { url: `${SITE_URL}/en/about`, lastModified: CONTENT_REVISED, changeFrequency: 'yearly' as const, priority: 0.4 },
    { url: `${SITE_URL}/es/privacy`, lastModified: CONTENT_REVISED, changeFrequency: 'yearly' as const, priority: 0.3 },
    { url: `${SITE_URL}/en/privacy`, lastModified: CONTENT_REVISED, changeFrequency: 'yearly' as const, priority: 0.3 },
  ];

  return [...homePages, ...startGuidePages, ...categoryPages, ...guidePages, ...comparisonPages, ...blogIndexPages, ...blogArticlePages, ...toolsPages, ...staticPages];
}
