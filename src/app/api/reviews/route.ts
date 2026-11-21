import { NextResponse } from 'next/server';
import { EMAIL_FROM, getResend } from '@/lib/resend';
import { clientIp, rateLimited } from '@/lib/rateLimit';
import { getSupabaseAdmin, supabaseConfigured } from '@/lib/supabaseAdmin';
import { getAppBySlug } from '@/data/methods';
import { buildReviewConfirmEmail } from '@/lib/reviewEmails';
import { isAvatarKey } from '@/lib/reviewAvatars';
import {
  createEditToken,
  createReviewToken,
  hashEmail,
  hashEmailUnique,
  hashIp,
  isBypassEmail,
  validateReview,
  type ReviewInput,
} from '@/lib/reviews';

const MIN_FILL_MS = 3000; // escribir una opinión real lleva más que esto
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 6;
const MAX_PER_IP_PER_DAY = 6; // límite persistente (el de memoria se reinicia en serverless)
const RESEND_AFTER_MS = 10 * 60 * 1000;

const REPLY_TO = process.env.CONTACT_TO_EMAIL ?? 'contactomglezg@gmail.com';
const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://extraearnings.co';

const str = (v: unknown) => (typeof v === 'string' ? v.trim() : '');

export async function POST(req: Request) {
  if (!supabaseConfigured() || !process.env.REVIEWS_SECRET) {
    return NextResponse.json({ error: 'unavailable' }, { status: 503 });
  }

  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: 'invalid' }, { status: 400 });
  }

  // Trampa y tiempo mínimo: a los bots les respondemos "ok" sin hacer nada.
  // En desarrollo se avisa en la terminal cuando se descarta una opinión en silencio, para
  // poder diagnosticar "dice que se envió pero no llega".
  const dev = process.env.NODE_ENV !== 'production';
  if (str(body.hp) !== '') {
    if (dev) console.warn('[reviews] descartada: el campo trampa llegó relleno (¿autorrelleno del navegador?)');
    return NextResponse.json({ ok: true });
  }
  const elapsed = Date.now() - Number(body.startedAt);
  if (!Number.isFinite(elapsed) || elapsed < MIN_FILL_MS) {
    if (dev) console.warn(`[reviews] descartada: enviada demasiado rápido (${elapsed} ms, mínimo ${MIN_FILL_MS})`);
    return NextResponse.json({ ok: true });
  }

  const found = getAppBySlug(str(body.appSlug));
  if (!found) return NextResponse.json({ error: 'invalid' }, { status: 400 });

  const input: ReviewInput = {
    appSlug: found.app.slug,
    locale: body.locale === 'en' ? 'en' : 'es',
    rating: Number(body.rating),
    name: str(body.name).replace(/\s+/g, ' '),
    comment: str(body.comment),
    usedSince: str(body.usedSince) || null,
    email: str(body.email).toLowerCase(),
  };
  const avatar = isAvatarKey(body.avatar) ? body.avatar : null;
  // Casilla de compromiso (opinión justa y honesta): obligatoria.
  if (body.commitment !== true) return NextResponse.json({ error: 'commitment' }, { status: 400 });
  const invalid = validateReview(input);
  if (invalid) return NextResponse.json({ error: invalid }, { status: 400 });

  const ip = clientIp(req);
  // Correos del dueño: sin límites (por conexión ni una opinión por app). Siguen necesitando confirmar.
  const bypass = isBypassEmail(input.email);
  if (!bypass && rateLimited(`review:${ip}`, MAX_PER_WINDOW, WINDOW_MS)) {
    return NextResponse.json({ error: 'rate_limited' }, { status: 429 });
  }

  const supabase = getSupabaseAdmin();
  // Con bypass, la IP no se guarda (así no cuenta para el límite de otras personas de la misma red)
  // y la huella del correo cambia en cada envío (así no choca con la regla de una opinión por app).
  const ipHash = bypass ? null : hashIp(ip);
  const emailHash = bypass ? hashEmailUnique(input.email) : hashEmail(input.email);

  try {
    // Límite diario por IP (con el HMAC de la IP, nunca la IP en claro).
    const since = new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString();
    if (ipHash) {
      const { count, error: countError } = await supabase
        .from('reviews')
        .select('id', { count: 'exact', head: true })
        .eq('ip_hash', ipHash)
        .gte('created_at', since);
      if (countError) throw countError;
      if ((count ?? 0) >= MAX_PER_IP_PER_DAY) {
        return NextResponse.json({ error: 'rate_limited' }, { status: 429 });
      }
    }

    // Con bypass no se busca una opinión previa: cada envío es una opinión nueva.
    let existing: { id: string; status: string; created_at: string } | null = null;
    if (!bypass) {
      const { data, error: existingError } = await supabase
        .from('reviews')
        .select('id, status, created_at')
        .eq('app_slug', input.appSlug)
        .eq('email_hash', emailHash)
        .maybeSingle();
      if (existingError) throw existingError;
      existing = data;
    }

    let reviewId: string;
    if (existing) {
      // Ese correo ya opinó sobre esta app. Si aún no confirmó y pasó un rato, se actualiza
      // y se reenvía el enlace (típico: no le llegó el correo). Si no, "ok" sin hacer nada,
      // para no revelar si un correo ya había opinado.
      const stale = Date.now() - new Date(existing.created_at).getTime() > RESEND_AFTER_MS;
      if (existing.status !== 'pending' || !stale) return NextResponse.json({ ok: true });
      const { error } = await supabase
        .from('reviews')
        .update({
          rating: input.rating,
          name: input.name,
          comment: input.comment || null,
          used_since: input.usedSince,
          avatar,
          locale: input.locale,
          ip_hash: ipHash,
          created_at: new Date().toISOString(),
        })
        .eq('id', existing.id);
      if (error) throw error;
      reviewId = existing.id;
    } else {
      const { data, error } = await supabase
        .from('reviews')
        .insert({
          app_slug: input.appSlug,
          locale: input.locale,
          rating: input.rating,
          name: input.name,
          comment: input.comment || null,
          used_since: input.usedSince,
          avatar,
          email_hash: emailHash,
          ip_hash: ipHash,
        })
        .select('id')
        .single();
      if (error) throw error;
      reviewId = data.id;
    }

    // En desarrollo el enlace apunta al servidor local para poder probarlo.
    const origin = process.env.NODE_ENV === 'production' ? SITE_URL : new URL(req.url).origin;
    const link = `${origin}/api/reviews/confirm?token=${encodeURIComponent(createReviewToken(reviewId))}`;
    const editLink = `${origin}/${input.locale}/opiniones/editar?token=${encodeURIComponent(createEditToken(reviewId))}`;
    const mail = buildReviewConfirmEmail(link, input.locale, found.app.name, editLink, {
      rating: input.rating,
      name: input.name,
      comment: input.comment || null,
      usedSince: input.usedSince,
    });

    const { error: sendError } = await getResend().emails.send({
      from: EMAIL_FROM,
      to: input.email,
      replyTo: REPLY_TO,
      subject: mail.subject,
      html: mail.html,
      text: mail.text,
    });
    if (sendError) throw new Error(sendError.message);
  } catch (err) {
    console.error('review submit failed', err);
    return NextResponse.json({ error: 'send_failed' }, { status: 500 });
  }

  return NextResponse.json({ ok: true });
}
