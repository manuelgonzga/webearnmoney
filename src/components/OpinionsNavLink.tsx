'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { navButtonClass } from './navButtonStyles';

/** Botón del header que lleva al buscador de opiniones (`/opiniones`). */
export function OpinionsNavLink({ locale }: { locale: string }) {
  const pathname = usePathname() ?? '';
  const isActive = pathname.startsWith(`/${locale}/opiniones`);

  return (
    <Link
      href={`/${locale}/opiniones`}
      aria-current={isActive ? 'page' : undefined}
      className={navButtonClass(false)}
    >
      {locale === 'es' ? 'Opiniones' : 'Reviews'}
    </Link>
  );
}
