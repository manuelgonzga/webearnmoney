import { getLocale, getTranslations } from 'next-intl/server';
import { HeroCta } from './HeroCta';
import Image from 'next/image';
import { LogoMarquee } from './LogoMarquee';
import { HeroPayouts, type Payout } from './HeroPayouts';
import { getAppBySlug } from '@/data/methods';
import { canarina } from '@/lib/fonts';
import { CountUp } from './CountUp';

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

const HEADLINE_KEYWORDS: Record<string, Set<string>> = {
  es: new Set(['pruebo', 'pagar', 'hacen']),
  en: new Set(['test', 'pay', 'do']),
};

export async function Hero() {
  const t = await getTranslations('hero');
  const locale = await getLocale();
  const keywords = HEADLINE_KEYWORDS[locale] ?? HEADLINE_KEYWORDS.es;

  const fmt = new Intl.NumberFormat(locale === 'es' ? 'es-ES' : 'en-US', {
    style: 'currency',
    currency: 'EUR',
    signDisplay: 'always',
  });
  const PAYOUTS: [string, number][] = [
    ['prime-opinion', 5],
    ['swagbucks', 10],
    ['honeygain', 20],
    ['prolific', 8.5],
    ['freecash', 15],
    ['topcashback', 12],
  ];
  const payouts: Payout[] = PAYOUTS.flatMap(([slug, amount]) => {
    const app = getAppBySlug(slug)?.app;
    return app
      ? [{ name: app.name, domain: app.domain, iconUrl: app.iconUrl, amount: fmt.format(amount) }]
      : [];
  });

  const stats = [
    { value: t('stat1Value'), label: t('stat1Label') },
    { value: t('stat2Value'), label: t('stat2Label') },
    { value: t('stat3Value'), label: t('stat3Label') },
  ];

  return (
    <section data-doodle className="relative min-h-[calc(100svh-4.1rem)] flex flex-col px-4 pt-[clamp(1.5rem,6vh,5rem)] pb-[clamp(1rem,3vh,2.5rem)] overflow-hidden">
      {/* Color washes behind the content: emerald → teal, plus a warm accent */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute -top-24 left-[8%] h-[28rem] w-[28rem] rounded-full bg-emerald-400/25 dark:bg-emerald-500/15 blur-3xl" />
        <div className="absolute top-[18%] right-[4%] h-[30rem] w-[30rem] rounded-full bg-teal-400/25 dark:bg-teal-500/15 blur-3xl" />
        <div className="absolute bottom-[8%] left-[40%] h-80 w-80 rounded-full bg-amber-300/25 dark:bg-amber-400/10 blur-3xl" />
      </div>
      {/* ── Two-column grid ── */}
      <div className="relative z-10 max-w-6xl mx-auto w-full flex-1 grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">

        {/* ── Left: text content ── */}
        <div className="flex flex-col items-center lg:items-start text-center lg:text-left">

          {/* Live badge */}
          <div className="animate-fade-in-up inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full border border-emerald-200 dark:border-emerald-800/70 bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-400 text-sm font-medium mb-[clamp(0.75rem,3vh,2rem)] shadow-sm">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
            </span>
            {t('badge3')}
          </div>

          {/* Headline — Canarina display font, only the keywords in green */}
          <h1 className={`${canarina.className} text-4xl md:text-5xl lg:text-[clamp(2.25rem,7.2vh,3.75rem)] max-w-xl leading-[1.08] tracking-tight text-gray-900 dark:text-white`}>
            {t('headline').split(' ').map((word, i) => {
              const isKeyword = keywords.has(word.replace(/[.,!?¡¿()]+/g, '').toLowerCase());
              return (
                <span key={i}>
                  <span
                    className={`animate-word-rise inline-block ${isKeyword ? 'marker-underline text-emerald-500 dark:text-emerald-400' : ''}`}
                    style={{ animationDelay: `${150 + i * 70}ms` }}
                  >
                    {word}
                  </span>{' '}
                </span>
              );
            })}
          </h1>

          {/* Subheadline */}
          <p className="animate-fade-in-up animation-delay-200 mt-[clamp(0.75rem,2.5vh,1.5rem)] text-lg md:text-xl lg:text-[clamp(1rem,2.5vh,1.25rem)] text-gray-600 dark:text-gray-400 max-w-lg leading-relaxed">
            {t('subheadline')}
          </p>

          {/* CTA button */}
          <div className="animate-fade-in-up animation-delay-200 mt-[clamp(1.25rem,4.5vh,2.5rem)] flex flex-wrap items-center justify-center lg:justify-start gap-3">
            <HeroCta />
            <a
              href="#methods"
              className="inline-flex items-center gap-2 px-6 py-4 rounded-2xl font-semibold text-lg
                text-emerald-700 dark:text-emerald-300 border border-emerald-300/70 dark:border-emerald-700/60
                bg-white/60 dark:bg-gray-900/40 backdrop-blur-sm
                hover:bg-emerald-50 dark:hover:bg-emerald-950/50 transition-colors"
            >
              {t('secondaryCta')}
              <ArrowDownIcon />
            </a>
          </div>


          {/* Stats row — mobile only (desktop uses photo bubbles) */}
          <div className="animate-fade-in-up animation-delay-300 mt-12 grid grid-cols-3 w-full max-w-sm lg:hidden divide-x divide-gray-200 dark:divide-gray-800">
            {stats.map((stat) => (
              <div key={stat.label} className="flex flex-col items-center gap-1 px-3">
                <span className="text-2xl sm:text-3xl font-extrabold text-emerald-600 dark:text-emerald-400 tabular-nums">
                  {stat.value}
                </span>
                <span className="text-xs sm:text-sm text-gray-500 dark:text-gray-500 leading-tight text-center">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>

        </div>

        {/* ── Right: photo ── */}
        <div className="hidden lg:flex justify-center items-center animate-fade-in-up animation-delay-200">
          <div className="relative w-full max-w-md lg:max-w-[min(28rem,46vh)]">
            <HeroPayouts
              payouts={payouts}
              title={t('payoutTitle')}
              receivedLabel={t('payoutReceived')}
              note={t('payoutNote')}
            />

            {/* Mascot peeking out of the corner, with a speech bubble */}
            <div className="animate-float-slow [animation-delay:0.6s] absolute -bottom-10 -right-8 z-10 flex items-end gap-1">
              <div className="mb-14 bg-white/95 dark:bg-gray-900/90 rounded-2xl rounded-br-sm px-3 py-2 text-xs font-bold text-gray-700 dark:text-gray-200 whitespace-nowrap
                shadow-[0_2px_6px_rgba(0,0,0,0.06),0_12px_28px_-6px_rgba(0,0,0,0.14)] border border-white/60 dark:border-white/10">
                {t('mascotSays')}
              </div>
              <Image
                src="/avatar.png"
                alt=""
                width={112}
                height={112}
                className="h-28 w-28 rounded-full border-4 border-white dark:border-gray-900 shadow-lg bg-white"
              />
            </div>

            {/* Bubble: Sin inversión inicial — top, ligeramente a la izquierda */}
            <div className="animate-float-slow absolute -top-4 left-[12%] bg-white/90 dark:bg-gray-900/85 backdrop-blur-md rounded-full px-4 py-2
              shadow-[0_2px_6px_rgba(0,0,0,0.06),0_12px_28px_-6px_rgba(0,0,0,0.14)]
              border border-white/60 dark:border-white/10 flex items-center gap-2">
              <CheckIcon />
              <span className="text-sm font-semibold text-gray-700 dark:text-gray-300 whitespace-nowrap">{t('badge1')}</span>
            </div>

            {/* Bubble: 12 métodos — lado derecho, tercio superior */}
            <div className="animate-float-slow [animation-delay:1.2s] absolute top-[20%] -right-10 bg-white/90 dark:bg-gray-900/85 backdrop-blur-md rounded-2xl px-4 py-3
              shadow-[0_2px_6px_rgba(0,0,0,0.06),0_12px_28px_-6px_rgba(0,0,0,0.14)]
              border border-white/60 dark:border-white/10">
              <p className="text-xl font-extrabold text-emerald-600 dark:text-emerald-400 leading-none tabular-nums"><CountUp value={t('stat1Value')} /></p>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">{t('stat1Label')}</p>
            </div>

            {/* Bubble: earn from home — lado izquierdo, zona inferior */}
            <div className="animate-float-slow [animation-delay:2.1s] absolute top-[78%] -left-10 bg-white/90 dark:bg-gray-900/85 backdrop-blur-md rounded-2xl px-4 py-3
              shadow-[0_2px_6px_rgba(0,0,0,0.06),0_12px_28px_-6px_rgba(0,0,0,0.14)]
              border border-white/60 dark:border-white/10">
              <p className="text-xs text-gray-500 dark:text-gray-400 leading-none">{t('stat2Value')}</p>
              <p className="text-xl font-extrabold text-emerald-600 dark:text-emerald-400 mt-0.5 leading-none">{t('stat2Label')}</p>
            </div>
          </div>
        </div>

      </div>

      {/* ── Logo strip ── */}
      <div className="relative z-10 mt-[clamp(1rem,4vh,3rem)]">
        <LogoMarquee label={t('marqueeLabel')} />
      </div>
    </section>
  );
}
