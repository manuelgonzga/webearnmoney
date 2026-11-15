'use client';

import { useRef, type ReactNode } from 'react';

/**
 * Envoltorio de una cinta (marquee): en pantalla táctil, mientras mantienes el dedo
 * pulsado la cinta se para, y al soltar sigue donde estaba. En escritorio la pausa la
 * hace el :hover de CSS. Se usa una clase en vez de estado para no re-renderizar.
 */
export function MarqueeHold({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const hold = (on: boolean) => ref.current?.classList.toggle('marquee-held', on);

  return (
    <div
      ref={ref}
      className={className}
      onTouchStart={() => hold(true)}
      onTouchEnd={() => hold(false)}
      onTouchCancel={() => hold(false)}
    >
      {children}
    </div>
  );
}
