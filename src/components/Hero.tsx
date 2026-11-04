import { getLocale, getTranslations } from 'next-intl/server';
import { HeroCta } from './HeroCta';
import Image from 'next/image';
import { LogoMarquee } from './LogoMarquee';
import { HeroPayouts, type Payout } from './HeroPayouts';
import { getAppBySlug } from '@/data/methods';
import { canarina } from '@/lib/fonts';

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

/**
 * The headline always renders on exactly three lines. `fit` is the font size
 * (in cqw of the column) at which the longest line still fits on one row.
 */
const HEADLINE_LINES: Record<string, { lines: string[]; fit: number }> = {
  es: { lines: ['Pruebo cada app que', 'dice pagar. Aquí solo', 'están las que lo hacen.'], fit: 10.5 },
  en: { lines: ['I test every app that', 'claims to pay. Only', 'those that do are listed.'], fit: 9.6 },
};

const HEADLINE_KEYWORDS: Record<string, Set<string>> = {
  es: new Set(['pruebo', 'pagar', 'hacen']),
  en: new Set(['test', 'pay', 'do']),
};

export async function Hero() {
  const t = await getTranslations('hero');
  const locale = await getLocale();
  const keywords = HEADLINE_KEYWORDS[locale] ?? HEADLINE_KEYWORDS.es;
  const headlineText = t('headline');
  const preset = HEADLINE_LINES[locale] ?? HEADLINE_LINES.es;
  // If the copy is edited and no longer matches the preset lines, fall back to natural wrapping
  const headlineLines = preset.lines.join(' ') === headlineText ? preset.lines : [headlineText];
  const headlineFit = preset.lines.join(' ') === headlineText ? preset.fit : 6;

  // Always "+$10.00" (dollar sign first); Spanish just swaps the decimal point for a comma
  const usd = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', signDisplay: 'always' });
  const fmt = {
    format: (n: number) => (locale === 'es' ? usd.format(n).replace('.', ',') : usd.format(n)),
  };
  // The 14 recommended apps (first app of each category), each with a modest example
  // payment in line with what that app actually pays out — nothing inflated.
  const PAYOUTS: [string, number][] = [
    ['prime-opinion', 5],
    ['micro1', 30],
    ['mercor', 40],
    ['bemyeye', 4],
    ['honeygain', 20],
    ['topcashback', 8.4],
    ['gemsloot', 3.5],
    ['prolific', 4.2],
    ['kryptex', 1.85],
    ['atlas-capture', 12],
    ['fiverr', 15],
    ['preply', 14],
    ['usertesting', 10],
    ['bit2me', 5],
  ];
  const payouts: Payout[] = PAYOUTS.flatMap(([slug, amount]) => {
    const app = getAppBySlug(slug)?.app;
    return app
      ? [{ name: app.name, domain: app.domain, iconUrl: app.iconUrl, href: `/${locale}/blog?q=${encodeURIComponent(app.name)}&slug=${encodeURIComponent(app.slug)}`, amount: fmt.format(amount) }]
      : [];
  });

  const stats = [
    { value: t('stat1Value'), label: t('stat1Label') },
    { value: t('stat2Value'), label: t('stat2Label') },
    { value: t('stat3Value'), label: t('stat3Label') },
  ];

  return (
    <section data-doodle className="relative min-h-[calc(100svh-4.1rem)] flex flex-col px-4 pt-[clamp(1rem,3vh,3rem)] pb-[clamp(0.75rem,2.5vh,2rem)] overflow-hidden">
      {/* Color washes behind the content: emerald → teal, plus a warm accent */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute -top-24 left-[8%] h-[28rem] w-[28rem] rounded-full bg-emerald-400/25 dark:bg-emerald-500/15 blur-3xl" />
        <div className="absolute top-[18%] right-[4%] h-[30rem] w-[30rem] rounded-full bg-teal-400/25 dark:bg-teal-500/15 blur-3xl" />
        <div className="absolute bottom-[8%] left-[40%] h-80 w-80 rounded-full bg-amber-300/25 dark:bg-amber-400/10 blur-3xl" />
      </div>
      {/* ── Two-column grid ── */}
      <div className="relative z-10 max-w-7xl mx-auto w-full flex-1 grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">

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
          {/* The container-type wrapper lets the font size follow the column width (cqw),
              so each of the three fixed lines always fits on one row */}
          <div className="w-full [container-type:inline-size]">
            <h1
              className={`${canarina.className} leading-[1.08] tracking-tight text-gray-900 dark:text-white`}
              style={{
                fontSize: `clamp(1.75rem, min(9vh, ${headlineFit}cqw), 5.25rem)`,
              }}
            >
              {headlineLines.map((line, li) => (
                <span key={li} className={headlineLines.length === 3 ? 'block whitespace-nowrap' : 'block'}>
                  {line.split(' ').map((word, wi) => {
                    const i = headlineLines.slice(0, li).join(' ').split(' ').filter(Boolean).length + wi;
                    const isKeyword = keywords.has(word.replace(/[.,!?¡¿()]+/g, '').toLowerCase());
                    return (
                      <span key={wi}>
                        <span
                          className={`animate-word-rise inline-block ${isKeyword ? 'marker-underline text-emerald-500 dark:text-emerald-400' : ''}`}
                          style={{ animationDelay: `${150 + i * 70}ms` }}
                        >
                          {word}
                        </span>{' '}
                      </span>
                    );
                  })}
                </span>
              ))}
            </h1>
          </div>

          {/* Subheadline */}
          <p className="animate-fade-in-up animation-delay-200 mt-[clamp(0.75rem,2.5vh,1.5rem)] text-lg md:text-xl lg:text-[clamp(1rem,2.8vh,1.5rem)] text-gray-600 dark:text-gray-400 max-w-xl leading-relaxed">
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
        {/* Photo hugs the right edge of its column. The payouts card sticks out past it, so the
            column keeps only as much right padding as the page margin can't absorb. */}
        <div
          className="hidden lg:flex justify-end items-center animate-fade-in-up animation-delay-200"
          style={{ paddingRight: 'max(0px, calc(min(17rem, 40vh) - 2rem + 6.5rem - max(1rem, (100vw - 80rem) / 2)))' }}
        >
          <div className="relative w-full lg:w-[min(100%,40rem,58vh)] lg:shrink-0">
            {/* Payouts card tucked behind the photo, sticking out on the right */}
            <div className="absolute top-[16%] left-full -ml-8 z-0 w-[min(17rem,40vh)] rotate-3">
              <HeroPayouts
                payouts={payouts}
                title={t('payoutTitle')}
                note={t('payoutNote')}
              />
            </div>

            {/* Main photo — flips on hover to reveal a short "who I am" on the back */}
            <div className="group animate-card-wiggle relative z-10 [perspective:1400px]" tabIndex={0}>
              <div className="relative [transform-style:preserve-3d] transition-transform duration-700 ease-[cubic-bezier(0.4,0.2,0.2,1)]
                group-hover:[transform:rotateY(180deg)] group-focus-visible:[transform:rotateY(180deg)] motion-reduce:transition-none">
                {/* Front: photo with layered shadow + inner highlight ring */}
                <div className="relative rounded-3xl overflow-hidden border border-emerald-100 dark:border-emerald-900/40 [backface-visibility:hidden]
                  shadow-[0_2px_8px_rgba(16,185,129,0.08),0_18px_40px_-8px_rgba(16,185,129,0.22),0_36px_80px_-16px_rgba(0,0,0,0.18)]">
                  <Image
                    src="https://images.unsplash.com/photo-1755541516450-644adb257ad0?w=800&q=85&fit=crop&crop=faces,center"
                    alt={t('photoAlt')}
                    width={520}
                    height={640}
                    sizes="(min-width: 1024px) 520px, 90vw"
                    className="object-cover w-full"
                    priority
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-emerald-900/30 via-transparent to-transparent" />
                  <div className="absolute inset-0 rounded-3xl ring-1 ring-inset ring-white/25" />
                </div>

                {/* Back: who I am */}
                <div className="absolute inset-0 flex flex-col items-start justify-center gap-[clamp(0.5rem,1.6vh,1rem)] rounded-3xl px-[8%] py-[5%] overflow-hidden
                  [transform:rotateY(180deg)] [backface-visibility:hidden]
                  bg-gradient-to-br from-emerald-500 via-emerald-600 to-teal-700 text-white border border-emerald-300/40
                  shadow-[0_2px_8px_rgba(16,185,129,0.08),0_18px_40px_-8px_rgba(16,185,129,0.22),0_36px_80px_-16px_rgba(0,0,0,0.18)]">
                  <p className={`${canarina.className} text-[clamp(1.4rem,3.8vh,2rem)] leading-none`}>{t('aboutTitle')}</p>
                  <div className="space-y-[clamp(0.35rem,1.3vh,0.75rem)] text-[clamp(0.62rem,min(2.1vh,1.08vw),1rem)] leading-snug text-emerald-50/95">
                    <p>{t('aboutP1')}</p>
                    <p>{t('aboutP2')}</p>
                    <p className="font-semibold text-white">{t('aboutP3')}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Mascot on the photo's right edge, speech bubble up and to its right */}
            <div className="absolute top-[2%] -right-9 z-20">
              <Image
                src="/avatar.png"
                alt=""
                width={72}
                height={72}
                className="h-[4.5rem] w-[4.5rem] rounded-full border-[3px] border-white dark:border-gray-900 shadow-lg bg-white"
              />
              <div className="absolute top-[38%] left-full ml-2.5 bg-white/95 dark:bg-gray-900/90 rounded-2xl px-2.5 py-1.5 text-[11px] font-bold text-gray-700 dark:text-gray-200 whitespace-nowrap
                shadow-[0_2px_6px_rgba(0,0,0,0.06),0_12px_28px_-6px_rgba(0,0,0,0.14)] border border-white/60 dark:border-white/10">
                {/* Tail pointing left, at the mascot */}
                <span aria-hidden className="absolute -left-1 top-1/2 -mt-1 h-2 w-2 rotate-45 bg-white/95 dark:bg-gray-900/90 border-b border-l border-white/60 dark:border-white/10" />
                {t('mascotSays')}
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* ── Logo strip ── */}
      <div className="relative z-10 mt-[clamp(0.5rem,2.5vh,2rem)]">
        <LogoMarquee label={t('marqueeLabel')} locale={locale} />
      </div>
    </section>
  );
}
