'use client';

import { trackReferralClick } from '@/lib/analytics';
import { categories } from '@/data/methods';
import { tools } from '@/data/tools';
import { businesses } from '@/data/businesses';

const knownApps = [
  ...categories.flatMap((c) => c.apps.map((a) => ({ name: a.name, domain: a.domain }))),
  ...tools.map((t) => ({ name: t.name, domain: t.domain })),
  ...businesses.flatMap((b) => b.tools.map((t) => ({ name: t.name, domain: t.domain }))),
];

function appNameForHref(href: string): string | null {
  try {
    const hostname = new URL(href).hostname.replace(/^www\./, '');
    const match = knownApps.find((a) => hostname === a.domain || hostname.endsWith(`.${a.domain}`));
    return match?.name ?? null;
  } catch {
    return null;
  }
}

type Props = {
  className?: string;
  children: React.ReactNode;
};

/**
 * Article bodies are raw HTML strings (dangerouslySetInnerHTML) that embed
 * affiliate <a> tags directly, so they can't call trackReferralClick inline.
 * This wrapper delegates click tracking by matching the clicked link's
 * hostname against known app domains.
 */
export function TrackedArticleBody({ className, children }: Props) {
  return (
    <article
      className={className}
      onClick={(e) => {
        const anchor = (e.target as HTMLElement).closest('a[href]');
        const href = anchor?.getAttribute('href');
        if (!href) return;
        const appName = appNameForHref(href);
        if (appName) trackReferralClick(appName);
      }}
    >
      {children}
    </article>
  );
}
