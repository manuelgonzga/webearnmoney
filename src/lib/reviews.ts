import { createHmac, randomUUID, timingSafeEqual } from 'node:crypto';
import { getSupabaseAdmin, supabaseConfigured } from '@/lib/supabaseAdmin';

export type ReviewLocale = 'es' | 'en';

export interface PublicReview {
  id: string;
  rating: number;
  name: string;
  /** Opcional: hay opiniones que son solo estrellas. */
  comment: string | null;
  used_since: string | null;
  /** Clave del avatar elegido (ver reviewAvatars.ts) o null. */
  avatar: string | null;
  locale: ReviewLocale;
  created_at: string;
  /** Traducción automática al inglés (solo en la versión en inglés de la web). */
  commentTranslated?: string | null;
}

export const REVIEW_LIMITS = {
  nameMin: 2,
  nameMax: 60,
  commentMin: 10,
  commentMax: 2000,
  usedSinceMax: 40,
  emailMax: 200,
} as const;

// ── Hashes: nunca guardamos el email ni la IP, solo su HMAC con la clave secreta ──

function secret(): string {
  const s = process.env.REVIEWS_SECRET;
  if (!s) throw new Error('REVIEWS_SECRET is not set');
  return s;
}

function hmac(purpose: string, value: string): string {
  return createHmac('sha256', secret()).update(`${purpose}|${value}`).digest('hex');
}

/**
 * Misma persona → mismo texto: minúsculas y, en Gmail, sin puntos ni `+alias`
 * (a.b+x@gmail.com y ab@gmail.com son el mismo buzón).
 */
export function normalizeEmail(raw: string): string {
  const email = raw.trim().toLowerCase();
  const [local, domain] = email.split('@');
  if (!local || !domain) return email;
  if (domain === 'gmail.com' || domain === 'googlemail.com') {
    return `${local.split('+')[0].replace(/\./g, '')}@gmail.com`;
  }
  return `${local.split('+')[0]}@${domain}`;
}

export const hashEmail = (email: string) => hmac('email', normalizeEmail(email));
export const hashIp = (ip: string) => hmac('ip', ip);

/**
 * Correos del dueño (variable de entorno `REVIEWS_BYPASS_EMAILS`, separados por comas) que no
 * tienen límites de opiniones: ni por conexión ni uno por app. Van en una variable de entorno y no
 * en el código para no publicar el correo en el repositorio.
 */
export function isBypassEmail(email: string): boolean {
  const list = (process.env.REVIEWS_BYPASS_EMAILS ?? '')
    .split(',')
    .map((e) => normalizeEmail(e))
    .filter(Boolean);
  return list.includes(normalizeEmail(email));
}

/** Huella de correo distinta en cada envío: así un correo con bypass puede opinar sin límite por app. */
export const hashEmailUnique = (email: string) => hmac('email', `${normalizeEmail(email)}|${randomUUID()}`);

// ── Dominios de correo desechable (lista corta de los más usados; se amplía a mano) ──

const DISPOSABLE_DOMAINS = new Set([
  'mailinator.com', 'guerrillamail.com', 'guerrillamail.net', 'guerrillamail.org', 'sharklasers.com',
  'grr.la', '10minutemail.com', '10minutemail.net', 'tempmail.com', 'temp-mail.org', 'temp-mail.io',
  'throwawaymail.com', 'yopmail.com', 'yopmail.net', 'yopmail.fr', 'trashmail.com', 'trashmail.net',
  'getnada.com', 'nada.email', 'maildrop.cc', 'dispostable.com', 'fakeinbox.com', 'mailnesia.com',
  'mintemail.com', 'mohmal.com', 'moakt.com', 'emailondeck.com', 'tempail.com', 'tempinbox.com',
  'spamgourmet.com', 'mytemp.email', 'burnermail.io', 'inboxkitten.com', 'tmpmail.org', 'tmpmail.net',
  'mailcatch.com', 'mail.tm', 'discard.email', 'discardmail.com', 'spambox.us', 'throwam.com',
  'harakirimail.com', 'tempr.email', 'emltmp.com', 'fexbox.org', 'fexpost.com', 'dropmail.me',
]);

export function isDisposableEmail(email: string): boolean {
  const domain = email.split('@')[1]?.toLowerCase() ?? '';
  return DISPOSABLE_DOMAINS.has(domain);
}

// ── Validación del contenido ──

export interface ReviewInput {
  appSlug: string;
  locale: ReviewLocale;
  rating: number;
  name: string;
  comment: string;
  usedSince: string | null;
  email: string;
}

// Solo enlaces explícitos: un patrón de "dominio.com" daría falsos positivos con frases
// mal puntuadas ("no paga.Es una pena").
const URL_RE = /(https?:\/\/|www\.)/i;

/** Valida solo el contenido (estrellas, nombre, comentario). Se reutiliza al editar. */
export function validateContent(
  i: Pick<ReviewInput, 'rating' | 'name' | 'comment' | 'usedSince'>,
): string | null {
  const L = REVIEW_LIMITS;
  if (!Number.isInteger(i.rating) || i.rating < 1 || i.rating > 5) return 'rating';
  if (i.name.length < L.nameMin || i.name.length > L.nameMax) return 'name';
  // El comentario es opcional; si se escribe, tiene que tener una longitud razonable.
  if (i.comment !== '' && (i.comment.length < L.commentMin || i.comment.length > L.commentMax)) return 'comment';
  if (i.usedSince && i.usedSince.length > L.usedSinceMax) return 'usedSince';
  // Los enlaces en comentarios son casi siempre spam.
  if (URL_RE.test(i.comment) || URL_RE.test(i.name)) return 'links';
  return null;
}

/** Devuelve el error de validación (clave corta) o null si todo está bien. */
export function validateReview(i: ReviewInput): string | null {
  const L = REVIEW_LIMITS;
  const content = validateContent(i);
  if (content === 'rating' || content === 'name' || content === 'comment' || content === 'usedSince') return content;
  if (i.email.length > L.emailMax || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(i.email)) return 'email';
  if (isDisposableEmail(i.email)) return 'email_disposable';
  return content; // 'links' o null
}

// ── Tokens de los enlaces del correo: id de la opinión + caducidad, firmados ──

const CONFIRM_TTL_MS = 48 * 60 * 60 * 1000;
const EDIT_TTL_MS = 90 * 24 * 60 * 60 * 1000;

function makeToken(purpose: string, reviewId: string, ttlMs: number): string {
  const payload = Buffer.from(`${reviewId}|${Date.now() + ttlMs}`).toString('base64url');
  return `${payload}.${hmac(purpose, payload)}`;
}

function readToken(purpose: string, token: string): string | null {
  const [payload, sig] = token.split('.');
  if (!payload || !sig) return null;
  const expected = Buffer.from(hmac(purpose, payload));
  const given = Buffer.from(sig);
  if (expected.length !== given.length || !timingSafeEqual(expected, given)) return null;
  const [id, exp] = Buffer.from(payload, 'base64url').toString().split('|');
  if (!id || Number(exp) < Date.now()) return null;
  return id;
}

/** Enlace de confirmación del correo (caduca a las 48 h). */
export const createReviewToken = (reviewId: string) => makeToken('review-token', reviewId, CONFIRM_TTL_MS);
export const verifyReviewToken = (token: string) => readToken('review-token', token);

/** Enlace personal para editar o borrar la opinión (caduca a los 90 días). Propósito distinto: un
 *  token de confirmación no sirve para editar, ni al revés. */
export const createEditToken = (reviewId: string) => makeToken('review-edit', reviewId, EDIT_TTL_MS);
export const verifyEditToken = (token: string) => readToken('review-edit', token);

// ── Lectura de opiniones publicadas (solo servidor) ──

export interface ReviewSummary {
  count: number;
  average: number;
}

export async function getApprovedReviews(appSlug: string): Promise<PublicReview[]> {
  if (!supabaseConfigured()) return [];
  try {
    const { data, error } = await getSupabaseAdmin()
      .from('reviews')
      .select('id, rating, name, comment, used_since, avatar, locale, created_at')
      .eq('app_slug', appSlug)
      .eq('status', 'approved')
      .order('created_at', { ascending: false })
      .limit(100);
    if (error) throw error;
    return (data ?? []) as PublicReview[];
  } catch (err) {
    console.error('getApprovedReviews failed', err);
    return [];
  }
}

export function summarize(reviews: PublicReview[]): ReviewSummary {
  if (reviews.length === 0) return { count: 0, average: 0 };
  const sum = reviews.reduce((acc, r) => acc + r.rating, 0);
  return { count: reviews.length, average: Math.round((sum / reviews.length) * 10) / 10 };
}

// ── Datos para la página índice de opiniones (/opiniones) ──

export interface IndexReview {
  id: string;
  app_slug: string;
  rating: number;
  name: string;
  comment: string | null;
  avatar: string | null;
  locale: ReviewLocale;
  created_at: string;
}

/**
 * Resumen por app (de TODAS las opiniones aprobadas, para que la media sea exacta) y las
 * opiniones más recientes con texto, para el buscador de la página índice.
 */
export async function getReviewIndexData(): Promise<{
  summaries: Record<string, ReviewSummary>;
  recent: IndexReview[];
  /** Últimas personas que han opinado (con o sin comentario), para mostrar la comunidad. */
  people: { name: string; avatar: string | null }[];
}> {
  if (!supabaseConfigured()) return { summaries: {}, recent: [], people: [] };
  try {
    const supabase = getSupabaseAdmin();
    const [ratings, recent, people] = await Promise.all([
      supabase.from('reviews').select('app_slug, rating').eq('status', 'approved').limit(10000),
      supabase
        .from('reviews')
        .select('id, app_slug, rating, name, comment, avatar, locale, created_at')
        .eq('status', 'approved')
        .not('comment', 'is', null)
        .order('created_at', { ascending: false })
        .limit(300),
      supabase
        .from('reviews')
        .select('name, avatar')
        .eq('status', 'approved')
        .order('created_at', { ascending: false })
        .limit(12),
    ]);
    if (ratings.error) throw ratings.error;
    if (recent.error) throw recent.error;
    if (people.error) throw people.error;

    const acc: Record<string, { sum: number; count: number }> = {};
    for (const r of ratings.data ?? []) {
      const slot = (acc[r.app_slug] ??= { sum: 0, count: 0 });
      slot.sum += r.rating;
      slot.count += 1;
    }
    const summaries: Record<string, ReviewSummary> = {};
    for (const [slug, { sum, count }] of Object.entries(acc)) {
      summaries[slug] = { count, average: Math.round((sum / count) * 10) / 10 };
    }
    return {
      summaries,
      recent: (recent.data ?? []) as IndexReview[],
      people: (people.data ?? []) as { name: string; avatar: string | null }[],
    };
  } catch (err) {
    console.error('getReviewIndexData failed', err);
    return { summaries: {}, recent: [], people: [] };
  }
}
