import { getTopRecentArticles } from '@/lib/youtubeCommunity';
import { ArticleCard } from './ArticleCard';
import { canarina } from '@/lib/fonts';

/**
 * Pequeña sección bajo la prueba social de la home: los 3 artículos cuyo vídeo, entre los
 * publicados recientemente, tiene más visitas en YouTube. Si no hay clave de API o no hay
 * suficientes datos, la sección simplemente no se muestra (igual que CommunityProof).
 *
 * Layout en "L": el titular (Canarina) ancla a la izquierda contra una línea vertical, las
 * tres tarjetas numeradas (01/02/03, como un ranking) fluyen a su derecha. El contenedor es
 * más ancho que el resto de la home para no dejar huecos muertos en pantallas grandes.
 */
export async function TopArticlesThisMonth({ locale }: { locale: string }) {
  const top = await getTopRecentArticles();
  if (top.length === 0) return null;

  const isEs = locale === 'es';

  return (
    <section aria-label={isEs ? 'Lo más visto del momento' : 'Trending right now'} className="px-6 pb-10 pt-2 sm:px-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 md:flex-row md:gap-10">
        <div className="flex shrink-0 flex-col gap-5 md:w-56 md:justify-between md:border-l-2 md:border-emerald-500 md:pl-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-gray-400 dark:text-gray-500">
              {isEs ? 'Ahora mismo' : 'Right now'}
            </p>
            <h2 className={`${canarina.className} mt-2 text-3xl leading-[1.05] text-gray-900 dark:text-gray-100 md:text-4xl`}>
              {isEs ? (
                <>
                  Lo que más <span className="text-emerald-500">está enganchando</span>
                </>
              ) : (
                <>
                  What&apos;s got <span className="text-emerald-500">everyone hooked</span>
                </>
              )}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-gray-500 dark:text-gray-400">
              {isEs
                ? 'El ranking real de los últimos 3 meses, según las visitas en YouTube. Nada de opiniones mías: lo decidís vosotros.'
                : "The real ranking from the last 3 months, based on YouTube views. Not my opinion: you decide."}
            </p>
          </div>

          <a
            href={`/${locale}/blog`}
            className="group inline-flex items-center gap-1.5 text-sm font-bold text-emerald-600 dark:text-emerald-400 hover:gap-2.5 transition-all duration-200"
          >
            {isEs ? 'Ver todos los artículos' : 'See all articles'}
            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24"
              fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </a>
        </div>

        <div className="grid flex-1 grid-cols-1 gap-6 sm:grid-cols-3 sm:gap-8">
          {top.map((article, i) => (
            <div key={article.slug} className="relative">
              <span
                className={`${canarina.className} pointer-events-none absolute -left-2 -top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-emerald-500 text-sm text-white shadow-lg shadow-emerald-500/30`}
              >
                {i + 1}
              </span>
              <ArticleCard article={article} locale={locale} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
