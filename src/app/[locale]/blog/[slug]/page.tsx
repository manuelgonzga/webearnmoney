import { notFound } from 'next/navigation';
import Image from 'next/image';
import { Footer } from '@/components/Footer';
import { ArticleCard } from '@/components/ArticleCard';
import { ArticleSchema } from '@/components/ArticleSchema';
import { TrackedArticleBody } from '@/components/TrackedArticleBody';
import ArticleToc from '@/components/ArticleToc';
import ShareButtons from '@/components/ShareButtons';
import { YoutubeComments } from '@/components/YoutubeComments';
import { ReviewPageLinks } from '@/components/ReviewPageLinks';
import { articles, getArticleBySlug } from '@/data/articles';
import type { Metadata } from 'next';

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://extraearnings.co';

export function generateStaticParams() {
  return articles.flatMap((article) => [
    { locale: 'es', slug: article.slug },
    { locale: 'en', slug: article.slug },
  ]);
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) return {};

  const isEs = locale === 'es';
  const content = isEs ? article.es : article.en;
  const pageUrl = `${SITE_URL}/${locale}/blog/${slug}`;

  return {
    title: content.metaTitle,
    description: content.metaDescription,
    keywords: content.keywords,
    alternates: {
      canonical: pageUrl,
      languages: {
        'x-default': `${SITE_URL}/en/blog/${slug}`,
        es: `${SITE_URL}/es/blog/${slug}`,
        en: `${SITE_URL}/en/blog/${slug}`,
      },
    },
    openGraph: {
      type: 'article',
      url: pageUrl,
      title: content.metaTitle,
      description: content.metaDescription,
      siteName: 'Gami · ExtraEarnings',
      locale: isEs ? 'es_ES' : 'en_US',
      publishedTime: article.publishedAt,
      modifiedTime: article.updatedAt,
    },
    twitter: {
      card: 'summary_large_image',
      title: content.metaTitle,
      description: content.metaDescription,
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

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  const article = getArticleBySlug(slug);

  if (!article) notFound();

  const isEs = locale === 'es';
  const content = isEs ? article.es : article.en;

  const formattedDate = new Date(article.publishedAt).toLocaleDateString(
    isEs ? 'es-ES' : 'en-US',
    { year: 'numeric', month: 'long', day: 'numeric' }
  );

  const updatedDate = new Date(article.updatedAt).toLocaleDateString(
    isEs ? 'es-ES' : 'en-US',
    { year: 'numeric', month: 'long', day: 'numeric' }
  );

  const readingLabel = isEs
    ? `${article.readingTimeMinutes} min de lectura`
    : `${article.readingTimeMinutes} min read`;

  // Related articles
  const relatedArticles = content.relatedArticleSlugs
    .map((s) => articles.find((a) => a.slug === s))
    .filter(Boolean)
    .slice(0, 2) as typeof articles;

  const shareUrl = `${SITE_URL}/${locale}/blog/${slug}`;
  const shareLabels = isEs
    ? { title: 'Compartir', copy: 'Copiar enlace', copied: '¡Copiado!', native: 'Compartir…' }
    : { title: 'Share', copy: 'Copy link', copied: 'Copied!', native: 'Share…' };

  return (
    <>
      <ArticleSchema article={article} locale={locale} />

      <main className="relative max-w-3xl mx-auto px-4 pt-8 pb-20">
        {/* Sticky table of contents + share buttons in the left gutter (wide screens) */}
        <aside className="hidden xl:block absolute z-10 right-full top-0 bottom-0 w-[calc((100vw-48rem)/2-1rem)] pl-8 pr-6">
          <div className="sticky top-20 max-h-[calc(100vh-7rem)] overflow-y-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {content.sections.length > 1 && (
              <ArticleToc
                label={isEs ? 'Índice' : 'Contents'}
                items={content.sections.map((s) => ({ id: s.id, heading: s.heading }))}
              />
            )}
            <div className="mt-4 px-3">
              <ShareButtons url={shareUrl} text={content.title} labels={shareLabels} />
            </div>
            {article.youtubeId && article.showYoutubeComments && (
              <a
                href="#comentarios"
                className="group mt-4 mx-3 flex items-start gap-2.5 rounded-xl border border-emerald-200/70 dark:border-emerald-800/40
                  bg-emerald-50/70 dark:bg-emerald-950/20 p-3 transition-colors
                  hover:border-emerald-300 dark:hover:border-emerald-700"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24"
                  fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
                  className="mt-0.5 shrink-0 text-emerald-600 dark:text-emerald-400" aria-hidden="true">
                  <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                </svg>
                <span className="text-[13px] leading-snug text-gray-600 dark:text-gray-300">
                  <span className="block font-bold text-gray-800 dark:text-gray-100">
                    {isEs ? '¿Te ha servido?' : 'Did it help?'}
                  </span>
                  {isEs ? 'Cuéntamelo en los comentarios' : 'Tell me in the comments'}
                </span>
              </a>
            )}
          </div>
        </aside>

        {/* Sticky related articles in the right gutter (wide screens) */}
        {relatedArticles.length > 0 && (
          <aside className="hidden xl:block absolute z-10 left-full top-0 bottom-0 w-[calc((100vw-48rem)/2-1rem)] pl-6 pr-8">
            <div className="sticky top-20 max-h-[calc(100vh-7rem)] overflow-y-auto p-3">
              <p className="mb-4 text-[11px] font-semibold uppercase tracking-widest text-gray-400 dark:text-gray-500">
                {isEs ? 'Artículos relacionados' : 'Related articles'}
              </p>
              <ul className="space-y-4">
                {relatedArticles.map((related) => {
                  const rc = isEs ? related.es : related.en;
                  return (
                    <li key={related.slug}>
                      <a href={`/${locale}/blog/${related.slug}`} className="group block">
                        {related.youtubeId && (
                          <div className="relative w-full aspect-video overflow-hidden rounded-xl bg-gray-100 dark:bg-gray-800 mb-2">
                            <Image
                              src={`https://img.youtube.com/vi/${related.youtubeId}/maxresdefault.jpg`}
                              alt={rc.title}
                              fill
                              className="object-cover group-hover:scale-105 transition-transform duration-500"
                              sizes="480px"
                            />
                          </div>
                        )}
                        <span className="block text-[13px] font-bold leading-snug text-gray-700 dark:text-gray-300 line-clamp-2 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                          {rc.title}
                        </span>
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>
          </aside>
        )}

        {/* Breadcrumbs */}
        <nav aria-label="Breadcrumb" className="mb-8">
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
            <li>
              <a href={`/${locale}/blog`} className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">
                {isEs ? 'Artículos' : 'Articles'}
              </a>
            </li>
            <li aria-hidden="true">
              <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24"
                fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="9 18 15 12 9 6" />
              </svg>
            </li>
            <li className="font-medium text-gray-600 dark:text-gray-300 truncate max-w-[200px]">
              {content.title}
            </li>
          </ol>
        </nav>

        {/* Article header */}
        <header className="mb-10">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 dark:text-gray-100 leading-tight mb-4">
            {content.title}
          </h1>

          <div className="flex flex-wrap items-center gap-3 text-sm text-gray-400 dark:text-gray-500">
            <time dateTime={article.publishedAt} className="flex items-center gap-1.5">
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24"
                fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                <line x1="16" y1="2" x2="16" y2="6" />
                <line x1="8" y1="2" x2="8" y2="6" />
                <line x1="3" y1="10" x2="21" y2="10" />
              </svg>
              {formattedDate}
            </time>
            {article.publishedAt !== article.updatedAt && (
              <>
                <span className="text-gray-300 dark:text-gray-700">·</span>
                <span className="flex items-center gap-1.5">
                  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24"
                    fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="23 4 23 10 17 10" />
                    <path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10" />
                  </svg>
                  {isEs ? `Actualizado: ${updatedDate}` : `Updated: ${updatedDate}`}
                </span>
              </>
            )}
            <span className="text-gray-300 dark:text-gray-700">·</span>
            <span className="flex items-center gap-1.5">
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24"
                fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10" />
                <polyline points="12 6 12 12 16 14" />
              </svg>
              {readingLabel}
            </span>
          </div>
        </header>

        {/* YouTube video */}
        {article.youtubeId && (
          <div className="mb-10 rounded-2xl overflow-hidden border border-gray-200/60 dark:border-gray-800/60 shadow-sm">
            <div className="relative w-full" style={{ paddingBottom: '56.25%' }}>
              <iframe
                className="absolute inset-0 w-full h-full"
                src={`https://www.youtube.com/embed/${article.youtubeId}`}
                title={content.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                loading="lazy"
              />
            </div>
          </div>
        )}

        {/* Table of Contents */}
        {content.sections.length > 1 && (
          <nav
            aria-label={isEs ? 'Índice del artículo' : 'Table of contents'}
            className="xl:hidden mb-10 rounded-2xl border border-gray-200/60 dark:border-gray-800/60
              bg-gray-50/80 dark:bg-gray-900/40 backdrop-blur-sm p-5"
          >
            <h2 className="text-sm font-bold text-gray-900 dark:text-gray-100 uppercase tracking-wide mb-3">
              {isEs ? 'Índice' : 'Contents'}
            </h2>
            <ol className="space-y-1.5">
              {content.sections.map((section, i) => (
                <li key={section.id}>
                  <a
                    href={`#${section.id}`}
                    className="flex items-start gap-2 text-sm text-gray-500 dark:text-gray-400
                      hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
                  >
                    <span className="text-emerald-500/60 dark:text-emerald-400/40 font-mono text-xs mt-0.5 shrink-0">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    {section.heading}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        )}

        {/* Article content */}
        <TrackedArticleBody className="prose-custom">
          {content.sections.map((section) => (
            <section key={section.id} id={section.id} className="mb-10 scroll-mt-24">
              <h2 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-4">
                {section.heading}
              </h2>
              <div
                className="text-gray-700 dark:text-gray-300 leading-relaxed text-base whitespace-pre-line"
                dangerouslySetInnerHTML={{ __html: section.content }}
              />
              {section.subsections?.map((sub, j) => (
                <div key={j} className="mt-6">
                  <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3">
                    {sub.heading}
                  </h3>
                  <div
                    className="text-gray-700 dark:text-gray-300 leading-relaxed text-base whitespace-pre-line"
                    dangerouslySetInnerHTML={{ __html: sub.content }}
                  />
                </div>
              ))}
            </section>
          ))}
        </TrackedArticleBody>

        {/* Enlace a la ficha de opiniones de las apps del artículo que la tengan */}
        <ReviewPageLinks slugs={content.relatedAppSlugs} locale={locale} />

        {/* Back to blog */}
        <div className="mt-12 text-center">
          <a
            href={`/${locale}/blog`}
            className="inline-flex items-center gap-2 text-sm font-medium text-gray-500 dark:text-gray-400
              hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24"
              fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="15 18 9 12 15 6" />
            </svg>
            {isEs ? 'Volver al blog' : 'Back to blog'}
          </a>
        </div>

        {/* YouTube comments (opt-in per article, shown untranslated in both languages) */}
        {article.youtubeId && article.showYoutubeComments && (
          <YoutubeComments videoId={article.youtubeId} locale={locale} />
        )}

        {/* Share (screens without the right gutter) */}
        <div className="xl:hidden mt-12">
          <ShareButtons url={shareUrl} text={content.title} labels={shareLabels} centered />
        </div>

        {/* Related articles */}
        {relatedArticles.length > 0 && (
          <section className="xl:hidden mt-6 pt-10 border-t border-gray-200 dark:border-gray-800">
            <h2 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-6">
              {isEs ? 'Artículos relacionados' : 'Related articles'}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {relatedArticles.map((related) => (
                <ArticleCard key={related.slug} article={related} locale={locale} />
              ))}
            </div>
          </section>
        )}
      </main>

      <Footer />
    </>
  );
}
