'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

type Props = {
  locale: string;
  className?: string;
};

export function ToolsNavLink({ locale, className }: Props) {
  const pathname = usePathname();
  const isTools = pathname?.startsWith(`/${locale}/herramientas`) ?? false;

  return (
    <Link href={isTools ? `/${locale}` : `/${locale}/herramientas`} className={className}>
      {isTools
        ? locale === 'es'
          ? 'Inicio'
          : 'Home'
        : locale === 'es'
          ? 'Negocios'
          : 'Businesses'}
    </Link>
  );
}
