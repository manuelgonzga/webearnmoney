'use client';

import { useEffect, useState } from 'react';

interface TocItem {
  id: string;
  heading: string;
}

export default function ArticleToc({ items, label }: { items: TocItem[]; label: string }) {
  const [active, setActive] = useState(items[0]?.id ?? '');

  useEffect(() => {
    const update = () => {
      // Active = last section whose top has crossed the reading line
      let current = items[0]?.id ?? '';
      for (const { id } of items) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 120) current = id;
      }
      setActive(current);
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, [items]);

  return (
    <div className="relative isolate">
      {/* Frosted backdrop that fades out toward its edges, so there is no hard box outline */}
      <div
        aria-hidden
        className="absolute -inset-5 -z-10 bg-white/25 dark:bg-gray-950/25 backdrop-blur-md
          [mask-image:radial-gradient(ellipse_closest-side,black_55%,transparent_100%)]"
      />
      <nav aria-label={label} className="max-h-[calc(100vh-8rem)] overflow-y-auto p-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
      <h2 className="text-[11px] font-semibold text-gray-400 dark:text-gray-500 uppercase tracking-widest mb-3">
        {label}
      </h2>
      <ol className="border-l border-gray-200/70 dark:border-gray-800/70">
        {items.map((item) => {
          const isActive = item.id === active;
          return (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                aria-current={isActive ? 'true' : undefined}
                className={`block -ml-px border-l py-1.5 pl-3 text-[13px] leading-snug transition-colors ${
                  isActive
                    ? 'border-emerald-500 text-emerald-600 dark:text-emerald-400 font-medium'
                    : 'border-transparent text-gray-400 dark:text-gray-500 hover:text-gray-700 dark:hover:text-gray-300'
                }`}
              >
                {item.heading}
              </a>
            </li>
          );
        })}
      </ol>
      </nav>
    </div>
  );
}
