import { notFound } from 'next/navigation';
import { Footer } from '@/components/Footer';
import { ReviewPageLinks } from '@/components/ReviewPageLinks';
import { AppLogo } from '@/components/AppLogo';
import { TrackedAffiliateLink } from '@/components/TrackedAffiliateLink';
import { ArticleCard } from '@/components/ArticleCard';
import { getComparison, comparisons } from '@/data/comparisons';
import type { Comparison } from '@/data/comparisons';
import { getAppBySlug } from '@/data/methods';
import { articles } from '@/data/articles';
import { jsonLd } from '@/lib/jsonLd';
import type { Metadata } from 'next';

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://extraearnings.co';

// Título y descripción de la SERP salen del propio contenido de la comparativa
// (nombres de las apps y recuento de criterios ganados) en vez de recortar la
// introducción a mitad de palabra. Se mantienen dentro de ~60 / ~155 caracteres.
function seoText(comparison: Comparison, locale: string) {
  const isEs = locale === 'es';
  const guide = isEs ? comparison.es : comparison.en;
  const a = getAppBySlug(comparison.app1Slug)?.app.name ?? comparison.app1Slug;
  const b = getAppBySlug(comparison.app2Slug)?.app.name ?? comparison.app2Slug;
  const w1 = guide.criteria.filter((c) => c.winner === 'app1').length;
  const w2 = guide.criteria.filter((c) => c.winner === 'app2').length;
  const n = guide.criteria.length;

  const title = isEs ? `${a} vs ${b}: comparativa 2026` : `${a} vs ${b}: 2026 comparison`;
  const outcome =
    w1 === w2
      ? isEs ? 'Empate técnico' : 'Too close to call'
      : isEs
        ? `Gana ${w1 > w2 ? a : b} por ${Math.max(w1, w2)}-${Math.min(w1, w2)}`
        : `${w1 > w2 ? a : b} wins ${Math.max(w1, w2)}-${Math.min(w1, w2)}`;
  const description = isEs
    ? `${a} vs ${b} en ${n} criterios: ingresos, pagos y facilidad. ${outcome}. Descubre cuál te conviene más.`
    : `${a} vs ${b} across ${n} criteria: earnings, payouts and ease of use. ${outcome}. See which one suits you best.`;
  return { title, description, names: [a, b] as const };
}

// Artículos del blog que hablan de alguna de las dos apps (el slug empieza por
// el nombre de la app). Siempre un número par, para la rejilla de 2 columnas.
function relatedArticlesFor(comparison: Comparison) {
  const keys = [comparison.app1Slug, comparison.app2Slug].map((s) => s.replace(/-app$/, ''));
  const found: typeof articles = [];
  for (const key of keys) {
    articles
      .filter((a) => a.slug.startsWith(`${key}-`) && !found.includes(a))
      .slice(0, 2)
      .forEach((a) => found.push(a));
  }
  return found.length % 2 === 0 ? found : found.slice(0, found.length - 1);
}

export function generateStaticParams() {
  return comparisons.flatMap((c) => [
    { locale: 'es', slug: c.slug },
    { locale: 'en', slug: c.slug },
  ]);
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const comparison = getComparison(slug);
  if (!comparison) return {};
  const isEs = locale === 'es';
  const { title, description } = seoText(comparison, locale);
  const pageUrl = `${SITE_URL}/${locale}/comparativa/${slug}`;
  return {
    title,
    description,
    alternates: {
      canonical: pageUrl,
      languages: {
        'x-default': `${SITE_URL}/en/comparativa/${slug}`,
        es: `${SITE_URL}/es/comparativa/${slug}`,
        en: `${SITE_URL}/en/comparativa/${slug}`,
      },
    },
    openGraph: {
      type: 'article',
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
    robots: { index: true, follow: true },
  };
}

export default async function ComparisonPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  const comparison = getComparison(slug);
  if (!comparison) notFound();

  const isEs = locale === 'es';
  const guide = isEs ? comparison.es : comparison.en;

  const result1 = getAppBySlug(comparison.app1Slug);
  const result2 = getAppBySlug(comparison.app2Slug);
  if (!result1 || !result2) notFound();

  const app1 = result1.app;
  const app2 = result2.app;

  const winnerCount = (appKey: 'app1' | 'app2') =>
    guide.criteria.filter((c) => c.winner === appKey).length;

  const app1Wins = winnerCount('app1');
  const app2Wins = winnerCount('app2');

  const related = relatedArticlesFor(comparison);
  const seo = seoText(comparison, locale);
  const pageUrl = `${SITE_URL}/${locale}/comparativa/${slug}`;
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: isEs ? 'Inicio' : 'Home', item: `${SITE_URL}/${locale}` },
      { '@type': 'ListItem', position: 2, name: seo.title, item: pageUrl },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(breadcrumbSchema) }} />
      <main className="max-w-3xl mx-auto px-4 pt-8 pb-20">

        {/* Breadcrumbs */}
        <nav aria-label="Breadcrumb" className="mb-8">
          <ol className="flex items-center gap-2 text-sm text-gray-400 dark:text-gray-500">
            <li>
              <a href={`/${locale}`} className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">
                {isEs ? 'Inicio' : 'Home'}
              </a>
            </li>
            <li aria-hidden="true">›</li>
            <li className="font-medium text-gray-600 dark:text-gray-300 truncate">
              {seo.names[0]} vs {seo.names[1]}
            </li>
          </ol>
        </nav>

        {/* Header */}
        <div className="mb-8">
          <p className="text-xs font-bold uppercase tracking-widest text-emerald-600 dark:text-emerald-400 mb-3">
            {isEs ? 'Comparativa' : 'Comparison'}
          </p>
          <h1 className="text-2xl md:text-3xl font-extrabold text-gray-900 dark:text-gray-100 leading-tight mb-4">
            {guide.title}
          </h1>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed">{guide.intro}</p>
        </div>

        {/* App logos VS */}
        <div className="flex items-center justify-center gap-6 mb-10 p-6 rounded-2xl bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-800">
          <div className="flex flex-col items-center gap-2">
            <TrackedAffiliateLink href={app1.url} appName={app1.name}
              className="w-16 h-16 rounded-2xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 flex items-center justify-center overflow-hidden hover:ring-2 hover:ring-emerald-400 transition-all">
              <AppLogo domain={app1.iconDomain ?? app1.domain} iconUrl={app1.iconUrl} name={app1.name} size={48} />
            </TrackedAffiliateLink>
            <span className="font-bold text-gray-900 dark:text-gray-100 text-sm">{app1.name}</span>
            <span className="text-xs px-2 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-400 font-medium">
              {app1Wins} {isEs ? 'puntos' : 'points'}
            </span>
          </div>

          <div className="flex flex-col items-center">
            <span className="text-2xl font-black text-gray-300 dark:text-gray-600">VS</span>
          </div>

          <div className="flex flex-col items-center gap-2">
            <TrackedAffiliateLink href={app2.url} appName={app2.name}
              className="w-16 h-16 rounded-2xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 flex items-center justify-center overflow-hidden hover:ring-2 hover:ring-emerald-400 transition-all">
              <AppLogo domain={app2.iconDomain ?? app2.domain} iconUrl={app2.iconUrl} name={app2.name} size={48} />
            </TrackedAffiliateLink>
            <span className="font-bold text-gray-900 dark:text-gray-100 text-sm">{app2.name}</span>
            <span className="text-xs px-2 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-400 font-medium">
              {app2Wins} {isEs ? 'puntos' : 'points'}
            </span>
          </div>
        </div>

        {/* Criteria table */}
        <h2 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-4">
          {isEs ? 'Comparativa detallada' : 'Detailed comparison'}
        </h2>

        <div className="rounded-xl border border-gray-200 dark:border-gray-800 overflow-hidden mb-10">
          {/* Table header */}
          <div className="grid grid-cols-[1fr_1fr_1fr] bg-gray-50 dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800">
            <div className="p-3 text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400">{isEs ? 'Criterio' : 'Criterion'}</div>
            <div className="p-3 text-xs font-bold text-gray-900 dark:text-gray-100 border-l border-gray-200 dark:border-gray-800 flex items-center gap-2">
              <span className="w-5 h-5 rounded-md bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 flex items-center justify-center overflow-hidden shrink-0">
                <AppLogo domain={app1.iconDomain ?? app1.domain} iconUrl={app1.iconUrl} name={app1.name} size={16} decorative />
              </span>
              {app1.name}
            </div>
            <div className="p-3 text-xs font-bold text-gray-900 dark:text-gray-100 border-l border-gray-200 dark:border-gray-800 flex items-center gap-2">
              <span className="w-5 h-5 rounded-md bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 flex items-center justify-center overflow-hidden shrink-0">
                <AppLogo domain={app2.iconDomain ?? app2.domain} iconUrl={app2.iconUrl} name={app2.name} size={16} decorative />
              </span>
              {app2.name}
            </div>
          </div>

          {/* Rows */}
          {guide.criteria.map((criterion, i) => (
            <div
              key={i}
              className="grid grid-cols-[1fr_1fr_1fr] border-b border-gray-100 dark:border-gray-800/50 last:border-0"
            >
              <div className="p-3 text-xs font-semibold text-gray-700 dark:text-gray-300 bg-gray-50/50 dark:bg-gray-900/50">
                {criterion.label}
              </div>
              <div className={`p-3 text-xs text-gray-600 dark:text-gray-400 leading-relaxed border-l border-gray-100 dark:border-gray-800/50 ${criterion.winner === 'app1' ? 'bg-emerald-50/60 dark:bg-emerald-950/20' : ''}`}>
                {criterion.winner === 'app1' && (
                  <span className="inline-block w-3 h-3 rounded-full bg-emerald-400 mr-1.5 shrink-0 align-middle" />
                )}
                {criterion.app1}
              </div>
              <div className={`p-3 text-xs text-gray-600 dark:text-gray-400 leading-relaxed border-l border-gray-100 dark:border-gray-800/50 ${criterion.winner === 'app2' ? 'bg-emerald-50/60 dark:bg-emerald-950/20' : ''}`}>
                {criterion.winner === 'app2' && (
                  <span className="inline-block w-3 h-3 rounded-full bg-emerald-400 mr-1.5 shrink-0 align-middle" />
                )}
                {criterion.app2}
              </div>
            </div>
          ))}
        </div>

        {/* Verdict */}
        <div className="rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-6 mb-8">
          <h2 className="text-lg font-bold text-gray-900 dark:text-gray-100 mb-3">
            {isEs ? 'Veredicto' : 'Verdict'}
          </h2>
          <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed mb-5">{guide.verdict}</p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="rounded-lg bg-gray-50 dark:bg-gray-800 p-3">
              <p className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-1">
                {isEs ? `Elige ${app1.name} si…` : `Choose ${app1.name} if…`}
              </p>
              <p className="text-sm text-gray-700 dark:text-gray-300">{guide.bestFor1}</p>
            </div>
            <div className="rounded-lg bg-gray-50 dark:bg-gray-800 p-3">
              <p className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-1">
                {isEs ? `Elige ${app2.name} si…` : `Choose ${app2.name} if…`}
              </p>
              <p className="text-sm text-gray-700 dark:text-gray-300">{guide.bestFor2}</p>
            </div>
          </div>
        </div>

        {/* CTAs */}
        {(() => {
          const overallWinner = app1Wins > app2Wins ? 'app1' : app2Wins > app1Wins ? 'app2' : 'tie';
          const linkIcon = (
            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
              <polyline points="15 3 21 3 21 9" /><line x1="10" y1="14" x2="21" y2="3" />
            </svg>
          );
          const greenClass = "inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-bold text-sm shadow-lg shadow-emerald-500/25 hover:shadow-xl hover:-translate-y-0.5 transition-all";
          const grayClass = "inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl border border-gray-300 dark:border-gray-700 text-gray-700 dark:text-gray-300 font-bold text-sm hover:bg-gray-50 dark:hover:bg-gray-800 hover:-translate-y-0.5 transition-all";
          return (
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <TrackedAffiliateLink href={app1.url} appName={app1.name}
                className={overallWinner === 'app1' ? greenClass : grayClass}>
                {isEs ? `Registrarse en ${app1.name}` : `Sign up on ${app1.name}`}
                {linkIcon}
              </TrackedAffiliateLink>
              <TrackedAffiliateLink href={app2.url} appName={app2.name}
                className={overallWinner === 'app2' ? greenClass : grayClass}>
                {isEs ? `Registrarse en ${app2.name}` : `Sign up on ${app2.name}`}
                {linkIcon}
              </TrackedAffiliateLink>
            </div>
          );
        })()}

        {/* Related articles about the compared apps */}
        <ReviewPageLinks slugs={[comparison.app1Slug, comparison.app2Slug]} locale={locale} />

        {related.length > 0 && (
          <section className="mt-14 pt-10 border-t border-gray-200 dark:border-gray-800">
            <h2 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-6">
              {isEs
                ? `Más sobre ${seo.names[0]} y ${seo.names[1]}`
                : `More about ${seo.names[0]} and ${seo.names[1]}`}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {related.map((article) => (
                <ArticleCard key={article.slug} article={article} locale={locale} />
              ))}
            </div>
          </section>
        )}

      </main>
      <Footer />
    </>
  );
}
