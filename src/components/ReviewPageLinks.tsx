import { AppLogo } from '@/components/AppLogo';
import { hasReviewPage } from '@/data/appReviews';
import { getAppBySlug } from '@/data/methods';

/**
 * Enlace a la ficha de opiniones de cada app (que la tenga) mencionada en un artículo o una
 * comparativa. Da enlaces internos con un texto descriptivo ("Opiniones de usuarios de X") hacia
 * las fichas. No muestra nada si ninguna de las apps tiene ficha todavía.
 */
export function ReviewPageLinks({ slugs, locale }: { slugs: string[]; locale: string }) {
  const isEs = locale === 'es';
  const apps = [...new Set(slugs)]
    .filter(hasReviewPage)
    .map((slug) => getAppBySlug(slug)?.app)
    .filter((app): app is NonNullable<typeof app> => Boolean(app));
  if (apps.length === 0) return null;

  return (
    <aside aria-label={isEs ? 'Opiniones de usuarios' : 'User reviews'} className="my-10 space-y-3">
      {apps.map((app) => (
        <a
          key={app.slug}
          href={`/${locale}/opiniones/${app.slug}`}
          className="group flex items-center gap-4 border border-gray-200 bg-white p-4 transition-colors hover:border-emerald-500 dark:border-gray-800 dark:bg-gray-900/60 dark:hover:border-emerald-500"
        >
          <span className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden border border-gray-200 bg-gray-50 dark:border-gray-700 dark:bg-gray-900">
            <AppLogo domain={app.iconDomain ?? app.domain} iconUrl={app.iconUrl} name={app.name} size={36} decorative />
          </span>
          <span className="min-w-0 flex-1">
            <span className="block font-bold text-gray-900 group-hover:text-emerald-600 dark:text-gray-100 dark:group-hover:text-emerald-400">
              {isEs ? `Opiniones de usuarios de ${app.name}` : `${app.name} user reviews`}
            </span>
            <span className="block text-sm text-gray-500 dark:text-gray-400">
              {isEs
                ? 'Lee las estrellas y comentarios de quien ya la ha probado, o deja la tuya.'
                : 'Read the ratings and comments from people who tried it, or add yours.'}
            </span>
          </span>
          <span aria-hidden className="shrink-0 text-emerald-500">→</span>
        </a>
      ))}
    </aside>
  );
}
