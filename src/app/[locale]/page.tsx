import { Hero } from '@/components/Hero';
import { CategorySection } from '@/components/CategorySection';
import { FaqSection } from '@/components/FaqSection';
import { Footer } from '@/components/Footer';
import { SchemaMarkup, faqsEs, faqsEn } from '@/components/SchemaMarkup';
import { categories } from '@/data/methods';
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
    ? 'Ganar desde casa · Más de 10 apps verificadas para ganar dinero online en 2026'
    : 'Earn from home · 10+ verified apps to make money online in 2026';

  const description = isEs
    ? 'Descubre más de 10 apps verificadas para ganar dinero desde casa: encuestas pagadas, juegos, ancho de banda compartido, cashback, microtareas y más. Sin inversión, sin engaños. Actualizado 2026.'
    : 'Discover 10+ verified apps to earn money from home: paid surveys, gaming rewards, bandwidth sharing, cashback, microtasks, and more. No investment required. Updated 2026.';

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

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  return (
    <>
      <SchemaMarkup locale={locale} />
      <Hero />
      <main id="methods" className="max-w-5xl mx-auto px-4 pb-20">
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
