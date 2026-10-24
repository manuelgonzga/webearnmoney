import Link from 'next/link';
import Image from 'next/image';
import { getLocale, getTranslations } from 'next-intl/server';
import { ThemeToggle } from './ThemeToggle';
import { SectionsMenu } from './SectionsMenu';
import { QuizNavButton } from './QuizNavButton';
import { ArticlesNavLink } from './ArticlesNavLink';
import { FindUsNavMenu } from './FindUsNavMenu';
import { ToolsNavLink } from './ToolsNavLink';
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
    ...categories.map((cat) => ({
      id: cat.id,
      href: `/${locale}/${locale === 'es' ? cat.slugs.es : cat.slugs.en}`,
      label: tAll(cat.titleKey),
    })),
    { id: 'faq', href: '#faq', label: t('faqLink'), pinned: true },
    { id: 'blog', href: `/${locale}/blog`, label: locale === 'es' ? 'Artículos' : 'Articles', pinned: true },
  ];

  return (
    <nav className="sticky top-0 z-50 border-b border-gray-200/70 dark:border-gray-800/70 bg-white/80 dark:bg-gray-950/80 backdrop-blur-md">
      <div className="max-w-5xl mx-auto px-2 sm:px-4 h-16 flex items-center justify-between gap-x-1.5 sm:gap-x-3">
        {/* Logo */}
        <Link
          href={`/${locale}`}
          className="flex items-center gap-3 group"
        >
          {/* Logo image */}
          <div className="relative shrink-0 w-10 h-10 rounded-2xl overflow-hidden bg-emerald-50 dark:bg-emerald-100 shadow-md shadow-emerald-500/25 group-hover:shadow-lg group-hover:shadow-emerald-500/40 group-hover:scale-105 transition-all duration-300">
            <Image src="/avatarmarca.png" alt="Gami · ExtraEarnings" width={40} height={40} className="object-cover w-full h-full" priority />
          </div>

          {/* Brand name — hidden on mobile so Artículos/Herramientas have room to
              sit directly in the header instead of behind the drawer. */}
          <span className="hidden sm:flex flex-col items-start leading-none gap-[3px]">
            <span className="flex items-center gap-1.5 leading-none" aria-hidden="true">
              <span className="px-1 py-[2px] rounded-[4px] bg-gradient-to-r from-emerald-500 to-teal-500 text-white text-[7.5px] font-black tracking-[0.16em] leading-none uppercase shadow-sm shadow-emerald-500/30 group-hover:from-emerald-400 group-hover:to-cyan-500 transition-colors duration-300">
                Gami
              </span>
              <span className="text-[8.5px] font-black tracking-[0.38em] text-emerald-500 dark:text-emerald-400 leading-none uppercase">
                extra
              </span>
            </span>
            <span className="sr-only">Gami · ExtraEarnings</span>
            <span className="text-[17px] font-black tracking-[-0.03em] leading-none gradient-text dark:hidden pr-0.5">
              EARNINGS
            </span>
            <span className="text-[17px] font-black tracking-[-0.03em] leading-none hidden dark:inline gradient-text-dark pr-0.5">
              EARNINGS
            </span>
          </span>
        </Link>

        {/* Right controls */}
        <div className="flex items-center gap-1 sm:gap-2">
          <ArticlesNavLink locale={locale} />
          <ToolsNavLink
            locale={locale}
            className="inline-flex items-center justify-center w-[111px] sm:w-[128px] text-sm font-semibold py-1.5 rounded-lg
              transition-all duration-200
              text-emerald-600 dark:text-emerald-400 border border-emerald-400 dark:border-emerald-500
              hover:bg-emerald-500 hover:text-white dark:hover:bg-emerald-500 dark:hover:text-white hover:border-transparent"
          />
          <div className="hidden sm:block">
            <QuizNavButton />
          </div>
          <FindUsNavMenu locale={locale} />
          <LocaleSwitchLink
            locale={locale}
            otherLocale={otherLocale}
            label={t('switchLang')}
            categoryPairs={categoryPairs}
          />
          <ThemeToggle />
          <SectionsMenu
            items={menuItems}
            locale={locale}
            menuTitle={t('navMenuTitle')}
            sectionsLabel={t('navMenuSections')}
            quizLabels={locale === 'es'
              ? { quiz: 'Test rápido', profile: 'Tu perfil' }
              : { quiz: 'Quick quiz', profile: 'Your profile' }}
          />
        </div>
      </div>
    </nav>
  );
}
