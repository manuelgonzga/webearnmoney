'use client';

import { useState, useEffect, type ReactNode } from 'react';
import { QUIZ_ANSWERS_KEY } from '@/data/quiz';

/** Abre el test "tu app ideal": la intro, o los resultados guardados si ya lo completó. */
export function QuizOpenButton({ className, children }: { className?: string; children: ReactNode }) {
  const [hasResults, setHasResults] = useState(false);

  useEffect(() => {
    function check() {
      try {
        setHasResults(!!localStorage.getItem(QUIZ_ANSWERS_KEY));
      } catch { /* ignore */ }
    }
    check();
    window.addEventListener('quiz:completed', check);
    return () => window.removeEventListener('quiz:completed', check);
  }, []);

  return (
    <button
      type="button"
      className={className}
      onClick={() =>
        window.dispatchEvent(new CustomEvent('quiz:open', { detail: { screen: hasResults ? 'results' : 'intro' } }))
      }
    >
      {children}
    </button>
  );
}
