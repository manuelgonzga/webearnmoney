// Traducción automática (Google Cloud Translation) de comentarios de YouTube a inglés.
// Cada traducción se cachea por texto, así el mismo comentario no se traduce dos
// veces (mantiene el uso dentro de la capa gratuita). Se mantiene muy por debajo
// de los 30 días que YouTube marca como máximo para datos almacenados de su API.
const TRANSLATION_REVALIDATE_SECONDS = 60 * 60 * 24 * 28; // 28 días

/** Devuelve la traducción al inglés, o undefined si ya está en inglés o hay un error. */
export async function translateToEnglish(text: string): Promise<string | undefined> {
  const key = process.env.YOUTUBE_API_KEY;
  if (!key || !text.trim()) return undefined;
  try {
    const res = await fetch(`https://translation.googleapis.com/language/translate/v2?key=${key}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ q: text, target: 'en', format: 'text' }),
      next: { revalidate: TRANSLATION_REVALIDATE_SECONDS },
    });
    if (!res.ok) return undefined;
    const data = await res.json();
    const t = data?.data?.translations?.[0];
    if (!t || t.detectedSourceLanguage === 'en') return undefined;
    return t.translatedText as string;
  } catch {
    return undefined;
  }
}
