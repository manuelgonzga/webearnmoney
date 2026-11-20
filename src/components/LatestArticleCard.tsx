import Link from 'next/link';
import Image from 'next/image';
import type { Article } from '@/data/articles';

/**
 * Compact "latest article" teaser meant for a sticky side gutter: video
 * thumbnail, title, date + reading time and a clear CTA.
 */
export function LatestArticleCard({
  article,
  locale,
  variant = 'latest',
}: {
  article: Article;
  locale: string;
  /** `latest`: último publicado (punto pulsante). `favorite`: el más querido por los lectores (likes). */
  variant?: 'latest' | 'favorite';
}) {
  const isEs = locale === 'es';
  const content = isEs ? article.es : article.en;
  const date = new Date(article.publishedAt).toLocaleDateString(isEs ? 'es-ES' : 'en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });

  return (
    <div>
      <p className="mb-3 flex items-center gap-2 text-[11px] font-semibold uppercase tracking-widest text-gray-400 dark:text-gray-500">
        {variant === 'favorite' ? (
          <span aria-hidden className="text-emerald-500">★</span>
        ) : (
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-60 animate-ping" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500" />
          </span>
        )}
        {variant === 'favorite'
          ? isEs ? 'Favorito de los lectores' : 'Reader favorite'
          : isEs ? 'Último artículo' : 'Latest article'}
      </p>

      <Link
        href={`/${locale}/blog/${article.slug}`}
        className="group block overflow-hidden border border-gray-200 dark:border-gray-800
          bg-white dark:bg-gray-900
          hover:border-emerald-500 dark:hover:border-emerald-500
          transition-colors duration-200"
      >
        {article.youtubeId ? (
          <div className="relative aspect-video w-full overflow-hidden bg-gray-100 dark:bg-gray-800">
            <Image
              src={`https://img.youtube.com/vi/${article.youtubeId}/maxresdefault.jpg`}
              alt={content.title}
              fill
              sizes="280px"
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
          </div>
        ) : (
          <div className="h-1.5 w-full bg-gradient-to-r from-emerald-400 via-teal-400 to-emerald-500" />
        )}

        <div className="p-4">
          <h3 className="line-clamp-3 text-[15px] font-extrabold leading-snug text-gray-900 transition-colors group-hover:text-emerald-600 dark:text-gray-100 dark:group-hover:text-emerald-400">
            {content.title}
          </h3>
          <div className="mt-2.5 flex items-center gap-1.5 text-[11px] font-medium text-gray-400 dark:text-gray-500">
            <time dateTime={article.publishedAt}>{date}</time>
            <span aria-hidden>·</span>
            <span>{isEs ? `${article.readingTimeMinutes} min` : `${article.readingTimeMinutes} min read`}</span>
          </div>

          <span className="mt-3 inline-flex items-center gap-1.5 text-[13px] font-bold text-emerald-600 transition-all duration-300 group-hover:gap-2.5 dark:text-emerald-400">
            {isEs ? 'Leer artículo' : 'Read article'}
            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none"
              stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </span>
        </div>
      </Link>

      <Link
        href={`/${locale}/blog`}
        className="mt-3 inline-block text-[12px] font-medium text-gray-400 transition-colors hover:text-emerald-600 dark:text-gray-500 dark:hover:text-emerald-400"
      >
        {isEs ? 'Ver todos los artículos →' : 'See all articles →'}
      </Link>
    </div>
  );
}
