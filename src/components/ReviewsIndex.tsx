'use client';

import Image from 'next/image';
import { useEffect, useMemo, useRef, useState } from 'react';
import { AppLogo } from '@/components/AppLogo';
import { ReviewAvatar } from '@/components/ReviewAvatar';
import { Stars } from '@/components/Stars';

type Locale = 'es' | 'en';
type Sort = 'default' | 'most' | 'best' | 'az';

export interface IndexApp {
  slug: string;
  name: string;
  domain: string;
  iconUrl?: string;
  categoryId: string;
  categoryTitle: string;
  /** Descripción neutra; solo las apps con página de opiniones la tienen. */
  description?: string;
  /** Enlace a su página de opiniones; sin él, la app aparece como "próximamente". */
  href?: string;
  count: number;
  average: number;
}

export interface IndexSnippet {
  id: string;
  appSlug: string;
  appName: string;
  href: string;
  rating: number;
  name: string;
  comment: string;
  /** Texto original, si `comment` es una traducción automática. */
  original?: string;
  translated?: boolean;
  avatar: string | null;
}

const copy = {
  es: {
    searchLabel: 'Buscar apps y opiniones',
    suggestionsLabel: 'Apps que coinciden',
    noMatches: (q: string) => `Sin resultados para «${q}»`,
    searchPh: 'Busca una app o una palabra: «Honeygain», «paypal», «pagan»…',
    try: 'Prueba con',
    category: 'Categoría',
    allCategories: 'Todas',
    sortLabel: 'Ordenar por',
    sort: { default: 'Destacadas', most: 'Con más opiniones', best: 'Mejor valoradas', az: 'A–Z' },
    apps: 'Apps',
    appsCount: (n: number) => `${n} ${n === 1 ? 'app' : 'apps'}`,
    autoTranslated: 'Traducido automáticamente',
    mentions: (q: string) => `Opiniones que mencionan «${q}»`,
    clear: 'Quitar filtros',
    loadMore: 'Cargar más',
    noReviews: 'Sin opiniones aún',
    reviews: (n: number) => (n === 1 ? 'opinión' : 'opiniones'),
    see: 'Ver opiniones',
    soon: 'Próximamente',
    soonNote: 'Su página de opiniones llegará pronto.',
    nothing: 'Nada coincide con tu búsqueda. Prueba con otra palabra o quita los filtros.',
    stars: (n: number) => `${n} ${n === 1 ? 'estrella' : 'estrellas'}`,
  },
  en: {
    searchLabel: 'Search apps and reviews',
    suggestionsLabel: 'Matching apps',
    noMatches: (q: string) => `No results for "${q}"`,
    searchPh: 'Search an app or a word: "Honeygain", "paypal", "paid"…',
    try: 'Try',
    category: 'Category',
    allCategories: 'All',
    sortLabel: 'Sort by',
    sort: { default: 'Featured', most: 'Most reviewed', best: 'Highest rated', az: 'A–Z' },
    apps: 'Apps',
    appsCount: (n: number) => `${n} ${n === 1 ? 'app' : 'apps'}`,
    autoTranslated: 'Auto-translated',
    mentions: (q: string) => `Reviews mentioning "${q}"`,
    clear: 'Clear filters',
    loadMore: 'Load more',
    noReviews: 'No reviews yet',
    reviews: (n: number) => (n === 1 ? 'review' : 'reviews'),
    see: 'See reviews',
    soon: 'Coming soon',
    soonNote: 'Its reviews page is coming soon.',
    nothing: 'Nothing matches your search. Try another word or clear the filters.',
    stars: (n: number) => `${n} ${n === 1 ? 'star' : 'stars'}`,
  },
} as const;

const norm = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();

const field =
  'border border-gray-700 bg-gray-900 px-3 py-2.5 text-sm text-gray-100 focus:border-emerald-500 focus:outline-none';

export function ReviewsIndex({
  apps,
  snippets,
  locale,
  bannerTitle,
  bannerStats,
  bannerArt,
  bannerCommunity,
  intro,
}: {
  apps: IndexApp[];
  snippets: IndexSnippet[];
  locale: Locale;
  /** Piezas del banner (pintadas en el servidor); el buscador va dentro, entre el título y las cifras. */
  bannerTitle: React.ReactNode;
  bannerStats: React.ReactNode;
  bannerArt: React.ReactNode;
  /** Franja de comunidad: bajo las tarjetas en escritorio y bajo las cifras en móvil. */
  bannerCommunity: React.ReactNode;
  /** Texto propio de la página (renderizado en el servidor), bajo la lista de apps. */
  intro?: React.ReactNode;
}) {
  const t = copy[locale];
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('all');
  const [sort, setSort] = useState<Sort>('default');
  // Fichas visibles: 9 de inicio en pantallas medianas y grandes, 3 en móvil; cada "Cargar más" añade otro bloque.
  const [chunks, setChunks] = useState(0);

  const categories = useMemo(() => {
    const seen = new Map<string, string>();
    for (const a of apps) if (!seen.has(a.categoryId)) seen.set(a.categoryId, a.categoryTitle);
    return [...seen.entries()].map(([id, title]) => ({ id, title })).sort((a, b) => a.title.localeCompare(b.title, locale));
  }, [apps, locale]);

  const q = norm(query.trim());
  const filtering = q !== '' || category !== 'all';

  const shownApps = useMemo(() => {
    const list = apps.filter(
      (a) =>
        (category === 'all' || a.categoryId === category) &&
        (q === '' || norm(`${a.name} ${a.categoryTitle} ${a.description ?? ''}`).includes(q)),
    );
    return [...list].sort((a, b) => {
      const live = Number(!!b.href) - Number(!!a.href); // las que tienen página, primero
      if (sort === 'az') return a.name.localeCompare(b.name, locale);
      if (live !== 0) return live;
      if (sort === 'most') return b.count - a.count || a.name.localeCompare(b.name, locale);
      if (sort === 'best') return b.average - a.average || b.count - a.count || a.name.localeCompare(b.name, locale);
      return b.count - a.count || a.name.localeCompare(b.name, locale);
    });
  }, [apps, category, q, sort, locale]);

  const liveApps = useMemo(() => shownApps.filter((a) => a.href), [shownApps]);

  useEffect(() => {
    setChunks(0);
  }, [q, category, sort]);

  const DESKTOP_PAGE = 9;
  const MOBILE_PAGE = 3;
  const desktopMore = liveApps.length > DESKTOP_PAGE * (chunks + 1);
  const mobileMore = liveApps.length > MOBILE_PAGE * (chunks + 1);

  const shownSnippets = useMemo(
    () => (q.length >= 2 ? snippets.filter((s) => norm(`${s.comment} ${s.original ?? ''} ${s.name}`).includes(q)).slice(0, 6) : []),
    [snippets, q],
  );

  // ── Desplegable del buscador: apps que coinciden, con logo, nombre y estrellas ──
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const boxRef = useRef<HTMLDivElement>(null);
  const listId = 'review-suggestions';

  const suggestions = useMemo(
    () =>
      q === ''
        ? []
        : apps
            .filter((a) => a.href && norm(`${a.name} ${a.categoryTitle}`).includes(q))
            .sort((a, b) => Number(norm(b.name).startsWith(q)) - Number(norm(a.name).startsWith(q)) || b.count - a.count)
            .slice(0, 6),
    [apps, q],
  );
  const showDropdown = open && q !== '';

  useEffect(() => {
    const onDown = (e: MouseEvent) => {
      if (boxRef.current && !boxRef.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', onDown);
    return () => document.removeEventListener('mousedown', onDown);
  }, []);

  function onKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === 'Escape') {
      setOpen(false);
      return;
    }
    if (!showDropdown || suggestions.length === 0) return;
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActive((i) => (i + 1) % suggestions.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActive((i) => (i <= 0 ? suggestions.length - 1 : i - 1));
    } else if (e.key === 'Enter') {
      // Enter va a la ficha resaltada o, si no hay ninguna, a la primera que coincide.
      const target = suggestions[active >= 0 ? active : 0];
      if (target?.href) {
        e.preventDefault();
        window.location.href = target.href;
      }
    }
  }

  const search = (
    <div ref={boxRef} className="relative">
      <label className="relative block">
        <span className="sr-only">{t.searchLabel}</span>
        <svg
          aria-hidden
          xmlns="http://www.w3.org/2000/svg"
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-emerald-400"
        >
          <circle cx="11" cy="11" r="7" />
          <path d="m21 21-4.3-4.3" />
        </svg>
        <input
          type="search"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setOpen(true);
            setActive(-1);
          }}
          onFocus={() => setOpen(true)}
          onKeyDown={onKeyDown}
          role="combobox"
          aria-expanded={showDropdown}
          aria-controls={listId}
          aria-autocomplete="list"
          autoComplete="off"
          placeholder={t.searchPh}
          className="w-full border-2 border-gray-700 bg-gray-950/80 py-4 pl-12 pr-4 text-base text-gray-100 placeholder:text-gray-500 focus:border-emerald-500 focus:outline-none"
        />
      </label>

      {showDropdown && (
        <div className="absolute left-0 right-0 top-full z-30 mt-1 border-2 border-gray-700 bg-gray-950 shadow-[0_16px_40px_rgba(0,0,0,0.6)]">
          {suggestions.length > 0 ? (
            <ul id={listId} role="listbox" aria-label={t.suggestionsLabel}>
              {suggestions.map((app, i) => (
                <li key={app.slug} role="option" aria-selected={i === active}>
                  <a
                    href={app.href}
                    onMouseEnter={() => setActive(i)}
                    className={`flex items-center gap-3 border-b border-gray-800 px-4 py-3 transition-colors last:border-0 ${
                      i === active ? 'bg-gray-800' : 'hover:bg-gray-900'
                    }`}
                  >
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden border border-gray-700 bg-gray-900">
                      <AppLogo domain={app.domain} iconUrl={app.iconUrl} name={app.name} size={32} />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate font-semibold text-gray-100">{app.name}</span>
                      <span className="block truncate text-xs text-gray-500">{app.categoryTitle}</span>
                    </span>
                    <span className="flex shrink-0 flex-col items-end gap-0.5 text-xs text-gray-400">
                      {app.count > 0 ? (
                        <>
                          <Stars value={app.average} label={`${app.average} / 5`} className="text-base" />
                          <span>
                            {app.count} {t.reviews(app.count)}
                          </span>
                        </>
                      ) : (
                        <span>{t.noReviews}</span>
                      )}
                    </span>
                    <span aria-hidden className="shrink-0 text-emerald-400">→</span>
                  </a>
                </li>
              ))}
            </ul>
          ) : (
            <p className="px-4 py-4 text-sm text-gray-400">{t.noMatches(query.trim())}</p>
          )}
        </div>
      )}
    </div>
  );

  return (
    <>
      {/* ── Banner: foto difuminada con el texto encima ── */}
      <section className="relative isolate z-20 border-b border-gray-800 bg-gray-950">
        <div aria-hidden className="absolute inset-0 -z-10 overflow-hidden">
          <Image
            src="https://images.unsplash.com/photo-1681826291722-70bd7e9e6fc3?w=1920&q=80&fit=crop"
            alt=""
            fill
            priority
            sizes="100vw"
            className="scale-110 object-cover object-[65%_center] blur-[7px]"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-gray-950/95 via-gray-950/80 to-gray-950/55" />
          <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-gray-950 to-transparent" />
        </div>
        <div className="relative mx-auto grid max-w-7xl gap-12 px-4 py-14 sm:px-8 lg:grid-cols-[1.15fr_1fr] lg:py-20">
          <div>
            {bannerTitle}
            <div className="mt-8">{search}</div>
            {bannerStats}
            <div className="mt-8 lg:hidden">{bannerCommunity}</div>
          </div>
          {/* Escritorio: las tarjetas arriba (alineadas con el principio del titular) y la comunidad debajo */}
          <div className="hidden lg:block">
            <div aria-hidden>{bannerArt}</div>
            <div className="mx-auto mt-10 max-w-md">{bannerCommunity}</div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-20 pt-10 sm:px-8">
        {/* ── Opiniones que coinciden con el texto buscado ── */}
        {shownSnippets.length > 0 && (
          <div className="mb-12">
            <h2 className="mb-4 text-xl font-bold text-gray-100">{t.mentions(query.trim())}</h2>
            <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {shownSnippets.map((s) => (
                <li key={s.id}>
                  <a
                    href={s.href}
                    className="group flex h-full flex-col border border-gray-800 bg-gray-900/60 p-5 transition-colors hover:border-emerald-500"
                  >
                    <div className="flex items-center gap-3">
                      <ReviewAvatar avatar={s.avatar} name={s.name} className="h-10 w-10" />
                      <div className="min-w-0">
                        <strong className="block truncate text-sm text-gray-100">{s.name}</strong>
                        <span className="text-xs text-emerald-400">{s.appName}</span>
                      </div>
                    </div>
                    <div className="mt-3">
                      <Stars value={s.rating} label={t.stars(s.rating)} className="text-lg" />
                    </div>
                    <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-gray-300">{s.comment}</p>
                    {s.translated && (
                      <p className="mt-2 text-[11px] font-semibold uppercase tracking-wide text-gray-500">{t.autoTranslated}</p>
                    )}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* ── Filtros ── */}
        <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <h2 className="text-2xl font-bold text-gray-100">
            {t.apps} <span className="ml-1 text-base font-medium text-gray-500">{t.appsCount(liveApps.length)}</span>
          </h2>
          <div className="flex flex-wrap items-center gap-3 text-sm text-gray-400">
            <label className="flex items-center gap-2">
              <span>{t.category}</span>
              <select value={category} onChange={(e) => setCategory(e.target.value)} className={field}>
                <option value="all">{t.allCategories}</option>
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.title}
                  </option>
                ))}
              </select>
            </label>
            <label className="flex items-center gap-2">
              <span>{t.sortLabel}</span>
              <select value={sort} onChange={(e) => setSort(e.target.value as Sort)} className={field}>
                <option value="default">{t.sort.default}</option>
                <option value="most">{t.sort.most}</option>
                <option value="best">{t.sort.best}</option>
                <option value="az">{t.sort.az}</option>
              </select>
            </label>
            {filtering && (
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setCategory('all');
                }}
                className="font-medium underline-offset-2 hover:text-emerald-300 hover:underline"
              >
                {t.clear}
              </button>
            )}
          </div>
        </div>

        {/* ── Tarjetas de apps ── */}
        {shownApps.length === 0 && shownSnippets.length === 0 ? (
          <p className="border border-gray-800 bg-gray-900/60 p-6 text-sm text-gray-400">{t.nothing}</p>
        ) : liveApps.length === 0 ? null : (
          <>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {liveApps.map((app, idx) => {
              const onDesktop = idx < DESKTOP_PAGE * (chunks + 1);
              const onMobile = idx < MOBILE_PAGE * (chunks + 1);
              const visibility = onMobile ? '' : onDesktop ? 'hidden sm:block' : 'hidden';
              const inner = (
                <>
                  <div className="flex items-start gap-4">
                    <span className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden border border-gray-700 bg-gray-900">
                      <AppLogo domain={app.domain} iconUrl={app.iconUrl} name={app.name} size={40} />
                    </span>
                    <div className="min-w-0">
                      <h3 className="truncate text-lg font-bold text-gray-100">{app.name}</h3>
                      <p className="text-xs text-gray-500">{app.categoryTitle}</p>
                    </div>
                  </div>

                  {
                    <>
                      <div className="mt-4 flex items-center gap-2 text-sm text-gray-400">
                        {app.count > 0 ? (
                          <>
                            <Stars value={app.average} label={`${app.average} / 5`} />
                            <span>
                              <strong className="text-gray-100">{String(app.average).replace('.', locale === 'es' ? ',' : '.')}</strong>{' '}
                              · {app.count} {t.reviews(app.count)}
                            </span>
                          </>
                        ) : (
                          <span>{t.noReviews}</span>
                        )}
                      </div>
                      {app.description && (
                        <p className="mt-3 line-clamp-3 flex-1 text-sm leading-relaxed text-gray-400">{app.description}</p>
                      )}
                      <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-emerald-400 transition-all group-hover:gap-2.5">
                        {t.see} <span aria-hidden>→</span>
                      </span>
                    </>
                  }
                </>
              );

              return (
                <li key={app.slug} className={visibility}>
                  <a
                    href={app.href}
                    className="group flex h-full flex-col border border-gray-800 bg-gray-900/60 p-5 transition-colors hover:border-emerald-500"
                  >
                    {inner}
                  </a>
                </li>
              );
            })}
          </ul>
          {(mobileMore || desktopMore) && (
            <div className={`mt-6 text-center ${mobileMore ? '' : 'hidden'} ${desktopMore ? 'sm:block' : 'sm:hidden'}`}>
              <button
                type="button"
                onClick={() => setChunks((c) => c + 1)}
                className="border border-gray-700 bg-gray-900 px-8 py-3 font-semibold text-emerald-300 transition-colors hover:border-emerald-500"
              >
                {t.loadMore}
              </button>
            </div>
          )}
          </>
        )}
      </section>

      {intro}
    </>
  );
}
