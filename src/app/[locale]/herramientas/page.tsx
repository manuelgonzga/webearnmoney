import { Footer } from '@/components/Footer';
import { ToolCard } from '@/components/ToolCard';
import { tools } from '@/data/tools';
import type { Metadata } from 'next';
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
    ? 'Herramientas · Las mejores apps de IA para ganar dinero en 2026'
    : 'Tools · The best AI apps to make money in 2026';

  const description = isEs
    ? 'Herramientas verificadas generar ingresos online: voces con IA, edición, automatización y más. Con cómo se gana dinero con cada una.'
    : 'Verified tools to generate income online: AI voices, editing, automation, and more. Including how you actually earn money with each one.';

  const keywords = isEs
    ? 'herramientas para ganar dinero, herramientas ia, apps para crear contenido, elevenlabs, voces con ia, herramientas contenido faceless'
    : 'tools to make money, ai tools, content creation apps, elevenlabs, ai voices, faceless content tools';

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
      { '@type': 'ListItem', position: 2, name: isEs ? 'Herramientas' : 'Tools', item: `${SITE_URL}/${locale}/herramientas` },
    ],
  };

  const collectionSchema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: isEs ? 'Herramientas para ganar dinero online' : 'Tools to earn money online',
    description: isEs
      ? 'Herramientas verificadas para generar ingresos online.'
      : 'Verified tools to generate income online.',
    url: `${SITE_URL}/${locale}/herramientas`,
    inLanguage: locale,
    isPartOf: {
      '@type': 'WebSite',
      name: isEs ? 'Ganar desde casa' : 'Earn from home',
      url: SITE_URL,
    },
    ...(tools.length > 0
      ? {
          mainEntity: {
            '@type': 'ItemList',
            numberOfItems: tools.length,
            // No `url` here on purpose: tool.url is an affiliate redirect and
            // does not belong in structured data.
            itemListElement: tools.map((tool, index) => ({
              '@type': 'ListItem',
              position: index + 1,
              name: tool.name,
            })),
          },
        }
      : {}),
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
            <li className="font-medium text-gray-600 dark:text-gray-300">{isEs ? 'Herramientas' : 'Tools'}</li>
          </ol>
        </nav>

        {/* Intro */}
        <header className="mb-8">
          <h1 className={`${canarina.className} text-3xl md:text-4xl text-gray-900 dark:text-gray-100 leading-tight mb-3`}>
            <HighlightedText
              text={isEs ? 'Herramientas para ganar dinero online' : 'Tools to earn money online'}
              keywords={isEs ? ['dinero'] : ['money']}
            />
          </h1>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed max-w-2xl">
            {isEs
              ? 'Una selección de herramientas que uso y verifico personalmente para generar ingresos por internet. De cada una te cuento qué hace y, sobre todo, cómo se gana dinero con ella. La lista irá creciendo.'
              : 'A selection of tools I personally use and verify to generate income online. For each one I explain what it does and, above all, how you actually earn money with it. The list will keep growing.'}
          </p>
        </header>

        {/* Tools list */}
        {tools.length > 0 ? (
          <section className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
            {tools.map((tool) => (
              <ToolCard key={tool.slug} tool={tool} locale={locale} />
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
