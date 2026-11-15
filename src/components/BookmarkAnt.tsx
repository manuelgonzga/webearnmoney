'use client';

import { useEffect, useState } from 'react';
import { useLocale } from 'next-intl';

/**
 * Hormiguita mascota que asoma por abajo a la izquierda, mira a cámara sonriendo,
 * saluda con una mano y sostiene con la otra un cartel que invita a guardar la web en favoritos.
 * Los navegadores no permiten añadir un favorito por código, así que el cartel enseña el
 * atajo según el dispositivo: Ctrl+D (Windows/Linux), ⌘+D (Mac) o el menú (móvil).
 * Va a la izquierda porque abajo a la derecha está la burbuja de la newsletter.
 */

type Kind = 'ctrl' | 'cmd' | 'mobile';

function detect(): Kind {
  const ua = navigator.userAgent;
  if (/Android|iPhone|iPad|iPod/i.test(ua) || window.matchMedia('(pointer: coarse)').matches) return 'mobile';
  return /Mac/i.test(navigator.platform || ua) ? 'cmd' : 'ctrl';
}

const OUTLINE = '#065f46';
const SKIN = '#10b981';

function AntFace() {
  return (
    <svg
      viewBox="0 0 100 90"
      width="100"
      height="90"
      style={{ display: 'block', overflow: 'visible' }}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {/* antenitas con bolita */}
      <g fill="none" stroke={OUTLINE} strokeWidth="3">
        <path d="M40 18 Q33 6 25 6" />
        <path d="M60 18 Q67 6 75 6" />
      </g>
      <circle cx="25" cy="6" r="3.8" fill={SKIN} stroke={OUTLINE} strokeWidth="2.5" />
      <circle cx="75" cy="6" r="3.8" fill={SKIN} stroke={OUTLINE} strokeWidth="2.5" />

      {/* brazo izquierdo: saluda (se mueve desde el hombro) */}
      <g className="bookmark-ant-wave" style={{ transformOrigin: '30px 74px' }}>
        <path d="M30 74 Q15 68 12 50" fill="none" stroke={OUTLINE} strokeWidth="9" />
        <path d="M30 74 Q15 68 12 50" fill="none" stroke={SKIN} strokeWidth="4.5" />
        <circle cx="12" cy="46" r="7" fill={SKIN} stroke={OUTLINE} strokeWidth="2.5" />
      </g>

      {/* cuerpo: solo asoma el torso, el resto queda fuera de la pantalla */}
      <ellipse cx="50" cy="84" rx="29" ry="25" fill={SKIN} stroke={OUTLINE} strokeWidth="3" />
      <ellipse cx="50" cy="86" rx="16" ry="17" fill="#6ee7b7" />

      {/* brazo derecho: sujeta el palo del cartel */}
      <path d="M70 76 Q84 76 88 62" fill="none" stroke={OUTLINE} strokeWidth="9" />
      <path d="M70 76 Q84 76 88 62" fill="none" stroke={SKIN} strokeWidth="4.5" />

      {/* cabeza */}
      <ellipse cx="50" cy="40" rx="29" ry="25" fill={SKIN} stroke={OUTLINE} strokeWidth="3" />
      <ellipse cx="42" cy="26" rx="10" ry="5" fill="#fff" opacity="0.18" />

      {/* ojazos mirando a cámara */}
      <circle cx="39" cy="37" r="9" fill="#fff" stroke={OUTLINE} strokeWidth="2.2" />
      <circle cx="61" cy="37" r="9" fill="#fff" stroke={OUTLINE} strokeWidth="2.2" />
      <circle cx="39.5" cy="38" r="4.6" fill="#064e3b" />
      <circle cx="60.5" cy="38" r="4.6" fill="#064e3b" />
      <circle cx="41.3" cy="36" r="1.7" fill="#fff" />
      <circle cx="62.3" cy="36" r="1.7" fill="#fff" />

      {/* mofletes y sonrisa */}
      <ellipse cx="27" cy="51" rx="5" ry="3" fill="#fda4af" opacity="0.75" />
      <ellipse cx="73" cy="51" rx="5" ry="3" fill="#fda4af" opacity="0.75" />
      <path d="M38 50 Q50 64 62 50 Z" fill="#9f1239" stroke={OUTLINE} strokeWidth="2.5" />
      <path d="M43 56 Q50 61 57 56 Q50 53 43 56 Z" fill="#fb7185" stroke="none" />

      {/* manita derecha, por encima del palo */}
      <circle cx="88" cy="62" r="7" fill={SKIN} stroke={OUTLINE} strokeWidth="2.5" />
    </svg>
  );
}

export function BookmarkAnt() {
  const locale = useLocale();
  const isEs = locale === 'es';
  const [kind, setKind] = useState<Kind>('ctrl');

  useEffect(() => setKind(detect()), []);

  const title = isEs ? '¡Guárdanos en favoritos!' : 'Bookmark us!';

  return (
    <div className="bookmark-ant pointer-events-none fixed bottom-0 left-3 z-[55] select-none" aria-hidden="true">
      <div className="bookmark-ant-bob relative h-[90px] w-[100px]">
        {/* cartel clavado en un palo; el palo termina en la mano de la hormiga */}
        <div className="bookmark-ant-sign absolute bottom-[28px] left-[80px] flex w-max flex-col items-start">
          <div className="rounded-lg border-2 border-amber-700 bg-amber-100 px-3 py-1.5 text-center shadow-md dark:border-amber-500 dark:bg-amber-200">
            <p className="text-[11px] font-bold leading-tight text-amber-900">⭐ {title}</p>
            <p className="mt-1 flex items-center justify-center gap-1 text-[11px] font-semibold text-amber-900">
              {kind === 'mobile' ? (
                <span>{isEs ? 'Menú' : 'Menu'} ⋮ → ⭐</span>
              ) : (
                <>
                  <kbd className="rounded border border-amber-700 bg-white px-1.5 py-px font-mono text-[10px]">
                    {kind === 'cmd' ? '⌘' : 'Ctrl'}
                  </kbd>
                  <span>+</span>
                  <kbd className="rounded border border-amber-700 bg-white px-1.5 py-px font-mono text-[10px]">D</kbd>
                </>
              )}
            </p>
          </div>
          <div className="ml-[6px] h-7 w-[4px] bg-amber-700 dark:bg-amber-500" />
        </div>
        <AntFace />
      </div>
    </div>
  );
}
