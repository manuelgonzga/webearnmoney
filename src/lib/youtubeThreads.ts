// Comentarios de un vídeo para los artículos (solo en el servidor; la clave nunca
// llega al navegador). Se piden todos por fecha: con `order=relevance` YouTube no
// solo ordena, también deja comentarios fuera.
import { isHiddenComment } from '@/data/hiddenComments';

const REVALIDATE_SECONDS = 60 * 60 * 6; // 6 h
const MAX_PAGES = 20; // tope de seguridad: 2.000 hilos o respuestas por petición

export interface YoutubeComment {
  id: string;
  author: string;
  avatar: string;
  text: string;
  likes: number;
  publishedAt: string;
  isOwner: boolean;
  /** English machine translation (only set on the EN site, for non-English comments). */
  translated?: string;
}

export interface YoutubeThread extends YoutubeComment {
  replies: YoutubeComment[];
}

/** Minimal shape of the YouTube Data API v3 `commentThreads.list` response. */
interface ApiComment {
  id: string;
  snippet: {
    authorDisplayName: string;
    authorProfileImageUrl: string;
    authorChannelId?: { value: string };
    textDisplay: string;
    likeCount?: number;
    publishedAt: string;
  };
}

interface ApiThread {
  snippet: { channelId: string; topLevelComment: ApiComment; totalReplyCount?: number };
  replies?: { comments: ApiComment[] };
}

const LINK = /https?:\/\/\S|\bwww\.\S|\b[a-z0-9-]+\.[a-z]{2,}\/\S/i;
// "mi código", "código nuevo", "referral code"... Mencionar un código no basta.
const CODE_OFFER =
  /\b(?:mi|my|este|usa|use|nuevo|new|referral)\s+(?:c[oó]digo|code)\b|\bc[oó]digo\s+(?:nuevo|de\s+(?:referido|invitaci[oó]n))/i;

/** Enlaces y códigos de referido. Solo se aplica a comentarios de otras personas. */
export function isPromoComment(text: string): boolean {
  if (LINK.test(text)) return true;
  if (!CODE_OFFER.test(text)) return false;
  // En un comentario escrito entero en mayúsculas, las mayúsculas no delatan un código.
  const hasLowercase = /[a-z]/.test(text);
  return (text.match(/\b[A-Za-z0-9]{5,12}\b/g) ?? []).some(
    (word) => /[A-Za-z]/.test(word) && (/\d/.test(word) || (hasLowercase && word === word.toUpperCase()))
  );
}

function mapComment(c: ApiComment, ownerChannelId: string): YoutubeComment {
  const s = c.snippet;
  return {
    id: c.id,
    author: s.authorDisplayName,
    avatar: s.authorProfileImageUrl,
    text: s.textDisplay,
    likes: s.likeCount ?? 0,
    publishedAt: s.publishedAt,
    isOwner: s.authorChannelId?.value === ownerChannelId,
  };
}

const isVisible = (c: YoutubeComment) => !isHiddenComment(c.id) && (c.isOwner || !isPromoComment(c.text));

/** Recorre todas las páginas. Si una falla, devuelve lo leído hasta entonces. */
async function fetchAllPages<T>(
  endpoint: 'commentThreads' | 'comments',
  params: Record<string, string>
): Promise<{ items: T[]; complete: boolean }> {
  const items: T[] = [];
  let pageToken: string | undefined;
  try {
    for (let page = 0; page < MAX_PAGES; page++) {
      const url = new URL(`https://www.googleapis.com/youtube/v3/${endpoint}`);
      for (const [name, value] of Object.entries(params)) url.searchParams.set(name, value);
      url.searchParams.set('maxResults', '100');
      url.searchParams.set('textFormat', 'plainText');
      if (pageToken) url.searchParams.set('pageToken', pageToken);
      const res = await fetch(url, { next: { revalidate: REVALIDATE_SECONDS } });
      if (!res.ok) return { items, complete: false };
      const data: { items?: T[]; nextPageToken?: string } = await res.json();
      items.push(...(data.items ?? []));
      pageToken = data.nextPageToken;
      if (!pageToken) break;
    }
    return { items, complete: true };
  } catch {
    return { items, complete: false };
  }
}

async function buildThread(item: ApiThread, key: string): Promise<YoutubeThread | null> {
  const { channelId, topLevelComment, totalReplyCount = 0 } = item.snippet;
  const top = mapComment(topLevelComment, channelId);
  if (!isVisible(top)) return null;

  // `commentThreads` solo incluye unas pocas respuestas; el resto se piden aparte.
  let raw = item.replies?.comments ?? [];
  if (totalReplyCount > raw.length) {
    const all = await fetchAllPages<ApiComment>('comments', { part: 'snippet', parentId: top.id, key });
    if (all.complete) raw = all.items;
  }
  const replies = raw
    .map((r) => mapComment(r, channelId))
    .filter(isVisible)
    .sort((a, b) => a.publishedAt.localeCompare(b.publishedAt)); // antiguas primero, como en YouTube

  // La API no indica cuál es el comentario fijado, que es del creador: los hilos
  // suyos solo se muestran si alguien más ha respondido.
  if (top.isOwner && !replies.some((r) => !r.isOwner)) return null;
  return { ...top, replies };
}

export async function fetchThreads(videoId: string, key: string | undefined): Promise<YoutubeThread[]> {
  if (!key) return [];
  const { items } = await fetchAllPages<ApiThread>('commentThreads', {
    part: 'snippet,replies',
    videoId,
    order: 'time',
    key,
  });
  const threads = await Promise.all(items.map((item) => buildThread(item, key)));
  return threads
    .filter((t): t is YoutubeThread => t !== null)
    .sort((a, b) => b.likes - a.likes || b.publishedAt.localeCompare(a.publishedAt));
}
