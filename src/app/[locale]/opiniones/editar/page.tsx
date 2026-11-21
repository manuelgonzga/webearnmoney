import type { Metadata } from 'next';
import { Footer } from '@/components/Footer';
import { EditReviewForm } from '@/components/EditReviewForm';
import { getAppBySlug } from '@/data/methods';
import { canarina } from '@/lib/fonts';
import { verifyEditToken } from '@/lib/reviews';
import { getSupabaseAdmin, supabaseConfigured } from '@/lib/supabaseAdmin';

// Página personal (se llega desde el enlace del correo): no se indexa.
export const metadata: Metadata = { robots: { index: false, follow: false } };

export default async function EditReviewPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ token?: string }>;
}) {
  const { locale: rawLocale } = await params;
  const { token = '' } = await searchParams;
  const locale = rawLocale === 'en' ? 'en' : 'es';
  const isEs = locale === 'es';

  let review: { app_slug: string; rating: number; name: string; comment: string | null; used_since: string | null; avatar: string | null } | null = null;
  const id = verifyEditToken(token);
  if (id && supabaseConfigured()) {
    const { data } = await getSupabaseAdmin()
      .from('reviews')
      .select('app_slug, rating, name, comment, used_since, avatar')
      .eq('id', id)
      .maybeSingle();
    review = data;
  }

  const appName = review ? (getAppBySlug(review.app_slug)?.app.name ?? review.app_slug) : '';

  return (
    <>
      <main className="mx-auto max-w-2xl px-4 pb-20 pt-10">
        <h1 className={`${canarina.className} mb-2 text-3xl text-gray-100 md:text-4xl`}>
          {isEs ? 'Editar mi opinión' : 'Edit my review'}
        </h1>

        {review ? (
          <>
            <p className="mb-6 text-sm text-gray-400">
              {isEs
                ? 'Si cambias algo de una opinión ya publicada, vuelve a revisión antes de mostrarse de nuevo.'
                : 'If you change a review that is already published, it goes back to moderation before showing again.'}
            </p>
            <EditReviewForm
              token={token}
              locale={locale}
              appName={appName}
              initial={{
                rating: review.rating,
                name: review.name,
                comment: review.comment ?? '',
                usedSince: review.used_since ?? '',
                avatar: review.avatar,
              }}
            />
          </>
        ) : (
          <p className="border border-amber-500/40 bg-amber-500/10 p-5 text-sm text-amber-300">
            {isEs
              ? 'Este enlace no es válido o ha caducado. Si quieres cambiar o borrar tu opinión, escríbeme desde la página de contacto.'
              : 'This link is not valid or has expired. If you want to change or delete your review, write to me from the contact page.'}
          </p>
        )}
      </main>

      <Footer />
    </>
  );
}
