/**
 * URL del icono de una app a partir de su dominio.
 *
 * Antes se usaba `https://logo.clearbit.com/{dominio}` como fuente primaria, con
 * los favicons de Google solo como respaldo. Clearbit retiró su Logo API y el
 * host dejó de resolver en DNS, así que cada tarjeta gastaba una petición
 * condenada a fallar (500 en local, 502 en producción) antes de caer al
 * respaldo: de ahí el cuadrado gris pulsante y el icono entrando de golpe.
 *
 * Ahora pasa por /api/icon (mismo origen) en vez de pedir directo a
 * google.com/s2/favicons: ese dominio está en varias listas de filtros de
 * ad-blockers como "tracking", así que muchos usuarios veían el icono
 * bloqueado de forma intermitente según su extensión. El proxy same-origin
 * esquiva el bloqueo por dominio.
 *
 * El dominio va en el path (/api/icon/pawns.app), no en `?domain=`: con
 * query string la CDN sirvió el mismo favicon cacheado para dominios
 * distintos (honeygain.com mostraba el icono de pawns.app). Con el dominio
 * en el path cada icono tiene una URL propia y no puede colisionar.
 *
 * `encodeURIComponent` importa: los dominios salen de los ficheros de datos,
 * pero sin escapar, uno con `/` rompería el segmento de ruta.
 */
export function appIconUrl(domain: string, size = 128): string {
  return `/api/icon/${encodeURIComponent(domain)}?sz=${size}`;
}
