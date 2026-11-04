'use client';

import Image from 'next/image';
import { appIconUrl } from '@/lib/appIcon';
import { useImageReady } from '@/hooks/useImageReady';

type Props = {
  domain: string;
  /** Icono propio (p. ej. el de la app móvil); tiene prioridad sobre `domain`. */
  iconUrl?: string;
  name: string;
  size?: number;
  className?: string;
  /** El nombre ya está escrito junto al logo: alt vacío para no leerlo dos veces. */
  decorative?: boolean;
};

export function AppLogo({ domain, iconUrl, name, size = 48, className = '', decorative = false }: Props) {
  const { loaded, failed, imgProps } = useImageReady();

  return (
    <div className={`relative ${className}`} style={{ width: size, height: size }}>
      {/* Si el icono no llega, la inicial es preferible a dejar el hueco gris
          latiendo indefinidamente. */}
      {failed ? (
        <div
          className="absolute inset-0 rounded-2xl bg-emerald-100 dark:bg-emerald-900/40
            text-emerald-700 dark:text-emerald-300 font-bold flex items-center justify-center"
          style={{ fontSize: size * 0.45 }}
        >
          {name.charAt(0).toUpperCase()}
        </div>
      ) : (
        <>
          {!loaded && (
            <div className="absolute inset-0 rounded-2xl bg-gray-200 dark:bg-gray-700 animate-pulse" />
          )}
          <Image
            src={iconUrl ?? appIconUrl(domain)}
            alt={decorative ? '' : name}
            width={size}
            height={size}
            className={`rounded-2xl object-contain transition-opacity duration-300 ${loaded ? 'opacity-100' : 'opacity-0'}`}
            {...imgProps}
          />
        </>
      )}
    </div>
  );
}
