import Link from 'next/link';
import Image from 'next/image';
import { getLocale, getTranslations } from 'next-intl/server';
import { SectionsMenu } from './SectionsMenu';
import { HomeNavLink } from './HomeNavLink';
import { ArticlesNavLink } from './ArticlesNavLink';
import { MethodsNavLink } from './MethodsNavLink';
import { OpinionsNavLink } from './OpinionsNavLink';
import { LocaleSwitchLink } from './LocaleSwitchLink';
import { categories } from '@/data/methods';
import { canarina } from '@/lib/fonts';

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
          className="flex items-center gap-3 group shrink-0"
        >
          {/* Avatar with a gradient ring */}
          <div className="relative shrink-0">
            <div className="w-11 h-11 rounded-2xl p-[2px] bg-gradient-to-br from-emerald-400 via-teal-400 to-cyan-400 shadow-md shadow-emerald-500/25 group-hover:shadow-lg group-hover:shadow-emerald-500/45 group-hover:scale-105 transition-all duration-300">
              <div className="relative w-full h-full rounded-[0.85rem] overflow-hidden bg-emerald-50 dark:bg-emerald-100">
                <Image src="/hormiga-logo.png" alt="Gami · ExtraEarnings" width={44} height={44} className="object-cover w-full h-full" priority />
              </div>
            </div>
          </div>

          {/* Brand name — hidden on mobile so the header buttons have room.
              One line in the hero display font, with "Gami" as a small seal above. */}
          <span className="hidden sm:flex flex-col items-start leading-none gap-1">
            <span className="px-1.5 py-[2px] rounded-[5px] bg-gradient-to-r from-emerald-500 to-teal-500 text-white text-[8px] font-black tracking-[0.2em] leading-none uppercase shadow-sm shadow-emerald-500/30 group-hover:from-emerald-400 group-hover:to-cyan-500 transition-colors duration-300" aria-hidden="true">
              Gami
            </span>
            <span className="sr-only">Gami · ExtraEarnings</span>
            <span aria-hidden="true" className={`${canarina.className} text-[1.65rem] leading-none tracking-tight pb-0.5`}>
              <span className="text-gray-900 dark:text-white">Extra</span>
              <span className="logo-name">Earnings</span>
            </span>
          </span>
        </Link>

        {/* Right controls */}
        <div className="flex items-center gap-1 sm:gap-2 flex-1 min-w-0 sm:flex-none">
          {/* En móvil "Inicio" sobra: el logo de la hormiga ya lleva a la home. */}
          <div className="hidden sm:block">
            <HomeNavLink locale={locale} />
          </div>
          <MethodsNavLink locale={locale} />
          <OpinionsNavLink locale={locale} />
          <ArticlesNavLink locale={locale} />
          {/* "Negocios" (ToolsNavLink) y "Tu app ideal" (QuizNavButton) quitados del header por ahora;
              los componentes siguen en el repo, solo hay que volver a importarlos y renderizarlos. */}
          <LocaleSwitchLink
            locale={locale}
            otherLocale={otherLocale}
            label={t('switchLang')}
            categoryPairs={categoryPairs}
          />
          <SectionsMenu
            items={menuItems}
            locale={locale}
            menuTitle={t('navMenuTitle')}
            sectionsLabel={t('navMenuSections')}
            quizLabels={locale === 'es'
              ? { quiz: 'Test rápido', profile: 'Tu app ideal' }
              : { quiz: 'Quick quiz', profile: 'Your ideal app' }}
          />
        </div>
      </div>
    </nav>
  );
}
