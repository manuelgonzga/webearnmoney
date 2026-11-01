'use client';

import { useEffect, useState } from 'react';
import { AppLogo } from './AppLogo';

export type Payout = {
  name: string;
  domain: string;
  iconUrl?: string;
  amount: string;
};

const VISIBLE = 3;
const INTERVAL_MS = 2800;

/**
 * Phone-style feed of payout notifications that keeps pushing new entries on
 * top. Amounts are illustrative (the caption says so) — this is a visual of
 * "what getting paid looks like", not a claim about specific payments.
 */
export function HeroPayouts({
  payouts,
  title,
  receivedLabel,
  note,
}: {
  payouts: Payout[];
  title: string;
  receivedLabel: string;
  note: string;
}) {
  // `tick` is the number of notifications that have arrived so far.
  const [tick, setTick] = useState(VISIBLE);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = setInterval(() => setTick((t) => t + 1), INTERVAL_MS);
    return () => clearInterval(id);
  }, []);

  const visible = Array.from({ length: VISIBLE }, (_, i) => {
    const n = tick - i;
    return { n, payout: payouts[n % payouts.length] };
  });

  return (
    <div
      className="relative rounded-[2.25rem] border border-emerald-100 dark:border-emerald-900/40
        bg-gradient-to-b from-white to-emerald-50/70 dark:from-gray-900 dark:to-emerald-950/40 p-5
        shadow-[0_2px_8px_rgba(16,185,129,0.08),0_18px_40px_-8px_rgba(16,185,129,0.22),0_36px_80px_-16px_rgba(0,0,0,0.18)]"
    >
      <div className="mx-auto mb-4 h-1.5 w-16 rounded-full bg-gray-200 dark:bg-gray-700" />
      <div className="flex items-center justify-between px-1 mb-4">
        <p className="text-sm font-bold text-gray-900 dark:text-gray-100">{title}</p>
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
          <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
        </span>
      </div>

      <ul className="space-y-3 min-h-[clamp(10.5rem,27vh,15.5rem)]" aria-live="off">
        {visible.map(({ n, payout }, i) => (
          <li
            key={n}
            className={`${i === 0 && n > VISIBLE ? 'animate-notif-in' : ''} flex items-center gap-3 rounded-2xl
              bg-white/90 dark:bg-gray-800/70 border border-gray-100 dark:border-gray-700/60 px-3.5 py-3
              shadow-sm transition-opacity ${i === 0 ? 'opacity-100' : i === 1 ? 'opacity-80' : 'opacity-55'}`}
          >
            <div className="min-w-0 flex-1 text-right">
              <p className="text-sm font-semibold text-gray-900 dark:text-gray-100 truncate">{payout.name}</p>
              <p className="text-xs text-gray-500 dark:text-gray-400 truncate">{receivedLabel}</p>
            </div>
            <span className="text-base font-extrabold text-emerald-600 dark:text-emerald-400 tabular-nums">
              {payout.amount}
            </span>
            <AppLogo
              domain={payout.domain}
              iconUrl={payout.iconUrl}
              name={payout.name}
              size={40}
              className="shrink-0"
            />
          </li>
        ))}
      </ul>

      <p className="mt-4 text-center text-[11px] text-gray-400 dark:text-gray-500">{note}</p>
    </div>
  );
}
