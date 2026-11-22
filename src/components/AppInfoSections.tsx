import { AppLogo } from '@/components/AppLogo';
import type { AppInfo } from '@/data/appReviews';

export interface AppAlternative {
  slug: string;
  name: string;
  domain: string;
  iconUrl?: string;
  href: string;
  /** Texto del enlace: "Ver opiniones" si tiene página propia, "Ver artículos" si no. */
  cta: string;
}

const copy = {
  es: {
    nav: [
      ['resumen', 'Resumen'],
      ['preguntas', 'Preguntas frecuentes'],
      ['seguridad', 'Seguridad y privacidad'],
      ['alternativas', 'Alternativas'],
    ],
    summary: 'Resumen rápido',
    needs: 'Qué necesitas',
    consider: 'A tener en cuenta',
    faq: 'Preguntas frecuentes',
    security: 'Seguridad y privacidad',
    says: 'Lo que afirma la empresa',
    know: 'Lo que conviene saber',
    alternatives: (app: string) => `Alternativas a ${app}`,
    alternativesNote: 'Aplicaciones de la misma categoría. La lista no implica ninguna recomendación.',
    sources: 'Fuentes',
    fix: '¿Algún dato incorrecto o quieres que se corrija o retire algo de esta ficha? Escribe a',
    fixTail: 'y lo revisamos en un plazo máximo de 7 días.',
    checked: (d: string) => `Información de las páginas oficiales de la app, comprobada el ${d}. Sus condiciones pueden cambiar: consúltalas antes de registrarte.`,
    dateLocale: 'es-ES',
  },
  en: {
    nav: [
      ['resumen', 'Summary'],
      ['preguntas', 'FAQ'],
      ['seguridad', 'Security & privacy'],
      ['alternativas', 'Alternatives'],
    ],
    summary: 'Quick summary',
    needs: 'What you need',
    consider: 'Things to keep in mind',
    faq: 'Frequently asked questions',
    security: 'Security and privacy',
    says: 'What the company states',
    know: 'Good to know',
    alternatives: (app: string) => `Alternatives to ${app}`,
    alternativesNote: "Apps in the same category. The list doesn't imply any recommendation.",
    sources: 'Sources',
    fix: 'Spotted an incorrect detail, or want something on this page corrected or removed? Write to',
    fixTail: 'and we will review it within 7 days at most.',
    checked: (d: string) => `Information from the app's official pages, checked on ${d}. Its terms may change: check them before signing up.`,
    dateLocale: 'en-US',
  },
} as const;

const card = 'border border-gray-800 bg-gray-900/60 p-5 sm:p-6';
const h2 = 'mb-4 text-2xl font-bold text-gray-100';

function Bullets({ items, mark, markClass }: { items: string[]; mark: string; markClass: string }) {
  return (
    <ul className="space-y-2.5">
      {items.map((item) => (
        <li key={item} className="flex gap-2.5 text-sm leading-relaxed text-gray-300">
          <span aria-hidden className={`mt-0.5 shrink-0 font-bold ${markClass}`}>{mark}</span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

/**
 * Información neutral de la app, bajo las opiniones de usuarios para no eclipsarlas:
 * resumen, preguntas frecuentes (acordeón cerrado), seguridad y privacidad, y alternativas.
 */
export function AppInfoSections({
  info,
  locale,
  appName,
  sources,
  checkedAt,
  alternatives,
}: {
  info: AppInfo;
  locale: 'es' | 'en';
  appName: string;
  sources: { label: string; url: string }[];
  checkedAt: string;
  alternatives: AppAlternative[];
}) {
  const t = copy[locale];
  const checkedDate = new Date(checkedAt).toLocaleDateString(t.dateLocale, {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <div className="mt-14 border-t border-gray-800 pt-8">
      <nav aria-label={appName} className="mb-10 flex flex-wrap gap-2">
        {t.nav.map(([id, label]) => (
          <a
            key={id}
            href={`#${id}`}
            className="border border-gray-700 bg-gray-900 px-3 py-1.5 text-sm font-medium text-gray-300 transition-colors hover:border-emerald-500 hover:text-emerald-300"
          >
            {label}
          </a>
        ))}
      </nav>

      {/* ── Resumen rápido ── */}
      <section id="resumen" className="mb-14 scroll-mt-24" aria-labelledby="resumen-t">
        <h2 id="resumen-t" className={h2}>{t.summary}</h2>
        <div className="grid gap-4 md:grid-cols-2">
          <div className={card}>
            <h3 className="mb-3 text-sm font-bold uppercase tracking-wider text-gray-300">{t.needs}</h3>
            <Bullets items={info.needs} mark="✓" markClass="text-emerald-400" />
          </div>
          <div className={card}>
            <h3 className="mb-3 text-sm font-bold uppercase tracking-wider text-gray-300">{t.consider}</h3>
            <Bullets items={info.consider} mark="•" markClass="text-amber-400" />
          </div>
        </div>
      </section>

      {/* ── Preguntas frecuentes (acordeón cerrado por defecto) ── */}
      <section id="preguntas" className="mb-14 scroll-mt-24" aria-labelledby="preguntas-t">
        <h2 id="preguntas-t" className={h2}>{t.faq}</h2>
        <div className="divide-y divide-gray-800 border border-gray-800 bg-gray-900/60">
          {info.faq.map((item) => (
            <details key={item.q} className="group">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 font-semibold text-gray-100 transition-colors hover:text-emerald-300 [&::-webkit-details-marker]:hidden">
                {item.q}
                <span aria-hidden className="shrink-0 text-xl leading-none text-gray-500 transition-transform group-open:rotate-45">+</span>
              </summary>
              <p className="px-5 pb-5 text-sm leading-relaxed text-gray-400">{item.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* ── Seguridad y privacidad ── */}
      <section id="seguridad" className="mb-14 scroll-mt-24" aria-labelledby="seguridad-t">
        <h2 id="seguridad-t" className={h2}>{t.security}</h2>
        <div className="grid gap-4 md:grid-cols-2">
          <div className={card}>
            <h3 className="mb-3 text-sm font-bold uppercase tracking-wider text-gray-300">{t.says}</h3>
            <Bullets items={info.security.says} mark="›" markClass="text-emerald-400" />
          </div>
          <div className={card}>
            <h3 className="mb-3 text-sm font-bold uppercase tracking-wider text-gray-300">{t.know}</h3>
            <Bullets items={info.security.know} mark="•" markClass="text-amber-400" />
          </div>
        </div>
        <p className="mt-4 text-xs leading-relaxed text-gray-500">{t.checked(checkedDate)}</p>
        <p className="mt-2 text-xs leading-relaxed text-gray-500">
          {t.fix}{' '}
          <a href="mailto:contactomglezg@gmail.com" className="underline-offset-2 hover:text-emerald-300 hover:underline">
            contactomglezg@gmail.com
          </a>{' '}
          {t.fixTail}
        </p>
        <p className="mt-2 text-xs text-gray-500">
          {t.sources}:{' '}
          {sources.map((s, i) => (
            <span key={s.url}>
              {i > 0 && ' · '}
              <a href={s.url} target="_blank" rel="noopener noreferrer nofollow" className="underline-offset-2 hover:text-emerald-300 hover:underline">
                {s.label}
              </a>
            </span>
          ))}
        </p>
      </section>

      {/* ── Alternativas ── */}
      {alternatives.length > 0 && (
        <section id="alternativas" className="scroll-mt-24" aria-labelledby="alternativas-t">
          <h2 id="alternativas-t" className="mb-1 text-2xl font-bold text-gray-100">{t.alternatives(appName)}</h2>
          <p className="mb-4 text-sm text-gray-500">{t.alternativesNote}</p>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {alternatives.map((alt) => (
              <li key={alt.slug}>
                <a
                  href={alt.href}
                  className="group flex h-full items-center gap-3 border border-gray-800 bg-gray-900/60 p-4 transition-colors hover:border-emerald-500"
                >
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden border border-gray-700 bg-gray-900">
                    <AppLogo domain={alt.domain} iconUrl={alt.iconUrl} name={alt.name} size={36} />
                  </span>
                  <span className="min-w-0">
                    <span className="block truncate font-semibold text-gray-100 group-hover:text-emerald-300">{alt.name}</span>
                    <span className="text-xs text-emerald-400">{alt.cta} →</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
