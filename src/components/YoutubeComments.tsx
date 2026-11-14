/* Server component: fetches the public comments of a YouTube video at
 * build / revalidation time. The API key never reaches the browser. */

interface YoutubeComment {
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

interface YoutubeThread extends YoutubeComment {
  replies: YoutubeComment[];
}

const REVALIDATE_SECONDS = 60 * 60 * 6; // 6 h
// Translations are cached per comment text so the same comment is never
// translated twice (keeps Cloud Translation usage inside the free tier).
// Kept well under the 30-day limit YouTube sets for stored API data.
const TRANSLATION_REVALIDATE_SECONDS = 60 * 60 * 24 * 7; // 7 days

/** Returns the English translation, or undefined if already English / on error. */
async function translateToEnglish(text: string): Promise<string | undefined> {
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

async function translateThreads(threads: YoutubeThread[]): Promise<void> {
  const all: YoutubeComment[] = threads.flatMap((t) => [t, ...t.replies]);
  await Promise.all(
    all.map(async (c) => {
      c.translated = await translateToEnglish(c.text);
    })
  );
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
  snippet: { channelId: string; topLevelComment: ApiComment };
  replies?: { comments: ApiComment[] };
}

function mapComment(c: ApiComment, ownerChannelId: string): YoutubeComment {
  const s = c.snippet;
  return {
    id: c.id as string,
    author: s.authorDisplayName as string,
    avatar: s.authorProfileImageUrl as string,
    text: s.textDisplay as string,
    likes: (s.likeCount as number) ?? 0,
    publishedAt: s.publishedAt as string,
    isOwner: s.authorChannelId?.value === ownerChannelId,
  };
}

async function fetchThreads(videoId: string): Promise<YoutubeThread[]> {
  const key = process.env.YOUTUBE_API_KEY;
  if (!key) return [];

  const url = new URL('https://www.googleapis.com/youtube/v3/commentThreads');
  url.searchParams.set('part', 'snippet,replies');
  url.searchParams.set('videoId', videoId);
  url.searchParams.set('maxResults', '50');
  url.searchParams.set('order', 'relevance');
  url.searchParams.set('textFormat', 'plainText');
  url.searchParams.set('key', key);

  try {
    const res = await fetch(url, { next: { revalidate: REVALIDATE_SECONDS } });
    if (!res.ok) return [];
    const data: { items?: ApiThread[] } = await res.json();
    const threads: YoutubeThread[] = [];
    for (const item of data.items ?? []) {
      const ownerChannelId = item.snippet.channelId;
      const top = mapComment(item.snippet.topLevelComment, ownerChannelId);
      // The API does not expose the "pinned" flag; pinned comments are the
      // creator's own, so every top-level comment by the creator is skipped.
      if (top.isOwner) continue;
      const replies = (item.replies?.comments ?? [])
        .map((r) => mapComment(r, ownerChannelId))
        .reverse(); // API returns newest first; show oldest first like YouTube
      threads.push({ ...top, replies });
    }
    return threads;
  } catch {
    return [];
  }
}

function Avatar({ src, size }: { src: string; size: number }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt=""
      width={size}
      height={size}
      loading="lazy"
      referrerPolicy="no-referrer"
      style={{ width: size, height: size }}
      className="shrink-0 rounded-full bg-gray-200 dark:bg-gray-800"
    />
  );
}

function CommentRow({
  c,
  size,
  creatorLabel,
  dateFmt,
}: {
  c: YoutubeComment;
  size: number;
  creatorLabel: string;
  dateFmt: Intl.DateTimeFormat;
}) {
  return (
    <div className="flex gap-3">
      <Avatar src={c.avatar} size={size} />
      <div className="min-w-0 flex-1">
        <p className="flex flex-wrap items-center gap-x-2 text-[13px]">
          <span
            className={
              c.isOwner
                ? 'rounded-full bg-emerald-100 dark:bg-emerald-900/40 px-2 py-0.5 font-semibold text-emerald-700 dark:text-emerald-300'
                : 'font-semibold text-gray-900 dark:text-gray-100'
            }
          >
            {c.author}
          </span>
          {c.isOwner && (
            <span className="text-[11px] font-medium text-emerald-600 dark:text-emerald-400">{creatorLabel}</span>
          )}
          <span className="text-xs text-gray-400 dark:text-gray-500">{dateFmt.format(new Date(c.publishedAt))}</span>
        </p>
        <p className="mt-0.5 text-sm leading-relaxed text-gray-700 dark:text-gray-300 whitespace-pre-line break-words">
          {c.translated ?? c.text}
        </p>
        {c.translated && (
          <details className="mt-1 text-[11px] text-gray-400 dark:text-gray-500">
            <summary className="cursor-pointer select-none hover:text-gray-600 dark:hover:text-gray-300">
              Automatically translated · Show original
            </summary>
            <p className="mt-1 text-xs italic leading-relaxed text-gray-500 dark:text-gray-400 whitespace-pre-line break-words">
              {c.text}
            </p>
          </details>
        )}
        {c.likes > 0 && (
          <p className="mt-1 flex items-center gap-1 text-xs text-gray-400 dark:text-gray-500">
            <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24"
              fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M7 10v12" />
              <path d="M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2a3.13 3.13 0 0 1 3 3.88Z" />
            </svg>
            {c.likes}
          </p>
        )}
      </div>
    </div>
  );
}

export async function YoutubeComments({
  videoId,
  locale,
}: {
  videoId: string;
  locale: string;
}) {
  const threads = await fetchThreads(videoId);
  if (locale === 'en') await translateThreads(threads);

  const isEs = locale === 'es';
  const creatorLabel = isEs ? 'Creador' : 'Creator';
  const dateFmt = new Intl.DateTimeFormat(isEs ? 'es-ES' : 'en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });

  return (
    <section id="comentarios" className="mt-12 pt-10 border-t border-gray-200 dark:border-gray-800 scroll-mt-24">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
        <h2 className="flex items-baseline gap-2 text-xl font-bold text-gray-900 dark:text-gray-100">
          {isEs ? 'Comentarios' : 'Comments'}
          <span className="text-[11px] font-medium uppercase tracking-wide text-gray-400 dark:text-gray-500">
            {isEs ? 'de YouTube' : 'from YouTube'}
          </span>
        </h2>
        <a
          href={`https://www.youtube.com/watch?v=${videoId}`}
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm font-medium text-emerald-600 dark:text-emerald-400 hover:underline"
        >
          {isEs ? 'Deja tu comentario en YouTube →' : 'Leave your comment on YouTube →'}
        </a>
      </div>

      {threads.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-gray-300 dark:border-gray-700 bg-gray-50/60 dark:bg-gray-900/30 p-6 text-center">
          <p className="text-sm text-gray-500 dark:text-gray-400">
            {isEs
              ? 'Todavía no hay comentarios. ¡Sé el primero en dejar el tuyo en YouTube!'
              : 'No comments yet. Be the first to leave yours on YouTube!'}
          </p>
        </div>
      ) : (
      <div className="rounded-2xl border border-gray-200/60 dark:border-gray-800/60 bg-gray-50/60 dark:bg-gray-900/30 divide-y divide-gray-200/70 dark:divide-gray-800/70">
        {threads.map((t) => (
          <div key={t.id} className="p-4">
            <CommentRow c={t} size={36} creatorLabel={creatorLabel} dateFmt={dateFmt} />
            {t.replies.length > 0 && (
              <div className="mt-3 ml-12 space-y-3 border-l-2 border-gray-200 dark:border-gray-800 pl-4">
                {t.replies.map((r) => (
                  <CommentRow key={r.id} c={r} size={26} creatorLabel={creatorLabel} dateFmt={dateFmt} />
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
      )}

      <p className="mt-3 text-[11px] leading-snug text-gray-400 dark:text-gray-500">
        {isEs ? 'Comentarios públicos obtenidos de YouTube · ' : 'Public comments retrieved from YouTube · '}
        <a
          href="https://www.youtube.com/t/terms"
          target="_blank"
          rel="noopener noreferrer"
          className="underline hover:text-gray-600 dark:hover:text-gray-300"
        >
          {isEs ? 'Términos de YouTube' : 'YouTube Terms'}
        </a>
        {' · '}
        <a
          href={`/${locale}/privacy#youtube-comments`}
          className="underline hover:text-gray-600 dark:hover:text-gray-300"
        >
          {isEs ? 'Privacidad' : 'Privacy'}
        </a>
      </p>
    </section>
  );
}
