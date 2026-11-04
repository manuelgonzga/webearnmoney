import { Footer } from '@/components/Footer';
import { BusinessCard } from '@/components/BusinessCard';
import { businesses } from '@/data/businesses';
import type { Metadata } from 'next';
import { defaultOgImage } from '@/lib/seo';
import { jsonLd } from '@/lib/jsonLd';
import { canarina } from '@/lib/fonts';
import { HighlightedText } from '@/components/HighlightedText';

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://extraearnings.co';

export function generateStaticParams() {
  return [{ locale: 'es' }, { locale: 'en' }];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const isEs = locale === 'es';
  const pageUrl = `${SITE_URL}/${locale}/herramientas`;

  const title = isEs
    ? 'Negocios online · Las herramientas que necesitas para cada uno en 2026'
    : 'Online businesses · The tools you need for each one in 2026';

  const description = isEs
    ? 'Negocios online con las herramientas necesarias para montar cada uno: dropshipping, YouTube faceless y más.'
    : 'Online businesses with the tools you need to start each one: dropshipping, faceless YouTube, and more.';

  const keywords = isEs
    ? 'negocios online, herramientas para dropshipping, shopify, elevenlabs, youtube faceless, herramientas para ganar dinero'
    : 'online businesses, dropshipping tools, shopify, elevenlabs, faceless youtube, tools to make money';

  return {
    title,
    description,
    keywords,
    alternates: {
      canonical: pageUrl,
      languages: {
        'x-default': `${SITE_URL}/en/herramientas`,
        es: `${SITE_URL}/es/herramientas`,
        en: `${SITE_URL}/en/herramientas`,
      },
    },
    openGraph: {
      type: 'website',
      url: pageUrl,
      title,
      description,
      siteName: 'Gami · ExtraEarnings',
      locale: isEs ? 'es_ES' : 'en_US',
      images: [defaultOgImage(locale)],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [defaultOgImage(locale).url],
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

export default async function ToolsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const isEs = locale === 'es';

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: isEs ? 'Inicio' : 'Home', item: `${SITE_URL}/${locale}` },
      { '@type': 'ListItem', position: 2, name: isEs ? 'Negocios' : 'Businesses', item: `${SITE_URL}/${locale}/herramientas` },
    ],
  };

  const collectionSchema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: isEs ? 'Negocios online y sus herramientas' : 'Online businesses and their tools',
    description: isEs
      ? 'Negocios online con las herramientas necesarias para montar cada uno.'
      : 'Online businesses with the tools you need to start each one.',
    url: `${SITE_URL}/${locale}/herramientas`,
    inLanguage: locale,
    isPartOf: {
      '@type': 'WebSite',
      name: 'Gami · ExtraEarnings',
      url: SITE_URL,
    },
    mainEntity: {
      '@type': 'ItemList',
      numberOfItems: businesses.length,
      itemListElement: businesses.map((b, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: isEs ? b.es.title : b.en.title,
      })),
    },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(collectionSchema) }} />

      <main className="max-w-5xl mx-auto px-4 pt-8 pb-20">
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
            <li className="font-medium text-gray-600 dark:text-gray-300">{isEs ? 'Negocios' : 'Businesses'}</li>
          </ol>
        </nav>

        {/* Intro */}
        <header className="mb-8">
          <h1 className={`${canarina.className} text-3xl md:text-4xl text-gray-900 dark:text-gray-100 leading-tight mb-3`}>
            <HighlightedText
              text={isEs ? 'Negocios online y sus herramientas' : 'Online businesses and their tools'}
              keywords={isEs ? ['negocios'] : ['businesses']}
            />
          </h1>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed max-w-2xl">
            {isEs
              ? 'Cada negocio con las herramientas que necesitas para montarlo. La lista irá creciendo.'
              : 'Each business with the tools you need to start it. The list will keep growing.'}
          </p>
        </header>

        {/* Businesses list — one full-width row each */}
        {businesses.length > 0 ? (
          <section className="flex flex-col gap-6">
            {businesses.map((business) => (
              <BusinessCard key={business.slug} business={business} locale={locale} />
            ))}
          </section>
        ) : (
          <section className="text-center py-20">
            <p className="text-gray-500 dark:text-gray-400">
              {isEs ? 'Próximamente' : 'Coming soon'}
            </p>
          </section>
        )}
      </main>

      <Footer />
    </>
  );
}
