'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { ArticleCard } from './ArticleCard';
import { articleMatches, type Article } from '@/data/articles';

export type FilterMeta = {
  /** Per article: the method categories and apps it covers (from its related apps). */
  articles: Record<string, { cats: string[]; apps: string[] }>;
  categories: { id: string; label: string; count: number }[];
  apps: { slug: string; name: string; count: number }[];
};

type Props = {
  articles: Article[];
  locale: string;
  filterMeta: FilterMeta;
};

type ReadingTime = 'any' | 'short' | 'medium' | 'long';
type Recency = 'any' | '7d' | '30d' | '90d';
type Sort = 'new' | 'old' | 'short' | 'long';

const DAY_MS = 24 * 60 * 60 * 1000;

function matchesReading(minutes: number, r: ReadingTime): boolean {
  if (r === 'short') return minutes <= 7;
  if (r === 'medium') return minutes >= 8 && minutes <= 10;
  if (r === 'long') return minutes >= 11;
  return true;
}

function Chip({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`rounded-full border px-3 py-1 text-xs font-medium transition-colors ${
        active
          ? 'border-emerald-500 text-emerald-600 dark:text-emerald-400 ring-1 ring-emerald-500/40'
          : 'border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-400 hover:border-emerald-400 hover:text-emerald-600 dark:hover:text-emerald-400'
      }`}
    >
      {children}
    </button>
  );
}

function FilterGroup({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="border-t border-gray-100 dark:border-gray-800/70 pt-4 first:border-0 first:pt-0">
      <h3 className="mb-2.5 text-[11px] font-semibold uppercase tracking-widest text-gray-400 dark:text-gray-500">
        {title}
      </h3>
      {children}
    </div>
  );
}

type SelectOption = { value: string; label: string; count?: number };

/**
 * Themed dropdown whose list floats above the page. It is rendered in a portal with fixed
 * positioning, so the scrolling filter column can't clip it.
 */
function ThemedSelect({
  value,
  onChange,
  options,
  ariaLabel,
}: {
  value: string;
  onChange: (v: string) => void;
  options: SelectOption[];
  ariaLabel: string;
}) {
  const [open, setOpen] = useState(false);
  const [pos, setPos] = useState<{ top?: number; bottom?: number; left: number; width: number; maxHeight: number } | null>(null);
  const btnRef = useRef<HTMLButtonElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const current = options.find((o) => o.value === value) ?? options[0];
  const isChosen = value !== options[0].value; // anything but the default first option

  useEffect(() => {
    if (!open) return;
    const place = () => {
      const r = btnRef.current?.getBoundingClientRect();
      if (!r) return;
      const gap = 6;
      const below = window.innerHeight - r.bottom - gap - 12;
      const above = r.top - gap - 12;
      // Open downward unless there is clearly more room above
      const down = below >= 160 || below >= above;
      const maxHeight = Math.max(120, Math.min(280, down ? below : above));
      // Upward lists hang from the button's top edge (bottom anchor) so they hug it whatever their height
      setPos(
        down
          ? { top: r.bottom + gap, left: r.left, width: r.width, maxHeight }
          : { bottom: window.innerHeight - r.top + gap, left: r.left, width: r.width, maxHeight }
      );
    };
    place();
    const onDown = (e: MouseEvent) => {
      const target = e.target as Node;
      if (btnRef.current?.contains(target) || listRef.current?.contains(target)) return;
      setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', onDown);
    document.addEventListener('keydown', onKey);
    window.addEventListener('resize', place);
    window.addEventListener('scroll', place, true); // capture: also fires for the filter column's own scroll
    return () => {
      document.removeEventListener('mousedown', onDown);
      document.removeEventListener('keydown', onKey);
      window.removeEventListener('resize', place);
      window.removeEventListener('scroll', place, true);
    };
  }, [open]);

  return (
    <div>
      <button
        ref={btnRef}
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={ariaLabel}
        className={`flex w-full items-center justify-between gap-2 rounded-xl border px-3 py-2 text-left text-sm
          bg-white/70 dark:bg-gray-900/50 backdrop-blur-sm transition-colors ${
            open || isChosen
              ? 'border-emerald-400 text-emerald-700 dark:text-emerald-400'
              : 'border-gray-200 dark:border-gray-800 text-gray-700 dark:text-gray-300 hover:border-emerald-300'
          }`}
      >
        <span className="truncate">
          {current.label}
          {current.count !== undefined && isChosen && (
            <span className="ml-1.5 text-[11px] tabular-nums opacity-60">{current.count}</span>
          )}
        </span>
        <svg
          xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none"
          stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"
          className={`shrink-0 transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
        >
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </button>

      {open && pos && typeof document !== 'undefined' &&
        createPortal(
          <ul
            ref={listRef}
            role="listbox"
            aria-label={ariaLabel}
            style={{ position: 'fixed', top: pos.top, bottom: pos.bottom, left: pos.left, width: pos.width, maxHeight: pos.maxHeight }}
            className="z-[70] overflow-y-auto rounded-xl border border-emerald-200/70 dark:border-emerald-900/60
              bg-white/95 dark:bg-gray-900/95 backdrop-blur-md p-1 shadow-[0_16px_40px_-10px_rgba(16,185,129,0.35)]"
          >
            {options.map((o) => {
              const selected = o.value === value;
              return (
                <li key={o.value} role="option" aria-selected={selected}>
                  <button
                    type="button"
                    onClick={() => {
                      onChange(o.value);
                      setOpen(false);
                    }}
                    className={`flex w-full items-center gap-2 rounded-lg px-2.5 py-1.5 text-left text-[13px] transition-colors ${
                      selected
                        ? 'bg-emerald-50 dark:bg-emerald-950/50 font-medium text-emerald-700 dark:text-emerald-400'
                        : 'text-gray-600 dark:text-gray-400 hover:bg-emerald-50/70 dark:hover:bg-emerald-950/30 hover:text-emerald-700 dark:hover:text-emerald-400'
                    }`}
                  >
                    <span className="flex h-3.5 w-3.5 shrink-0 items-center justify-center">
                      {selected && (
                        <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none"
                          stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                          <polyline points="20 6 9 17 4 12" />
                        </svg>
                      )}
                    </span>
                    <span className="flex-1 truncate">{o.label}</span>
                    {o.count !== undefined && (
                      <span className="text-[11px] tabular-nums text-gray-400 dark:text-gray-500">{o.count}</span>
                    )}
                  </button>
                </li>
              );
            })}
          </ul>,
          document.body
        )}
    </div>
  );
}

export function BlogSearch({ articles, locale, filterMeta }: Props) {
  const isEs = locale === 'es';
  const [query, setQuery] = useState('');
  const [appSlug, setAppSlug] = useState<string | undefined>(undefined);

  const [cat, setCat] = useState('');
  const [app, setApp] = useState('');
  const [reading, setReading] = useState<ReadingTime>('any');
  const [recency, setRecency] = useState<Recency>('any');
  const [sort, setSort] = useState<Sort>('new');
  const [panelOpen, setPanelOpen] = useState(false);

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

  const activeCount =
    (cat ? 1 : 0) + (app ? 1 : 0) + (reading !== 'any' ? 1 : 0) + (recency !== 'any' ? 1 : 0) + (sort !== 'new' ? 1 : 0);

  function clearFilters() {
    setCat('');
    setApp('');
    setReading('any');
    setRecency('any');
    setSort('new');
  }

  // Filters the prop, not the raw catalog, so the newest-first order survives.
  const filtered = useMemo(() => {
    const now = Date.now();
    const result = articles.filter((a) => {
      if (!articleMatches(a, query, locale, appSlug)) return false;
      const meta = filterMeta.articles[a.slug];
      if (cat && !meta?.cats.includes(cat)) return false;
      if (app && !meta?.apps.includes(app)) return false;
      if (!matchesReading(a.readingTimeMinutes, reading)) return false;
      if (recency !== 'any') {
        const limit = (recency === '7d' ? 7 : recency === '30d' ? 30 : 90) * DAY_MS;
        const latest = Math.max(
          new Date(a.publishedAt).getTime(),
          new Date(a.updatedAt).getTime() || 0
        );
        if (now - latest > limit) return false;
      }
      return true;
    });
    if (sort === 'old') return [...result].reverse();
    if (sort === 'short') {
      return [...result].sort(
        (x, y) =>
          x.readingTimeMinutes - y.readingTimeMinutes ||
          new Date(y.publishedAt).getTime() - new Date(x.publishedAt).getTime()
      );
    }
    if (sort === 'long') {
      return [...result].sort(
        (x, y) =>
          y.readingTimeMinutes - x.readingTimeMinutes ||
          new Date(y.publishedAt).getTime() - new Date(x.publishedAt).getTime()
      );
    }
    return result;
  }, [query, articles, locale, appSlug, filterMeta, cat, app, reading, recency, sort]);

  const t = {
    filters: isEs ? 'Filtros' : 'Filters',
    clear: isEs ? 'Limpiar filtros' : 'Clear filters',
    method: isEs ? 'Tipo de método' : 'Method type',
    app: isEs ? 'App concreta' : 'Specific app',
    allApps: isEs ? 'Todas las apps' : 'All apps',
    allMethods: isEs ? 'Todos los métodos' : 'All methods',
    reading: isEs ? 'Tiempo de lectura' : 'Reading time',
    recency: isEs ? 'Publicado / actualizado' : 'Published / updated',
    sort: isEs ? 'Ordenar por' : 'Sort by',
    any: isEs ? 'Cualquiera' : 'Any',
  };

  const panel = (
    <div className="space-y-4">
      <FilterGroup title={t.method}>
        <ThemedSelect
          value={cat}
          onChange={setCat}
          ariaLabel={t.method}
          options={[
            { value: '', label: t.allMethods },
            ...filterMeta.categories.map((c) => ({ value: c.id, label: c.label, count: c.count })),
          ]}
        />
      </FilterGroup>

      <FilterGroup title={t.app}>
        <ThemedSelect
          value={app}
          onChange={setApp}
          ariaLabel={t.app}
          options={[
            { value: '', label: t.allApps },
            ...filterMeta.apps.map((a) => ({ value: a.slug, label: a.name, count: a.count })),
          ]}
        />
      </FilterGroup>

      <FilterGroup title={t.reading}>
        <div className="flex flex-wrap gap-1.5">
          <Chip active={reading === 'any'} onClick={() => setReading('any')}>{t.any}</Chip>
          <Chip active={reading === 'short'} onClick={() => setReading('short')}>≤ 7 min</Chip>
          <Chip active={reading === 'medium'} onClick={() => setReading('medium')}>8–10 min</Chip>
          <Chip active={reading === 'long'} onClick={() => setReading('long')}>11+ min</Chip>
        </div>
      </FilterGroup>

      <FilterGroup title={t.recency}>
        <div className="flex flex-wrap gap-1.5">
          <Chip active={recency === 'any'} onClick={() => setRecency('any')}>{t.any}</Chip>
          <Chip active={recency === '7d'} onClick={() => setRecency('7d')}>
            {isEs ? 'Últimos 7 días' : 'Last 7 days'}
          </Chip>
          <Chip active={recency === '30d'} onClick={() => setRecency('30d')}>
            {isEs ? 'Últimos 30 días' : 'Last 30 days'}
          </Chip>
          <Chip active={recency === '90d'} onClick={() => setRecency('90d')}>
            {isEs ? 'Últimos 3 meses' : 'Last 3 months'}
          </Chip>
        </div>
      </FilterGroup>

      <FilterGroup title={t.sort}>
        <ThemedSelect
          value={sort}
          onChange={(v) => setSort(v as Sort)}
          ariaLabel={t.sort}
          options={[
            { value: 'new', label: isEs ? 'Más recientes' : 'Newest first' },
            { value: 'old', label: isEs ? 'Más antiguos' : 'Oldest first' },
            { value: 'short', label: isEs ? 'Lectura más corta' : 'Shortest read' },
            { value: 'long', label: isEs ? 'Lectura más larga' : 'Longest read' },
          ]}
        />
      </FilterGroup>

      {activeCount > 0 && (
        <button
          type="button"
          onClick={clearFilters}
          className="w-full rounded-xl border border-gray-200 dark:border-gray-800 py-2 text-xs font-semibold text-gray-500 dark:text-gray-400 hover:border-emerald-400 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
        >
          {t.clear} ({activeCount})
        </button>
      )}
    </div>
  );

  return (
    <section className="relative lg:grid lg:grid-cols-[17rem_minmax(0,1fr)] lg:gap-8 min-[1560px]:block">
      {/* Wide screens: filters live in the left gutter, fixed while scrolling (same strip as the
          article index), so the article grid keeps its full width. */}
      <aside className="hidden min-[1560px]:block absolute z-10 right-full top-0 bottom-0 w-[calc((100vw-72rem)/2+10rem)] pl-8 pr-7">
        <div className="sticky top-20 -mt-6 isolate">
          {/* Frosted backdrop that fades out toward its edges, same as the article indexes */}
          <div
            aria-hidden
            className="absolute -inset-5 -z-10 bg-white/25 dark:bg-gray-950/25 backdrop-blur-md
              [mask-image:radial-gradient(ellipse_closest-side,black_55%,transparent_100%)]"
          />
          <div className="max-h-[calc(100vh-7rem)] overflow-y-auto p-3">
            <p className="mb-4 text-[11px] font-semibold uppercase tracking-widest text-gray-400 dark:text-gray-500">
              {t.filters}
            </p>
            {panel}
          </div>
        </div>
      </aside>

      {/* Medium screens (laptops): filters stay on the left as a fixed column next to the grid */}
      <aside className="hidden lg:block min-[1560px]:hidden">
        <div className="sticky top-20 -mt-6 isolate">
          <div
            aria-hidden
            className="absolute -inset-4 -z-10 bg-white/25 dark:bg-gray-950/25 backdrop-blur-md
              [mask-image:radial-gradient(ellipse_closest-side,black_55%,transparent_100%)]"
          />
          <div className="max-h-[calc(100vh-7rem)] overflow-y-auto p-3">
            <p className="mb-4 text-[11px] font-semibold uppercase tracking-widest text-gray-400 dark:text-gray-500">
              {t.filters}
            </p>
            {panel}
          </div>
        </div>
      </aside>

      <div>
        {/* Search bar — on small screens the filters button sits to its right */}
        <div className="mb-3 flex items-center gap-2">
        <div className="relative min-w-0 flex-1 lg:max-w-xl">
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
          <button
            type="button"
            onClick={() => setPanelOpen((o) => !o)}
            aria-expanded={panelOpen}
            aria-label={t.filters}
            className={`relative flex shrink-0 items-center gap-1.5 rounded-2xl border px-3.5 py-3 text-sm font-semibold backdrop-blur-md transition-colors lg:hidden ${
              panelOpen || activeCount > 0
                ? 'border-emerald-400 text-emerald-700 dark:text-emerald-400 bg-white/80 dark:bg-gray-900/60'
                : 'border-gray-200 dark:border-gray-800 text-gray-700 dark:text-gray-300 bg-white/80 dark:bg-gray-900/60'
            }`}
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none"
              stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="4" y1="6" x2="20" y2="6" />
              <line x1="7" y1="12" x2="17" y2="12" />
              <line x1="10" y1="18" x2="14" y2="18" />
            </svg>
            <span className="hidden sm:inline">{t.filters}</span>
            {activeCount > 0 && (
              <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-emerald-500 px-1 text-[11px] text-white">
                {activeCount}
              </span>
            )}
          </button>
        </div>
        {panelOpen && (
          <div className="mb-4 rounded-2xl border border-gray-200/80 dark:border-gray-800/80 bg-white/70 dark:bg-gray-900/50 backdrop-blur-md p-4 lg:hidden">
            {panel}
          </div>
        )}
        <p className="mb-6 text-xs text-gray-400 dark:text-gray-500" aria-live="polite">
          {isEs
            ? `${filtered.length} ${filtered.length === 1 ? 'artículo' : 'artículos'}`
            : `${filtered.length} ${filtered.length === 1 ? 'article' : 'articles'}`}
        </p>

        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {filtered.map((article) => (
              <ArticleCard key={article.slug} article={article} locale={locale} />
            ))}
          </div>
        ) : (
          <div className="py-16 text-center text-gray-500 dark:text-gray-400">
            <p>
              {query.trim() ? (
                isEs
                  ? <>No hay artículos que coincidan con <span className="font-semibold text-gray-700 dark:text-gray-200">“{query}”</span> y estos filtros.</>
                  : <>No articles match <span className="font-semibold text-gray-700 dark:text-gray-200">“{query}”</span> with these filters.</>
              ) : isEs ? 'No hay artículos con estos filtros.' : 'No articles match these filters.'}
            </p>
            {activeCount > 0 && (
              <button
                type="button"
                onClick={clearFilters}
                className="mt-4 text-sm font-semibold text-emerald-600 dark:text-emerald-400 hover:underline"
              >
                {t.clear}
              </button>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
