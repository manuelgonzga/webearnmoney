'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

type Props = {
  locale: string;
  otherLocale: string;
  label: string;
  /** Category slugs paired across locales, so switching keeps you on the same category. */
  categoryPairs: { es: string; en: string }[];
};

export function LocaleSwitchLink({ locale, otherLocale, label, categoryPairs }: Props) {
  const pathname = usePathname() ?? `/${locale}`;

  // Drop the current locale prefix: "/es/blog/foo" -> "blog/foo"
  const rest = pathname.replace(new RegExp(`^/${locale}(?=/|$)`), '').replace(/^\//, '');

  // Category slugs are translated, so map them instead of reusing the same segment.
  const pair = categoryPairs.find((p) => (locale === 'es' ? p.es : p.en) === rest);
  const target = rest
    ? `/${otherLocale}/${pair ? (otherLocale === 'es' ? pair.es : pair.en) : rest}`
    : `/${otherLocale}`;

  return (
    <Link
      href={target}
      className="shrink-0 text-sm font-semibold px-2 sm:px-3 py-1.5 rounded-lg
        text-gray-500 dark:text-gray-400
        hover:bg-gray-100 dark:hover:bg-gray-800
        hover:text-gray-900 dark:hover:text-gray-100
        transition-all duration-200"
    >
      {label}
    </Link>
  );
}
