import { Footer } from '@/components/Footer';
import { getLocale } from 'next-intl/server';
import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

export default async function SubscribedPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string }>;
}) {
  const { status } = await searchParams;
  const isEs = (await getLocale()) === 'es';
  const ok = status === 'ok';

  const title = ok
    ? isEs ? '¡Suscripción confirmada!' : 'Subscription confirmed!'
    : isEs ? 'Enlace no válido' : 'Invalid link';
  const text = ok
    ? isEs
      ? 'Ya estás en la lista. Te escribiré cuando haya plataformas y guías nuevas.'
      : "You're on the list. I'll write to you when there are new platforms and guides."
    : isEs
      ? 'Este enlace ha caducado o no es válido. Vuelve a suscribirte desde el pie de página.'
      : 'This link has expired or is not valid. Please subscribe again from the footer.';

  return (
    <>
      <main className="max-w-xl mx-auto px-4 py-16 text-center">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-3">{title}</h1>
        <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-8">{text}</p>
        <Link
          href={`/${isEs ? 'es' : 'en'}`}
          className="inline-flex rounded-lg bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700 transition-colors"
        >
          {isEs ? 'Volver al inicio' : 'Back to home'}
        </Link>
      </main>
      <Footer />
    </>
  );
}
