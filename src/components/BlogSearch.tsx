'use client';

import { useEffect, useMemo, useState } from 'react';
import { ArticleCard } from './ArticleCard';
import { articleMatches, type Article } from '@/data/articles';

type Props = {
  articles: Article[];
  locale: string;
};

export function BlogSearch({ articles, locale }: Props) {
  const isEs = locale === 'es';
  const [query, setQuery] = useState('');
  const [appSlug, setAppSlug] = useState<string | undefined>(undefined);

  // Prefill from ?q= (shown in the box) and ?slug= (not shown, but widens the
  // match to every article that lists this app in relatedAppSlugs even when
  // its name isn't repeated in that article's title/excerpt/keywords) so the
  // app cards can deep-link straight into a filtered view. Read after mount
  // rather than with useSearchParams so the page stays statically rendered
  // with every article in the HTML for crawlers.
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const q = params.get('q');
    if (q) setQuery(q);
    setAppSlug(params.get('slug') ?? undefined);
  }, []);

  // Filters the prop, not the raw catalog, so the newest-first order survives.
  const filtered = useMemo(
    () => articles.filter((a) => articleMatches(a, query, locale, appSlug)),
    [query, articles, locale, appSlug]
  );

  return (
    <section>
      {/* Search bar */}
      <div className="relative mb-8 max-w-xl">
        <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 z-10 text-gray-400 dark:text-gray-500">
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24"
            fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
        </span>
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={isEs ? 'Buscar artículos…' : 'Search articles…'}
          aria-label={isEs ? 'Buscar artículos' : 'Search articles'}
          className="w-full rounded-2xl border border-gray-200 dark:border-gray-800
            bg-white/80 dark:bg-gray-900/60 backdrop-blur-md
            pl-11 pr-4 py-3 text-sm text-gray-900 dark:text-gray-100
            placeholder-gray-400 dark:placeholder-gray-500
            focus:outline-none focus:ring-2 focus:ring-emerald-500/40 focus:border-emerald-400
            transition-all duration-200"
        />
      </div>

      {filtered.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((article) => (
            <ArticleCard key={article.slug} article={article} locale={locale} />
          ))}
        </div>
      ) : (
        <p className="text-center text-gray-500 dark:text-gray-400 py-16">
          {isEs
            ? <>No hay artículos que coincidan con <span className="font-semibold text-gray-700 dark:text-gray-200">“{query}”</span>.</>
            : <>No articles match <span className="font-semibold text-gray-700 dark:text-gray-200">“{query}”</span>.</>}
        </p>
      )}
    </section>
  );
}
