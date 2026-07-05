'use client';

import { useState } from 'react';
import Image from 'next/image';

type Props = {
  domain: string;
  name: string;
  size?: number;
  className?: string;
};

export function AppLogo({ domain, name, size = 48, className = '' }: Props) {
  const [imgError, setImgError] = useState(false);
  const [imgLoaded, setImgLoaded] = useState(false);

  const src = imgError
    ? `https://www.google.com/s2/favicons?domain=${domain}&sz=128`
    : `https://logo.clearbit.com/${domain}`;

  return (
    <div className={`relative ${className}`} style={{ width: size, height: size }}>
      {!imgLoaded && (
        <div className="absolute inset-0 rounded-2xl bg-gray-200 dark:bg-gray-700 animate-pulse" />
      )}
      <Image
        src={src}
        alt={name}
        width={size}
        height={size}
        className={`rounded-2xl object-contain transition-opacity duration-300 ${imgLoaded ? 'opacity-100' : 'opacity-0'}`}
        onLoad={() => setImgLoaded(true)}
        onError={() => { setImgLoaded(false); setImgError(true); }}
        unoptimized={imgError}
      />
    </div>
  );
}
