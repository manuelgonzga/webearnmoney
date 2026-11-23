import { getLocale, getTranslations } from 'next-intl/server';
import { HeroCta } from './HeroCta';
import Image from 'next/image';
import { LogoMarquee } from './LogoMarquee';
import { HeroPayouts, type Payout } from './HeroPayouts';
import { categories, getAppBySlug, listedApps } from '@/data/methods';
import { canarina } from '@/lib/fonts';
import { plusCount } from '@/lib/plusCount';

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
  // The 13 recommended apps (first app of each category), each with a modest example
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
    // Se cuenta solo: cada app que se añada o quite del catálogo cambia la cifra.
    { value: plusCount(categories.reduce((n, c) => n + listedApps(c.apps).length, 0)), label: t('stat1Label') },
    { value: t('stat2Value'), label: t('stat2Label') },
    { value: t('stat3Value'), label: t('stat3Label') },
  ];


  return (
    <section data-doodle className="relative min-h-[calc(100svh-4.1rem)] flex flex-col overflow-hidden">
      {/* ── Banner: full-width photo behind the badge, headline and payouts card.
          It ends right below the headline; the rest of the hero sits on the page background. ── */}
      <div className="relative">
        <Image
          src="https://images.unsplash.com/photo-1773332585698-cba3c91b73e4?w=1920&q=80&fit=crop"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-[70%_center]"
        />
        {/* Darker on the text side, fading into the page background at the bottom edge */}
        <div aria-hidden className="absolute inset-0 bg-gradient-to-r from-gray-950/95 via-gray-950/75 to-gray-950/35" />
        <div aria-hidden className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-gray-950 to-transparent" />

        <div className="relative z-10 max-w-7xl mx-auto w-full px-4 pt-[clamp(1rem,3.5vh,3rem)] pb-[clamp(1.5rem,4.5vh,3.5rem)] grid lg:grid-cols-[1.2fr_1fr] gap-10 lg:gap-16 items-center">
          {/* Badge + headline */}
          <div className="flex flex-col items-center lg:items-start text-center lg:text-left">
            <div className="animate-fade-in-up inline-flex items-center gap-2.5 px-4 py-1.5 border border-emerald-700/70 bg-emerald-950/60 text-emerald-300 text-sm font-medium mb-[clamp(0.5rem,2vh,1.5rem)]">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              {t('badge3')}
            </div>

            {/* The container-type wrapper lets the font size follow the column width (cqw),
                so each of the three fixed lines always fits on one row */}
            <div className="w-full [container-type:inline-size]">
              <h1
                className={`${canarina.className} leading-[1.08] tracking-tight text-white`}
                style={{ fontSize: `clamp(1.75rem, min(7.5vh, ${headlineFit}cqw), 5.25rem)` }}
              >
                {headlineLines.map((line, li) => (
                  <span key={li} className={headlineLines.length === 3 ? 'block whitespace-nowrap' : 'block'}>
                    {line.split(' ').map((word, wi) => {
                      const i = headlineLines.slice(0, li).join(' ').split(' ').filter(Boolean).length + wi;
                      const isKeyword = keywords.has(word.replace(/[.,!?¡¿()]+/g, '').toLowerCase());
                      return (
                        <span key={wi}>
                          <span
                            className={`animate-word-rise inline-block ${isKeyword ? 'marker-underline text-emerald-400' : ''}`}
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
          </div>

          {/* Payouts card with the mascot — desktop only */}
          <div className="hidden lg:block relative justify-self-end w-full max-w-[19rem] animate-fade-in-up animation-delay-200">
            <div className="absolute -top-6 right-4 z-20 flex flex-row-reverse items-center gap-2.5">
              <Image
                src="/avatar.png"
                alt=""
                width={64}
                height={64}
                className="h-16 w-16 rounded-full border-[3px] border-gray-950 shadow-lg bg-white"
              />
              <div className="relative bg-white/95 px-2.5 py-1.5 text-[11px] font-bold text-gray-800 whitespace-nowrap">
                <span aria-hidden className="absolute -right-1 top-1/2 -mt-1 h-2 w-2 rotate-45 bg-white/95" />
                {t('mascotSays')}
              </div>
            </div>
            <div className="pt-4">
              <HeroPayouts payouts={payouts} title={t('payoutTitle')} note={t('payoutNote')} />
            </div>
          </div>
        </div>
      </div>

      {/* ── Below the banner: subheadline, CTAs and stats ── */}
      <div className="relative z-10 max-w-7xl mx-auto w-full px-4 flex-1 flex items-center py-[clamp(0.5rem,2vh,1.75rem)]">
        <div className="w-full grid lg:grid-cols-[1.2fr_1fr] gap-10 lg:gap-16 items-center">
          <div className="flex flex-col items-center lg:items-start text-center lg:text-left">
            <p className="animate-fade-in-up animation-delay-200 text-lg md:text-xl lg:text-[clamp(1rem,2.4vh,1.375rem)] text-gray-400 max-w-2xl leading-relaxed">
              {t('subheadline')}
            </p>
            <div className="animate-fade-in-up animation-delay-200 mt-[clamp(0.75rem,2.5vh,1.75rem)] flex flex-wrap items-center justify-center lg:justify-start gap-3">
              <HeroCta />
              <a
                href="#methods"
                className="inline-flex items-center gap-2 px-6 py-3 font-semibold text-lg
                  text-emerald-300 border border-gray-700 bg-gray-900
                  hover:border-emerald-500 transition-colors duration-200"
              >
                {t('secondaryCta')}
                <ArrowDownIcon />
              </a>
            </div>
          </div>

          {/* Stats */}
          <div className="animate-fade-in-up animation-delay-300 grid grid-cols-3 w-full max-w-sm mx-auto lg:mx-0 lg:justify-self-end divide-x divide-gray-800 border-y border-gray-800 py-3">
            {stats.map((stat) => (
              <div key={stat.label} className="flex flex-col items-center gap-1 px-3">
                <span className="text-2xl font-extrabold text-emerald-400 tabular-nums whitespace-nowrap">{stat.value}</span>
                <span className="text-xs sm:text-sm text-gray-500 leading-tight text-center">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Logo strip ── */}
      <div className="relative z-10 pb-[clamp(0.75rem,2.5vh,2rem)]">
        <LogoMarquee label={t('marqueeLabel')} locale={locale} />
      </div>
    </section>
  );
}
