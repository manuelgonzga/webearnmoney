/**
 * URL del icono de una app a partir de su dominio.
 *
 * Antes se usaba `https://logo.clearbit.com/{dominio}` como fuente primaria, con
 * los favicons de Google solo como respaldo. Clearbit retiró su Logo API y el
 * host dejó de resolver en DNS, así que cada tarjeta gastaba una petición
 * condenada a fallar (500 en local, 502 en producción) antes de caer al
 * respaldo: de ahí el cuadrado gris pulsante y el icono entrando de golpe.
 * Ahora el respaldo es la única fuente, que es justo lo que ya se veía.
 *
 * `encodeURIComponent` importa: los dominios salen de los ficheros de datos,
 * pero sin escapar, uno con `&` inyectaría parámetros en la query de Google.
 */
export function appIconUrl(domain: string, size = 128): string {
  return `https://www.google.com/s2/favicons?domain=${encodeURIComponent(domain)}&sz=${size}`;
}
