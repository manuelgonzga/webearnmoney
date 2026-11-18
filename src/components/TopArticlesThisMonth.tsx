import { getTopRecentArticles } from '@/lib/youtubeCommunity';
import Link from 'next/link';
import Image from 'next/image';
import { canarina } from '@/lib/fonts';

/**
 * Pequeña sección bajo la prueba social de la home: los 3 artículos cuyo vídeo, entre los
 * publicados recientemente, tiene más likes. Si no hay clave de API o no hay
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
                ? 'El ranking real de los últimos 3 meses, según los likes que ha recibido cada artículo. Nada de opiniones mías: lo decidís vosotros.'
                : 'The real ranking from the last 3 months, based on the likes each article has received. Not my opinion: you decide.'}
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
          {top.map((article, i) => {
            const content = isEs ? article.es : article.en;
            return (
              <Link
                key={article.slug}
                href={`/${locale}/blog/${article.slug}`}
                className="group flex flex-col border border-gray-200 bg-white transition-colors duration-200 hover:border-emerald-500 dark:border-gray-800 dark:bg-gray-900/60 dark:hover:border-emerald-500"
              >
                <div className="relative aspect-video w-full overflow-hidden bg-gray-100 dark:bg-gray-800">
                  {article.youtubeId && (
                    <Image
                      src={`https://img.youtube.com/vi/${article.youtubeId}/maxresdefault.jpg`}
                      alt={content.title}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      sizes="(max-width: 640px) 100vw, 33vw"
                    />
                  )}
                  <span
                    className={`${canarina.className} absolute left-0 top-0 flex h-8 w-8 items-center justify-center bg-emerald-500 text-sm text-white`}
                  >
                    {i + 1}
                  </span>
                </div>
                <div className="flex flex-1 flex-col px-4 pb-3.5 pt-3.5">
                  <h3 className="text-[15px] font-bold leading-snug text-gray-900 transition-colors duration-200 line-clamp-2 group-hover:text-emerald-600 dark:text-gray-100 dark:group-hover:text-emerald-400">
                    {content.title}
                  </h3>
                  <p className="mt-2 flex-1 text-[13px] leading-relaxed text-gray-500 line-clamp-2 dark:text-gray-400">
                    {content.excerpt}
                  </p>
                  <div className="mt-4 flex items-center justify-between border-t border-gray-100 pt-3 dark:border-gray-800">
                    <time dateTime={article.publishedAt} className="text-[11px] font-medium text-gray-400 dark:text-gray-500">
                      {new Date(article.publishedAt).toLocaleDateString(isEs ? 'es-ES' : 'en-US', {
                        year: 'numeric',
                        month: 'short',
                        day: 'numeric',
                      })}
                    </time>
                    <span className="inline-flex items-center gap-1.5 text-[13px] font-bold text-emerald-600 transition-all duration-200 group-hover:gap-2.5 dark:text-emerald-400">
                      {isEs ? 'Ver artículo' : 'View article'}
                      <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24"
                        fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="9 18 15 12 9 6" />
                      </svg>
                    </span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
