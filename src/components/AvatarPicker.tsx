'use client';

import { ReviewAvatar } from '@/components/ReviewAvatar';
import { AVATAR_KEYS, type AvatarKey } from '@/lib/reviewAvatars';

// Nombre corto + lo que simboliza cada avatar.
const copy = {
  es: {
    label: 'Elige tu avatar (opcional)',
    avatars: {
      sprout: ['Brote', 'Poco a poco'],
      moon: ['Luna', 'Gano mientras duermo'],
      sun: ['Sol', 'Siempre optimista'],
      clover: ['Trébol', 'Con suerte'],
      flame: ['Llama', 'Con muchas ganas'],
      shield: ['Escudo', 'Prudente'],
      compass: ['Brújula', 'Explorador'],
      ant: ['Hormiga', 'Constancia'],
    } satisfies Record<AvatarKey, [string, string]>,
  },
  en: {
    label: 'Pick your avatar (optional)',
    avatars: {
      sprout: ['Sprout', 'Little by little'],
      moon: ['Moon', 'Earning while I sleep'],
      sun: ['Sun', 'Always optimistic'],
      clover: ['Clover', 'Good luck'],
      flame: ['Flame', 'Full of drive'],
      shield: ['Shield', 'Careful'],
      compass: ['Compass', 'Explorer'],
      ant: ['Ant', 'Steady effort'],
    } satisfies Record<AvatarKey, [string, string]>,
  },
} as const;

/** Selector de avatar: cada dibujo con su nombre; pulsar el elegido otra vez lo quita. */
export function AvatarPicker({
  value,
  onChange,
  locale,
  name,
}: {
  value: string | null;
  onChange: (value: string | null) => void;
  locale: 'es' | 'en';
  /** Nombre escrito, para mostrar las iniciales si hiciera falta. */
  name?: string;
}) {
  const t = copy[locale];
  const selected = AVATAR_KEYS.find((k) => k === value);
  return (
    <fieldset>
      <legend className="mb-1.5 text-xs font-semibold uppercase tracking-wider text-gray-400">{t.label}</legend>
      <div className="grid grid-cols-4 gap-2 sm:grid-cols-8">
        {AVATAR_KEYS.map((key) => {
          const isSelected = value === key;
          const [short, meaning] = t.avatars[key];
          return (
            <button
              key={key}
              type="button"
              onClick={() => onChange(isSelected ? null : key)}
              aria-pressed={isSelected}
              aria-label={`${short}: ${meaning}`}
              title={`${short}: ${meaning}`}
              className={`flex flex-col items-center gap-1 border-2 p-1 text-[11px] font-medium transition-colors ${
                isSelected ? 'border-emerald-500 text-emerald-300' : 'border-transparent text-gray-400 hover:border-gray-600'
              }`}
            >
              <ReviewAvatar avatar={key} name={name ?? ''} className="h-12 w-12" />
              {short}
            </button>
          );
        })}
      </div>
      <p className="mt-2 min-h-4 text-xs text-gray-500" aria-live="polite">
        {selected ? `${t.avatars[selected][0]}: ${t.avatars[selected][1]}` : ''}
      </p>
    </fieldset>
  );
}
