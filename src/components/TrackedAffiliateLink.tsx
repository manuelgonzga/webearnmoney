'use client';

import { trackReferralClick } from '@/lib/analytics';

type Props = {
  href: string;
  appName: string;
  className?: string;
  children: React.ReactNode;
};

export function TrackedAffiliateLink({ href, appName, className, children }: Props) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer sponsored"
      onClick={() => trackReferralClick(appName)}
      className={className}
    >
      {children}
    </a>
  );
}
