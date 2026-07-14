import { Footer } from '@/components/Footer';
import { ArticleCard } from '@/components/ArticleCard';
import { articles } from '@/data/articles';
import type { Metadata } from 'next';

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://extraearnings.co';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const isEs = locale === 'es';
  const pageUrl = `${SITE_URL}/${locale}/blog`;

  const title = isEs
    ? 'Blog · Artículos sobre cómo ganar dinero desde casa en 2026'
    : 'Blog · Articles on how to earn money from home in 2026';

  const description = isEs
    ? 'Guías, estrategias y consejos actualizados para ganar dinero online desde casa. Artículos verificados con métodos reales, sin inversión y sin engaños.'
    : 'Updated guides, strategies, and tips to earn money online from home. Verified articles with real methods, no investment, and no scams.';

  const keywords = isEs
    ? 'blog ganar dinero, artículos ganar dinero online, guías ingresos extra, consejos dinero desde casa, estrategias ingresos pasivos'
    : 'earn money blog, make money online articles, extra income guides, money from home tips, passive income strategies';

  return {
    title,
    description,
    keywords,
    alternates: {
      canonical: pageUrl,
      languages: {
        'x-default': `${SITE_URL}/es/blog`,
        es: `${SITE_URL}/es/blog`,
        en: `${SITE_URL}/en/blog`,
      },
    },
    openGraph: {
      type: 'website',
      url: pageUrl,
      title,
      description,
      siteName: isEs ? 'Ganar desde casa' : 'Earn from home',
      locale: isEs ? 'es_ES' : 'en_US',
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-snippet': -1,
        'max-image-preview': 'large',
        'max-video-preview': -1,
      },
    },
  };
}

export default async function BlogPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const isEs = locale === 'es';

  const sortedArticles = [...articles].sort(
    (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
  );

  // Breadcrumb schema
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: isEs ? 'Inicio' : 'Home', item: `${SITE_URL}/${locale}` },
      { '@type': 'ListItem', position: 2, name: 'Blog', item: `${SITE_URL}/${locale}/blog` },
    ],
  };

  // CollectionPage schema
  const collectionSchema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: isEs
      ? 'Blog · Artículos sobre cómo ganar dinero desde casa'
      : 'Blog · Articles on how to earn money from home',
    description: isEs
      ? 'Guías, estrategias y consejos actualizados para ganar dinero online desde casa.'
      : 'Updated guides, strategies, and tips to earn money online from home.',
    url: `${SITE_URL}/${locale}/blog`,
    inLanguage: locale,
    isPartOf: {
      '@type': 'WebSite',
      name: isEs ? 'Ganar desde casa' : 'Earn from home',
      url: SITE_URL,
    },
    ...(sortedArticles.length > 0
      ? {
          mainEntity: {
            '@type': 'ItemList',
            numberOfItems: sortedArticles.length,
            itemListElement: sortedArticles.map((article, index) => ({
              '@type': 'ListItem',
              position: index + 1,
              url: `${SITE_URL}/${locale}/blog/${article.slug}`,
              name: (isEs ? article.es : article.en).title,
            })),
          },
        }
      : {}),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionSchema) }} />

      <main className="max-w-6xl mx-auto px-4 pt-8 pb-20">
        {/* Breadcrumbs */}
        <nav aria-label="Breadcrumb" className="mb-6">
          <ol className="flex items-center gap-2 text-sm text-gray-400 dark:text-gray-500">
            <li>
              <a href={`/${locale}`} className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">
                {isEs ? 'Inicio' : 'Home'}
              </a>
            </li>
            <li aria-hidden="true">
              <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24"
                fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="9 18 15 12 9 6" />
              </svg>
            </li>
            <li className="font-medium text-gray-600 dark:text-gray-300">{isEs ? 'Artículos' : 'Articles'}</li>
          </ol>
        </nav>

        {/* SEO-only heading (visually hidden) */}
        <h1 className="sr-only">
          {isEs
            ? 'Artículos sobre cómo ganar dinero desde casa'
            : 'Articles on how to earn money from home'}
        </h1>

        {/* Articles grid or empty state */}
        {sortedArticles.length > 0 ? (
          <section>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {sortedArticles.map((article) => (
                <ArticleCard key={article.slug} article={article} locale={locale} />
              ))}
            </div>
          </section>
        ) : (
          <section className="text-center py-20">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-3xl bg-emerald-100/60 dark:bg-emerald-900/30 mb-6">
              <svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 24 24"
                fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"
                className="text-emerald-500 dark:text-emerald-400">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                <polyline points="14 2 14 8 20 8" />
                <line x1="16" y1="13" x2="8" y2="13" />
                <line x1="16" y1="17" x2="8" y2="17" />
                <polyline points="10 9 9 9 8 9" />
              </svg>
            </div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-3">
              {isEs ? 'Próximamente' : 'Coming soon'}
            </h2>
            <p className="text-gray-500 dark:text-gray-400 max-w-md mx-auto leading-relaxed">
              {isEs
                ? 'Estamos preparando artículos con guías detalladas, estrategias y consejos para que puedas ganar más desde casa. ¡Vuelve pronto!'
                : 'We\'re working on detailed articles with guides, strategies, and tips to help you earn more from home. Check back soon!'}
            </p>
            <a
              href={`/${locale}`}
              className="inline-flex items-center gap-2 mt-8 px-6 py-3 rounded-2xl
                bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-bold text-sm
                shadow-lg shadow-emerald-500/25 hover:shadow-xl hover:shadow-emerald-500/40
                hover:-translate-y-0.5 transition-all duration-200"
            >
              {isEs ? 'Ver métodos disponibles' : 'View available methods'}
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24"
                fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="9 18 15 12 9 6" />
              </svg>
            </a>
          </section>
        )}
      </main>

      <Footer />
    </>
  );
}
