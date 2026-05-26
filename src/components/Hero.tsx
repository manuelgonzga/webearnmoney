import { getTranslations } from 'next-intl/server';

function CheckIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="text-emerald-500 shrink-0"
    >
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}

export async function Hero() {
  const t = await getTranslations('hero');

  return (
    <section className="flex flex-col items-center justify-center min-h-[85vh] text-center px-4 py-20">
      <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-gray-100 max-w-3xl leading-tight">
        {t('headline')}
      </h1>
      <p className="mt-6 text-lg md:text-xl text-gray-600 dark:text-gray-400 max-w-2xl">
        {t('subheadline')}
      </p>
      <div className="mt-10 flex flex-col sm:flex-row justify-center gap-4 sm:gap-8">
        <div className="flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300">
          <CheckIcon />
          <span>{t('badge1')}</span>
        </div>
        <div className="flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300">
          <CheckIcon />
          <span>{t('badge2')}</span>
        </div>
        <div className="flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300">
          <CheckIcon />
          <span>{t('badge3')}</span>
        </div>
      </div>
      <a
        href="#methods"
        className="mt-12 inline-block px-8 py-3 rounded-lg bg-emerald-500 hover:bg-emerald-600 text-white font-semibold transition-colors"
      >
        {t('cta')}
      </a>
    </section>
  );
}
