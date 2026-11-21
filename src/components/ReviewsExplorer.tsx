'use client';

import { useMemo, useState } from 'react';
import { ReviewAvatar } from '@/components/ReviewAvatar';
import { Stars } from '@/components/Stars';
import type { PublicReview } from '@/lib/reviews';

type Locale = 'es' | 'en';
type Sort = 'newest' | 'highest' | 'lowest';

const PAGE_SIZE = 8;
const LONG_COMMENT = 280;

const copy = {
  es: {
    searchPh: 'Buscar en las opiniones…',
    searchLabel: 'Buscar opiniones',
    all: 'Todas',
    sortLabel: 'Ordenar por',
    sort: { newest: 'Más recientes', highest: 'Mejor valoradas', lowest: 'Peor valoradas' },
    showing: (n: number, total: number) => `Mostrando ${n} de ${total}`,
    more: 'Ver más opiniones',
    moreText: 'Ver más',
    lessText: 'Ver menos',
    clear: 'Quitar filtros',
    noResults: 'Ninguna opinión coincide con tu búsqueda.',
    empty: (app: string) => `Todavía no hay opiniones sobre ${app}. ¿La has probado? Sé el primero en contarlo.`,
    since: 'La usa desde',
    reviews: (n: number) => (n === 1 ? 'opinión' : 'opiniones'),
    stars: (n: number) => `${n} ${n === 1 ? 'estrella' : 'estrellas'}`,
    ratingLabel: ['Muy mala', 'Mala', 'Normal', 'Muy buena', 'Excelente'],
    heading: 'Qué dicen los usuarios',
    autoTranslated: 'Traducido automáticamente',
    showOriginal: 'Ver original',
    showTranslation: 'Ver traducción',
    howTitle: 'Cómo se publican las opiniones',
    how: 'Cada opinión pasa por una verificación de correo y yo la reviso antes de publicarla. Solo borro spam e insultos, nunca las críticas.',
    noScore: 'Sin puntuación',
    dateLocale: 'es-ES',
  },
  en: {
    searchPh: 'Search reviews…',
    searchLabel: 'Search reviews',
    all: 'All',
    sortLabel: 'Sort by',
    sort: { newest: 'Most recent', highest: 'Highest rated', lowest: 'Lowest rated' },
    showing: (n: number, total: number) => `Showing ${n} of ${total}`,
    more: 'Show more reviews',
    moreText: 'See more',
    lessText: 'See less',
    clear: 'Clear filters',
    noResults: 'No reviews match your search.',
    empty: (app: string) => `There are no reviews of ${app} yet. Tried it? Be the first to share.`,
    since: 'Using it since',
    reviews: (n: number) => (n === 1 ? 'review' : 'reviews'),
    stars: (n: number) => `${n} ${n === 1 ? 'star' : 'stars'}`,
    ratingLabel: ['Very poor', 'Poor', 'Average', 'Very good', 'Excellent'],
    heading: 'What users say',
    autoTranslated: 'Auto-translated',
    showOriginal: 'Show original',
    showTranslation: 'Show translation',
    howTitle: 'How reviews get published',
    how: 'Every review goes through email verification and I check it before publishing. I only remove spam and insults, never criticism.',
    noScore: 'No rating yet',
    dateLocale: 'en-US',
  },
} as const;

const norm = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();

function ReviewCard({ review, locale }: { review: PublicReview; locale: Locale }) {
  const t = copy[locale];
  const [open, setOpen] = useState(false);
  const [showOriginal, setShowOriginal] = useState(false);
  const translated = review.commentTranslated ?? null;
  const comment = translated && !showOriginal ? translated : (review.comment ?? '');
  const long = comment.length > LONG_COMMENT;
  const date = new Date(review.created_at).toLocaleDateString(t.dateLocale, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });

  return (
    <li className="border border-gray-800 bg-gray-900/60 p-5 sm:p-6">
      <div className="flex items-start gap-3">
        <ReviewAvatar avatar={review.avatar} name={review.name} />
        <div className="min-w-0 flex-1">
          <strong className="block text-sm text-gray-100">{review.name}</strong>
          <p className="mt-0.5 text-xs text-gray-500">
            {date}
            {review.used_since && ` · ${t.since}: ${review.used_since}`}
          </p>
        </div>
      </div>

      <div className="mt-3">
        <Stars value={review.rating} label={t.stars(review.rating)} className="text-xl" />
      </div>

      {comment && (
        <p className={`mt-3 whitespace-pre-wrap text-[15px] leading-relaxed text-gray-300 ${long && !open ? 'line-clamp-4' : ''}`}>
          {comment}
        </p>
      )}
      {translated && (
        <p className="mt-2 text-xs text-gray-500">
          <span className="font-semibold uppercase tracking-wide">{t.autoTranslated}</span>
          {' · '}
          <button type="button" onClick={() => setShowOriginal((v) => !v)} className="underline-offset-2 hover:text-emerald-300 hover:underline">
            {showOriginal ? t.showTranslation : t.showOriginal}
          </button>
        </p>
      )}
      {long && (
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          className="mt-2 text-sm font-semibold text-emerald-400 hover:underline"
        >
          {open ? t.lessText : t.moreText}
        </button>
      )}
    </li>
  );
}

export function ReviewsExplorer({
  reviews,
  locale,
  appName,
  header,
  children,
}: {
  reviews: PublicReview[];
  locale: Locale;
  appName: string;
  /** Cabecera de la app: va arriba de la columna principal, al lado de la tarjeta de puntuación. */
  header?: React.ReactNode;
  /** Lo que va debajo de la lista (el formulario de opinión). */
  children?: React.ReactNode;
}) {
  const t = copy[locale];
  const [query, setQuery] = useState('');
  const [stars, setStars] = useState<number | null>(null);
  const [sort, setSort] = useState<Sort>('newest');
  const [visible, setVisible] = useState(PAGE_SIZE);

  const total = reviews.length;
  const average = total ? reviews.reduce((s, r) => s + r.rating, 0) / total : 0;
  const counts = useMemo(() => {
    const c = [0, 0, 0, 0, 0, 0];
    for (const r of reviews) c[r.rating] += 1;
    return c;
  }, [reviews]);

  const filtered = useMemo(() => {
    const q = norm(query.trim());
    const list = reviews.filter(
      (r) => (stars === null || r.rating === stars) && (q === '' || norm(`${r.name} ${r.comment ?? ''} ${r.commentTranslated ?? ''}`).includes(q)),
    );
    return [...list].sort((a, b) => {
      if (sort === 'highest') return b.rating - a.rating || +new Date(b.created_at) - +new Date(a.created_at);
      if (sort === 'lowest') return a.rating - b.rating || +new Date(b.created_at) - +new Date(a.created_at);
      return +new Date(b.created_at) - +new Date(a.created_at);
    });
  }, [reviews, query, stars, sort]);

  const shown = filtered.slice(0, visible);
  const filtering = query.trim() !== '' || stars !== null;
  const fmt = (n: number) => (locale === 'es' ? n.toFixed(1).replace('.', ',') : n.toFixed(1));
  const chip = (active: boolean) =>
    `border px-3 py-1.5 text-sm font-medium transition-colors ${
      active ? 'border-emerald-500 bg-emerald-500/15 text-emerald-300' : 'border-gray-700 bg-gray-900 text-gray-300 hover:border-emerald-500'
    }`;

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_22rem] lg:gap-12">
      {/* ── Cabecera de la app (en móvil va primero, antes de la tarjeta de puntuación) ── */}
      <div className="min-w-0 lg:col-start-1 lg:row-start-1">{header}</div>

      {/* ── Lateral: puntuación y reparto por estrellas ── */}
      <aside className="space-y-4 lg:col-start-2 lg:row-start-1 lg:row-span-2 lg:sticky lg:top-24 lg:self-start">
        <div className="border border-gray-800 bg-gray-900/60 p-6">
          <div className="flex items-end gap-4">
            <span className="text-6xl font-extrabold leading-none text-gray-100">{total ? fmt(average) : '–'}</span>
            <div className="pb-1">
              <p className="font-semibold text-gray-100">
                {total ? t.ratingLabel[Math.min(4, Math.max(0, Math.round(average) - 1))] : t.noScore}
              </p>
              <Stars value={average} label={`${fmt(average)} / 5`} className="text-xl" />
            </div>
          </div>
          <p className="mt-3 text-sm text-gray-400">
            {total} {t.reviews(total)}
          </p>

          <ul className="mt-5 space-y-1.5">
            {[5, 4, 3, 2, 1].map((n) => {
              const pct = total ? Math.round((counts[n] / total) * 100) : 0;
              const active = stars === n;
              return (
                <li key={n}>
                  <button
                    type="button"
                    onClick={() => {
                      setStars(active ? null : n);
                      setVisible(PAGE_SIZE);
                    }}
                    aria-pressed={active}
                    disabled={counts[n] === 0}
                    className={`grid w-full grid-cols-[4.5rem_1fr_2.5rem] items-center gap-3 py-0.5 text-sm transition-colors enabled:hover:text-emerald-300 disabled:cursor-default ${
                      active ? 'text-emerald-300' : 'text-gray-400'
                    }`}
                  >
                    <span className="text-left">{t.stars(n)}</span>
                    <span className="h-2.5 bg-gray-800">
                      <span className="block h-full bg-emerald-500" style={{ width: `${pct}%` }} />
                    </span>
                    <span className="text-right tabular-nums">{pct}%</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="border border-gray-800 bg-gray-900/60 p-5">
          <h3 className="text-sm font-bold text-gray-100">{t.howTitle}</h3>
          <p className="mt-2 text-sm leading-relaxed text-gray-400">{t.how}</p>
        </div>
      </aside>

      {/* ── Principal: buscador, filtros y opiniones una a una ── */}
      <div className="min-w-0 lg:col-start-1 lg:row-start-2">
        <h2 className="mb-5 text-2xl font-bold text-gray-100">{t.heading}</h2>

        <div className="mb-5 space-y-3">
          <div className="flex flex-col gap-3 sm:flex-row">
            <label className="relative block flex-1">
              <span className="sr-only">{t.searchLabel}</span>
              <svg
                aria-hidden
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-500"
              >
                <circle cx="11" cy="11" r="7" />
                <path d="m21 21-4.3-4.3" />
              </svg>
              <input
                type="search"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setVisible(PAGE_SIZE);
                }}
                placeholder={t.searchPh}
                className="w-full border border-gray-700 bg-gray-900 py-2.5 pl-9 pr-3 text-sm text-gray-100 placeholder:text-gray-500 focus:border-emerald-500 focus:outline-none"
              />
            </label>
            <label className="flex items-center gap-2 text-sm text-gray-400">
              <span className="shrink-0">{t.sortLabel}</span>
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value as Sort)}
                className="border border-gray-700 bg-gray-900 px-3 py-2.5 text-sm text-gray-100 focus:border-emerald-500 focus:outline-none"
              >
                <option value="newest">{t.sort.newest}</option>
                <option value="highest">{t.sort.highest}</option>
                <option value="lowest">{t.sort.lowest}</option>
              </select>
            </label>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button type="button" onClick={() => { setStars(null); setVisible(PAGE_SIZE); }} className={chip(stars === null)}>
              {t.all}
            </button>
            {[5, 4, 3, 2, 1].map((n) => (
              <button
                key={n}
                type="button"
                onClick={() => { setStars(stars === n ? null : n); setVisible(PAGE_SIZE); }}
                aria-pressed={stars === n}
                className={chip(stars === n)}
              >
                {n} <span aria-hidden className="text-amber-400">★</span>
              </button>
            ))}
            {filtering && (
              <button
                type="button"
                onClick={() => { setQuery(''); setStars(null); setVisible(PAGE_SIZE); }}
                className="ml-1 text-sm font-medium text-gray-400 underline-offset-2 hover:text-emerald-300 hover:underline"
              >
                {t.clear}
              </button>
            )}
          </div>
        </div>

        {total === 0 ? (
          <p className="mb-8 border border-gray-800 bg-gray-900/60 p-5 text-sm text-gray-400">{t.empty(appName)}</p>
        ) : filtered.length === 0 ? (
          <p className="mb-8 border border-gray-800 bg-gray-900/60 p-5 text-sm text-gray-400">{t.noResults}</p>
        ) : (
          <>
            <p className="mb-3 text-xs text-gray-500" aria-live="polite">{t.showing(shown.length, filtered.length)}</p>
            <ul className="mb-6 grid items-start gap-4 sm:grid-cols-2">
              {shown.map((r) => (
                <ReviewCard key={r.id} review={r} locale={locale} />
              ))}
            </ul>
            {filtered.length > shown.length && (
              <button
                type="button"
                onClick={() => setVisible((v) => v + PAGE_SIZE)}
                className="mb-10 w-full border border-gray-700 bg-gray-900 px-6 py-3 font-semibold text-emerald-300 transition-colors hover:border-emerald-500 sm:w-auto"
              >
                {t.more}
              </button>
            )}
          </>
        )}

        {children}
      </div>
    </div>
  );
}
