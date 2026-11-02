'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { navButtonClass } from './navButtonStyles';

type Props = {
  locale: string;
};

export function ArticlesNavLink({ locale }: Props) {
  const pathname = usePathname();
  const isBlog = pathname?.startsWith(`/${locale}/blog`) ?? false;

  return (
    <Link
      href={`/${locale}/blog`}
      aria-current={isBlog ? 'page' : undefined}
      className={navButtonClass(false)}
    >
      {locale === 'es' ? 'Artículos' : 'Articles'}
    </Link>
  );
}
