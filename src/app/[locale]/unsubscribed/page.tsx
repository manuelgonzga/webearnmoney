import { Footer } from '@/components/Footer';
import { getLocale } from 'next-intl/server';
import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

export default async function UnsubscribedPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string }>;
}) {
  const { status } = await searchParams;
  const isEs = (await getLocale()) === 'es';
  const ok = status === 'ok';

  const title = ok
    ? isEs ? 'Te has dado de baja' : 'You have been unsubscribed'
    : isEs ? 'Enlace no válido' : 'Invalid link';
  const text = ok
    ? isEs
      ? 'No recibirás más correos. Si ha sido un error, puedes volver a suscribirte desde el pie de página.'
      : 'You will not receive more emails. If this was a mistake, you can subscribe again from the footer.'
    : isEs
      ? 'No hemos podido procesar este enlace. Escríbeme desde la página de contacto y te doy de baja a mano.'
      : "We couldn't process this link. Write to me from the contact page and I'll remove you by hand.";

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
