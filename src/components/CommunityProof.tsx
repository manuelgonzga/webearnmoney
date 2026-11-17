import { getTestimonials, getTotalComments, type Testimonial } from '@/lib/youtubeCommunity';
import { CommentCounter } from './CommentCounter';
import { MarqueeHold } from './MarqueeHold';
import { canarina } from '@/lib/fonts';
import Image from 'next/image';
import type { ReactNode } from 'react';

/**
 * Prueba social de la home, justo bajo la cinta de logos: un título corto con el
 * número real de comentarios y dos cintas lentas en sentidos opuestos:
 *  1. comentarios cortos, en píldoras de una línea (todas miden lo mismo);
 *  2. comentarios largos, en tarjetas anchas.
 * Los datos vienen de la API de YouTube; si faltan, la sección no se muestra.
 */

// Hasta este largo un comentario va en la cinta de píldoras; a partir de aquí, en la de tarjetas.
const MAX_PILL_CHARS = 100;

/** Envoltorio clicable: lleva al artículo del vídeo donde se escribió el comentario. Las copias
 *  duplicadas de la cinta (hidden) no entran en el orden de tabulación. Si el vídeo no
 *  tiene artículo, se pinta igual pero sin enlace. */
function Wrap({
  t,
  locale,
  hidden,
  className,
  children,
}: {
  t: Testimonial;
  locale: string;
  hidden: boolean;
  className: string;
  children: ReactNode;
}) {
  if (!t.slug) return <div className={className}>{children}</div>;
  return (
    <a
      href={`/${locale}/blog/${t.slug}`}
      tabIndex={hidden ? -1 : undefined}
      className={`${className} transition-colors hover:border-emerald-300 dark:hover:border-emerald-700`}
    >
      {children}
    </a>
  );
}

function Pill({ t, locale, hidden }: { t: Testimonial; locale: string; hidden: boolean }) {
  return (
    <Wrap
      t={t}
      locale={locale}
      hidden={hidden}
      className="flex shrink-0 items-center gap-3 whitespace-nowrap rounded-full border border-gray-100 bg-white/70 py-2 pl-5 pr-4 dark:border-gray-800 dark:bg-gray-900/60"
    >
      <figure className="contents">
        <blockquote className="text-sm text-gray-700 dark:text-gray-200">“{t.text}”</blockquote>
        <figcaption className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
          {t.author}
        </figcaption>
      </figure>
    </Wrap>
  );
}

function LongCard({ t, locale, hidden }: { t: Testimonial; locale: string; hidden: boolean }) {
  return (
    // Todas las tarjetas de la fila miden lo mismo (manda la de la frase más larga);
    // la frase va centrada y el nombre siempre abajo.
    <Wrap
      t={t}
      locale={locale}
      hidden={hidden}
      className="flex w-80 shrink-0 flex-col rounded-2xl border border-gray-100 bg-white/70 p-4 dark:border-gray-800 dark:bg-gray-900/60 sm:w-96"
    >
      <figure className="contents">
        <div className="flex flex-1 items-center">
          <blockquote className="whitespace-normal break-words text-[13px] leading-relaxed text-gray-700 dark:text-gray-200">
            “{t.text}”
          </blockquote>
        </div>
        <figcaption className="mt-3 truncate text-xs font-semibold text-emerald-700 dark:text-emerald-400">
          {t.author}
        </figcaption>
      </figure>
    </Wrap>
  );
}

/** Una cinta. La pista lleva la lista 4 veces (2 por mitad) para que el bucle de -50 %
 *  no deje huecos ni en pantallas anchas; solo la primera copia es visible para
 *  lectores de pantalla. */
function Strip({ className, render }: { className: string; render: (k: number) => ReactNode }) {
  return (
    <div className="-my-2 overflow-hidden py-2 [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
      <div className={`${className} flex w-max gap-3 pr-3`}>
        {render(0)}
        <div aria-hidden className="contents">{render(1)}</div>
        <div aria-hidden className="contents">{render(2)}{render(3)}</div>
      </div>
    </div>
  );
}

export async function CommunityProof({ locale }: { locale: string }) {
  const [all, total] = await Promise.all([getTestimonials(locale), getTotalComments()]);
  const short = all.filter((t) => t.text.length <= MAX_PILL_CHARS);
  const long = all.filter((t) => t.text.length > MAX_PILL_CHARS);
  if (short.length < 4) return null; // con tan pocos, la cinta se vería vacía

  const isEs = locale === 'es';
  // Redondeado hacia abajo a la decena, para que el "+" siempre sea verdad.
  const count = Math.floor(total / 10) * 10;

  return (
    <section
      aria-label={isEs ? 'Comentarios de la comunidad' : 'Community comments'}
      className="relative overflow-hidden pb-4 pt-8"
    >
      {/* Franja de foto a todo lo ancho con el título y el texto sobrepuestos encima.
          La foto es el fondo absoluto; el texto va en flujo normal con min-height,
          así que en móvil (donde el párrafo ocupa más líneas) la franja crece en vez
          de recortar el texto, y en pantallas anchas queda fina. */}
      <div className="relative mb-6 min-h-28 w-full overflow-hidden sm:min-h-36 md:min-h-44">
        <Image
          src="https://images.unsplash.com/photo-1687360441027-27e70655b27e?w=1600&q=80&fit=crop&crop=faces,center"
          alt={isEs ? 'Gente sonriendo mientras mira el móvil' : 'People smiling while looking at their phones'}
          fill
          className="object-cover"
          sizes="100vw"
        />
        {/* Oscurece la foto para que el texto blanco encima se lea bien */}
        <div className="absolute inset-0 bg-black/55" />

        <div className="relative z-10 flex flex-col items-center justify-center px-4 py-5 text-center">
          <h2 className={`${canarina.className} text-lg leading-tight text-white sm:text-xl md:text-2xl`}>
            {count >= 10 ? (
              <>
                <span className="text-emerald-400">
                  +<CommentCounter value={count} />
                </span>{' '}
                {isEs ? 'comentarios de gente real' : 'comments from real people'}
              </>
            ) : isEs ? (
              'Lo que dice la gente'
            ) : (
              'What people say'
            )}
          </h2>

          {/* Explica la mascota: las hormigas del fondo de la web somos nosotros */}
          <p className="mx-auto mt-2 max-w-xl text-xs leading-relaxed text-white/85 sm:text-sm">
            {isEs ? (
              <>
                Estas <span className="font-semibold text-emerald-300">hormiguitas</span> que caminan por la web
                somos todos nosotros: cada uno aporta su granito y entre todos hacemos camino. Gracias por ser parte
                del hormiguero 🐜
              </>
            ) : (
              <>
                These little <span className="font-semibold text-emerald-300">ants</span> walking across the site
                are all of us: everyone adds their grain, and together we make a path. Thank you for being part of
                the colony 🐜
              </>
            )}
          </p>
        </div>
      </div>

      <MarqueeHold className="marquee-pause mt-6 space-y-3 select-none [-webkit-touch-callout:none]">
        {/* Cortos: se mueven hacia la derecha */}
        <Strip
          className="animate-marquee-slow-reverse"
          render={(k) => short.map((t) => <Pill key={`${k}-${t.id}`} t={t} locale={locale} hidden={k > 0} />)}
        />
        {/* Largos: en sentido contrario y más despacio, porque hay más que leer */}
        {long.length >= 3 && (
          <Strip
            className="animate-marquee-long"
            render={(k) => long.map((t) => <LongCard key={`${k}-${t.id}`} t={t} locale={locale} hidden={k > 0} />)}
          />
        )}
      </MarqueeHold>

      <p className="mt-3 px-4 text-center text-[11px] leading-snug text-gray-400 dark:text-gray-500">
        {isEs ? 'Comentarios públicos de YouTube · ' : 'Public YouTube comments · '}
        {!isEs && all.some((t) => t.translated) && 'auto-translated · '}
        <a
          href="https://www.youtube.com/t/terms"
          target="_blank"
          rel="noopener noreferrer"
          className="underline hover:text-gray-600 dark:hover:text-gray-300"
        >
          {isEs ? 'Términos de YouTube' : 'YouTube Terms'}
        </a>
        {' · '}
        <a
          href={`/${locale}/privacy#youtube-comments`}
          className="underline hover:text-gray-600 dark:hover:text-gray-300"
        >
          {isEs ? 'Privacidad' : 'Privacy'}
        </a>
      </p>
    </section>
  );
}
