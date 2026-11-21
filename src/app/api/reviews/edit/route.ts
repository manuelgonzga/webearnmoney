import { NextResponse } from 'next/server';
import { EMAIL_FROM, getResend } from '@/lib/resend';
import { clientIp, rateLimited } from '@/lib/rateLimit';
import { getSupabaseAdmin, supabaseConfigured } from '@/lib/supabaseAdmin';
import { getAppBySlug } from '@/data/methods';
import { buildReviewOwnerEmail } from '@/lib/reviewEmails';
import { isAvatarKey } from '@/lib/reviewAvatars';
import { validateContent, verifyEditToken } from '@/lib/reviews';

const REPLY_TO = process.env.CONTACT_TO_EMAIL ?? 'contactomglezg@gmail.com';

const str = (v: unknown) => (typeof v === 'string' ? v.trim() : '');

// Editar o borrar una opinión desde el enlace personal del correo. No hace falta cuenta: el
// token firmado es la prueba de que quien llega es quien la escribió.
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

  if (rateLimited(`review-edit:${clientIp(req)}`, 20, 10 * 60 * 1000)) {
    return NextResponse.json({ error: 'rate_limited' }, { status: 429 });
  }

  const id = verifyEditToken(str(body.token));
  if (!id) return NextResponse.json({ error: 'token' }, { status: 401 });

  const supabase = getSupabaseAdmin();
  try {
    const { data: review, error } = await supabase
      .from('reviews')
      .select('id, app_slug, status')
      .eq('id', id)
      .maybeSingle();
    if (error) throw error;
    if (!review) return NextResponse.json({ error: 'not_found' }, { status: 404 });

    if (body.action === 'delete') {
      const { error: delError } = await supabase.from('reviews').delete().eq('id', id);
      if (delError) throw delError;
      return NextResponse.json({ ok: true, deleted: true });
    }

    const content = {
      rating: Number(body.rating),
      name: str(body.name).replace(/\s+/g, ' '),
      comment: str(body.comment),
      usedSince: str(body.usedSince) || null,
    };
    const avatar = isAvatarKey(body.avatar) ? body.avatar : null;
    const invalid = validateContent(content);
    if (invalid) return NextResponse.json({ error: invalid }, { status: 400 });

    // Una opinión ya publicada o confirmada vuelve a revisión al cambiarla: así nadie puede
    // publicar texto nuevo sin que lo vea el dueño. Las pendientes siguen pendientes y las
    // rechazadas siguen rechazadas.
    const wasLive = review.status === 'approved' || review.status === 'confirmed';
    const { error: updateError } = await supabase
      .from('reviews')
      .update({
        rating: content.rating,
        name: content.name,
        comment: content.comment || null,
        used_since: content.usedSince,
        avatar,
        ...(wasLive && { status: 'confirmed', approved_at: null }),
      })
      .eq('id', id);
    if (updateError) throw updateError;

    if (wasLive) {
      const projectRef = new URL(process.env.SUPABASE_URL!).hostname.split('.')[0];
      const mail = buildReviewOwnerEmail({
        appName: getAppBySlug(review.app_slug)?.app.name ?? review.app_slug,
        rating: content.rating,
        name: content.name,
        comment: content.comment || null,
        usedSince: content.usedSince,
        dashboardUrl: `https://supabase.com/dashboard/project/${projectRef}/editor`,
        edited: true,
      });
      await getResend()
        .emails.send({ from: EMAIL_FROM, to: REPLY_TO, subject: mail.subject, html: mail.html, text: mail.text })
        .catch((err) => console.error('owner notification failed', err));
    }

    return NextResponse.json({ ok: true, backToReview: wasLive });
  } catch (err) {
    console.error('review edit failed', err);
    return NextResponse.json({ error: 'failed' }, { status: 500 });
  }
}
