import { getLocale, getTranslations } from 'next-intl/server';
import { canarina } from '@/lib/fonts';
import { QuizOpenButton } from './QuizOpenButton';

/**
 * Franja "Hola, soy Gami" bajo el hero: un titular grande con una línea que se extiende hasta
 * el borde y, debajo, los tres párrafos en columnas sin cajas ni separadores. El último (el aviso
 * de que no hay fórmula mágica) solo se distingue por un texto algo más claro.
 * Reutiliza los textos `hero.about*` que antes vivían en el reverso de la foto del hero.
 */
export async function AboutGami() {
  const t = await getTranslations('hero');
  const locale = await getLocale();
  const isEs = locale === 'es';

  const words = t('aboutTitle').split(' ');
  const name = words.pop();
  const greeting = words.join(' ');

  return (
    <section aria-label={t('aboutTitle')} className="px-4 pb-12 pt-14 sm:px-8 sm:pt-20">
      {/* El ancla va en el contenedor interior (no en la sección) para que el scroll aterrice
          en el titular y no en el relleno superior de la sección. */}
      <div id="sobre-gami" className="mx-auto max-w-7xl scroll-mt-24">
        <div className="flex items-center gap-6">
          <h2 className={`${canarina.className} shrink-0 text-4xl leading-none text-gray-100 md:text-6xl`}>
            {greeting} <span className="text-emerald-400">{name}</span>
          </h2>
          <span aria-hidden className="h-px flex-1 bg-gray-800" />
        </div>

        <div className="mt-7 grid grid-cols-1 gap-5 text-sm leading-relaxed text-gray-400 md:grid-cols-3 md:gap-10">
          <p>{t('aboutP1')}</p>
          <p>{t('aboutP2')}</p>
          <p className="text-gray-200">{t('aboutP3')}</p>
        </div>

        <div className="mt-8 flex items-center gap-6">
          <span aria-hidden className="hidden h-px flex-1 bg-gray-800 md:block" />
          <div className="flex flex-wrap justify-center gap-3">
          <a
            href={`/${locale}/about`}
            className="inline-flex items-center gap-2 border border-gray-700 bg-gray-900 px-6 py-3 font-semibold text-emerald-300 transition-colors duration-200 hover:border-emerald-500"
          >
            {isEs ? 'Mira más sobre mí' : 'Learn more about me'}
          </a>
          <a
            href={`/${locale}/contact`}
            className="inline-flex items-center gap-2 border border-gray-700 bg-gray-900 px-6 py-3 font-semibold text-emerald-300 transition-colors duration-200 hover:border-emerald-500"
          >
            {isEs ? 'Pregúntame lo que sea' : 'Ask me anything'}
          </a>
          <QuizOpenButton className="inline-flex items-center gap-2 border border-gray-700 bg-gray-900 px-6 py-3 font-semibold text-emerald-300 transition-colors duration-200 hover:border-emerald-500">
            {isEs ? 'Descubre tu app ideal' : 'Discover your ideal app'}
          </QuizOpenButton>
          </div>
          <span aria-hidden className="hidden h-px flex-1 bg-gray-800 md:block" />
        </div>
      </div>
    </section>
  );
}
