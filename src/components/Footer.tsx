import { getTranslations } from 'next-intl/server';
import { getLocale } from 'next-intl/server';

function TrendingUpIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
      <polyline points="17 6 23 6 23 12" />
    </svg>
  );
}

export async function Footer() {
  const t = await getTranslations('footer');
  const locale = await getLocale();

  return (
    <footer className="border-t border-gray-200 dark:border-gray-800 py-10 mt-8">
      <div className="max-w-5xl mx-auto px-4 flex flex-col items-center gap-3 text-center">
        {/* Logo mark */}
        <span className="flex items-center justify-center w-9 h-9 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-500 text-white shadow-sm shadow-emerald-500/20">
          <TrendingUpIcon />
        </span>

        {/* Main footer text */}
        <p className="text-sm text-gray-500 dark:text-gray-500">
          {t('text')}
        </p>

        {/* Disclaimer */}
        <p className="text-xs text-gray-400 dark:text-gray-600 max-w-lg">
          {t('disclaimer')}
        </p>

        {/* Privacy + Contact */}
        <div className="flex items-center gap-4">
          <a
            href={`/${locale}/privacy`}
            className="text-xs text-gray-400 dark:text-gray-600 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
          >
            {locale === 'es' ? 'Política de Privacidad' : 'Privacy Policy'}
          </a>
          <span className="text-gray-300 dark:text-gray-700">·</span>
          <a
            href="mailto:contactomglezg@gmail.com"
            className="text-xs text-gray-400 dark:text-gray-600 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
          >
            {locale === 'es' ? 'Contacto' : 'Contact'}
          </a>
        </div>
      </div>
    </footer>
  );
}
