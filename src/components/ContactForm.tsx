'use client';

import { useRef, useState } from 'react';

type Status = 'idle' | 'sending' | 'sent' | 'error' | 'rate_limited';

const copy = {
  es: {
    name: 'Nombre',
    email: 'Tu email',
    message: 'Mensaje',
    send: 'Enviar mensaje',
    sending: 'Enviando…',
    sent: '¡Mensaje enviado! Te responderé lo antes posible.',
    error: 'No se pudo enviar. Revisa los campos (el mensaje necesita al menos 10 caracteres) o inténtalo más tarde.',
    rate: 'Has enviado varios mensajes seguidos. Espera unos minutos e inténtalo de nuevo.',
  },
  en: {
    name: 'Name',
    email: 'Your email',
    message: 'Message',
    send: 'Send message',
    sending: 'Sending…',
    sent: 'Message sent! I will get back to you as soon as I can.',
    error: 'Could not send. Check the fields (the message needs at least 10 characters) or try again later.',
    rate: 'You have sent several messages in a row. Please wait a few minutes and try again.',
  },
} as const;

const fieldClass =
  'w-full rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 px-3 py-2 text-sm text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-emerald-500';

export function ContactForm({ locale }: { locale: 'es' | 'en' }) {
  const t = copy[locale];
  const [status, setStatus] = useState<Status>('idle');
  const startedAt = useRef(Date.now());

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    setStatus('sending');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: data.get('name'),
          email: data.get('email'),
          message: data.get('message'),
          website: data.get('website'),
          startedAt: startedAt.current,
          locale,
        }),
      });
      if (res.ok) {
        setStatus('sent');
        form.reset();
      } else {
        setStatus(res.status === 429 ? 'rate_limited' : 'error');
      }
    } catch {
      setStatus('error');
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <div>
        <label htmlFor="cf-name" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
          {t.name}
        </label>
        <input id="cf-name" name="name" required maxLength={100} autoComplete="name" className={fieldClass} />
      </div>
      <div>
        <label htmlFor="cf-email" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
          {t.email}
        </label>
        <input id="cf-email" name="email" type="email" required maxLength={200} autoComplete="email" className={fieldClass} />
      </div>
      <div>
        <label htmlFor="cf-message" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
          {t.message}
        </label>
        <textarea id="cf-message" name="message" required minLength={10} maxLength={5000} rows={6} className={fieldClass} />
      </div>
      {/* Honeypot: invisible para personas, los bots lo rellenan. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>
          Website
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <button
        type="submit"
        disabled={status === 'sending'}
        className="inline-flex items-center rounded-lg bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700 disabled:opacity-60 transition-colors"
      >
        {status === 'sending' ? t.sending : t.send}
      </button>
      <p role="status" aria-live="polite" className="text-sm min-h-5">
        {status === 'sent' && <span className="text-emerald-600 dark:text-emerald-400">{t.sent}</span>}
        {status === 'error' && <span className="text-red-600 dark:text-red-400">{t.error}</span>}
        {status === 'rate_limited' && <span className="text-red-600 dark:text-red-400">{t.rate}</span>}
      </p>
    </form>
  );
}
