import type { MetadataRoute } from 'next';
import { categories, getAppBySlug } from '@/data/methods';
import { comparisons } from '@/data/comparisons';
import { articles } from '@/data/articles';
import { reviewEnabledApps } from '@/data/appReviews';

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://extraearnings.co';

// Fecha de última revisión del contenido que no lleva su propio `updatedAt`
// (portada, categorías, guías, comparativas y páginas estáticas). Se pone a
// mano al tocar ese contenido (última vez: metadatos, H1 y schema, 2026-11-04): con `new Date()` el sitemap declaraba las 120+
// páginas como modificadas en cada deploy y los buscadores acaban ignorando
// la señal por completo.
const CONTENT_REVISED = new Date('2026-11-04');

// Anotación hreflang del sitemap: cada URL declara su versión en el otro
// idioma (y x-default → /en, igual que las etiquetas del HTML).
const alt = (es: string, en: string) => ({
  languages: { es: `${SITE_URL}${es}`, en: `${SITE_URL}${en}`, 'x-default': `${SITE_URL}${en}` },
});

export default function sitemap(): MetadataRoute.Sitemap {
  // La raíz sin idioma redirige (307) a /es o /en según el navegador, así que
  // no se lista: un sitemap con redirecciones es una señal negativa.
  const homePages: MetadataRoute.Sitemap = [
    {
      url: `${SITE_URL}/es`,
      alternates: alt('/es', '/en'),
      lastModified: CONTENT_REVISED,
    },
    {
      url: `${SITE_URL}/en`,
      alternates: alt('/es', '/en'),
      lastModified: CONTENT_REVISED,
    },
  ];

  const categoryPages: MetadataRoute.Sitemap = categories.flatMap((category) => [
    {
      url: `${SITE_URL}/es/${category.slugs.es}`,
      alternates: alt(`/es/${category.slugs.es}`, `/en/${category.slugs.en}`),
      lastModified: CONTENT_REVISED,
    },
    {
      url: `${SITE_URL}/en/${category.slugs.en}`,
      alternates: alt(`/es/${category.slugs.es}`, `/en/${category.slugs.en}`),
      lastModified: CONTENT_REVISED,
    },
  ]);

  const startGuidePages: MetadataRoute.Sitemap = [
    { url: `${SITE_URL}/es/empezar`, alternates: alt(`/es/empezar`, `/en/empezar`), lastModified: CONTENT_REVISED },
    { url: `${SITE_URL}/en/empezar`, alternates: alt(`/es/empezar`, `/en/empezar`), lastModified: CONTENT_REVISED },
  ];


  // A comparison page 404s unless both compared apps are still listed.
  const comparisonPages: MetadataRoute.Sitemap = comparisons
    .filter((c) => getAppBySlug(c.app1Slug) && getAppBySlug(c.app2Slug))
    .flatMap((c) => [
      { url: `${SITE_URL}/es/comparativa/${c.slug}`, alternates: alt(`/es/comparativa/${c.slug}`, `/en/comparativa/${c.slug}`), lastModified: CONTENT_REVISED },
      { url: `${SITE_URL}/en/comparativa/${c.slug}`, alternates: alt(`/es/comparativa/${c.slug}`, `/en/comparativa/${c.slug}`), lastModified: CONTENT_REVISED },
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
    { url: `${SITE_URL}/es/blog`, alternates: alt(`/es/blog`, `/en/blog`), lastModified: latestArticleUpdate },
    { url: `${SITE_URL}/en/blog`, alternates: alt(`/es/blog`, `/en/blog`), lastModified: latestArticleUpdate },
  ];

  const blogArticlePages: MetadataRoute.Sitemap = articles.flatMap((article) => [
    { url: `${SITE_URL}/es/blog/${article.slug}`, alternates: alt(`/es/blog/${article.slug}`, `/en/blog/${article.slug}`), lastModified: new Date(article.updatedAt) },
    { url: `${SITE_URL}/en/blog/${article.slug}`, alternates: alt(`/es/blog/${article.slug}`, `/en/blog/${article.slug}`), lastModified: new Date(article.updatedAt) },
  ]);

  // Páginas de opiniones de usuarios: solo las apps habilitadas en appReviews.ts.
  const reviewIndexPages: MetadataRoute.Sitemap = [
    { url: `${SITE_URL}/es/opiniones`, alternates: alt(`/es/opiniones`, `/en/opiniones`), lastModified: CONTENT_REVISED },
    { url: `${SITE_URL}/en/opiniones`, alternates: alt(`/es/opiniones`, `/en/opiniones`), lastModified: CONTENT_REVISED },
  ];
  const reviewPages: MetadataRoute.Sitemap = reviewEnabledApps.flatMap((slug) => [
    { url: `${SITE_URL}/es/opiniones/${slug}`, alternates: alt(`/es/opiniones/${slug}`, `/en/opiniones/${slug}`), lastModified: CONTENT_REVISED },
    { url: `${SITE_URL}/en/opiniones/${slug}`, alternates: alt(`/es/opiniones/${slug}`, `/en/opiniones/${slug}`), lastModified: CONTENT_REVISED },
  ]);

  const toolsPages: MetadataRoute.Sitemap = [
    { url: `${SITE_URL}/es/herramientas`, alternates: alt(`/es/herramientas`, `/en/herramientas`), lastModified: CONTENT_REVISED },
    { url: `${SITE_URL}/en/herramientas`, alternates: alt(`/es/herramientas`, `/en/herramientas`), lastModified: CONTENT_REVISED },
  ];

  const staticPages: MetadataRoute.Sitemap = [
    { url: `${SITE_URL}/es/about`, alternates: alt(`/es/about`, `/en/about`), lastModified: CONTENT_REVISED },
    { url: `${SITE_URL}/en/about`, alternates: alt(`/es/about`, `/en/about`), lastModified: CONTENT_REVISED },
    { url: `${SITE_URL}/es/contact`, alternates: alt(`/es/contact`, `/en/contact`), lastModified: CONTENT_REVISED },
    { url: `${SITE_URL}/en/contact`, alternates: alt(`/es/contact`, `/en/contact`), lastModified: CONTENT_REVISED },
    { url: `${SITE_URL}/es/privacy`, alternates: alt(`/es/privacy`, `/en/privacy`), lastModified: CONTENT_REVISED },
    { url: `${SITE_URL}/en/privacy`, alternates: alt(`/es/privacy`, `/en/privacy`), lastModified: CONTENT_REVISED },
  ];

  return [...homePages, ...startGuidePages, ...categoryPages, ...comparisonPages, ...blogIndexPages, ...blogArticlePages, ...reviewIndexPages, ...reviewPages, ...toolsPages, ...staticPages];
}
