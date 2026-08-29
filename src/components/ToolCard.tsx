import Link from 'next/link';
import { AppLogo } from './AppLogo';
import { TrackedAffiliateLink } from './TrackedAffiliateLink';
import type { Tool } from '@/data/tools';

type Props = {
  tool: Tool;
  locale: string;
};

export function ToolCard({ tool, locale }: Props) {
  const isEs = locale === 'es';
  const c = isEs ? tool.es : tool.en;

  return (
    <article
      className="group flex flex-col rounded-3xl border border-gray-200/80 dark:border-gray-800/80
        bg-white/80 dark:bg-gray-900/60 backdrop-blur-md
        shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] dark:shadow-[0_4px_20px_-4px_rgba(0,0,0,0.2)]
        hover:shadow-[0_8px_30px_-4px_rgba(16,185,129,0.15)] dark:hover:shadow-[0_8px_30px_-4px_rgba(16,185,129,0.1)]
        hover:border-emerald-200 dark:hover:border-emerald-800/80
        transition-all duration-300 overflow-hidden"
    >
      {/* Accent line */}
      <div className="h-1 w-full bg-gradient-to-r from-emerald-400 via-teal-400 to-emerald-500 opacity-80 group-hover:opacity-100 transition-opacity duration-300" />

      <div className="flex flex-col flex-1 p-6">
        {/* Header */}
        <div className="flex items-center gap-4 mb-4">
          <AppLogo domain={tool.domain} name={tool.name} size={48} />
          <div className="min-w-0">
            <h2 className="text-xl font-extrabold text-gray-900 dark:text-gray-100 leading-tight">
              {tool.name}
            </h2>
            <p className="text-[13px] font-semibold text-emerald-600 dark:text-emerald-400 mt-0.5">
              {c.tagline}
            </p>
          </div>
        </div>

        {/* Description */}
        <p className="text-[14px] text-gray-600 dark:text-gray-400 leading-relaxed mb-4">
          {c.description}
        </p>

        {/* How to earn with it */}
        <div className="rounded-2xl bg-gray-50 dark:bg-gray-800/50 border border-gray-100 dark:border-gray-800 p-4 mb-5">
          <p className="text-[11px] font-bold uppercase tracking-widest text-gray-400 dark:text-gray-500 mb-1.5">
            {isEs ? 'Cómo se gana dinero con ella' : 'How you earn money with it'}
          </p>
          <p className="text-[14px] text-gray-600 dark:text-gray-400 leading-relaxed">
            {c.earnWith}
          </p>
        </div>

        {/* Actions — pinned to the bottom so cards in a row line up */}
        <div className="flex flex-col gap-2.5 mt-auto">
          <TrackedAffiliateLink
            href={tool.url}
            appName={tool.name}
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl
              bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-bold text-sm
              shadow-lg shadow-emerald-500/25 hover:shadow-xl hover:shadow-emerald-500/40
              hover:-translate-y-0.5 transition-all duration-200"
          >
            {isEs ? 'Visitar sitio' : 'Visit site'}
            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24"
              fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
              <polyline points="15 3 21 3 21 9" />
              <line x1="10" y1="14" x2="21" y2="3" />
            </svg>
          </TrackedAffiliateLink>

          {/* Guide — links to the blog filtered by this tool, inert otherwise */}
          {tool.guideSlug ? (
            <Link
              href={`/${locale}/blog?q=${encodeURIComponent(tool.name)}&slug=${encodeURIComponent(tool.slug)}`}
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl
                border border-emerald-400 dark:border-emerald-500
                text-emerald-600 dark:text-emerald-400 font-bold text-sm text-center
                hover:bg-emerald-500 hover:text-white dark:hover:bg-emerald-500 dark:hover:text-white
                hover:border-transparent transition-all duration-200"
            >
              {isEs ? `Aprende a ganar con ${tool.name}` : `Learn to earn with ${tool.name}`}
            </Link>
          ) : (
            <span
              aria-disabled="true"
              title={isEs ? 'Guía próximamente' : 'Guide coming soon'}
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl
                border border-dashed border-gray-300 dark:border-gray-700
                text-gray-400 dark:text-gray-500 font-bold text-sm
                cursor-not-allowed select-none text-center"
            >
              {isEs ? `Aprende a ganar con ${tool.name}` : `Learn to earn with ${tool.name}`}
            </span>
          )}
        </div>
      </div>
    </article>
  );
}
