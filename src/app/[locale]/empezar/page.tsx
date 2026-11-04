import { Footer } from '@/components/Footer';
import { getLocale } from 'next-intl/server';
import type { Metadata } from 'next';
import { canarina } from '@/lib/fonts';
import { HighlightedText } from '@/components/HighlightedText';
import { GuideSteps } from '@/components/GuideSteps';
import { socialMeta } from '@/lib/seo';

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://extraearnings.co';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const isEs = locale === 'es';
  const title = isEs
    ? 'Cómo empezar a ganar dinero online sin agobiarte · ExtraEarnings'
    : 'How to start earning money online without burning out · ExtraEarnings';
  const description = isEs
    ? 'Guía práctica y honesta en 8 pasos para empezar a ganar un extra cada mes sin agobiarte: qué añadir a tu rutina diaria, sin cambiar nada.'
    : 'A practical and honest 8-step guide to start earning an extra every month without burning out: what to add to your daily routine, without changing anything.';
  return {
    title,
    description,
    ...socialMeta({ title, description, url: `${SITE_URL}/${locale}/empezar`, locale }),
    robots: { index: true, follow: true },
    alternates: {
      canonical: `${SITE_URL}/${locale}/empezar`,
      languages: { 'x-default': `${SITE_URL}/en/empezar`, es: `${SITE_URL}/es/empezar`, en: `${SITE_URL}/en/empezar` },
    },
  };
}

const hero = {
  es: {
    back: 'Volver al inicio',
    kicker: 'Guía de inicio',
    title: 'Cómo empezar sin agobiarte',
    keyword: 'empezar',
    lead: 'Una guía en 8 pasos para empezar a conseguirte un extra cada mes, sin cambiar tu rutina y sin agobiarte.',
    body: [
      <>
        La mayoría de la gente que empieza instala diez apps el primer día y a la semana no usa ninguna. Aquí hacemos lo contrario: vamos por orden, de lo que <strong className="font-semibold text-gray-900 dark:text-gray-100">no te pide nada</strong> a lo que <strong className="font-semibold text-gray-900 dark:text-gray-100">más rinde</strong>, y tú decides hasta dónde llegar.
      </>,
      <>
        Cada paso te cuenta qué es, cómo funciona, cuánto se puede ganar y cuál te recomiendo.
      </>,
      <>
        Mi consejo es que <strong className="font-semibold text-emerald-600 dark:text-emerald-400">dejes entre 1 y 2 días entre un paso y el siguiente</strong> y los vayas haciendo sin agobios. Así te da tiempo a montar cada cosa, probarla y ver si encaja contigo antes de pasar a lo siguiente. Y recuerda: no hace falta hacerlo todo, solo lo que encaje contigo.
      </>,
    ],
  },
  en: {
    back: 'Back to home',
    kicker: 'Getting started',
    title: 'How to start without burning out',
    keyword: 'start',
    lead: 'An 8-step guide to start earning yourself an extra every month, without changing your routine and without burning out.',
    body: [
      <>
        Most people who start install ten apps on day one and a week later use none of them. Here we do the opposite: we go in order, from what <strong className="font-semibold text-gray-900 dark:text-gray-100">asks nothing of you</strong> to what <strong className="font-semibold text-gray-900 dark:text-gray-100">pays the most</strong>, and you decide how far to go.
      </>,
      <>
        Each step tells you what it is, how it works, how much you can earn and which one I recommend.
      </>,
      <>
        My advice is to <strong className="font-semibold text-emerald-600 dark:text-emerald-400">leave 1 to 2 days between one step and the next</strong> and take them without stress. That gives you time to set up each thing, try it, and see whether it fits you before moving on. And remember: you don&apos;t have to do everything, only what fits you.
      </>,
    ],
  },
} as const;

export default async function StartGuidePage() {
  const locale = (await getLocale()) === 'es' ? 'es' : 'en';
  const t = hero[locale];

  return (
    <>
      <div className="max-w-3xl mx-auto px-4 pt-8 pb-0">
        <a
          href={`/${locale}`}
          className="inline-flex items-center gap-2 text-sm font-medium text-gray-500 dark:text-gray-400 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="15 18 9 12 15 6" />
          </svg>
          {t.back}
        </a>
      </div>
      <main className="max-w-3xl mx-auto px-4 py-12 pb-20">
        <div className="mb-10">
          <p className="text-xs font-bold uppercase tracking-widest text-emerald-600 dark:text-emerald-400 mb-3">{t.kicker}</p>
          <h1 className={`${canarina.className} text-3xl md:text-4xl text-gray-900 dark:text-gray-100 leading-tight mb-4`}>
            <HighlightedText text={t.title} keywords={[t.keyword]} />
          </h1>
          <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed mb-4">{t.lead}</p>
          {t.body.map((p, i) => (
            <p key={i} className="text-base text-gray-600 dark:text-gray-400 leading-relaxed mb-3 last:mb-0">
              {p}
            </p>
          ))}
        </div>

        <GuideSteps locale={locale} />
      </main>
      <Footer />
    </>
  );
}
