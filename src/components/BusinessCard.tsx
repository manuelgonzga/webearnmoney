import Link from 'next/link';
import { AppLogo } from './AppLogo';
import { TrackedAffiliateLink } from './TrackedAffiliateLink';
import type { Business } from '@/data/businesses';
import { canarina } from '@/lib/fonts';

type Props = {
  business: Business;
  locale: string;
};

export function BusinessCard({ business, locale }: Props) {
  const isEs = locale === 'es';
  const c = isEs ? business.es : business.en;

  return (
    <article
      className="group w-full rounded-3xl border border-gray-200/80 dark:border-gray-800/80
        bg-white/80 dark:bg-gray-900/60 backdrop-blur-md
        shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] dark:shadow-[0_4px_20px_-4px_rgba(0,0,0,0.2)]
        hover:shadow-[0_8px_30px_-4px_rgba(16,185,129,0.15)] dark:hover:shadow-[0_8px_30px_-4px_rgba(16,185,129,0.1)]
        hover:border-emerald-200 dark:hover:border-emerald-800/80
        transition-all duration-300 overflow-hidden"
    >
      <div className="h-1 w-full bg-gradient-to-r from-emerald-400 via-teal-400 to-emerald-500 opacity-80 group-hover:opacity-100 transition-opacity duration-300" />

      <div className="p-6 md:p-8">
        <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
          <div className="min-w-0 max-w-2xl">
            <h2 className={`${canarina.className} text-2xl md:text-3xl text-gray-900 dark:text-gray-100 leading-tight`}>
              {c.title}
            </h2>
            <p className="text-[14px] text-gray-600 dark:text-gray-400 leading-relaxed mt-1.5">
              {c.tagline}
            </p>
          </div>

          {business.guideSlug && (
            <Link
              href={`/${locale}/blog/${business.guideSlug}`}
              className="inline-flex items-center justify-center px-5 py-2.5 rounded-xl shrink-0
                border border-emerald-400 dark:border-emerald-500
                text-emerald-600 dark:text-emerald-400 font-bold text-sm text-center
                hover:bg-emerald-500 hover:text-white dark:hover:bg-emerald-500 dark:hover:text-white
                hover:border-transparent transition-all duration-200"
            >
              {isEs ? 'Ver la guía completa' : 'Read the full guide'}
            </Link>
          )}
        </div>

        <p className="text-[11px] font-bold uppercase tracking-widest text-gray-400 dark:text-gray-500 mb-3">
          {isEs ? 'Herramientas necesarias' : 'Tools you need'}
        </p>

        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {business.tools.map((tool) => (
            <li key={tool.name}>
              <TrackedAffiliateLink
                href={tool.url}
                appName={tool.name}
                className="flex items-center gap-3 rounded-2xl bg-gray-50 dark:bg-gray-800/50
                  border border-gray-100 dark:border-gray-800 p-3.5
                  hover:border-emerald-300 dark:hover:border-emerald-700 hover:-translate-y-0.5
                  transition-all duration-200"
              >
                <AppLogo domain={tool.domain} name={tool.name} size={40} decorative />
                <span className="min-w-0">
                  <span className="block font-extrabold text-[15px] text-gray-900 dark:text-gray-100 leading-tight">
                    {tool.name}
                  </span>
                  <span className="block text-[13px] text-emerald-600 dark:text-emerald-400 font-semibold mt-0.5">
                    {isEs ? tool.es : tool.en}
                  </span>
                </span>
              </TrackedAffiliateLink>
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}
