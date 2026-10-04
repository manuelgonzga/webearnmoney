'use client';

import { useState, useEffect } from 'react';
import { useTranslations } from 'next-intl';
import { getRecommendations, isCompleteAnswers, QUIZ_ANSWERS_KEY } from '@/data/quiz';
import { trackReferralClick } from '@/lib/analytics';

function hasStoredResults(): boolean {
  try {
    const stored = localStorage.getItem(QUIZ_ANSWERS_KEY);
    return !!stored && isCompleteAnswers(JSON.parse(stored));
  } catch {
    return false;
  }
}

function ArrowRightIcon() {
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
      <line x1="5" y1="12" x2="19" y2="12" />
      <polyline points="12 5 19 12 12 19" />
    </svg>
  );
}

export function HeroCta() {
  const t = useTranslations('hero');
  const [hasResults, setHasResults] = useState(false);

  useEffect(() => {
    function checkResults() {
      try {
        setHasResults(hasStoredResults());
      } catch { /* ignore */ }
    }
    checkResults();
    window.addEventListener('quiz:completed', checkResults);
    return () => window.removeEventListener('quiz:completed', checkResults);
  }, []);

  function handleClick() {
    if (hasResults) {
      try {
        const stored = localStorage.getItem(QUIZ_ANSWERS_KEY);
        const answers: unknown = stored ? JSON.parse(stored) : null;
        if (isCompleteAnswers(answers)) {
          const recs = getRecommendations(answers);
          if (recs[0]) {
            trackReferralClick(recs[0].name);
            window.open(recs[0].url, '_blank', 'noopener,noreferrer');
            return;
          }
        }
      } catch { /* ignore */ }
    }
    window.dispatchEvent(new CustomEvent('quiz:open', { detail: { screen: 'intro' } }));
  }

  return (
    <button
      onClick={handleClick}
      className="inline-flex items-center gap-3 px-8 py-4 rounded-2xl font-bold text-lg text-white
        bg-gradient-to-r from-emerald-500 to-teal-500
        hover:from-emerald-400 hover:to-teal-400
        shadow-lg shadow-emerald-500/30 hover:shadow-emerald-500/50
        transition-all duration-300 hover:-translate-y-0.5 hover:scale-105"
    >
      {hasResults ? t('ctaDone') : t('cta')}
      <ArrowRightIcon />
    </button>
  );
}
