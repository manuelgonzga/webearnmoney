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
 * `encodeURIComponent` importa: los dominios salen de los ficheros de datos,
 * pero sin escapar, uno con `&` inyectaría parámetros extra en la query.
 */
export function appIconUrl(domain: string, size = 128): string {
  return `/api/icon?domain=${encodeURIComponent(domain)}&sz=${size}`;
}
