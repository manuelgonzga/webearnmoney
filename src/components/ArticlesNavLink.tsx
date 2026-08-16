'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

type Props = {
  locale: string;
};

export function ArticlesNavLink({ locale }: Props) {
  const pathname = usePathname();
  const isBlog = pathname?.startsWith(`/${locale}/blog`) ?? false;

  return (
    <Link
      href={isBlog ? `/${locale}` : `/${locale}/blog`}
      className="inline-flex items-center justify-center w-[82px] sm:w-[96px] text-sm font-semibold py-1.5 rounded-lg
        transition-all duration-200
        text-emerald-600 dark:text-emerald-400 border border-emerald-400 dark:border-emerald-500
        hover:bg-emerald-500 hover:text-white dark:hover:bg-emerald-500 dark:hover:text-white hover:border-transparent"
    >
      {isBlog
        ? locale === 'es'
          ? 'Inicio'
          : 'Home'
        : locale === 'es'
          ? 'Artículos'
          : 'Articles'}
    </Link>
  );
}
