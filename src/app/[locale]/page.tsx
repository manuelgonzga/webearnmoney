import Image from 'next/image';
import { Hero } from '@/components/Hero';
import { CategorySection } from '@/components/CategorySection';
import { FaqSection } from '@/components/FaqSection';
import { Footer } from '@/components/Footer';
import ArticleToc from '@/components/ArticleToc';
import { AboutGami } from '@/components/AboutGami';
import { LatestArticleCard } from '@/components/LatestArticleCard';
import { articles } from '@/data/articles';
import { getTranslations } from 'next-intl/server';
import { SchemaMarkup, faqsEs, faqsEn } from '@/components/SchemaMarkup';
import { CommunityProof } from '@/components/CommunityProof';
import { TopArticlesThisMonth } from '@/components/TopArticlesThisMonth';
import { categories } from '@/data/methods';
import { canarina } from '@/lib/fonts';
import type { Metadata } from 'next';

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://extraearnings.co';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const isEs = locale === 'es';
  const pageUrl = `${SITE_URL}/${locale}`;

  const title = isEs
    ? 'Apps para ganar dinero desde casa | Gami · ExtraEarnings'
    : 'Apps to Earn Money From Home | Gami · ExtraEarnings';

  const description = isEs
    ? 'Pruebo cada app que dice pagar y solo listo las que lo hacen: encuestas, microtareas, cashback, IA y más. Sin inversión. Pagos reales, 2026.'
    : 'I test every app that claims to pay and list only those that do: surveys, microtasks, cashback, AI work and more. No investment. Real payouts, 2026.';

  const keywords = isEs
    ? 'ganar dinero desde casa, encuestas remuneradas, trabajo remoto, ganar dinero online, ganar dinero sin inversión, apps para ganar dinero, attapoll, swagbucks, prolific, freecash'
    : 'earn money from home, paid surveys, remote work, make money online, earn money without investment, apps to make money, attapoll, swagbucks, prolific, freecash';

  return {
    title,
    description,
    keywords,
    alternates: {
      canonical: pageUrl,
      languages: {
        'x-default': `${SITE_URL}/en`,
        es: `${SITE_URL}/es`,
        en: `${SITE_URL}/en`,
      },
    },
    openGraph: {
      type: 'website',
      url: pageUrl,
      title,
      description,
      siteName: 'Gami · ExtraEarnings',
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

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale });
  const latestArticle = [...articles].sort(
    (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
  )[0];

  return (
    <>
      <SchemaMarkup locale={locale} />
      <Hero />
      <AboutGami />
      <CommunityProof locale={locale} />
      <TopArticlesThisMonth locale={locale} />
      <main
        id="methods"
        className="relative scroll-mt-16 max-w-5xl mx-auto px-4 pb-20 xl:left-[var(--shift)]"
        // The index needs 15rem at the left. When the natural side margin is narrower, the whole
        // content slides right by the difference instead of squeezing or scrolling the index.
        style={{ '--shift': 'max(0px, calc(15rem - (100vw - 64rem) / 2))' } as React.CSSProperties}
      >
        {/* Sticky index of the sections in the left gutter (wide screens), like in articles */}
        <aside className="hidden xl:block absolute z-10 right-full top-[17rem] bottom-0 w-[max(15rem,calc((100vw-64rem)/2))] pl-4 pr-3">
          <div className="sticky top-20">
            <ArticleToc
              label={locale === 'es' ? 'Secciones' : 'Sections'}
              items={categories.map((c) => ({ id: c.id, heading: t(c.titleKey) }))}
            />
          </div>
        </aside>
        {/* Sticky "latest article" teaser in the right gutter (needs a wider screen than the index) */}
        {latestArticle && (
          <aside className="hidden 2xl:block absolute z-10 left-full top-[17rem] bottom-0 w-[calc((100vw-64rem)/2-1rem-var(--shift))] pl-4 pr-6">
            <div className="sticky top-20 ml-auto max-w-[17rem]">
              <LatestArticleCard article={latestArticle} locale={locale} />
            </div>
          </aside>
        )}
        {/* General title for the sections below, superpuesto sobre una foto a todo el ancho de la pantalla.
            La foto es el fondo absoluto; el texto va en flujo normal con min-height, así que en
            móvil (donde el párrafo ocupa más líneas) la franja crece en vez de recortar el texto. */}
        <div
          className="relative mb-10 mt-4 min-h-28 overflow-hidden sm:min-h-36 md:min-h-44"
          style={{ marginLeft: 'calc(50% - 50vw)', marginRight: 'calc(50% - 50vw)' }}
        >
          <Image
            src="https://images.unsplash.com/photo-1771873437314-9dbadc707dcc?w=1600&q=80&fit=crop&crop=faces,center"
            alt={locale === 'es' ? 'Persona trabajando cómodamente con el portátil en el sofá' : 'Person working comfortably with a laptop on the couch'}
            fill
            className="object-cover object-[center_75%]"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-black/55" />

          <div className="relative z-10 flex flex-col items-center justify-center px-4 py-6 text-center">
            <p className="text-xs font-medium uppercase tracking-widest text-white/70">
              {locale === 'es' ? 'Todas las secciones' : 'All sections'}
            </p>
            <h2
              className={`${canarina.className} mt-2 text-2xl leading-[1.1] text-white sm:text-3xl md:text-4xl`}
            >
              {locale === 'es' ? (
                <>
                  Elige tu <span className="text-emerald-400">método</span>
                </>
              ) : (
                <>
                  Pick your <span className="text-emerald-400">method</span>
                </>
              )}
            </h2>
            <p className="mx-auto mt-2 max-w-xl text-xs text-white/85 sm:text-sm md:text-base">
              {locale === 'es'
                ? 'Encuestas, entrenar IA, trabajo remoto y mucho más. Cada método con apps probadas y pasos claros para empezar.'
                : 'Surveys, AI training, remote work and much more. Every method with tested apps and clear steps to get started.'}
            </p>
          </div>
        </div>
        {categories.map((category, index) => (
          <CategorySection
            key={category.id}
            category={category}
            index={index}
          />
        ))}
      </main>
      <FaqSection
        faqs={locale === 'es' ? faqsEs : faqsEn}
        title={locale === 'es' ? 'Preguntas frecuentes' : 'Frequently asked questions'}
        keywords={locale === 'es' ? ['frecuentes'] : ['frequently']}
      />
      <Footer />
    </>
  );
}
