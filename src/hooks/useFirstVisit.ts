'use client';

import { useState, useEffect } from 'react';

const STORAGE_KEY = 'quiz_shown';

export function useFirstVisit() {
  const [isFirstVisit, setIsFirstVisit] = useState(false);

  useEffect(() => {
    try {
      if (!localStorage.getItem(STORAGE_KEY)) {
        setIsFirstVisit(true);
      }
    } catch {
      // localStorage unavailable — treat as returning visitor
    }
  }, []);

  function dismiss() {
    try {
      localStorage.setItem(STORAGE_KEY, '1');
    } catch {
      // ignore
    }
    setIsFirstVisit(false);
  }

  return { isFirstVisit, dismiss };
}
