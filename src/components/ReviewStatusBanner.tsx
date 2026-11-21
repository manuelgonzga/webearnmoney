'use client';

import { useEffect, useState } from 'react';

/** Aviso al volver del enlace del correo (`?review=confirmed|invalid`). */
export function ReviewStatusBanner({ locale }: { locale: 'es' | 'en' }) {
  const [status, setStatus] = useState<string | null>(null);

  useEffect(() => {
    setStatus(new URLSearchParams(window.location.search).get('review'));
  }, []);

  if (status !== 'confirmed' && status !== 'invalid') return null;
  const ok = status === 'confirmed';
  const text = ok
    ? locale === 'es'
      ? '¡Correo confirmado! Tu opinión está en revisión y aparecerá aquí en cuanto la apruebe. Gracias.'
      : 'Email confirmed! Your review is being checked and will appear here as soon as I approve it. Thank you.'
    : locale === 'es'
      ? 'Este enlace no es válido o ha caducado. Envía tu opinión de nuevo.'
      : 'This link is invalid or has expired. Please submit your review again.';

  return (
    <p
      role="status"
      className={`mb-8 border px-4 py-3 text-sm ${
        ok ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-300' : 'border-amber-500/40 bg-amber-500/10 text-amber-300'
      }`}
    >
      {text}
    </p>
  );
}
