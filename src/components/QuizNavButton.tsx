'use client';

import { useState, useEffect } from 'react';
import { useLocale } from 'next-intl';

import { QUIZ_ANSWERS_KEY } from '@/data/quiz';

const ANSWERS_KEY = QUIZ_ANSWERS_KEY;

export function QuizNavButton() {
  const locale = useLocale();
  const [hasResults, setHasResults] = useState(false);

  // Read localStorage to know if quiz was already completed
  useEffect(() => {
    function checkResults() {
      try {
        setHasResults(!!localStorage.getItem(ANSWERS_KEY));
      } catch { /* ignore */ }
    }
    checkResults();
    window.addEventListener('quiz:completed', checkResults);
    return () => window.removeEventListener('quiz:completed', checkResults);
  }, []);

  function open() {
    window.dispatchEvent(
      new CustomEvent('quiz:open', {
        detail: { screen: hasResults ? 'results' : 'intro' },
      })
    );
  }

  const labelEs = hasResults ? 'Tu perfil' : 'Test rápido';
  const labelEn = hasResults ? 'Your profile' : 'Quick quiz';
  const label = locale === 'es' ? labelEs : labelEn;

  return (
    <button
      onClick={open}
      className={`text-sm font-semibold px-3 py-1.5 rounded-lg
        transition-all duration-200
        ${hasResults
          ? 'text-emerald-600 dark:text-emerald-400 border border-emerald-400 dark:border-emerald-500 hover:bg-emerald-500 hover:text-white dark:hover:bg-emerald-500 dark:hover:text-white hover:border-transparent'
          : 'text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 hover:text-gray-900 dark:hover:text-gray-100'}`}
    >
      {label}
    </button>
  );
}
