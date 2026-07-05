'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { useTranslations } from 'next-intl';

type Props = {
  name: string;
  domain: string;
  iconDomain?: string;
  url: string;
  descriptionKey: string;
  tagKeys: string[];
  stars: number;
  bonusKey: string;
  guideHref?: string;
};

declare global {
  interface Window {
    dataLayer?: unknown[];
  }
}

function trackReferralClick(appName: string) {
  if (typeof window === 'undefined' || !window.dataLayer) return;
  window.dataLayer.push({
    event: 'click_referral',
    app_name: appName,
  });
}

function InfoIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="12" cy="12" r="10" />
      <line x1="12" y1="16" x2="12" y2="12" />
      <line x1="12" y1="8" x2="12.01" y2="8" />
    </svg>
  );
}

function StarIcon({ filled }: { filled: boolean }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="13"
      height="13"
      viewBox="0 0 24 24"
      fill={filled ? 'currentColor' : 'none'}
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={filled ? 'text-amber-400' : 'text-gray-300 dark:text-gray-600'}
    >
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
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

export function AppCard({ name, domain, iconDomain, url, descriptionKey, stars, bonusKey, guideHref }: Props) {
  const t = useTranslations();
  const [imgError, setImgError] = useState(false);
  const [imgLoaded, setImgLoaded] = useState(false);
  const [reloadKey, setReloadKey] = useState(0);
  const [tooltipVisible, setTooltipVisible] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [bonusVisible, setBonusVisible] = useState(false);

  const resolvedIconDomain = iconDomain ?? domain;
  const iconSrc = imgError
    ? `https://www.google.com/s2/favicons?domain=${resolvedIconDomain}&sz=128`
    : `https://logo.clearbit.com/${resolvedIconDomain}${reloadKey > 0 ? `?r=${reloadKey}` : ''}`;

  useEffect(() => {
    if (imgLoaded) return;
    const timer = setTimeout(() => {
      setImgError(false);
      setImgLoaded(false);
      setReloadKey((k) => k + 1);
    }, 4000);
    return () => clearTimeout(timer);
  }, [imgLoaded, reloadKey]);

  const handleError = () => {
    setImgLoaded(false);
    setImgError(true);
  };

  return (
    <div
      onClick={() => {
        trackReferralClick(name);
        window.open(url, '_blank', 'noopener,noreferrer');
      }}
      className="group relative flex flex-col gap-4 rounded-2xl border border-gray-200 dark:border-gray-800
        bg-white dark:bg-gray-900
        p-5 hover:shadow-xl hover:shadow-emerald-500/10
        hover:border-emerald-400 dark:hover:border-emerald-600
        transition-all duration-300 hover:-translate-y-0.5 cursor-pointer"
    >
      {/* ── Bonus info icon ── */}
      <div className="absolute top-4 right-4 z-10 flex flex-col items-end">
        <button
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            setBonusVisible((v) => {
              if (!v) setTimeout(() => setBonusVisible(false), 4000);
              return !v;
            });
          }}
          className={`transition-all duration-200 p-1 rounded-full
            ${bonusVisible
              ? 'text-emerald-500 dark:text-emerald-400 scale-110'
              : 'text-gray-300 dark:text-gray-600 hover:text-emerald-500 dark:hover:text-emerald-400 hover:scale-110'
            }`}
          aria-label="Bonus info"
        >
          <InfoIcon />
        </button>
        <div
          onClick={(e) => { e.preventDefault(); e.stopPropagation(); }}
          className={`absolute top-full right-0 mt-2 w-64 p-3.5
            bg-gray-900 dark:bg-gray-800 rounded-xl shadow-2xl
            border border-emerald-800/40 text-xs text-left z-20 cursor-default
            transition-all duration-200 ease-out origin-top-right
            ${bonusVisible
              ? 'opacity-100 scale-100 translate-y-0 pointer-events-auto'
              : 'opacity-0 scale-95 -translate-y-1 pointer-events-none'
            }`}
        >
          <span className="block font-bold text-emerald-400 mb-1.5 text-[11px] uppercase tracking-wide">
            {t('ui.bonusTitle')}
          </span>
          <span className="text-gray-300 font-medium leading-relaxed">
            {t('ui.bonusPrefix')}<span className="font-bold text-white">{t(bonusKey)}</span>
          </span>
        </div>
      </div>

      {/* ── Header: logo + name ── */}
      <div className="flex items-center gap-3 pr-8">
        <div className="relative w-10 h-10 rounded-xl bg-gray-100 dark:bg-gray-800 border border-gray-100 dark:border-gray-700 flex items-center justify-center overflow-hidden shrink-0">
          {!imgLoaded && (
            <div className="absolute inset-0 rounded-xl bg-gray-200 dark:bg-gray-700 animate-pulse" />
          )}
          <Image
            src={iconSrc}
            alt={name}
            width={32}
            height={32}
            className={`rounded-lg object-contain transition-opacity duration-300 ${imgLoaded ? 'opacity-100' : 'opacity-0'}`}
            onLoad={() => setImgLoaded(true)}
            onError={handleError}
            unoptimized={imgError}
          />
        </div>
        <span className="font-bold text-base text-gray-900 dark:text-gray-100 leading-tight">
          {name}
        </span>
      </div>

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

      {/* ── Footer: stars ── */}
      <div className="flex items-center justify-end pt-1 border-t border-gray-100 dark:border-gray-800">

        {/* Stars with animated tooltip */}
        <div
          className="relative"
          onMouseEnter={() => setTooltipVisible(true)}
          onMouseLeave={() => setTooltipVisible(false)}
        >
          <div className="flex items-center gap-0.5 cursor-help">
            {[1, 2, 3, 4, 5].map((i) => (
              <StarIcon key={i} filled={i <= stars} />
            ))}
          </div>

          <div
            className={`absolute bottom-full right-0 mb-3 w-56 px-3.5 py-2.5
              bg-gray-900 dark:bg-gray-800 text-white text-xs rounded-xl
              shadow-2xl border border-gray-700/50 z-20 pointer-events-none leading-relaxed
              transition-all duration-200 ease-out origin-bottom-right
              ${tooltipVisible
                ? 'opacity-100 scale-100 translate-y-0'
                : 'opacity-0 scale-95 translate-y-1'
              }`}
          >
            {t('ui.starsTooltip')}
            <div className="absolute top-full right-4 w-0 h-0 border-l-[6px] border-r-[6px] border-t-[6px] border-l-transparent border-r-transparent border-t-gray-900 dark:border-t-gray-800" />
          </div>
        </div>
      </div>

      {/* ── Bottom row: visit link + guide link ── */}
      <div className="flex items-center justify-between gap-2">
        {guideHref ? (
          <a
            href={guideHref}
            onClick={(e) => e.stopPropagation()}
            className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 hover:text-emerald-500 transition-colors"
          >
            {t('ui.viewFullGuide')} →
          </a>
        ) : <span />}
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer sponsored"
          onClick={(e) => {
            e.stopPropagation();
            trackReferralClick(name);
          }}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-600 active:bg-emerald-700 text-white text-xs font-bold shadow-sm shadow-emerald-500/30 hover:shadow-emerald-500/50 hover:-translate-y-px transition-all duration-150"
        >
          {t('ui.clickToAccess')}
          <ExternalLinkIcon />
        </a>
      </div>
    </div>
  );
}
