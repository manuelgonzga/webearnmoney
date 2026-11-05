import type { Article } from '@/data/articles';
import { jsonLd } from '@/lib/jsonLd';

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://extraearnings.co';

type Props = {
  article: Article;
  locale: string;
};

export function ArticleSchema({ article, locale }: Props) {
  const isEs = locale === 'es';
  const content = isEs ? article.es : article.en;
  const pageUrl = `${SITE_URL}/${locale}/blog/${article.slug}`;

  const articleSchema: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: content.title,
    description: content.metaDescription,
    url: pageUrl,
    datePublished: article.publishedAt,
    dateModified: article.updatedAt,
    inLanguage: locale,
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': pageUrl,
    },
    // Los artículos con vídeo usan su miniatura (más abajo); el resto, el logo.
    image: `${SITE_URL}/logo.png`,
    // Autor visible: Gami, la persona que firma el sitio (ver /about).
    author: {
      '@type': 'Person',
      name: 'Gami',
      url: `${SITE_URL}/${locale}/about`,
    },
    publisher: {
      '@type': 'Organization',
      name: 'Gami · ExtraEarnings',
      url: SITE_URL,
      logo: { '@type': 'ImageObject', url: `${SITE_URL}/logo.png` },
    },
    isPartOf: {
      '@type': 'WebSite',
      name: 'Gami · ExtraEarnings',
      url: SITE_URL,
    },
  };

  if (article.youtubeId) {
    articleSchema.image = `https://img.youtube.com/vi/${article.youtubeId}/maxresdefault.jpg`;
    articleSchema.video = {
      '@type': 'VideoObject',
      name: content.title,
      description: content.metaDescription,
      thumbnailUrl: `https://img.youtube.com/vi/${article.youtubeId}/maxresdefault.jpg`,
      // Fecha real del vídeo en YouTube; si faltara, la del artículo.
      uploadDate: article.videoUploadDate ?? article.publishedAt,
      contentUrl: `https://www.youtube.com/watch?v=${article.youtubeId}`,
      embedUrl: `https://www.youtube.com/embed/${article.youtubeId}`,
    };
  }

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: isEs ? 'Inicio' : 'Home', item: `${SITE_URL}/${locale}` },
      { '@type': 'ListItem', position: 2, name: isEs ? 'Artículos' : 'Articles', item: `${SITE_URL}/${locale}/blog` },
      { '@type': 'ListItem', position: 3, name: content.title, item: pageUrl },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(articleSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(breadcrumbSchema) }} />
    </>
  );
}
