import Link from 'next/link';
import { getLocale, getTranslations } from 'next-intl/server';
import { ThemeToggle } from './ThemeToggle';

export async function Navbar() {
  const locale = await getLocale();
  const t = await getTranslations('nav');
  const otherLocale = locale === 'es' ? 'en' : 'es';

  return (
    <nav className="sticky top-0 z-50 border-b border-gray-200 dark:border-gray-800 bg-white/90 dark:bg-gray-950/90 backdrop-blur-sm">
      <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link
          href={`/${locale}`}
          className="font-bold text-xl text-gray-900 dark:text-gray-100 tracking-tight"
        >
          {t('title')}
        </Link>
        <div className="flex items-center gap-2">
          <Link
            href={`/${otherLocale}`}
            className="text-sm font-medium px-3 py-1.5 rounded-md text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
          >
            {t('switchLang')}
          </Link>
          <ThemeToggle />
        </div>
      </div>
    </nav>
  );
}
