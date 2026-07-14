import Link from 'next/link';
import Image from 'next/image';
import type { Article } from '@/data/articles';

type Props = {
  article: Article;
  locale: string;
};

export function ArticleCard({ article, locale }: Props) {
  const isEs = locale === 'es';
  const content = isEs ? article.es : article.en;

  const formattedDate = new Date(article.publishedAt).toLocaleDateString(
    isEs ? 'es-ES' : 'en-US',
    { year: 'numeric', month: 'long', day: 'numeric' }
  );



  return (
    <Link
      href={`/${locale}/blog/${article.slug}`}
      className="group flex flex-col rounded-3xl border border-gray-200/80 dark:border-gray-800/80
        bg-white/80 dark:bg-gray-900/60 backdrop-blur-md
        shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] dark:shadow-[0_4px_20px_-4px_rgba(0,0,0,0.2)]
        hover:shadow-[0_8px_30px_-4px_rgba(16,185,129,0.15)] dark:hover:shadow-[0_8px_30px_-4px_rgba(16,185,129,0.1)]
        hover:-translate-y-1.5 hover:border-emerald-200 dark:hover:border-emerald-800/80
        transition-all duration-300 overflow-hidden relative"
    >
      {/* Video Thumbnail Area */}
      {article.youtubeId ? (
        <div className="relative w-full aspect-video bg-gray-100 dark:bg-gray-800 overflow-hidden">
          <Image
            src={`https://img.youtube.com/vi/${article.youtubeId}/maxresdefault.jpg`}
            alt={content.title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          />
          {/* Play button overlay */}
          <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors duration-300 flex items-center justify-center">
            <div className="w-12 h-12 rounded-full bg-white/90 dark:bg-gray-900/90 shadow-lg flex items-center justify-center
              group-hover:scale-110 group-hover:bg-emerald-500 group-hover:text-white transition-all duration-300 text-gray-900 dark:text-white">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor" stroke="none" className="ml-1">
                <polygon points="5 3 19 12 5 21 5 3" />
              </svg>
            </div>
          </div>

        </div>
      ) : (
        /* Fallback if no video */
        <div className="relative w-full h-2 bg-gradient-to-r from-emerald-400 via-teal-400 to-emerald-500 opacity-80 group-hover:opacity-100 transition-opacity duration-300" />
      )}

      <div className="flex flex-col flex-1 p-5">


        {/* Title */}
        <h3 className={`text-lg font-extrabold text-gray-900 dark:text-gray-100 leading-snug mb-2.5
          group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors duration-200 line-clamp-2
          ${article.youtubeId ? 'mt-1' : ''}`}>
          {content.title}
        </h3>

        {/* Excerpt */}
        <p className="text-[14px] text-gray-500 dark:text-gray-400 leading-relaxed line-clamp-2 flex-1 mb-5">
          {content.excerpt}
        </p>

        {/* Date + Read more */}
        <div className="flex items-center justify-between mt-auto pt-4 border-t border-gray-100 dark:border-gray-800/60">
          <time dateTime={article.publishedAt} className="text-[12px] font-medium text-gray-400 dark:text-gray-500">
            {formattedDate}
          </time>
          <span className="inline-flex items-center gap-1.5 text-[13px] font-bold text-emerald-600 dark:text-emerald-400
            group-hover:gap-2.5 transition-all duration-300">
            {isEs ? 'Ver artículo' : 'View article'}
            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24"
              fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </span>
        </div>
      </div>
    </Link>
  );
}
