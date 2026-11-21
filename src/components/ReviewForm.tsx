'use client';

import { useEffect, useId, useRef, useState } from 'react';
import { AvatarPicker } from '@/components/AvatarPicker';

type Status = 'idle' | 'sending' | 'sent' | 'error' | 'rate_limited' | 'invalid';

const copy = {
  es: {
    title: (app: string) => `Cuenta tu experiencia con ${app}`,
    intro: 'Tu opinión ayuda a otros. Te enviaré un correo para confirmar que eres una persona real; no se publica tu email ni te suscribo a nada.',
    rating: 'Tu puntuación',
    name: 'Nombre o apodo',
    namePh: 'Cómo quieres que aparezca',
    comment: 'Tu opinión (opcional)',
    commentPh: 'Si quieres, cuéntanos qué tal te ha ido: ¿has cobrado?, ¿cuánto tiempo la usas? Puedes dejar solo las estrellas.',
    usedSince: 'La uso desde (opcional)',
    usedSincePh: 'p. ej. hace 3 meses',
    email: 'Email (solo para confirmar, no se publica)',
    commit: 'Me comprometo a que mi opinión es justa y refleja mi experiencia real. No la escribo por un enfado puntual ni porque esperase resultados que nunca se prometieron.',
    submit: 'Enviar opinión',
    sending: 'Enviando…',
    sentTitle: '¡Casi listo! Revisa tu correo',
    sentBody: 'Te he enviado un mensaje. Pulsa el botón de confirmación para terminar. Si no lo ves, mira en spam. Tu opinión se publicará cuando la apruebe.',
    pickRating: 'Elige de 1 a 5 estrellas.',
    errors: {
      invalid: 'Revisa los campos: si escribes comentario, necesita al menos 10 caracteres y sin enlaces.',
      email_disposable: 'Usa un email real, no uno temporal.',
      links: 'Los enlaces no están permitidos en las opiniones.',
      commitment: 'Marca la casilla de compromiso para poder enviar tu opinión.',
      error: 'No se pudo enviar. Inténtalo de nuevo más tarde.',
      rate_limited: 'Demasiados intentos. Espera un rato e inténtalo de nuevo.',
    },
    star: (n: number) => `${n} ${n === 1 ? 'estrella' : 'estrellas'}`,
  },
  en: {
    title: (app: string) => `Share your experience with ${app}`,
    intro: "Your review helps others. I'll email you to confirm you're a real person; your email is never published and you won't be subscribed to anything.",
    rating: 'Your rating',
    name: 'Name or nickname',
    namePh: 'How you want to appear',
    comment: 'Your review (optional)',
    commentPh: 'If you like, tell us how it went: did you get paid? How long have you used it? You can leave just the stars.',
    usedSince: 'Using it since (optional)',
    usedSincePh: 'e.g. 3 months ago',
    email: 'Email (only to confirm, never published)',
    commit: "I commit that my review is fair and reflects my real experience. I'm not writing it out of a one-off annoyance or because I expected results that were never promised.",
    submit: 'Submit review',
    sending: 'Sending…',
    sentTitle: 'Almost done! Check your inbox',
    sentBody: "I've sent you a message. Click the confirmation button to finish. If you don't see it, check spam. Your review will be published once I approve it.",
    pickRating: 'Pick 1 to 5 stars.',
    errors: {
      invalid: 'Please check the fields: if you write a comment it needs at least 10 characters and no links.',
      email_disposable: 'Please use a real email, not a temporary one.',
      links: 'Links are not allowed in reviews.',
      commitment: 'Please tick the commitment box to submit your review.',
      error: 'Could not send. Please try again later.',
      rate_limited: 'Too many attempts. Please wait a while and try again.',
    },
    star: (n: number) => `${n} ${n === 1 ? 'star' : 'stars'}`,
  },
} as const;

const field =
  'w-full border border-gray-700 bg-gray-900 px-3 py-2.5 text-sm text-gray-100 placeholder:text-gray-500 focus:border-emerald-500 focus:outline-none';

export function ReviewForm({
  appSlug,
  appName,
  locale,
}: {
  appSlug: string;
  appName: string;
  locale: 'es' | 'en';
}) {
  const t = copy[locale];
  const uid = useId();
  const startedAt = useRef(Date.now());
  const [rating, setRating] = useState(0);
  const [avatar, setAvatar] = useState<string | null>(null);
  const [hover, setHover] = useState(0);
  const [status, setStatus] = useState<Status>('idle');
  // Desplegable: empieza cerrado porque el formulario ocupa mucho. Se abre con el botón o
  // al llegar con el enlace #escribir (p. ej. el botón "Escribir una opinión").
  const [open, setOpen] = useState(false);
  const [errorKey, setErrorKey] = useState<keyof typeof t.errors>('error');

  useEffect(() => {
    const openIfHash = () => {
      if (window.location.hash === '#escribir') setOpen(true);
    };
    openIfHash();
    window.addEventListener('hashchange', openIfHash);
    return () => window.removeEventListener('hashchange', openIfHash);
  }, []);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (rating === 0) {
      setStatus('invalid');
      setErrorKey('invalid');
      return;
    }
    const form = e.currentTarget;
    const data = new FormData(form);
    setStatus('sending');
    try {
      const res = await fetch('/api/reviews', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          appSlug,
          locale,
          rating,
          name: data.get('name'),
          comment: data.get('comment'),
          usedSince: data.get('usedSince'),
          avatar,
          email: data.get('email'),
          hp: data.get('bf_ref'),
          commitment: data.get('commitment') === 'on',
          startedAt: startedAt.current,
        }),
      });
      if (res.ok) {
        setStatus('sent');
        form.reset();
        return;
      }
      const body: { error?: string } = await res.json().catch(() => ({}));
      if (res.status === 429) setErrorKey('rate_limited');
      else if (body.error === 'email_disposable' || body.error === 'links' || body.error === 'commitment') setErrorKey(body.error);
      else if (res.status === 400) setErrorKey('invalid');
      else setErrorKey('error');
      setStatus('error');
    } catch {
      setErrorKey('error');
      setStatus('error');
    }
  }

  if (status === 'sent') {
    return (
      <div role="status" className="border border-emerald-500/40 bg-emerald-500/10 p-5">
        <h3 className="font-bold text-emerald-300">{t.sentTitle}</h3>
        <p className="mt-2 text-sm leading-relaxed text-gray-300">{t.sentBody}</p>
      </div>
    );
  }

  const shown = hover || rating;

  return (
    <form onSubmit={onSubmit} className="border border-gray-800 bg-gray-900/60">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls={`${uid}-body`}
        className="flex w-full items-center justify-between gap-4 p-5 text-left transition-colors hover:text-emerald-300 sm:p-6"
      >
        <span className="text-lg font-bold text-gray-100">{t.title(appName)}</span>
        <span aria-hidden className={`shrink-0 text-2xl leading-none text-gray-500 transition-transform ${open ? 'rotate-45' : ''}`}>+</span>
      </button>

      {/* Siempre montado (solo oculto) para no perder lo escrito al cerrar el desplegable. */}
      <div id={`${uid}-body`} hidden={!open} className="px-5 pb-5 sm:px-6 sm:pb-6">
      <p className="mb-5 text-sm leading-relaxed text-gray-400">{t.intro}</p>

      <fieldset className="mb-4">
        <legend className="mb-1.5 text-xs font-semibold uppercase tracking-wider text-gray-400">{t.rating}</legend>
        <div className="flex gap-1" onMouseLeave={() => setHover(0)}>
          {[1, 2, 3, 4, 5].map((n) => (
            <button
              key={n}
              type="button"
              onClick={() => setRating(n)}
              onMouseEnter={() => setHover(n)}
              aria-label={t.star(n)}
              aria-pressed={rating === n}
              className={`text-3xl leading-none transition-colors ${n <= shown ? 'text-amber-400' : 'text-gray-700 hover:text-amber-300'}`}
            >
              ★
            </button>
          ))}
        </div>
      </fieldset>

      <div className="mb-4">
        <AvatarPicker value={avatar} onChange={setAvatar} locale={locale} />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor={`${uid}-name`} className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-gray-400">
            {t.name}
          </label>
          <input id={`${uid}-name`} name="name" required minLength={2} maxLength={60} autoComplete="nickname" placeholder={t.namePh} className={field} />
        </div>
        <div>
          <label htmlFor={`${uid}-since`} className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-gray-400">
            {t.usedSince}
          </label>
          <input id={`${uid}-since`} name="usedSince" maxLength={40} placeholder={t.usedSincePh} className={field} />
        </div>
      </div>

      <div className="mt-4">
        <label htmlFor={`${uid}-comment`} className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-gray-400">
          {t.comment}
        </label>
        <textarea id={`${uid}-comment`} name="comment" minLength={10} maxLength={2000} rows={5} placeholder={t.commentPh} className={`${field} resize-y`} />
      </div>

      <div className="mt-4">
        <label htmlFor={`${uid}-email`} className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-gray-400">
          {t.email}
        </label>
        <input id={`${uid}-email`} name="email" type="email" required maxLength={200} autoComplete="email" placeholder="tu@email.com" className={field} />
      </div>

      <label className="mt-4 flex cursor-pointer items-start gap-3 border border-gray-700 bg-gray-900 p-3.5">
        <input
          type="checkbox"
          name="commitment"
          required
          className="mt-0.5 h-5 w-5 shrink-0 cursor-pointer accent-emerald-500"
        />
        <span className="text-sm leading-relaxed text-gray-300">{t.commit}</span>
      </label>

      {/* Trampa: los bots que envían formularios sin navegador la rellenan. Va con display:none
          (no fuera de pantalla) porque el autorrelleno de Chrome sí rellena campos colocados
          fuera de la vista, pero no los que están ocultos con display:none. */}
      <div aria-hidden="true" className="hidden">
        <input name="bf_ref" tabIndex={-1} autoComplete="off" data-lpignore="true" data-1p-ignore />
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-4">
        <button
          type="submit"
          disabled={status === 'sending'}
          className="border border-emerald-500 bg-emerald-500 px-6 py-2.5 font-bold text-white transition-colors duration-200 hover:border-emerald-400 hover:bg-emerald-400 disabled:opacity-60"
        >
          {status === 'sending' ? t.sending : t.submit}
        </button>
        <p role="status" aria-live="polite" className="text-sm text-red-400">
          {status === 'invalid' && rating === 0 && t.pickRating}
          {(status === 'error' || (status === 'invalid' && rating !== 0)) && t.errors[errorKey]}
        </p>
      </div>
      </div>
    </form>
  );
}
