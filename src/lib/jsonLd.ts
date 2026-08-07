/**
 * Serializa datos para incrustarlos en un <script type="application/ld+json">.
 *
 * `JSON.stringify` no escapa `<`, así que un valor que contuviera `</script>`
 * cerraría la etiqueta y lo que viniera detrás se interpretaría como HTML. Hoy
 * todos los datos del sitio son estáticos y propios, pero este es el punto que
 * se convierte en XSS almacenado en cuanto un texto venga de fuera (un CMS, una
 * API o traducciones externas), así que se escapa en origen.
 *
 * `<` es JSON válido y los parsers de datos estructurados lo leen igual.
 */
export function jsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}
