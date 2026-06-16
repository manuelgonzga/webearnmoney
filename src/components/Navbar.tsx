import Link from 'next/link';
import { getLocale, getTranslations } from 'next-intl/server';
import { ThemeToggle } from './ThemeToggle';
import { SectionsMenu } from './SectionsMenu';
import { QuizNavButton } from './QuizNavButton';
import { categories } from '@/data/methods';

function HomeIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="white"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M3 12L12 4l9 8" />
      <path d="M5 10.5V20a1 1 0 001 1h4v-4h4v4h4a1 1 0 001-1v-9.5" />
    </svg>
  );
}

export async function Navbar() {
  const locale = await getLocale();
  const t = await getTranslations('nav');
  const otherLocale = locale === 'es' ? 'en' : 'es';

  const [titleFirst, ...titleRest] = t('title').split(' ');
  const titleSecondary = titleRest.join(' ');

  const tAll = await getTranslations();
  const menuItems = [
    { href: '#faq', label: t('faqLink') },
    ...categories.map((cat) => ({
      href: `/${locale}/${locale === 'es' ? cat.slugs.es : cat.slugs.en}`,
      label: tAll(cat.titleKey),
    })),
  ];

  const aboutItem = { href: `/${locale}/about`, label: t('aboutLink') };

  return (
    <nav className="sticky top-0 z-50 border-b border-gray-200/70 dark:border-gray-800/70 bg-white/80 dark:bg-gray-950/80 backdrop-blur-md">
      <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link
          href={`/${locale}`}
          className="flex items-center gap-3 group"
        >
          {/* Badge: casa + moneda */}
          <div className="relative shrink-0">
            <span className="flex items-center justify-center w-10 h-10 rounded-2xl
              bg-gradient-to-br from-emerald-400 via-teal-500 to-cyan-500
              shadow-md shadow-emerald-500/25
              group-hover:shadow-lg group-hover:shadow-emerald-500/40
              group-hover:scale-105
              transition-all duration-300">
              <HomeIcon />
            </span>
          </div>

          {/* Brand name */}
          <span className="hidden sm:flex flex-col items-start leading-none gap-0.5">
            <span className="text-base font-black leading-none tracking-tight">
              <span className="gradient-text dark:hidden">{titleFirst}</span>
              <span className="hidden dark:inline gradient-text-dark">{titleFirst}</span>
              {titleSecondary && (
                <span className="font-medium text-gray-500 dark:text-gray-400"> {titleSecondary}</span>
              )}
            </span>
            <span className="text-[10px] font-medium text-gray-400 dark:text-gray-600 tracking-normal">
              {t('tagline')}
            </span>
          </span>
        </Link>

        {/* Right controls */}
        <div className="flex items-center gap-2">
          <QuizNavButton />
          <Link
            href={`/${locale}/empezar`}
            className="text-sm font-semibold px-3 py-1.5 rounded-lg
              text-emerald-600 dark:text-emerald-400
              border border-emerald-400 dark:border-emerald-500
              hover:bg-emerald-500 hover:text-white dark:hover:bg-emerald-500 dark:hover:text-white
              transition-all duration-200"
          >
            {t('startGuideLink')}
          </Link>
          <Link
            href={`/${otherLocale}`}
            className="text-sm font-semibold px-3 py-1.5 rounded-lg
              text-gray-500 dark:text-gray-400
              hover:bg-gray-100 dark:hover:bg-gray-800
              hover:text-gray-900 dark:hover:text-gray-100
              transition-all duration-200"
          >
            {t('switchLang')}
          </Link>
          <ThemeToggle />
          <SectionsMenu items={menuItems} menuTitle={t('navMenuTitle')} sectionsLabel={t('navMenuSections')} aboutItem={aboutItem} />
        </div>
      </div>
    </nav>
  );
}
