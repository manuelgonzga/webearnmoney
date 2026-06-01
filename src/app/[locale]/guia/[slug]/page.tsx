import { notFound } from 'next/navigation';
import { Footer } from '@/components/Footer';
import { AppLogo } from '@/components/AppLogo';
import { categories, getAppBySlug, type App } from '@/data/methods';
import { getGuide } from '@/data/guides';
import type { Metadata } from 'next';

function renderText(text: string, app: App): React.ReactNode {
  const escaped = app.domain.replace(/\./g, '\\.');
  const regex = new RegExp(`(?:[a-z0-9][a-z0-9-]*\\.)*${escaped}`, 'gi');
  const result: React.ReactNode[] = [];
  let last = 0;
  let match: RegExpExecArray | null;
  while ((match = regex.exec(text)) !== null) {
    if (match.index > last) result.push(text.slice(last, match.index));
    result.push(
      <a key={match.index} href={app.url} target="_blank" rel="noopener noreferrer sponsored"
        className="text-emerald-600 dark:text-emerald-400 underline underline-offset-2 hover:text-emerald-700 dark:hover:text-emerald-300 font-medium">
        {match[0]}
      </a>
    );
    last = match.index + match[0].length;
  }
  if (last < text.length) result.push(text.slice(last));
  return result.length > 1 ? <>{result}</> : text;
}

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://extraearnings.co';

export function generateStaticParams() {
  return categories.flatMap((cat) =>
    cat.apps.flatMap((app) => [
      { locale: 'es', slug: app.slug },
      { locale: 'en', slug: app.slug },
    ])
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const result = getAppBySlug(slug);
  const guide = getGuide(slug, locale);
  if (!result || !guide) return {};

  const { app } = result;
  const isEs = locale === 'es';
  const title = isEs
    ? `${app.name}: guía completa 2026 — cómo ganar dinero`
    : `${app.name}: complete 2026 guide — how to earn money`;

  return {
    title,
    description: guide.intro.slice(0, 160),
    alternates: {
      canonical: `${SITE_URL}/${locale}/guia/${slug}`,
      languages: {
        'x-default': `${SITE_URL}/es/guia/${slug}`,
        es: `${SITE_URL}/es/guia/${slug}`,
        en: `${SITE_URL}/en/guia/${slug}`,
      },
    },
    openGraph: {
      type: 'article',
      url: `${SITE_URL}/${locale}/guia/${slug}`,
      title,
      description: guide.intro.slice(0, 160),
      siteName: isEs ? 'Ganar desde casa' : 'Earn from home',
    },
    robots: { index: true, follow: true },
  };
}

export default async function GuidePage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  const result = getAppBySlug(slug);
  const guide = getGuide(slug, locale);

  if (!result || !guide) notFound();

  const { app, category } = result;
  const isEs = locale === 'es';
  const categorySlug = isEs ? category.slugs.es : category.slugs.en;

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: isEs ? 'Inicio' : 'Home', item: `${SITE_URL}/${locale}` },
      { '@type': 'ListItem', position: 2, name: isEs ? 'Categorías' : 'Categories', item: `${SITE_URL}/${locale}/${categorySlug}` },
      { '@type': 'ListItem', position: 3, name: app.name, item: `${SITE_URL}/${locale}/guia/${slug}` },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />

      <main className="max-w-3xl mx-auto px-4 pt-8 pb-20">
        {/* Back link */}
        <a
          href={`/${locale}/${categorySlug}`}
          className="inline-flex items-center gap-2 text-sm font-medium text-gray-500 dark:text-gray-400 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors mb-8"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="15 18 9 12 15 6" />
          </svg>
          {isEs ? 'Volver a la categoría' : 'Back to category'}
        </a>

        {/* Header */}
        <div className="flex items-center gap-4 mb-6">
          <a href={app.url} target="_blank" rel="sponsored noopener noreferrer" className="w-16 h-16 rounded-2xl bg-gray-100 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 flex items-center justify-center overflow-hidden shrink-0 hover:ring-2 hover:ring-emerald-400 transition-all">
            <AppLogo domain={app.iconDomain ?? app.domain} name={app.name} size={48} />
          </a>
          <div>
            <h1 className="text-3xl font-extrabold text-gray-900 dark:text-gray-100">{app.name}</h1>
            <p className="text-emerald-600 dark:text-emerald-400 font-medium text-sm mt-1">{guide.tagline}</p>
          </div>
        </div>

        {/* Earnings badge */}
        <div className="flex items-center gap-3 mb-8 p-4 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-100 dark:border-emerald-900/50">
          <span className="text-2xl font-extrabold text-emerald-600 dark:text-emerald-400">{app.earningsRange}</span>
          <span className="text-sm text-emerald-700 dark:text-emerald-300 font-medium">
            {isEs ? 'ingresos estimados' : 'estimated earnings'}{' '}
            {app.periodKey === 'month' ? (isEs ? 'al mes' : 'per month') : app.periodKey === 'hour' ? (isEs ? 'por hora' : 'per hour') : app.periodKey === 'year' ? (isEs ? 'al año' : 'per year') : (isEs ? 'por sesión' : 'per session')}
          </span>
          <div className="ml-auto flex gap-0.5">
            {[1,2,3,4,5].map((i) => (
              <svg key={i} width="14" height="14" viewBox="0 0 24 24" fill={i <= app.stars ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.5" className={i <= app.stars ? 'text-amber-400' : 'text-gray-300 dark:text-gray-600'}>
                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
              </svg>
            ))}
          </div>
        </div>

        {/* Intro */}
        <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-10 text-base">{renderText(guide.intro, app)}</p>

        {/* How it works */}
        <section className="mb-10">
          <h2 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-5">
            {isEs ? 'Cómo empezar paso a paso' : 'How to get started step by step'}
          </h2>
          <ol className="space-y-4">
            {guide.steps.map((step, i) => (
              <li key={i} className="flex gap-4">
                <span className="flex items-center justify-center w-7 h-7 rounded-full bg-emerald-100 dark:bg-emerald-900/50 text-emerald-700 dark:text-emerald-300 text-sm font-bold shrink-0 mt-0.5">
                  {i + 1}
                </span>
                <div>
                  <span className="font-semibold text-gray-900 dark:text-gray-100">{step.title}. </span>
                  <span className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">{renderText(step.text, app)}</span>
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* Pros & Cons */}
        <section className="mb-10 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="rounded-xl border border-green-100 dark:border-green-900/40 bg-green-50/60 dark:bg-green-950/20 p-5">
            <h3 className="font-bold text-green-700 dark:text-green-400 mb-3 text-sm uppercase tracking-wide">
              {isEs ? 'Ventajas' : 'Pros'}
            </h3>
            <ul className="space-y-2">
              {guide.pros.map((pro, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-gray-700 dark:text-gray-300">
                  <span className="text-green-500 mt-0.5 shrink-0">✓</span>
                  {pro}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-xl border border-red-100 dark:border-red-900/40 bg-red-50/60 dark:bg-red-950/20 p-5">
            <h3 className="font-bold text-red-600 dark:text-red-400 mb-3 text-sm uppercase tracking-wide">
              {isEs ? 'Desventajas' : 'Cons'}
            </h3>
            <ul className="space-y-2">
              {guide.cons.map((con, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-gray-700 dark:text-gray-300">
                  <span className="text-red-400 mt-0.5 shrink-0">✗</span>
                  {con}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Tips */}
        <section className="mb-10 rounded-xl border border-amber-100 dark:border-amber-900/40 bg-amber-50/60 dark:bg-amber-950/20 p-5">
          <h3 className="font-bold text-amber-700 dark:text-amber-400 mb-2 text-sm uppercase tracking-wide">
            {isEs ? 'Consejo para maximizar ganancias' : 'Tip to maximize earnings'}
          </h3>
          <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">{renderText(guide.tips, app)}</p>
        </section>

        {/* CTA */}
        <div className="text-center">
          <a
            href={app.url}
            target="_blank"
            rel="noopener noreferrer sponsored"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-bold text-base shadow-lg shadow-emerald-500/25 hover:shadow-xl hover:shadow-emerald-500/40 hover:-translate-y-0.5 transition-all duration-200"
          >
            {guide.ctaText}
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
              <polyline points="15 3 21 3 21 9" />
              <line x1="10" y1="14" x2="21" y2="3" />
            </svg>
          </a>
        </div>
      </main>

      <Footer />
    </>
  );
}
