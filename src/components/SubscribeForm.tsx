'use client';

import { useId, useRef, useState } from 'react';

/** Marca en el navegador: ya pidió la suscripción, así que no se le vuelve a abrir el popup. */
export const NEWSLETTER_FLAG_KEY = 'newsletter_requested';

type Status = 'idle' | 'sending' | 'sent' | 'error' | 'rate_limited';

const copy = {
  es: {
    title: 'Recibe las mejores plataformas en tu correo',
    placeholder: 'tu@email.com',
    button: 'Suscribirme',
    sending: 'Enviando…',
    sent: 'Casi listo: te he enviado un correo. Pulsa el enlace para confirmar.',
    error: 'No se pudo completar. Revisa el email o inténtalo más tarde.',
    rate: 'Demasiados intentos. Espera unos minutos.',
    label: 'Email',
  },
  en: {
    title: 'Get the best platforms in your inbox',
    placeholder: 'you@email.com',
    button: 'Subscribe',
    sending: 'Sending…',
    sent: 'Almost done: I sent you an email. Click the link to confirm.',
    error: 'Something went wrong. Check your email or try again later.',
    rate: 'Too many attempts. Please wait a few minutes.',
    label: 'Email',
  },
} as const;

export function SubscribeForm({
  locale,
  showTitle = true,
  stacked = false,
  large = false,
  onSuccess,
}: {
  locale: 'es' | 'en';
  showTitle?: boolean;
  stacked?: boolean;
  large?: boolean;
  onSuccess?: () => void;
}) {
  const t = copy[locale];
  const inputId = useId();
  const [status, setStatus] = useState<Status>('idle');
  const startedAt = useRef(Date.now());

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    setStatus('sending');
    try {
      const res = await fetch('/api/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: data.get('email'),
          website: data.get('website'),
          startedAt: startedAt.current,
          locale,
        }),
      });
      if (res.ok) {
        setStatus('sent');
        form.reset();
        try {
          localStorage.setItem(NEWSLETTER_FLAG_KEY, '1');
        } catch {}
        onSuccess?.();
      } else {
        setStatus(res.status === 429 ? 'rate_limited' : 'error');
      }
    } catch {
      setStatus('error');
    }
  }

  return (
    <form onSubmit={onSubmit} className={`w-full ${large ? '' : 'max-w-md'}`}>
      {showTitle && <p className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">{t.title}</p>}
      <div className={stacked ? 'flex flex-col gap-2' : 'flex gap-2'}>
        <label htmlFor={inputId} className="sr-only">{t.label}</label>
        <input
          id={inputId}
          name="email"
          type="email"
          required
          maxLength={200}
          autoComplete="email"
          placeholder={t.placeholder}
          className={`flex-1 min-w-0 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-emerald-500 ${large ? 'px-4 py-3.5 text-base rounded-xl' : 'px-3 py-2 text-sm'}`}
        />
        {/* Honeypot: invisible para personas, los bots lo rellenan. */}
        <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
          <input name="website" tabIndex={-1} autoComplete="off" />
        </div>
        <button
          type="submit"
          disabled={status === 'sending'}
          className={`font-semibold border text-emerald-600 dark:text-emerald-400 border-emerald-400 dark:border-emerald-500 hover:bg-emerald-500 hover:text-white dark:hover:bg-emerald-500 dark:hover:text-white hover:border-transparent disabled:opacity-60 transition-all duration-200 ${large ? 'rounded-xl px-5 py-3.5 text-base font-bold' : 'rounded-lg px-4 py-2 text-sm'}`}
        >
          {status === 'sending' ? t.sending : t.button}
        </button>
      </div>
      <p role="status" aria-live="polite" className="mt-2 text-xs min-h-4">
        {status === 'sent' && <span className="text-emerald-600 dark:text-emerald-400">{t.sent}</span>}
        {status === 'error' && <span className="text-red-600 dark:text-red-400">{t.error}</span>}
        {status === 'rate_limited' && <span className="text-red-600 dark:text-red-400">{t.rate}</span>}
      </p>
    </form>
  );
}
