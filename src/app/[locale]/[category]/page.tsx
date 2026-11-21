import { notFound } from 'next/navigation';
import { getTranslations } from 'next-intl/server';
import { CategorySection } from '@/components/CategorySection';
import { Footer } from '@/components/Footer';
import { categories, getCategoryBySlug } from '@/data/methods';
import type { Metadata } from 'next';
import { defaultOgImage } from '@/lib/seo';
import { jsonLd } from '@/lib/jsonLd';
import { articles } from '@/data/articles';
import { getTopRecentArticles } from '@/lib/youtubeCommunity';
import { LatestArticleCard } from '@/components/LatestArticleCard';

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://extraearnings.co';

export function generateStaticParams() {
  return categories.flatMap((category) => [
    { locale: 'es', category: category.slugs.es },
    { locale: 'en', category: category.slugs.en },
  ]);
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; category: string }>;
}): Promise<Metadata> {
  const { locale, category: slug } = await params;
  const cat = getCategoryBySlug(slug, locale);
  if (!cat) return {};

  const isEs = locale === 'es';
  const t = await getTranslations({ locale, namespace: 'categories' });
  const categoryId = cat.id as 'surveys' | 'research' | 'aiTraining' | 'gaming' | 'photography';
  // Texto propio de 140-160 caracteres: `description` es el párrafo largo de la
  // sección y Google lo recortaba.
  const description = t(`${categoryId}.metaDescription`);
  const pageUrl = `${SITE_URL}/${locale}/${slug}`;

  // Title propio de cada categoría (keyword específica + "| Gami"), en vez del
  // mismo sufijo largo para las 14: pasaba de 60 caracteres y se repetía.
  const seoTitle = t(`${categoryId}.metaTitle`);

  return {
    title: seoTitle,
    description,
    alternates: {
      canonical: pageUrl,
      languages: {
        'x-default': `${SITE_URL}/en/${cat.slugs.en}`,
        es: `${SITE_URL}/es/${cat.slugs.es}`,
        en: `${SITE_URL}/en/${cat.slugs.en}`,
      },
    },
    openGraph: {
      type: 'website',
      url: pageUrl,
      title: seoTitle,
      description,
      siteName: 'Gami · ExtraEarnings',
      locale: isEs ? 'es_ES' : 'en_US',
      images: [defaultOgImage(locale)],
    },
    twitter: {
      card: 'summary_large_image',
      title: seoTitle,
      description,
      images: [defaultOgImage(locale).url],
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ locale: string; category: string }>;
}) {
  const { locale, category: slug } = await params;
  const cat = getCategoryBySlug(slug, locale);
  if (!cat) notFound();

  const t = await getTranslations({ locale, namespace: 'ui' });
  const tAll = await getTranslations({ locale });
  const isEs = locale === 'es';
  const categoryTitle = tAll(cat.titleKey as never);

  const otherCategories = categories.filter((c) => c.id !== cat.id);

  // Laterales (solo pantallas muy anchas, como en la home): a la derecha el último artículo
  // publicado y a la izquierda el favorito, el nº 1 en likes de YouTube de los últimos meses.
  const latestArticle = [...articles].sort(
    (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
  )[0];
  const favoriteArticle = (await getTopRecentArticles())[0];

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: isEs ? 'Inicio' : 'Home',
        item: `${SITE_URL}/${locale}`,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: categoryTitle,
        item: `${SITE_URL}/${locale}/${slug}`,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(breadcrumbSchema) }}
      />

      <div className="max-w-5xl mx-auto px-4 pt-8 pb-4">
        <a
          href={`/${locale}#methods`}
          className="inline-flex items-center gap-2 text-sm font-medium text-gray-500 dark:text-gray-400 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="15 18 9 12 15 6" />
          </svg>
          {t('backToAll')}
        </a>
      </div>

      <main className="relative max-w-5xl mx-auto px-4 pb-20">
        {favoriteArticle && (
          <aside className="hidden 2xl:block absolute z-10 right-full top-14 bottom-0 w-[calc((100vw-64rem)/2-1rem)] pl-6 pr-4">
            <div className="sticky top-20 max-w-[17rem]">
              <LatestArticleCard article={favoriteArticle} locale={locale} variant="favorite" />
            </div>
          </aside>
        )}
        {latestArticle && (
          <aside className="hidden 2xl:block absolute z-10 left-full top-14 bottom-0 w-[calc((100vw-64rem)/2-1rem)] pl-4 pr-6">
            <div className="sticky top-20 ml-auto max-w-[17rem]">
              <LatestArticleCard article={latestArticle} locale={locale} />
            </div>
          </aside>
        )}
        <CategorySection category={cat} variant="full" />

        {/* Other categories */}
        <section className="mt-16 pt-10 border-t border-gray-100 dark:border-gray-800/50">
          <h2 className="text-lg font-bold text-gray-900 dark:text-gray-100 mb-5">
            {t('otherCategories')}
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {otherCategories.map((other) => {
              const otherSlug = locale === 'es' ? other.slugs.es : other.slugs.en;
              return (
                <a
                  key={other.id}
                  href={`/${locale}/${otherSlug}`}
                  className="flex items-center justify-center text-center text-sm font-medium px-3 py-3 rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 text-gray-700 dark:text-gray-300 hover:border-emerald-400 dark:hover:border-emerald-600 hover:text-emerald-600 dark:hover:text-emerald-400 transition-all duration-200"
                >
                  {/* We use a simple text translation approach */}
                  {other.id === 'surveys' && (isEs ? 'Encuestas' : 'Surveys')}
                  {other.id === 'research' && (isEs ? 'Investigación' : 'Research')}
                  {other.id === 'aiTraining' && (isEs ? 'Entrenar IA' : 'AI Training')}
                  {other.id === 'gaming' && (isEs ? 'Gaming' : 'Gaming')}
                  {other.id === 'photography' && (isEs ? 'Fotografía' : 'Photography')}
                  {other.id === 'bandwidth' && (isEs ? 'Alquila tu conexión' : 'Rent your connection')}
                  {other.id === 'microtasks' && (isEs ? 'Microtareas' : 'Microtasks')}
                  {other.id === 'languages' && (isEs ? 'Clases particulares' : 'Private Tutoring')}
                  {other.id === 'freelance' && (isEs ? 'Freelance' : 'Freelance')}
                  {other.id === 'cashback' && (isEs ? 'Cashback' : 'Cashback')}
                  {other.id === 'webTesting' && (isEs ? 'Tester web' : 'Web Testing')}
                  {other.id === 'remoteJobs' && (isEs ? 'Trabajos remotos' : 'Remote Jobs')}
                  {other.id === 'mysteryShopping' && (isEs ? 'Cliente misterioso' : 'Mystery Shopping')}
                  {other.id === 'investing' && (isEs ? 'Inversión' : 'Investing')}
                </a>
              );
            })}
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
