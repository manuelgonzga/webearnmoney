import { translateToEnglish } from '@/lib/youtubeTranslate';

/**
 * Traducción automática de comentarios de opiniones al inglés, para la versión en inglés de la web.
 * Solo se traducen los escritos en la versión en español (`locale === 'es'`); si la traducción
 * falla o el texto ya estaba en inglés, se devuelve `null` y se muestra el original sin etiqueta.
 * `translateToEnglish` cachea cada texto 7 días, así que un comentario no se traduce dos veces.
 */
export async function translateComments<T extends { comment: string | null; locale: 'es' | 'en' }>(
  items: T[],
  max = Infinity,
): Promise<(T & { commentTranslated: string | null })[]> {
  let budget = max;
  return Promise.all(
    items.map(async (item) => {
      if (!item.comment || item.locale !== 'es' || budget <= 0) return { ...item, commentTranslated: null };
      budget -= 1;
      const translated = await translateToEnglish(item.comment);
      return { ...item, commentTranslated: translated ?? null };
    }),
  );
}
