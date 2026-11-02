'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { navButtonClass } from './navButtonStyles';

export function HomeNavLink({ locale }: { locale: string }) {
  const pathname = usePathname() ?? '';
  const isHome = pathname === `/${locale}` || pathname === `/${locale}/`;

  return (
    <Link
      href={`/${locale}`}
      aria-current={isHome ? 'page' : undefined}
      className={navButtonClass(false)}
    >
      {locale === 'es' ? 'Inicio' : 'Home'}
    </Link>
  );
}
