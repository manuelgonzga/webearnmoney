type Props = {
  /** Misma valoración pública que muestra la tarjeta de la home */
  rating: { score: number; count: string; source: string };
  locale: string;
  size?: number;
};

const STAR_POINTS: [number, number][] = [
  [12, 2], [15.09, 8.26], [22, 9.27], [17, 14.14], [18.18, 21.02],
  [12, 17.77], [5.82, 21.02], [7, 14.14], [2, 9.27], [8.91, 8.26],
];
/** Ancho de la celda de una estrella (24) + separación (6), en unidades del viewBox */
const STEP = 30;
/** El trazado ocupa x ∈ [2, 22] dentro de su celda de 24 */
const STAR_INSET = 2;
const STAR_SPAN = 20;

/**
 * El desplazamiento va horneado en las coordenadas, no en un `transform`:
 * un `transform` en el path también desplaza el gradiente userSpaceOnUse,
 * y cada estrella acabaría recibiéndolo desde su propio origen (todas llenas).
 */
const starPath = (dx: number) =>
  `M${STAR_POINTS.map(([x, y]) => `${Number((x + dx).toFixed(2))} ${y}`).join(' ')}Z`;

export function RatingStars({ rating, locale, size = 18 }: Props) {
  const isEs = locale === 'es';
  const score = Math.max(0, Math.min(5, rating.score));
  const scoreLabel = isEs ? score.toFixed(1).replace('.', ',') : score.toFixed(1);

  // Id estable por valoración: evita colisiones si hay varias en la misma página
  const uid = `rs-${String(score).replace('.', '-')}`;

  const label = rating.count
    ? isEs
      ? `${scoreLabel} de 5 · ${rating.count} reseñas en ${rating.source}`
      : `${scoreLabel} out of 5 · ${rating.count} reviews on ${rating.source}`
    : isEs
      ? `${scoreLabel} de 5 · valoración pública en ${rating.source}`
      : `${scoreLabel} out of 5 · public rating on ${rating.source}`;

  const totalWidth = STEP * 4 + 24;

  // Corte por estrella, no sobre el ancho total: 4,4 = 4 llenas + 40% de la quinta.
  // (Repartirlo linealmente sobre la fila metería los huecos en la cuenta.)
  const full = Math.floor(score);
  const frac = score - full;
  const cutoff = full * STEP + (frac > 0 ? STAR_INSET + frac * STAR_SPAN : 0);
  const stop = `${Number((cutoff / totalWidth).toFixed(4))}`;

  return (
    <div className="relative inline-flex group">
      <div className="inline-flex items-center gap-2 cursor-help" tabIndex={0} role="img" aria-label={label}>
        <svg
          width={(totalWidth / 24) * size}
          height={size}
          viewBox={`0 0 ${totalWidth} 24`}
          fill="none"
          className="shrink-0 overflow-visible"
          aria-hidden="true"
        >
          <defs>
            {/*
              userSpaceOnUse: sin esto el gradiente se aplicaría por estrella
              (cada una con su propio 0-100%) en vez de a lo largo de la fila.
            */}
            <linearGradient id={`${uid}-fill`} gradientUnits="userSpaceOnUse" x1="0" y1="0" x2={totalWidth} y2="0">
              <stop offset={stop} stopColor="#fbbf24" />
              <stop offset={stop} stopColor="#fbbf24" stopOpacity="0" />
            </linearGradient>
          </defs>

          {/* Capa 1: contorno de las 5 estrellas (gris, adaptado al tema) */}
          <g className="text-gray-300 dark:text-gray-600" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round">
            {[0, 1, 2, 3, 4].map((i) => (
              <path key={i} d={starPath(i * STEP)} fill="none" />
            ))}
          </g>

          {/* Capa 2: relleno ámbar recortado en la nota exacta */}
          <g fill={`url(#${uid}-fill)`} stroke={`url(#${uid}-fill)`} strokeWidth="1.5" strokeLinejoin="round">
            {[0, 1, 2, 3, 4].map((i) => (
              <path key={i} d={starPath(i * STEP)} />
            ))}
          </g>
        </svg>
        <span className="text-sm font-bold text-gray-700 dark:text-gray-300">{scoreLabel}</span>
      </div>

      {/* Tooltip: de dónde vienen las estrellas */}
      <div
        role="tooltip"
        className="pointer-events-none absolute left-0 bottom-full mb-2 z-20 w-max max-w-xs opacity-0 translate-y-1 transition-all duration-150 group-hover:opacity-100 group-hover:translate-y-0 group-focus-within:opacity-100 group-focus-within:translate-y-0"
      >
        <div className="rounded-lg bg-gray-900 dark:bg-gray-700 px-3 py-2 text-xs text-white shadow-lg">
          <span className="font-semibold">{scoreLabel}/5</span>
          {rating.count && (
            <>
              {' · '}
              {isEs ? `${rating.count} reseñas` : `${rating.count} reviews`}
            </>
          )}
          <div className="text-gray-300 dark:text-gray-400 mt-0.5">
            {isEs ? `Fuente: ${rating.source}` : `Source: ${rating.source}`}
          </div>
        </div>
      </div>
    </div>
  );
}
