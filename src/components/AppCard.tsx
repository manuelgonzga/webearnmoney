'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';

type Props = {
  name: string;
  domain: string;
  url: string;
  descriptionKey: string;
  tagKeys: string[];
};

export function AppCard({ name, domain, url, descriptionKey, tagKeys }: Props) {
  const t = useTranslations();
  const [imgError, setImgError] = useState(false);

  const iconSrc = imgError
    ? `https://www.google.com/s2/favicons?domain=${domain}&sz=64`
    : `https://logo.clearbit.com/${domain}`;

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="flex flex-col gap-3 rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-900 p-5 hover:shadow-md hover:border-emerald-500 dark:hover:border-emerald-500 transition-all"
    >
      <div className="flex items-center gap-3">
        <img
          src={iconSrc}
          alt={name}
          width={32}
          height={32}
          className="rounded-lg object-contain"
          onError={() => setImgError(true)}
        />
        <span className="font-semibold text-lg text-gray-900 dark:text-gray-100">{name}</span>
      </div>
      <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-3">
        {t(descriptionKey)}
      </p>
      {tagKeys.length > 0 && (
        <div className="flex flex-wrap gap-2 mt-1">
          {tagKeys.map((key) => (
            <span
              key={key}
              className="text-xs rounded-full px-2.5 py-0.5 bg-emerald-100 text-emerald-800 dark:bg-emerald-900 dark:text-emerald-200 font-medium"
            >
              {t(key)}
            </span>
          ))}
        </div>
      )}
    </a>
  );
}
