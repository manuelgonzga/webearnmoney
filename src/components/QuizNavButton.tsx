'use client';

import { useState, useEffect } from 'react';
import { useLocale } from 'next-intl';

import { QUIZ_ANSWERS_KEY } from '@/data/quiz';
import { navButtonClass } from './navButtonStyles';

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

  // Fixed label: it always opens the quiz (intro, or the saved results once completed)
  const label = locale === 'es' ? 'Tu app ideal' : 'Your ideal app';

  return (
    <button onClick={open} className={navButtonClass(false)}>
      {label}
    </button>
  );
}
