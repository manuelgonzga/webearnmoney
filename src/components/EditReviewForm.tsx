'use client';

import { useId, useState } from 'react';
import { AvatarPicker } from '@/components/AvatarPicker';

type Locale = 'es' | 'en';
type Phase = 'idle' | 'saving' | 'saved' | 'deleted' | 'error';

const copy = {
  es: {
    rating: 'Tu puntuación',
    name: 'Nombre o apodo',
    comment: 'Tu opinión (opcional)',
    usedSince: 'La uso desde (opcional)',
    save: 'Guardar cambios',
    saving: 'Guardando…',
    delete: 'Borrar mi opinión',
    confirmDelete: '¿Seguro que quieres borrarla? No se puede deshacer.',
    savedLive: 'Cambios guardados. Tu opinión vuelve a revisión y se mostrará de nuevo cuando la apruebe.',
    saved: 'Cambios guardados.',
    deleted: 'Tu opinión se ha borrado.',
    star: (n: number) => `${n} ${n === 1 ? 'estrella' : 'estrellas'}`,
    errors: {
      invalid: 'Revisa los campos: si escribes comentario, necesita al menos 10 caracteres y sin enlaces.',
      token: 'Este enlace ya no es válido o ha caducado.',
      rate_limited: 'Demasiados intentos. Espera un rato e inténtalo de nuevo.',
      error: 'No se pudo guardar. Inténtalo de nuevo más tarde.',
    },
  },
  en: {
    rating: 'Your rating',
    name: 'Name or nickname',
    comment: 'Your review (optional)',
    usedSince: 'Using it since (optional)',
    save: 'Save changes',
    saving: 'Saving…',
    delete: 'Delete my review',
    confirmDelete: 'Are you sure you want to delete it? This cannot be undone.',
    savedLive: 'Changes saved. Your review goes back to moderation and will show again once I approve it.',
    saved: 'Changes saved.',
    deleted: 'Your review has been deleted.',
    star: (n: number) => `${n} ${n === 1 ? 'star' : 'stars'}`,
    errors: {
      invalid: 'Please check the fields: if you write a comment it needs at least 10 characters and no links.',
      token: 'This link is no longer valid or has expired.',
      rate_limited: 'Too many attempts. Please wait a while and try again.',
      error: 'Could not save. Please try again later.',
    },
  },
} as const;

const field =
  'w-full border border-gray-700 bg-gray-900 px-3 py-2.5 text-sm text-gray-100 placeholder:text-gray-500 focus:border-emerald-500 focus:outline-none';

export function EditReviewForm({
  token,
  locale,
  appName,
  initial,
}: {
  token: string;
  locale: Locale;
  appName: string;
  initial: { rating: number; name: string; comment: string; usedSince: string; avatar: string | null };
}) {
  const t = copy[locale];
  const uid = useId();
  const [rating, setRating] = useState(initial.rating);
  const [avatar, setAvatar] = useState<string | null>(initial.avatar);
  const [hover, setHover] = useState(0);
  const [phase, setPhase] = useState<Phase>('idle');
  const [message, setMessage] = useState('');
  const [errorKey, setErrorKey] = useState<keyof typeof t.errors>('error');

  async function send(payload: Record<string, unknown>) {
    setPhase('saving');
    try {
      const res = await fetch('/api/reviews/edit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token, ...payload }),
      });
      const body: { error?: string; deleted?: boolean; backToReview?: boolean } = await res.json().catch(() => ({}));
      if (res.ok) {
        if (body.deleted) {
          setPhase('deleted');
        } else {
          setMessage(body.backToReview ? t.savedLive : t.saved);
          setPhase('saved');
        }
        return;
      }
      if (res.status === 401) setErrorKey('token');
      else if (res.status === 429) setErrorKey('rate_limited');
      else if (res.status === 400) setErrorKey('invalid');
      else setErrorKey('error');
      setPhase('error');
    } catch {
      setErrorKey('error');
      setPhase('error');
    }
  }

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    send({
      action: 'update',
      rating,
      name: data.get('name'),
      comment: data.get('comment'),
      usedSince: data.get('usedSince'),
      avatar,
    });
  }

  if (phase === 'deleted') {
    return (
      <p role="status" className="border border-emerald-500/40 bg-emerald-500/10 p-5 text-sm text-emerald-300">
        {t.deleted}
      </p>
    );
  }

  const shown = hover || rating;

  return (
    <form onSubmit={onSubmit} className="border border-gray-800 bg-gray-900/60 p-5 sm:p-6">
      <h2 className="mb-5 text-lg font-bold text-gray-100">{appName}</h2>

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
          <input id={`${uid}-name`} name="name" required minLength={2} maxLength={60} defaultValue={initial.name} className={field} />
        </div>
        <div>
          <label htmlFor={`${uid}-since`} className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-gray-400">
            {t.usedSince}
          </label>
          <input id={`${uid}-since`} name="usedSince" maxLength={40} defaultValue={initial.usedSince} className={field} />
        </div>
      </div>

      <div className="mt-4">
        <label htmlFor={`${uid}-comment`} className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-gray-400">
          {t.comment}
        </label>
        <textarea id={`${uid}-comment`} name="comment" minLength={10} maxLength={2000} rows={6} defaultValue={initial.comment} className={`${field} resize-y`} />
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-3">
        <button
          type="submit"
          disabled={phase === 'saving'}
          className="border border-emerald-500 bg-emerald-500 px-6 py-2.5 font-bold text-white transition-colors duration-200 hover:border-emerald-400 hover:bg-emerald-400 disabled:opacity-60"
        >
          {phase === 'saving' ? t.saving : t.save}
        </button>
        <button
          type="button"
          disabled={phase === 'saving'}
          onClick={() => {
            if (window.confirm(t.confirmDelete)) send({ action: 'delete' });
          }}
          className="border border-gray-700 bg-gray-900 px-6 py-2.5 font-semibold text-red-300 transition-colors duration-200 hover:border-red-500 disabled:opacity-60"
        >
          {t.delete}
        </button>
      </div>

      <p role="status" aria-live="polite" className="mt-3 text-sm">
        {phase === 'saved' && <span className="text-emerald-300">{message}</span>}
        {phase === 'error' && <span className="text-red-400">{t.errors[errorKey]}</span>}
      </p>
    </form>
  );
}
