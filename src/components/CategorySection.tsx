import { getTranslations, getLocale } from 'next-intl/server';
import { AppCard } from './AppCard';
import { AppLogo } from './AppLogo';
import type { Category } from '@/data/methods';
import { getComparisonByApps } from '@/data/comparisons';
import { SectionDoodle } from './SectionDoodle';
import { canarina } from '@/lib/fonts';
import { HighlightedText } from './HighlightedText';
import { AppCarousel } from './AppCarousel';

/** The one word in each category title that actually carries the benefit. */
const CATEGORY_KEYWORDS: Record<string, Record<string, string[]>> = {
  bandwidth: { es: ['conexión'], en: ['connection'] },
  aiTraining: { es: ['ia'], en: ['ai'] },
  surveys: { es: ['remuneradas'], en: ['paid'] },
  cashback: { es: ['cashback'], en: ['cashback'] },
  gaming: { es: ['dinero'], en: ['rewards'] },
  research: { es: ['investigación'], en: ['research'] },
  fintech: { es: ['criptomonedas'], en: ['crypto'] },
  microtasks: { es: ['microtareas'], en: ['microtasks'] },
  freelance: { es: ['freelance'], en: ['freelance'] },
  webTesting: { es: ['tester'], en: ['testing'] },
  languages: { es: ['particulares'], en: ['private'] },
  investing: { es: ['criptos'], en: ['crypto'] },
};

/* ── Category SVG icons ──────────────────────────── */

function SurveysIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"
      fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 11l3 3L22 4" />
      <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
    </svg>
  );
}

function ResearchIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"
      fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
      <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
    </svg>
  );
}

function AIIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"
      fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="4" y="8" width="16" height="12" rx="3" />
      <circle cx="12" cy="3.5" r="1.5" />
      <line x1="12" y1="5" x2="12" y2="8" />
      <line x1="9" y1="13" x2="9.01" y2="13" strokeWidth="2.6" />
      <line x1="15" y1="13" x2="15.01" y2="13" strokeWidth="2.6" />
      <line x1="9.5" y1="16.5" x2="14.5" y2="16.5" />
    </svg>
  );
}

function GamingIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"
      fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="6" width="20" height="12" rx="2" />
      <path d="M6 12h4" />
      <path d="M8 10v4" />
      <circle cx="15" cy="13" r="1" />
      <circle cx="18" cy="11" r="1" />
    </svg>
  );
}

function PhotographyIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"
      fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
      <circle cx="12" cy="13" r="4" />
    </svg>
  );
}

function FreelanceIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"
      fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="7" width="20" height="14" rx="2" />
      <path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" />
    </svg>
  );
}

function FintechIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"
      fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
      <polyline points="16 7 22 7 22 13" />
    </svg>
  );
}

function LanguagesIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"
      fill="currentColor">
      <text x="12" y="18" textAnchor="middle" fontSize="18" fontFamily="system-ui, sans-serif">文</text>
    </svg>
  );
}

function CashbackIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"
      fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <path d="M15 9l-6 6" />
      <circle cx="9.5" cy="9.5" r="1.5" fill="currentColor" stroke="none" />
      <circle cx="14.5" cy="14.5" r="1.5" fill="currentColor" stroke="none" />
    </svg>
  );
}

function MicrotasksIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"
      fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
      <rect x="8" y="2" width="8" height="4" rx="1" ry="1" />
      <line x1="9" y1="12" x2="15" y2="12" />
      <line x1="9" y1="16" x2="13" y2="16" />
    </svg>
  );
}

function BandwidthIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"
      fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12.55a11 11 0 0 1 14.08 0" />
      <path d="M1.42 9a16 16 0 0 1 21.16 0" />
      <path d="M8.53 16.11a6 6 0 0 1 6.95 0" />
      <circle cx="12" cy="20" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

function WebTestingIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"
      fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="3" width="20" height="14" rx="2" />
      <path d="M8 21h8" />
      <path d="M12 17v4" />
      <path d="M9 10l2 2 4-4" />
    </svg>
  );
}

function InvestingIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"
      fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <line x1="6" y1="20" x2="6" y2="14" />
      <line x1="12" y1="20" x2="12" y2="9" />
      <line x1="18" y1="20" x2="18" y2="4" />
      <line x1="3" y1="20" x2="21" y2="20" />
    </svg>
  );
}

const categoryIcons: Record<string, React.ReactNode> = {
  investing: <InvestingIcon />,
  surveys: <SurveysIcon />,
  research: <ResearchIcon />,
  aiTraining: <AIIcon />,
  gaming: <GamingIcon />,
  microtasks: <MicrotasksIcon />,
  languages: <LanguagesIcon />,
  freelance: <FreelanceIcon />,
  fintech: <FintechIcon />,
  cashback: <CashbackIcon />,
  photography: <PhotographyIcon />,
  bandwidth: <BandwidthIcon />,
  webTesting: <WebTestingIcon />,
};

type Props = {
  category: Category;
  index?: number;
  /** 'preview' (default) = home grid capped at 2 apps + VS comparison. 'full' = category page carousel with every app, no VS. */
  variant?: 'preview' | 'full';
};

export async function CategorySection({ category, index = 0, variant = 'preview' }: Props) {
  const t = await getTranslations();
  const locale = await getLocale();
  const isFull = variant === 'full';
  const displayApps = isFull ? category.apps : category.apps.slice(0, 2);
  // Two cards already fill the row on desktop, so a carousel would have nothing
  // left to reveal — only paginate once there is a third app to reach.
  const useCarousel = isFull && category.apps.length > 2;

  return (
    <section
      id={category.id}
      className="relative py-14 border-t border-gray-100 dark:border-gray-800/50 first:border-0"
    >
      <SectionDoodle categoryId={category.id} index={index} />
      {/* ── Category header ── */}
      <div className="flex items-start gap-4 mb-6">
        <span className="flex items-center justify-center w-11 h-11 rounded-xl bg-emerald-50 dark:bg-emerald-950/50 text-emerald-600 dark:text-emerald-400 border border-emerald-100 dark:border-emerald-900/50 shrink-0">
          {categoryIcons[category.id]}
        </span>
        {/* One link, two placements: pinned top-right from sm up, and flowing
            after the description on mobile, where the title row has no spare
            width for it. `sm:pr-*` keeps the title clear of the pinned copy. */}
        <div className="relative flex-1 min-w-0">
          <h2 className={`${canarina.className} text-2xl md:text-3xl text-gray-900 dark:text-gray-100 leading-tight ${isFull ? '' : 'sm:pr-28'}`}>
            <HighlightedText
              text={t(category.titleKey)}
              keywords={CATEGORY_KEYWORDS[category.id]?.[locale] ?? []}
            />
          </h2>
          <p className="mt-2 text-gray-600 dark:text-gray-400 max-w-2xl leading-relaxed">
            {t(category.descriptionKey)}
          </p>
          {!isFull && (
            <a
              href={`/${locale}/${category.slugs[locale as 'es' | 'en'] ?? category.slugs.es}`}
              className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-gray-400 hover:text-emerald-500 dark:text-gray-500 dark:hover:text-emerald-400 transition-colors sm:mt-0 sm:absolute sm:top-1.5 sm:right-0 sm:font-normal"
            >
              {locale === 'es' ? 'Ver todas' : 'View all'}
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M9 18l6-6-6-6" />
              </svg>
            </a>
          )}
        </div>
      </div>

      {/* ── App cards: grid on the home preview, carousel on a full page with 3+ apps ── */}
      {useCarousel ? (
        <div className="mb-6">
          <AppCarousel>
            {displayApps.map((app, index) => {
              // Surveys: the pick alternates by device — Attapoll on mobile,
              // Swagbucks on desktop — via AppCard's CSS-only 'mobile'/'desktop'
              // badge, so every app stays visible in this full listing.
              const pickSecond = category.id === 'surveys';
              const recommended: boolean | 'mobile' | 'desktop' = pickSecond
                ? (app.slug === 'attapoll' ? 'mobile' : app.slug === 'swagbucks' ? 'desktop' : false)
                : index === 0;
              return (
                <AppCard
                  key={app.name}
                  {...app}
                  guideHref={`/${locale}/blog?q=${encodeURIComponent(app.name)}&slug=${encodeURIComponent(app.slug)}`}
                  recommended={recommended}
                  className="h-full"
                />
              );
            })}
          </AppCarousel>
        </div>
      ) : category.id === 'surveys' ? (() => {
        // Home preview only shows 2 slots: the device-picked recommendation on
        // the left (Attapoll on mobile, Swagbucks on desktop) and Prime Opinion
        // on the right, always. Both left candidates render in the DOM and swap
        // visibility with CSS (md breakpoint) so there's no client JS/hydration
        // mismatch — same trick AppCard already uses for its badge.
        const attapoll = category.apps.find((a) => a.slug === 'attapoll');
        const swagbucks = category.apps.find((a) => a.slug === 'swagbucks');
        const primeOpinion = category.apps.find((a) => a.slug === 'prime-opinion');
        const guideHref = (slug: string, name: string) =>
          `/${locale}/blog?q=${encodeURIComponent(name)}&slug=${encodeURIComponent(slug)}`;
        return (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
            {attapoll && (
              <div className="md:hidden">
                <AppCard {...attapoll} guideHref={guideHref(attapoll.slug, attapoll.name)} recommended />
              </div>
            )}
            {swagbucks && (
              <div className="hidden md:block">
                <AppCard {...swagbucks} guideHref={guideHref(swagbucks.slug, swagbucks.name)} recommended />
              </div>
            )}
            {primeOpinion && (
              <AppCard {...primeOpinion} guideHref={guideHref(primeOpinion.slug, primeOpinion.name)} />
            )}
          </div>
        );
      })() : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
          {displayApps.map((app, index) => {
            const recommended: boolean | 'mobile' | 'desktop' = index === 0;
            // Deep-link into the blog search prefiltered by the app name, plus its
            // slug so BlogSearch also matches articles that discuss the app via
            // their curated relatedAppSlugs even when the exact name isn't
            // repeated in that article's title/excerpt/keywords. Shown on every
            // card by design, even for apps with no article yet: the search
            // simply comes back empty until one is written.
            return (
              <AppCard
                key={app.name}
                {...app}
                guideHref={`/${locale}/blog?q=${encodeURIComponent(app.name)}&slug=${encodeURIComponent(app.slug)}`}
                recommended={recommended}
              />
            );
          })}
        </div>
      )}

      {/* ── Comparison button (home preview only — never inside "ver todas") ──
          Always compares the two apps actually shown in the preview grid, even
          when the category has grown past 2 apps for its own "ver todas" page. ── */}
      {!isFull && displayApps.length === 2 && (() => {
        const comparison = getComparisonByApps(displayApps[0].slug, displayApps[1].slug);
        if (!comparison) return null;
        const app1 = displayApps[0];
        const app2 = displayApps[1];
        return (
          <a
            href={`/${locale}/comparativa/${comparison.slug}`}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-4 rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 hover:border-emerald-300 dark:hover:border-emerald-700 hover:shadow-md transition-all p-4"
          >
            <div className="flex items-center gap-2 shrink-0">
              <span className="w-9 h-9 rounded-xl bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 flex items-center justify-center overflow-hidden">
                <AppLogo domain={app1.iconDomain ?? app1.domain} name={app1.name} size={28} />
              </span>
              <span className="text-xs font-black text-gray-300 dark:text-gray-600">VS</span>
              <span className="w-9 h-9 rounded-xl bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 flex items-center justify-center overflow-hidden">
                <AppLogo domain={app2.iconDomain ?? app2.domain} name={app2.name} size={28} />
              </span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-gray-900 dark:text-gray-100">
                {app1.name} vs {app2.name}
              </p>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                {locale === 'es' ? '¿Cuál es mejor para ti? Ver comparativa completa' : 'Which one is better for you? See full comparison'}
              </p>
            </div>
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="text-gray-400 group-hover:text-emerald-500 transition-colors shrink-0">
              <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
              <polyline points="15 3 21 3 21 9" /><line x1="10" y1="14" x2="21" y2="3" />
            </svg>
          </a>
        );
      })()}
    </section>
  );
}
