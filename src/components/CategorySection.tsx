import { getTranslations, getLocale } from 'next-intl/server';
import { AppCard } from './AppCard';
import type { Category } from '@/data/methods';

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
      <rect x="2" y="2" width="20" height="8" rx="2" ry="2" />
      <rect x="2" y="14" width="20" height="8" rx="2" ry="2" />
      <line x1="6" y1="6" x2="6.01" y2="6" />
      <line x1="6" y1="18" x2="6.01" y2="18" />
    </svg>
  );
}

function LightbulbIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24"
      fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
      className="shrink-0 mt-0.5">
      <line x1="9" y1="18" x2="15" y2="18" />
      <line x1="10" y1="22" x2="14" y2="22" />
      <path d="M15.09 14c.18-.98.65-1.74 1.41-2.5A4.65 4.65 0 0 0 18 8 6 6 0 0 0 6 8c0 1 .23 2.23 1.5 3.5A4.61 4.61 0 0 1 8.91 14" />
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

const categoryIcons: Record<string, React.ReactNode> = {
  surveys: <SurveysIcon />,
  research: <ResearchIcon />,
  aiRemote: <AIIcon />,
  gaming: <GamingIcon />,
  photography: <PhotographyIcon />,
  bandwidth: <BandwidthIcon />,
};

type Props = {
  category: Category;
};

export async function CategorySection({ category }: Props) {
  const t = await getTranslations();
  const locale = await getLocale();

  return (
    <section
      id={category.id}
      className="py-14 border-t border-gray-100 dark:border-gray-800/50 first:border-0"
    >
      {/* ── Category header ── */}
      <div className="flex items-start gap-4 mb-6">
        <span className="flex items-center justify-center w-11 h-11 rounded-xl bg-emerald-50 dark:bg-emerald-950/50 text-emerald-600 dark:text-emerald-400 border border-emerald-100 dark:border-emerald-900/50 shrink-0">
          {categoryIcons[category.id]}
        </span>
        <div>
          <h2 className="text-2xl md:text-3xl font-extrabold text-gray-900 dark:text-gray-100 leading-tight">
            {t(category.titleKey)}
          </h2>
          <p className="mt-2 text-gray-600 dark:text-gray-400 max-w-2xl leading-relaxed">
            {t(category.descriptionKey)}
          </p>
        </div>
      </div>

      {/* ── App cards grid ── */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
        {category.apps.map((app) => (
          <AppCard key={app.name} {...app} guideHref={`/${locale}/guia/${app.slug}`} />
        ))}
      </div>

      {/* ── Tip / Recommendation box ── */}
      <div className="flex gap-3 rounded-xl border border-emerald-100 dark:border-emerald-900/50 bg-emerald-50/60 dark:bg-emerald-950/30 p-4">
        <span className="text-emerald-500 dark:text-emerald-400">
          <LightbulbIcon />
        </span>
        <div className="flex-1">
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-500">
            {t('ui.tipLabel')}
          </span>
          <p className="mt-1 text-sm text-gray-700 dark:text-gray-300 leading-relaxed">
            {t(category.tipKey)}
          </p>
        </div>
      </div>
    </section>
  );
}
