'use client';

import { useState, type ReactNode } from 'react';

/**
 * Envuelve la lista de comentarios traducidos automáticamente (solo en la versión en
 * inglés). Pone UNA sola nota al final y un botón que cambia TODOS los comentarios entre
 * la traducción y el original, en vez de avisar comentario por comentario. Cada
 * comentario lleva sus dos textos en el HTML; el CSS (`data-show-original`) decide cuál
 * se ve.
 */
export function TranslationScope({
  children,
  hasTranslations,
}: {
  children: ReactNode;
  hasTranslations: boolean;
}) {
  const [showOriginal, setShowOriginal] = useState(false);

  return (
    <div data-show-original={showOriginal ? 'true' : 'false'}>
      {children}
      {hasTranslations && (
        <p className="mt-3 text-[11px] leading-snug text-gray-400 dark:text-gray-500">
          {showOriginal ? 'Showing the original comments' : 'Comments automatically translated'}
          {' · '}
          <button
            type="button"
            onClick={() => setShowOriginal((v) => !v)}
            className="underline hover:text-gray-600 dark:hover:text-gray-300"
          >
            {showOriginal ? 'Show translation' : 'Show originals'}
          </button>
        </p>
      )}
    </div>
  );
}
