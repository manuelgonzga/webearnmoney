import { isAvatarKey, type AvatarKey } from '@/lib/reviewAvatars';

/**
 * Ojitos y mejillas compartidos por los avatares con cara, para que se vean de la misma familia.
 * `y` es la altura de los ojos y `dx` la separación respecto al centro (`cx`).
 */
function Eyes({ cx = 24, y = 26, dx = 5, r = 2 }: { cx?: number; y?: number; dx?: number; r?: number }) {
  return (
    <g>
      <circle cx={cx - dx} cy={y} r={r} fill="#1f2937" />
      <circle cx={cx + dx} cy={y} r={r} fill="#1f2937" />
      <circle cx={cx - dx + 0.7} cy={y - 0.7} r={0.7} fill="#fff" />
      <circle cx={cx + dx + 0.7} cy={y - 0.7} r={0.7} fill="#fff" />
    </g>
  );
}

function Cheeks({ cx = 24, y = 30, dx = 9 }: { cx?: number; y?: number; dx?: number }) {
  return (
    <g fill="#fda4af" opacity="0.85">
      <circle cx={cx - dx} cy={y} r="2.2" />
      <circle cx={cx + dx} cy={y} r="2.2" />
    </g>
  );
}

function Smile({ cx = 24, y = 31, w = 3 }: { cx?: number; y?: number; w?: number }) {
  return (
    <path
      d={`M${cx - w} ${y} Q${cx} ${y + 3.2} ${cx + w} ${y}`}
      fill="none"
      stroke="#1f2937"
      strokeWidth="1.3"
      strokeLinecap="round"
    />
  );
}

/** Dibujos de los avatares (cuadrados, 48×48). La clave es la que se guarda en la base de datos. */
const ART: Record<AvatarKey, { bg: string; art: React.ReactNode }> = {
  // Brote: crecer poco a poco.
  sprout: {
    bg: '#dcfce7',
    art: (
      <g>
        <path d="M24 31 V19" stroke="#15803d" strokeWidth="2.2" strokeLinecap="round" fill="none" />
        <path d="M24 22 Q13 22 12 11 Q23 11 24 22 Z" fill="#22c55e" stroke="#15803d" strokeWidth="1.1" strokeLinejoin="round" />
        <path d="M24 19 Q35 19 36 8 Q25 8 24 19 Z" fill="#4ade80" stroke="#15803d" strokeWidth="1.1" strokeLinejoin="round" />
        <polygon points="13,31 35,31 32,43 16,43" fill="#ea580c" />
        <rect x="11" y="29" width="26" height="5" rx="1.5" fill="#c2410c" />
        <Eyes y={37} dx={4} r={1.4} />
        <path d="M21.5 40 Q24 42.4 26.5 40" fill="none" stroke="#7c2d12" strokeWidth="1.1" strokeLinecap="round" />
      </g>
    ),
  },
  // Luna dormida: ganar mientras duermes.
  moon: {
    bg: '#312e81',
    art: (
      <g>
        <circle cx="23" cy="26" r="15" fill="#fde68a" />
        <circle cx="32" cy="20" r="13.5" fill="#312e81" />
        <path d="M15 27 Q18 30 21 27" fill="none" stroke="#92400e" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M17 34 Q20.5 37 24 34" fill="none" stroke="#92400e" strokeWidth="1.3" strokeLinecap="round" />
        <circle cx="14" cy="32" r="2" fill="#fda4af" opacity="0.8" />
        <text x="30" y="14" fontSize="8" fontWeight="800" fill="#c7d2fe" fontFamily="system-ui, sans-serif">z</text>
        <text x="36" y="9" fontSize="6" fontWeight="800" fill="#c7d2fe" fontFamily="system-ui, sans-serif">z</text>
        <polygon points="38,32 39.2,35 42,36 39.2,37 38,40 36.8,37 34,36 36.8,35" fill="#fef9c3" />
        <circle cx="8" cy="10" r="1.2" fill="#fef9c3" />
        <circle cx="42" cy="22" r="1" fill="#fef9c3" />
      </g>
    ),
  },
  // Sol sonriente: optimismo.
  sun: {
    bg: '#fef9c3',
    art: (
      <g>
        <g stroke="#f59e0b" strokeWidth="3" strokeLinecap="round">
          <line x1="39" y1="24" x2="44" y2="24" />
          <line x1="34.6" y1="13.4" x2="38.1" y2="9.9" />
          <line x1="24" y1="9" x2="24" y2="4" />
          <line x1="13.4" y1="13.4" x2="9.9" y2="9.9" />
          <line x1="9" y1="24" x2="4" y2="24" />
          <line x1="13.4" y1="34.6" x2="9.9" y2="38.1" />
          <line x1="24" y1="39" x2="24" y2="44" />
          <line x1="34.6" y1="34.6" x2="38.1" y2="38.1" />
        </g>
        <circle cx="24" cy="24" r="12.5" fill="#fbbf24" stroke="#d97706" strokeWidth="1.2" />
        <Eyes y={22} dx={4.8} />
        <Smile y={27} w={4} />
        <Cheeks y={27} dx={8.3} />
      </g>
    ),
  },
  // Trébol de cuatro hojas: suerte.
  clover: {
    bg: '#dcfce7',
    art: (
      <g>
        <path d="M24 26 Q26 36 31 44" stroke="#15803d" strokeWidth="2.2" fill="none" strokeLinecap="round" />
        <g transform="translate(24 23)" fill="#22c55e" stroke="#15803d" strokeWidth="1.1" strokeLinejoin="round">
          {[0, 90, 180, 270].map((angle) => (
            <path
              key={angle}
              d="M0 -2 C-9 -2 -11 -14 -4.5 -15 C-2 -15.4 0 -13 0 -11 C0 -13 2 -15.4 4.5 -15 C11 -14 9 -2 0 -2 Z"
              transform={`rotate(${angle})`}
            />
          ))}
        </g>
        <circle cx="24" cy="23" r="2.4" fill="#bbf7d0" />
      </g>
    ),
  },
  // Llama: muchas ganas.
  flame: {
    bg: '#ffedd5',
    art: (
      <g>
        <path
          d="M24 5 C28 14 38 18 36 30 C35 38 29 43 24 43 C19 43 13 38 12 30 C11 22 18 20 20 12 C22 14 23 10 24 5 Z"
          fill="#f97316"
          stroke="#c2410c"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
        <path d="M24 22 C27 27 31 29 30 35 C29 39 26 41 24 41 C22 41 19 39 18 35 C17 29 22 27 24 22 Z" fill="#fde047" />
        <Eyes y={34} dx={3.4} r={1.5} />
        <Smile y={37} w={2.6} />
      </g>
    ),
  },
  // Escudo con corazón: prudencia, cuidar lo tuyo.
  shield: {
    bg: '#e0f2fe',
    art: (
      <g>
        <path
          d="M24 5 L39 10.5 V24 C39 33 32.5 40 24 43 C15.5 40 9 33 9 24 V10.5 Z"
          fill="#0ea5e9"
          stroke="#0369a1"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <path d="M24 12 L33 15.4 V24 C33 29.5 29.3 34 24 36.2 C18.7 34 15 29.5 15 24 V15.4 Z" fill="#38bdf8" />
        <path
          d="M24 33 C15.5 27 17 19.5 21 19.5 C23 19.5 24 21 24 22.5 C24 21 25 19.5 27 19.5 C31 19.5 32.5 27 24 33 Z"
          fill="#ffffff"
        />
      </g>
    ),
  },
  // Brújula: exploradora, curiosa.
  compass: {
    bg: '#ccfbf1',
    art: (
      <g>
        <circle cx="24" cy="24" r="17" fill="#ffffff" stroke="#0f766e" strokeWidth="2.6" />
        <g stroke="#0f766e" strokeWidth="1.6" strokeLinecap="round">
          <line x1="24" y1="9" x2="24" y2="12" />
          <line x1="24" y1="36" x2="24" y2="39" />
          <line x1="9" y1="24" x2="12" y2="24" />
          <line x1="36" y1="24" x2="39" y2="24" />
        </g>
        <polygon points="31,17 26.5,26.5 21.5,21.5" fill="#ef4444" />
        <polygon points="17,31 21.5,21.5 26.5,26.5" fill="#94a3b8" />
        <circle cx="24" cy="24" r="2.2" fill="#0f172a" />
      </g>
    ),
  },
  // Hormiga (la mascota de Gami): constancia, paso a paso.
  ant: {
    bg: '#d1fae5',
    art: (
      <g>
        <g stroke="#064e3b" strokeWidth="1.6" strokeLinecap="round" fill="none">
          <path d="M20 31 L17 40 M24 32 L24 41 M28 31 L31 39" />
          <path d="M37 17 Q38 11 42 8 M32 16 Q31 10 28 7" />
        </g>
        <circle cx="42" cy="8" r="1.6" fill="#064e3b" />
        <circle cx="28" cy="7" r="1.6" fill="#064e3b" />
        <ellipse cx="11" cy="28" rx="8" ry="6.5" fill="#10b981" stroke="#047857" strokeWidth="1.2" />
        <circle cx="23" cy="27" r="5" fill="#10b981" stroke="#047857" strokeWidth="1.2" />
        <circle cx="33" cy="22" r="8" fill="#10b981" stroke="#047857" strokeWidth="1.2" />
        <Eyes cx={34} y={21} dx={3.6} r={1.9} />
        <Smile cx={34} y={25.5} w={2.8} />
        <Cheeks cx={34} y={25} dx={6.4} />
      </g>
    ),
  },
};

function initials(name: string) {
  const parts = name.trim().split(/\s+/).slice(0, 2);
  return parts.map((p) => p[0]?.toUpperCase() ?? '').join('') || '?';
}

/**
 * Avatar cuadrado de una opinión: el dibujo elegido o, si la persona no eligió ninguno, las
 * iniciales de su nombre.
 */
export function ReviewAvatar({
  avatar,
  name,
  className = 'h-11 w-11',
}: {
  avatar?: string | null;
  name: string;
  className?: string;
}) {
  if (isAvatarKey(avatar)) {
    const { bg, art } = ART[avatar];
    return (
      <svg aria-hidden viewBox="0 0 48 48" className={`${className} shrink-0`}>
        <rect width="48" height="48" fill={bg} />
        {art}
      </svg>
    );
  }
  return (
    <span
      aria-hidden
      className={`${className} flex shrink-0 items-center justify-center bg-emerald-500/15 text-sm font-bold text-emerald-300`}
    >
      {initials(name)}
    </span>
  );
}
