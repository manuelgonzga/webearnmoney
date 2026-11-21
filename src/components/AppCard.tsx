'use client';

import { useState } from 'react';
import Image from 'next/image';
import { appIconUrl } from '@/lib/appIcon';
import { useImageReady } from '@/hooks/useImageReady';
import { useTranslations } from 'next-intl';
import { trackReferralClick } from '@/lib/analytics';

type Props = {
  name: string;
  domain: string;
  iconDomain?: string;
  iconUrl?: string;
  url: string;
  descriptionKey: string;
  tagKeys: string[];
  bonusKey: string;
  guideHref?: string;
  /** Ficha de opiniones de la app (si la tiene): botón a la izquierda de "Visitar sitio". */
  reviewsHref?: string;
  publicRating: {
    score: number;
    count: string;
    source: string;
  };
  monthlyEarningsKey?: string;
  /** true = always recommended · 'mobile'/'desktop' = recommended only on that device */
  recommended?: boolean | 'mobile' | 'desktop';
  className?: string;
};

function GiftIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="shrink-0"
    >
      <polyline points="20 12 20 22 4 22 4 12" />
      <rect x="2" y="7" width="20" height="5" />
      <line x1="12" y1="22" x2="12" y2="7" />
      <path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z" />
      <path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z" />
    </svg>
  );
}

function ExternalLinkIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="12"
      height="12"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
      <polyline points="15 3 21 3 21 9" />
      <line x1="10" y1="14" x2="21" y2="3" />
    </svg>
  );
}

function ChevronDownIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="13"
      height="13"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <polyline points="6 9 12 15 18 9" />
    </svg>
  );
}

function ChevronUpIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="13"
      height="13"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <polyline points="18 15 12 9 6 15" />
    </svg>
  );
}

export function AppCard({ name, domain, iconDomain, iconUrl, url, descriptionKey, bonusKey, guideHref, reviewsHref, publicRating, recommended, className }: Props) {
  const t = useTranslations();
  const { loaded: imgLoaded, failed: imgError, imgProps } = useImageReady();
  const [expanded, setExpanded] = useState(false);

  const resolvedIconSrc = iconUrl ?? appIconUrl(iconDomain ?? domain);

  // Recommended styling can be pinned to a device via CSS so it works without
  // client-side JS. The cut-off is lg (1024px): phones AND tablets count as
  // "mobile", only laptop/desktop-width screens count as "desktop".
  const recBorder =
    recommended === 'desktop'
      ? 'border-gray-200 dark:border-gray-800 lg:border-emerald-400 lg:dark:border-emerald-600 lg:ring-1 lg:ring-emerald-400/40 lg:dark:ring-emerald-600/40'
      : recommended === 'mobile'
        ? 'border-emerald-400 dark:border-emerald-600 ring-1 ring-emerald-400/40 dark:ring-emerald-600/40 lg:border-gray-200 lg:dark:border-gray-800 lg:ring-0'
        : recommended
          ? 'border-emerald-400 dark:border-emerald-600 ring-1 ring-emerald-400/40 dark:ring-emerald-600/40'
          : 'border-gray-200 dark:border-gray-800';

  const badgeVis =
    recommended === 'desktop'
      ? 'hidden lg:inline-block'
      : recommended === 'mobile'
        ? 'inline-block lg:hidden'
        : 'inline-block';

  return (
    <div
      onClick={() => {
        trackReferralClick(name);
        window.open(url, '_blank', 'noopener,noreferrer');
      }}
      className={`group relative flex flex-col gap-4 border
        bg-white dark:bg-gray-900
        p-5
        hover:border-emerald-500 dark:hover:border-emerald-500
        transition-colors duration-200 cursor-pointer
        ${recBorder} ${className ?? ''}`}
    >
      {recommended && (
        <span className={`absolute -top-2.5 left-4 px-2.5 py-0.5 bg-emerald-500 text-white text-[10px] font-bold uppercase tracking-wide ${badgeVis}`}>
          {t('ui.recommended')}
        </span>
      )}

      {/* ── Header: logo + name + short bonus badge ── */}
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-3 min-w-0">
          <div className="relative w-10 h-10 bg-gray-100 dark:bg-gray-800 border border-gray-100 dark:border-gray-700 flex items-center justify-center overflow-hidden shrink-0">
            {/* Si el icono no llega, la inicial es preferible a dejar el hueco
                gris latiendo indefinidamente, que es lo que se veía al fallar. */}
            {imgError ? (
              <span className="text-sm font-bold text-emerald-700 dark:text-emerald-300">
                {name.charAt(0).toUpperCase()}
              </span>
            ) : (
              <>
                {!imgLoaded && (
                  <div className="absolute inset-0 bg-gray-200 dark:bg-gray-700 animate-pulse" />
                )}
                <Image
                  src={resolvedIconSrc}
                  alt={name}
                  width={32}
                  height={32}
                  className={`object-contain transition-opacity duration-300 ${imgLoaded ? 'opacity-100' : 'opacity-0'}`}
                  {...imgProps}
                />
              </>
            )}
          </div>
          <span className="font-bold text-base text-gray-900 dark:text-gray-100 leading-tight truncate">
            {name}
          </span>
        </div>

        <div className="flex items-center gap-1 px-2 py-1 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800/60 text-emerald-700 dark:text-emerald-400 shrink-0">
          <GiftIcon />
          <span className="text-[11px] font-bold uppercase tracking-wide">
            {t('ui.bonusTitle')}
          </span>
        </div>
      </div>

      {/* ── Bonus detail (always visible) ── */}
      <p className="-mt-2 text-xs text-emerald-700 dark:text-emerald-400 leading-relaxed">
        {t('ui.bonusPrefix')}<span className="font-semibold">{t(bonusKey)}</span>
      </p>

      {/* ── Description with expand ── */}
      <div>
        <p
          className={`text-sm text-gray-600 dark:text-gray-400 leading-relaxed transition-all ${
            expanded ? '' : 'line-clamp-3'
          }`}
        >
          {t(descriptionKey)}
        </p>
        <button
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            setExpanded((v) => !v);
          }}
          className="mt-1.5 inline-flex items-center gap-1 text-xs font-semibold text-emerald-600 dark:text-emerald-400 hover:text-emerald-500 transition-colors"
        >
          {expanded ? (
            <>
              {t('ui.showLess')} <ChevronUpIcon />
            </>
          ) : (
            <>
              {t('ui.showMore')} <ChevronDownIcon />
            </>
          )}
        </button>
      </div>

      {/* ── Footer: rating + guide (left, stacked) · visit button (right, centered) ── */}
      <div className="flex items-center justify-between gap-2 pt-1 border-t border-gray-100 dark:border-gray-800">
        <div className="flex flex-col gap-1.5 min-w-0">
          <span className="text-xs text-gray-500 dark:text-gray-400">
            <span className="font-bold text-gray-700 dark:text-gray-300">{publicRating.score.toFixed(1)}★</span>
            {publicRating.count && ` (${publicRating.count})`} · {publicRating.source}
          </span>
          {guideHref && (
            <a
              href={guideHref}
              onClick={(e) => e.stopPropagation()}
              className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 hover:text-emerald-500 underline-offset-2 hover:underline transition-colors"
            >
              {t('ui.viewFullGuide')} →
            </a>
          )}
        </div>
        <div className="flex shrink-0 items-center gap-2">
          {reviewsHref && (
            <a
              href={reviewsHref}
              onClick={(e) => e.stopPropagation()}
              className="inline-flex items-center px-3 py-1.5 border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 text-emerald-700 dark:text-emerald-300 hover:border-emerald-500 dark:hover:border-emerald-500 text-xs font-bold transition-colors duration-150"
            >
              {t('ui.viewReviews')}
              <span className="sr-only"> {name}</span>
            </a>
          )}
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer sponsored"
            onClick={(e) => {
              e.stopPropagation();
              trackReferralClick(name);
            }}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-emerald-500 hover:bg-emerald-600 active:bg-emerald-700 text-white text-xs font-bold transition-colors duration-150"
          >
            {t('ui.clickToAccess')}
            <ExternalLinkIcon />
          </a>
        </div>
      </div>
    </div>
  );
}
