import { getTranslations } from 'next-intl/server';
import { getLocale } from 'next-intl/server';
import { SubscribeForm } from '@/components/SubscribeForm';

export async function Footer() {
  const t = await getTranslations('footer');
  const locale = await getLocale();

  return (
    <footer className="border-t border-gray-200 dark:border-gray-800 py-10 mt-8">
      <div className="max-w-5xl mx-auto px-4 flex flex-col items-center gap-3 text-center">
        <SubscribeForm locale={locale === 'es' ? 'es' : 'en'} />

        {/* Main footer text */}
        <p className="text-sm text-gray-500 dark:text-gray-500">
          {t('text')}
        </p>

        {/* Disclaimer */}
        <p className="text-xs text-gray-400 dark:text-gray-600 max-w-lg">
          {t('disclaimer')}
        </p>
        
        {/* Affiliate */}
        <p className="text-[10px] text-gray-400/80 dark:text-gray-600/80 max-w-2xl">
          {t('affiliate')}
        </p>

        {/* Privacy + About + Contact */}
        <div className="flex items-center gap-4">
          <a
            href={`/${locale}/privacy`}
            className="text-xs text-gray-400 dark:text-gray-600 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
          >
            {locale === 'es' ? 'Política de Privacidad' : 'Privacy Policy'}
          </a>
          <span className="text-gray-300 dark:text-gray-700">·</span>
          <a
            href={`/${locale}/about`}
            className="text-xs text-gray-400 dark:text-gray-600 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
          >
            {locale === 'es' ? 'Sobre esta web' : 'About'}
          </a>
          <span className="text-gray-300 dark:text-gray-700">·</span>
          <a
            href={`/${locale}/blog`}
            className="text-xs text-gray-400 dark:text-gray-600 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
          >
            Blog
          </a>
          <span className="text-gray-300 dark:text-gray-700">·</span>
          <a
            href={`/${locale}/contact`}
            className="text-xs text-gray-400 dark:text-gray-600 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
          >
            {locale === 'es' ? 'Contacto' : 'Contact'}
          </a>
        </div>
      </div>
    </footer>
  );
}
