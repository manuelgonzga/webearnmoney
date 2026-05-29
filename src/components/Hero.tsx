import Image from 'next/image';
import { getTranslations } from 'next-intl/server';

function CheckIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="15"
      height="15"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="text-emerald-500 shrink-0"
    >
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}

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

function ArrowRightIcon() {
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
      <line x1="5" y1="12" x2="19" y2="12" />
      <polyline points="12 5 19 12 12 19" />
    </svg>
  );
}

function MouseClickIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="shrink-0"
    >
      <path d="M9 3H5a2 2 0 0 0-2 2v4m6-6h10a2 2 0 0 1 2 2v4M9 3v18m0 0h10a2 2 0 0 0 2-2V9M9 21H5a2 2 0 0 1-2-2V9m0 0h18" />
    </svg>
  );
}

export async function Hero() {
  const t = await getTranslations('hero');

  const stats = [
    { value: t('stat1Value'), label: t('stat1Label') },
    { value: t('stat2Value'), label: t('stat2Label') },
    { value: t('stat3Value'), label: t('stat3Label') },
  ];

  const badges = [t('badge1'), t('badge2')];

  return (
    <section className="relative min-h-[92vh] flex items-center px-4 pt-20 pb-36 overflow-hidden">
      {/* ── Animated gradient blobs ── */}
      <div className="absolute inset-0 -z-10 overflow-hidden" aria-hidden="true">
        <div className="absolute top-1/4 left-1/4 w-80 h-80 bg-emerald-300 dark:bg-emerald-700 rounded-full opacity-20 dark:opacity-10 blur-3xl animate-blob" />
        <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-teal-300 dark:bg-teal-700 rounded-full opacity-15 dark:opacity-10 blur-3xl animate-blob animation-delay-2000" />
        <div className="absolute bottom-1/4 left-1/3 w-72 h-72 bg-cyan-200 dark:bg-cyan-800 rounded-full opacity-20 dark:opacity-10 blur-3xl animate-blob animation-delay-4000" />
      </div>

      {/* ── Two-column grid ── */}
      <div className="relative z-10 max-w-6xl mx-auto w-full grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">

        {/* ── Left: text content ── */}
        <div className="flex flex-col items-center lg:items-start text-center lg:text-left">

          {/* Live badge */}
          <div className="animate-fade-in-up inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full border border-emerald-200 dark:border-emerald-800/70 bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-400 text-sm font-medium mb-8 shadow-sm">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
            </span>
            {t('badge3')}
          </div>

          {/* Headline */}
          <h1 className="animate-fade-in-up animation-delay-100 text-4xl md:text-5xl lg:text-6xl font-extrabold max-w-xl leading-[1.08] tracking-tight">
            <span className="gradient-text dark:hidden">{t('headline')}</span>
            <span className="hidden dark:inline gradient-text-dark">{t('headline')}</span>
          </h1>

          {/* Subheadline */}
          <p className="animate-fade-in-up animation-delay-200 mt-6 text-lg md:text-xl text-gray-600 dark:text-gray-400 max-w-lg leading-relaxed">
            {t('subheadline')}
          </p>

          {/* CTA button */}
          <div className="animate-fade-in-up animation-delay-200 mt-10">
            <a
              href="#methods"
              className="inline-flex items-center gap-3 px-8 py-4 rounded-2xl font-bold text-lg text-white
                bg-gradient-to-r from-emerald-500 to-teal-500
                hover:from-emerald-400 hover:to-teal-400
                shadow-lg shadow-emerald-500/30 hover:shadow-emerald-500/50
                transition-all duration-300 hover:-translate-y-0.5 hover:scale-105"
            >
              {t('cta')}
              <ArrowRightIcon />
            </a>
          </div>


          {/* Stats row — mobile only (desktop uses photo bubbles) */}
          <div className="animate-fade-in-up animation-delay-300 mt-12 grid grid-cols-3 gap-6 sm:gap-10 w-full max-w-sm lg:hidden">
            {stats.map((stat) => (
              <div key={stat.label} className="flex flex-col items-center gap-1">
                <span className="text-2xl sm:text-3xl font-extrabold text-emerald-600 dark:text-emerald-400 tabular-nums">
                  {stat.value}
                </span>
                <span className="text-xs sm:text-sm text-gray-500 dark:text-gray-500 leading-tight">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>

        </div>

        {/* ── Right: photo ── */}
        <div className="hidden lg:flex justify-center items-center animate-fade-in-up animation-delay-200">
          <div className="relative w-full max-w-md">
            {/* Main photo */}
            <div className="relative rounded-3xl overflow-hidden shadow-2xl shadow-emerald-500/20 border border-emerald-100 dark:border-emerald-900/40">
              <Image
                src="https://images.unsplash.com/photo-1755541516450-644adb257ad0?w=800&q=85&fit=crop&crop=faces,center"
                alt={t('photoAlt')}
                width={520}
                height={640}
                className="object-cover w-full"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-emerald-900/30 via-transparent to-transparent" />
            </div>

            {/* Bubble: Sin inversión inicial — top, ligeramente a la izquierda */}
            <div className="absolute -top-4 left-[12%] bg-white dark:bg-gray-900 rounded-full px-4 py-2 shadow-lg border border-gray-100 dark:border-gray-800 flex items-center gap-2">
              <CheckIcon />
              <span className="text-sm font-semibold text-gray-700 dark:text-gray-300 whitespace-nowrap">{t('badge1')}</span>
            </div>

            {/* Bubble: 12 métodos — lado derecho, tercio superior */}
            <div className="absolute top-[20%] -right-10 bg-white dark:bg-gray-900 rounded-2xl px-4 py-3 shadow-lg border border-gray-100 dark:border-gray-800">
              <p className="text-xl font-extrabold text-emerald-600 dark:text-emerald-400 leading-none">{t('stat1Value')}</p>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">{t('stat1Label')}</p>
            </div>

            {/* Bubble: +$500 — lado izquierdo, mitad baja */}
            <div className="absolute top-[58%] -left-10 bg-white dark:bg-gray-900 rounded-2xl px-4 py-3 shadow-lg border border-gray-100 dark:border-gray-800">
              <p className="text-xl font-extrabold text-emerald-600 dark:text-emerald-400 leading-none">{t('stat2Value')}</p>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">{t('stat2Label')}</p>
            </div>
          </div>
        </div>

      </div>

      {/* ── Access note + Scroll indicator ── */}
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 w-[90vw] max-w-sm text-center">
        <div className="text-xs text-gray-400 dark:text-gray-600">
          <span>{t('accessNote')}</span>
        </div>
        <a
          href="#methods"
          aria-label="Scroll to methods"
          className="flex flex-col items-center gap-1 text-gray-400 dark:text-gray-600 hover:text-emerald-500 dark:hover:text-emerald-500 transition-colors"
        >
          <span className="text-xs font-medium tracking-widest uppercase">{t('scrollLabel')}</span>
          <div className="animate-bounce">
            <ArrowDownIcon />
          </div>
        </a>
      </div>
    </section>
  );
}
