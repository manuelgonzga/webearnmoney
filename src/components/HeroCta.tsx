import { getTranslations } from 'next-intl/server';

function ArrowDownIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <line x1="12" y1="5" x2="12" y2="19" />
      <polyline points="19 12 12 19 5 12" />
    </svg>
  );
}

/** Botón principal del hero: desliza hasta la franja "Hola, soy Gami". */
export async function HeroCta() {
  const t = await getTranslations('hero');

  return (
    <a
      href="#sobre-gami"
      className="inline-flex items-center gap-3 px-8 py-3 font-bold text-lg text-white
        border border-emerald-500 bg-emerald-500 hover:bg-emerald-400 hover:border-emerald-400
        transition-colors duration-200"
    >
      {t('ctaDone')}
      <ArrowDownIcon />
    </a>
  );
}
