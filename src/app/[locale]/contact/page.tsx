import { Footer } from '@/components/Footer';
import { ContactForm } from '@/components/ContactForm';
import { getLocale } from 'next-intl/server';
import type { Metadata } from 'next';
import { socialMeta } from '@/lib/seo';

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://extraearnings.co';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const isEs = locale === 'es';
  const title = isEs ? 'Contacto · ExtraEarnings' : 'Contact · ExtraEarnings';
  const description = isEs
    ? 'Escríbeme para hacer una pregunta, sugerir una plataforma o avisarme de un error en ExtraEarnings.co.'
    : 'Write to me to ask a question, suggest a platform, or report an error on ExtraEarnings.co.';
  return {
    title,
    description,
    ...socialMeta({ title, description, url: `${SITE_URL}/${locale}/contact`, locale }),
    alternates: {
      canonical: `${SITE_URL}/${locale}/contact`,
      languages: {
        'x-default': `${SITE_URL}/en/contact`,
        es: `${SITE_URL}/es/contact`,
        en: `${SITE_URL}/en/contact`,
      },
    },
    robots: { index: true, follow: true },
  };
}

export default async function ContactPage() {
  const locale = (await getLocale()) === 'es' ? 'es' : 'en';
  const isEs = locale === 'es';

  return (
    <>
      <main className="max-w-xl mx-auto px-4 py-12">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-3">
          {isEs ? 'Contacto' : 'Contact'}
        </h1>
        <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-8">
          {isEs
            ? 'Si tienes alguna pregunta, quieres sugerir una plataforma o has encontrado algún error, escríbeme.'
            : 'If you have a question, want to suggest a platform, or found an error, write to me.'}
        </p>
        <ContactForm locale={locale} />
      </main>
      <Footer />
    </>
  );
}
