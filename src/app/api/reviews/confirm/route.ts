import { NextResponse } from 'next/server';
import { EMAIL_FROM, getResend } from '@/lib/resend';
import { getSupabaseAdmin, supabaseConfigured } from '@/lib/supabaseAdmin';
import { getAppBySlug } from '@/data/methods';
import { buildReviewOwnerEmail } from '@/lib/reviewEmails';
import { verifyReviewToken } from '@/lib/reviews';

const REPLY_TO = process.env.CONTACT_TO_EMAIL ?? 'contactomglezg@gmail.com';

// Enlace del correo: confirma que el correo es real. La opinión NO se publica todavía:
// pasa a "confirmed" y espera la aprobación manual.
export async function GET(req: Request) {
  const url = new URL(req.url);
  const back = (path: string, status: 'confirmed' | 'invalid') =>
    NextResponse.redirect(new URL(`${path}?review=${status}`, url.origin));

  const id = verifyReviewToken(url.searchParams.get('token') ?? '');
  if (!id || !supabaseConfigured()) return back('/es', 'invalid');

  try {
    const supabase = getSupabaseAdmin();
    const { data: review, error } = await supabase
      .from('reviews')
      .select('id, app_slug, locale, rating, name, comment, used_since, status')
      .eq('id', id)
      .maybeSingle();
    if (error) throw error;
    if (!review) return back('/es', 'invalid');

    const page = `/${review.locale}/opiniones/${review.app_slug}`;

    // Idempotente: si ya estaba confirmada (o publicada), no se repite nada.
    if (review.status !== 'pending') return back(page, 'confirmed');

    const { error: updateError } = await supabase
      .from('reviews')
      .update({ status: 'confirmed', confirmed_at: new Date().toISOString() })
      .eq('id', id)
      .eq('status', 'pending');
    if (updateError) throw updateError;

    // Aviso al dueño para que la apruebe. Si falla, la confirmación sigue siendo válida.
    const projectRef = new URL(process.env.SUPABASE_URL!).hostname.split('.')[0];
    const mail = buildReviewOwnerEmail({
      appName: getAppBySlug(review.app_slug)?.app.name ?? review.app_slug,
      rating: review.rating,
      name: review.name,
      comment: review.comment,
      usedSince: review.used_since,
      dashboardUrl: `https://supabase.com/dashboard/project/${projectRef}/editor`,
    });
    await getResend()
      .emails.send({ from: EMAIL_FROM, to: REPLY_TO, subject: mail.subject, html: mail.html, text: mail.text })
      .catch((err) => console.error('owner notification failed', err));

    return back(page, 'confirmed');
  } catch (err) {
    console.error('review confirm failed', err);
    return back('/es', 'invalid');
  }
}
