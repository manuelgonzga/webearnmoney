import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { Footer } from '@/components/Footer';
import { AppLogo } from '@/components/AppLogo';
import { AppInfoSections, type AppAlternative } from '@/components/AppInfoSections';
import { Stars } from '@/components/Stars';
import { ReviewsExplorer } from '@/components/ReviewsExplorer';
import { ReviewForm } from '@/components/ReviewForm';
import { ReviewStatusBanner } from '@/components/ReviewStatusBanner';
import { TrackedAffiliateLink } from '@/components/TrackedAffiliateLink';
import { getAppConfig, hasReviewPage, reviewEnabledApps } from '@/data/appReviews';
import { getAppBySlug, listedApps } from '@/data/methods';
import { canarina } from '@/lib/fonts';
import { jsonLd } from '@/lib/jsonLd';
import { defaultOgImage } from '@/lib/seo';
import { getApprovedReviews, summarize } from '@/lib/reviews';
import { translateComments } from '@/lib/reviewTranslate';

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://extraearnings.co';

// Las opiniones aprobadas aparecen sin redesplegar: la página se regenera cada 5 minutos.
export const revalidate = 300;

export function generateStaticParams() {
  return reviewEnabledApps.flatMap((slug) => [
    { locale: 'es', slug },
    { locale: 'en', slug },
  ]);
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const found = getAppBySlug(slug);
  if (!found || !hasReviewPage(slug)) return {};
  const isEs = locale === 'es';
  const name = found.app.name;

  const title = isEs ? `${name} opiniones: reseñas y estrellas de usuarios | Gami` : `${name} reviews: user ratings and comments | Gami`;
  const description = isEs
    ? `Opiniones reales de ${name}: estrellas y comentarios de usuarios con el correo verificado, si paga y si merece la pena. Lee las opiniones y deja la tuya.`
    : `Real ${name} reviews: ratings and comments from users with a verified email, on whether it pays and is worth it. Read them and leave your own.`;
  const pageUrl = `${SITE_URL}/${locale}/opiniones/${slug}`;

  return {
    title,
    description,
    alternates: {
      canonical: pageUrl,
      languages: {
        'x-default': `${SITE_URL}/en/opiniones/${slug}`,
        es: `${SITE_URL}/es/opiniones/${slug}`,
        en: `${SITE_URL}/en/opiniones/${slug}`,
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
    twitter: { card: 'summary_large_image', title, description, images: [defaultOgImage(locale).url] },
    robots: { index: true, follow: true },
  };
}

const MIN_REVIEWS_FOR_AGGREGATE = 5; // por debajo, no se declara valoración agregada en el schema

export default async function AppReviewPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: rawLocale, slug } = await params;
  const found = getAppBySlug(slug);
  if (!found || !hasReviewPage(slug)) notFound();

  const locale = rawLocale === 'en' ? 'en' : 'es';
  const isEs = locale === 'es';
  const { app, category } = found;
  const config = getAppConfig(slug)!;
  const info = config[locale];
  const description = info.description;

  const approved = await getApprovedReviews(slug);
  const summary = summarize(approved);
  // En la versión en inglés, los comentarios escritos en español se traducen automáticamente.
  const reviews = isEs ? approved : await translateComments(approved);

  const alternatives: AppAlternative[] = listedApps(category.apps)
    .filter((a) => a.slug !== slug)
    .slice(0, 4)
    .map((a) => ({
      slug: a.slug,
      name: a.name,
      domain: a.iconDomain ?? a.domain,
      iconUrl: a.iconUrl,
      href: hasReviewPage(a.slug)
        ? `/${locale}/opiniones/${a.slug}`
        : `/${locale}/blog?q=${encodeURIComponent(a.name)}&slug=${encodeURIComponent(a.slug)}`,
      cta: hasReviewPage(a.slug) ? (isEs ? 'Ver opiniones' : 'See reviews') : isEs ? 'Ver artículos' : 'See articles',
    }));

  const num = (n: number) => (isEs ? String(n).replace('.', ',') : String(n));

  const pageUrl = `${SITE_URL}/${locale}/opiniones/${slug}`;
  const schema: Record<string, unknown>[] = [
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: isEs ? 'Inicio' : 'Home', item: `${SITE_URL}/${locale}` },
        { '@type': 'ListItem', position: 2, name: isEs ? 'Opiniones' : 'Reviews', item: `${SITE_URL}/${locale}/opiniones` },
        { '@type': 'ListItem', position: 3, name: `${app.name} ${isEs ? 'opiniones' : 'reviews'}`, item: pageUrl },
      ],
    },
  ];
  schema.push({
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: info.faq.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  });
  // Solo con opiniones reales de usuarios, visibles en esta misma página.
  if (summary.count >= MIN_REVIEWS_FOR_AGGREGATE) {
    schema.push({
      '@context': 'https://schema.org',
      '@type': 'SoftwareApplication',
      name: app.name,
      applicationCategory: 'FinanceApplication',
      ...(config.operatingSystem && { operatingSystem: config.operatingSystem }),
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      aggregateRating: {
        '@type': 'AggregateRating',
        ratingValue: summary.average,
        ratingCount: summary.count,
        bestRating: 5,
        worstRating: 1,
      },
    });
  }

  return (
    <>
      {schema.map((s, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(s) }} />
      ))}

      <main className="mx-auto max-w-7xl px-4 pb-20 pt-8 sm:px-8">
        <nav aria-label="Breadcrumb" className="mb-6">
          <ol className="flex items-center gap-2 text-sm text-gray-500">
            <li><a href={`/${locale}`} className="transition-colors hover:text-emerald-400">{isEs ? 'Inicio' : 'Home'}</a></li>
            <li aria-hidden>›</li>
            <li><a href={`/${locale}/opiniones`} className="transition-colors hover:text-emerald-400">{isEs ? 'Opiniones' : 'Reviews'}</a></li>
            <li aria-hidden>›</li>
            <li className="truncate font-medium text-gray-300">{app.name}</li>
          </ol>
        </nav>

        <ReviewStatusBanner locale={locale} />


        <ReviewsExplorer
          reviews={reviews}
          locale={locale}
          appName={app.name}
          header={
            <>
        {/* ── Cabecera, al estilo Trustpilot: logo, nombre, valoración y acciones ── */}
        <header className="border-b border-gray-800 pb-8">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-start">
            <span className="flex h-24 w-24 shrink-0 items-center justify-center overflow-hidden border border-gray-700 bg-gray-900">
              <AppLogo domain={app.iconDomain ?? app.domain} iconUrl={app.iconUrl} name={app.name} size={64} />
            </span>
            <div className="min-w-0 flex-1">
              <h1 className={`${canarina.className} text-4xl leading-tight text-gray-100 md:text-5xl`}>
                {app.name}: {isEs ? 'opiniones de usuarios' : 'user reviews'}
              </h1>
              <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-gray-400">
                <span>
                  {isEs ? 'Opiniones' : 'Reviews'} <strong className="text-gray-100">{summary.count}</strong>
                </span>
                {summary.count > 0 && (
                  <>
                    <span aria-hidden>·</span>
                    <Stars value={summary.average} label={`${num(summary.average)} / 5`} />
                    <strong className="text-gray-100">{num(summary.average)}</strong>
                  </>
                )}
              </div>
              {description && <p className="mt-4 max-w-3xl leading-relaxed text-gray-300">{description}</p>}

              <div className="mt-5 flex flex-wrap items-center gap-3">
                <a
                  href="#escribir"
                  className="inline-flex items-center gap-2 border border-emerald-500 bg-emerald-500 px-6 py-2.5 font-bold text-white transition-colors duration-200 hover:border-emerald-400 hover:bg-emerald-400"
                >
                  {isEs ? 'Escribir una opinión' : 'Write a review'}
                </a>
                <TrackedAffiliateLink
                  href={app.url}
                  appName={app.name}
                  className="inline-flex items-center gap-2 border border-gray-700 bg-gray-900 px-6 py-2.5 font-semibold text-emerald-300 transition-colors duration-200 hover:border-emerald-500"
                >
                  {isEs ? `Probar ${app.name}` : `Try ${app.name}`}
                </TrackedAffiliateLink>
                <a
                  href={`/${locale}/blog?q=${encodeURIComponent(app.name)}&slug=${encodeURIComponent(app.slug)}`}
                  className="inline-flex items-center gap-2 border border-gray-700 bg-gray-900 px-6 py-2.5 font-semibold text-emerald-300 transition-colors duration-200 hover:border-emerald-500"
                >
                  {isEs ? `Artículos sobre ${app.name}` : `Articles about ${app.name}`}
                </a>
              </div>
            </div>
          </div>
        </header>
            </>
          }
        >
          <div id="escribir" className="scroll-mt-24">
            <ReviewForm appSlug={slug} appName={app.name} locale={locale} />
          </div>
        </ReviewsExplorer>

        <AppInfoSections
          info={info}
          locale={locale}
          appName={app.name}
          sources={config.sources}
          checkedAt={config.checkedAt}
          alternatives={alternatives}
        />
      </main>

      <Footer />
    </>
  );
}
