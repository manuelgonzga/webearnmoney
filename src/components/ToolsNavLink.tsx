'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { navButtonClass } from './navButtonStyles';

type Props = {
  locale: string;
};

export function ToolsNavLink({ locale }: Props) {
  const pathname = usePathname();
  const isTools = pathname?.startsWith(`/${locale}/herramientas`) ?? false;

  return (
    <Link
      href={`/${locale}/herramientas`}
      aria-current={isTools ? 'page' : undefined}
      className={navButtonClass(false)}
    >
      {locale === 'es' ? 'Negocios' : 'Businesses'}
    </Link>
  );
}
