// Datos de comunidad para la home, sacados de la API de YouTube (solo en el servidor;
// la clave nunca llega al navegador). Si falla o no hay clave, devuelven vacío y la
// sección simplemente no se muestra.
import { articles } from '@/data/articles';
import { TESTIMONIALS, EN_EXCLUDED_COMMENT_IDS } from '@/data/testimonials';
import { isHiddenComment } from '@/data/hiddenComments';
import { translateToEnglish } from '@/lib/youtubeTranslate';

const REVALIDATE_SECONDS = 60 * 60 * 6; // 6 h

export interface Testimonial {
  id: string;
  author: string;
  text: string;
  /** true si es una traducción automática (solo en la versión en inglés). */
  translated: boolean;
  /** Slug del artículo del vídeo donde está el comentario (null si no hay artículo). */
  slug: string | null;
}

interface ApiComment {
  id: string;
  snippet: { authorDisplayName: string; textDisplay: string };
}

/** Los comentarios elegidos en `testimonials.ts`, pedidos a YouTube por ID. */
export async function getTestimonials(locale: string): Promise<Testimonial[]> {
  const key = process.env.YOUTUBE_API_KEY;
  const refs = TESTIMONIALS.filter(
    (t) => !isHiddenComment(t.id) && !(locale === 'en' && EN_EXCLUDED_COMMENT_IDS.includes(t.id))
  ).slice(0, 50);
  const ids = refs.map((t) => t.id);
  const videoOf = new Map(refs.map((t) => [t.id, t.videoId]));
  if (!key || ids.length === 0) return [];

  try {
    const url = new URL('https://www.googleapis.com/youtube/v3/comments');
    url.searchParams.set('part', 'snippet');
    url.searchParams.set('id', ids.join(','));
    url.searchParams.set('textFormat', 'plainText');
    url.searchParams.set('key', key);
    const res = await fetch(url, { next: { revalidate: REVALIDATE_SECONDS } });
    if (!res.ok) return [];
    const data: { items?: ApiComment[] } = await res.json();
    // YouTube no garantiza el orden: se respeta el de la lista de IDs.
    const byId = new Map((data.items ?? []).map((c) => [c.id, c]));
    const ordered = ids.map((id) => byId.get(id)).filter((c): c is ApiComment => Boolean(c));

    return await Promise.all(
      ordered.map(async (c) => {
        const translation = locale === 'en' ? await translateToEnglish(c.snippet.textDisplay) : undefined;
        return {
          id: c.id,
          author: c.snippet.authorDisplayName,
          text: translation ?? c.snippet.textDisplay,
          translated: Boolean(translation),
          slug: articles.find((a) => a.youtubeId === videoOf.get(c.id))?.slug ?? null,
        };
      })
    );
  } catch {
    return [];
  }
}

/** Suma de los comentarios de todos los vídeos de los artículos (0 si no se puede saber). */
export async function getTotalComments(): Promise<number> {
  const key = process.env.YOUTUBE_API_KEY;
  if (!key) return 0;
  const videoIds = [...new Set(articles.map((a) => a.youtubeId).filter((v): v is string => Boolean(v)))];

  try {
    let total = 0;
    for (let i = 0; i < videoIds.length; i += 50) {
      const url = new URL('https://www.googleapis.com/youtube/v3/videos');
      url.searchParams.set('part', 'statistics');
      url.searchParams.set('id', videoIds.slice(i, i + 50).join(','));
      url.searchParams.set('key', key);
      const res = await fetch(url, { next: { revalidate: REVALIDATE_SECONDS } });
      if (!res.ok) return 0;
      const data: { items?: { statistics?: { commentCount?: string } }[] } = await res.json();
      for (const item of data.items ?? []) total += Number(item.statistics?.commentCount ?? 0);
    }
    return total;
  } catch {
    return 0;
  }
}
