'use client';

import { useEffect, useState } from 'react';
import { useLocale } from 'next-intl';

const STORAGE_KEY = 'referral_nudge_dismissed';
const DELAY_MS = 6_000;

const copy = {
  es: {
    title: 'Un pequeño detalle que vale la pena saber',
    body: 'Si entras a una plataforma desde esta web, en muchas podrás llevarte un bono de bienvenida adicional al registrarte. Además, en algunas nosotros recibiremos una pequeña comisión, sin ningún coste extra para ti. Eso nos ayuda a mantener el proyecto y a seguir trayéndote las mejores opciones. ¡Gracias por tu apoyo!',
    cta: 'Entendido, gracias',
    close: 'Cerrar',
  },
  en: {
    title: 'A small detail worth knowing',
    body: 'If you join a platform through this site, on many of them you can get an additional welcome bonus when you sign up. On some of them we will also receive a small commission, at no extra cost to you. That helps us keep the project going and keep bringing you the best options. Thanks for your support!',
    cta: 'Got it, thanks',
    close: 'Close',
  },
} as const;

function GiftIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
      className="shrink-0 text-emerald-400" aria-hidden>
      <polyline points="20 12 20 22 4 22 4 12" />
      <rect x="2" y="7" width="20" height="5" />
      <line x1="12" y1="22" x2="12" y2="7" />
      <path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z" />
      <path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z" />
    </svg>
  );
}

/**
 * Aviso de afiliados: un toast que aparece una sola vez, a los 6 s, en cualquier página de la web
 * (se monta en el layout). Se descarta con un clic y no vuelve a salir.
 */
export function ReferralNudge() {
  const locale = useLocale();
  const t = locale === 'en' ? copy.en : copy.es;
  const [visible, setVisible] = useState(false);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    try {
      if (localStorage.getItem(STORAGE_KEY)) return;
    } catch {
      return;
    }
    const timer = setTimeout(() => setVisible(true), DELAY_MS);
    return () => clearTimeout(timer);
  }, []);

  function dismiss() {
    setLeaving(true);
    try {
      localStorage.setItem(STORAGE_KEY, '1');
    } catch {
      /* sin almacenamiento: simplemente se cierra */
    }
    setTimeout(() => setVisible(false), 300);
  }

  if (!visible) return null;

  return (
    <div
      role="status"
      className={`fixed bottom-5 left-5 z-50 w-[calc(100vw-2.5rem)] max-w-xs transition-all duration-300 sm:w-80 ${
        leaving ? 'translate-y-3 opacity-0' : 'translate-y-0 opacity-100'
      }`}
    >
      <div className="flex flex-col gap-3 border border-gray-700 bg-gray-900 p-4 shadow-xl shadow-black/40">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-2">
            <GiftIcon />
            <p className="text-sm font-semibold leading-snug text-gray-100">{t.title}</p>
          </div>
          <button
            type="button"
            onClick={dismiss}
            aria-label={t.close}
            className="mt-0.5 shrink-0 text-gray-400 transition-colors hover:text-gray-200"
          >
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden>
              <path d="M1 1l12 12M13 1L1 13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </button>
        </div>
        <p className="text-xs leading-relaxed text-gray-400">{t.body}</p>
        <button
          type="button"
          onClick={dismiss}
          className="mt-1 w-full border border-emerald-500 bg-emerald-500 py-2 text-xs font-bold text-white transition-colors hover:border-emerald-400 hover:bg-emerald-400"
        >
          {t.cta}
        </button>
      </div>
    </div>
  );
}
