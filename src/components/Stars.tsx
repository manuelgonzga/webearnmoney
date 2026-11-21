/** Estrellas de solo lectura, con relleno parcial (p. ej. 3,5 de 5). */
export function Stars({
  value,
  label,
  className = 'text-lg',
}: {
  value: number;
  label: string;
  className?: string;
}) {
  const pct = Math.max(0, Math.min(100, (value / 5) * 100));
  return (
    <span role="img" aria-label={label} className={`relative inline-block whitespace-nowrap leading-none ${className}`}>
      <span aria-hidden className="text-gray-700">★★★★★</span>
      <span aria-hidden className="absolute left-0 top-0 overflow-hidden whitespace-nowrap text-amber-400" style={{ width: `${pct}%` }}>
        ★★★★★
      </span>
    </span>
  );
}
