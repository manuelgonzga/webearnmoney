/**
 * Formatea un recuento como "+N", redondeando hacia abajo para que el "+" sea siempre cierto
 * (47 → +45, 123 → +120). Por debajo de 10 se deja el número exacto.
 */
export function plusCount(n: number): string {
  const rounded = n >= 100 ? Math.floor(n / 10) * 10 : n >= 10 ? Math.floor(n / 5) * 5 : n;
  return `+${rounded}`;
}
