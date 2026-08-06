import Link from 'next/link';
import Image from 'next/image';
import { getLocale, getTranslations } from 'next-intl/server';
import { ThemeToggle } from './ThemeToggle';
import { SectionsMenu } from './SectionsMenu';
import { QuizNavButton } from './QuizNavButton';
import { ArticlesNavLink } from './ArticlesNavLink';
import { LocaleSwitchLink } from './LocaleSwitchLink';
import { categories } from '@/data/methods';

export async function Navbar() {
  const locale = await getLocale();
  const t = await getTranslations('nav');
  const otherLocale = locale === 'es' ? 'en' : 'es';

  const categoryPairs = categories.map((cat) => ({ es: cat.slugs.es, en: cat.slugs.en }));

  const tAll = await getTranslations();
  // `id` pairs each entry with its icon in SectionsMenu, so reordering the
  // catalog can't leave labels and icons out of sync.
  const menuItems = [
    { id: 'blog', href: `/${locale}/blog`, label: 'Blog', pinned: true },
    { id: 'faq', href: '#faq', label: t('faqLink') },
    ...categories.map((cat) => ({
      id: cat.id,
      href: `/${locale}/${locale === 'es' ? cat.slugs.es : cat.slugs.en}`,
      label: tAll(cat.titleKey),
    })),
  ];

  return (
    <nav className="sticky top-0 z-50 border-b border-gray-200/70 dark:border-gray-800/70 bg-white/80 dark:bg-gray-950/80 backdrop-blur-md">
      <div className="max-w-5xl mx-auto px-2.5 sm:px-4 h-16 flex items-center justify-between gap-x-3">
        {/* Logo */}
        <Link
          href={`/${locale}`}
          className="flex items-center gap-3 group"
        >
          {/* Logo image */}
          <div className="relative shrink-0 w-10 h-10 rounded-2xl overflow-hidden shadow-md shadow-emerald-500/25 group-hover:shadow-lg group-hover:shadow-emerald-500/40 group-hover:scale-105 transition-all duration-300">
            <Image src="/logo.png" alt="Logo" width={40} height={40} className="object-cover w-full h-full" priority />
          </div>

          {/* Brand name */}
          <span className="flex flex-col items-start leading-none gap-[3px]">
            <span className="text-[8.5px] font-black tracking-[0.38em] text-emerald-500 dark:text-emerald-400 leading-none uppercase">
              extra
            </span>
            <span className="text-[17px] font-black tracking-[-0.03em] leading-none gradient-text dark:hidden pr-0.5">
              EARNINGS
            </span>
            <span className="text-[17px] font-black tracking-[-0.03em] leading-none hidden dark:inline gradient-text-dark pr-0.5">
              EARNINGS
            </span>
          </span>
        </Link>

        {/* Right controls */}
        <div className="flex items-center gap-2">
          <ArticlesNavLink locale={locale} />
          {/* Below `sm` this lives in the drawer instead, next to the quiz —
              same breakpoint as QuizNavButton so it is never missing at any width. */}
          <Link
            href={`/${locale}/herramientas`}
            className="hidden sm:inline-flex text-sm font-semibold px-3 py-1.5 rounded-lg
              transition-all duration-200
              text-emerald-600 dark:text-emerald-400 border border-emerald-400 dark:border-emerald-500
              hover:bg-emerald-500 hover:text-white dark:hover:bg-emerald-500 dark:hover:text-white hover:border-transparent"
          >
            {locale === 'es' ? 'Herramientas' : 'Tools'}
          </Link>
          <div className="hidden sm:block">
            <QuizNavButton />
          </div>
          <LocaleSwitchLink
            locale={locale}
            otherLocale={otherLocale}
            label={t('switchLang')}
            categoryPairs={categoryPairs}
          />
          <ThemeToggle />
          <SectionsMenu
            items={menuItems}
            menuTitle={t('navMenuTitle')}
            sectionsLabel={t('navMenuSections')}
            quizLabels={locale === 'es'
              ? { quiz: 'Test rápido', profile: 'Tu perfil' }
              : { quiz: 'Quick quiz', profile: 'Your profile' }}
            mobileLinks={[{
              id: 'tools',
              href: `/${locale}/herramientas`,
              label: locale === 'es' ? 'Herramientas' : 'Tools',
            }]}
          />
        </div>
      </div>
    </nav>
  );
}
