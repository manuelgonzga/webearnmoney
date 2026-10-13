'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';
import { useLocale } from 'next-intl';
import { SubscribeForm } from './SubscribeForm';
import { canarina } from '@/lib/fonts';
import { HighlightedText } from './HighlightedText';

const SUBSCRIBED_KEY = 'newsletter_requested';
const SESSION_START_KEY = 'newsletter_session_start';
const AUTO_SHOWN_KEY = 'newsletter_auto_shown';
const AUTO_OPEN_MS = 30_000;

const copy = {
  es: {
    open: 'Abrir suscripción al boletín',
    close: 'Cerrar',
    kicker: 'Gami · ExtraEarnings',
    title: 'No te pierdas la próxima forma de ganarte un extra',
    body: ["Apúntate, es ", "100% gratis", " y te aviso en cuanto publique una plataforma nueva, una guía paso a paso o un cambio importante en las que ya recomiendo. Directo a tu correo."],
    perks: ['100% gratis', 'Sin compromiso', 'Baja con un clic'],
    gift: 'De regalo: acceso a la guía paso a paso de qué añadir a tu rutina diaria, sin cambiar nada, para empezar a conseguirte un extra cada mes.',
    doneTitle: '¡Revisa tu correo!',
    doneBody: 'Te he enviado un mensaje. Pulsa el botón de confirmación para terminar. Si no lo ves, mira en spam.',
    doneClose: 'Entendido',
    guide: 'Ir a la guía paso a paso →',
  },
  en: {
    open: 'Open newsletter signup',
    close: 'Close',
    kicker: 'Gami · ExtraEarnings',
    title: "Don't miss the next way to earn yourself an extra",
    body: ["Sign up, it's ", "100% free", " and I'll let you know as soon as I publish a new platform, a step-by-step guide, or an important change to the ones I already recommend. Straight to your inbox."],
    perks: ['100% free', 'No commitment', 'One-click unsubscribe'],
    gift: 'As a gift: access to the step-by-step guide on what to add to your daily routine, without changing anything, to start earning yourself an extra every month.',
    doneTitle: 'Check your inbox!',
    doneBody: "I've sent you a message. Click the confirmation button to finish. If you don't see it, check spam.",
    doneClose: 'Got it',
    guide: 'Go to the step-by-step guide →',
  },
} as const;

function readFlag(): boolean {
  try {
    return !!localStorage.getItem(SUBSCRIBED_KEY);
  } catch {
    return false;
  }
}

// Time left until the auto-open, counted from the first page load of the session
// so that navigating between pages doesn't restart the 30 s.
function autoOpenDelay(): number | null {
  try {
    if (sessionStorage.getItem(AUTO_SHOWN_KEY)) return null;
    const stored = sessionStorage.getItem(SESSION_START_KEY);
    const start = stored ? Number(stored) : Date.now();
    if (!stored) sessionStorage.setItem(SESSION_START_KEY, String(start));
    return Math.max(0, AUTO_OPEN_MS - (Date.now() - start));
  } catch {
    return AUTO_OPEN_MS;
  }
}

export function NewsletterBubble() {
  const locale = useLocale() === 'es' ? 'es' : 'en';
  const t = copy[locale];
  const [open, setOpen] = useState(false);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (readFlag()) return;
    const delay = autoOpenDelay();
    if (delay === null) return;
    const timer = setTimeout(() => {
      try {
        sessionStorage.setItem(AUTO_SHOWN_KEY, '1');
      } catch {}
      setOpen(true);
    }, delay);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('keydown', onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [open]);

  function onSuccess() {
    try {
      localStorage.setItem(SUBSCRIBED_KEY, '1');
    } catch {}
    setDone(true);
  }

  function close() {
    setOpen(false);
    // Reset the success view once the closing animation has finished.
    setTimeout(() => setDone(false), 400);
  }

  return (
    <>
      {/* Modal: centered, grows out of the bubble corner */}
      <div
        role="dialog"
        aria-modal="true"
        aria-label={t.title}
        aria-hidden={!open}
        className={`fixed inset-0 z-[9998] flex items-center justify-center p-4 transition-opacity duration-300
          ${open ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
      >
        <div
          className="absolute inset-0 bg-gray-950/70 backdrop-blur-sm"
          onClick={close}
        />

        <div
          className={`relative w-full max-w-xl overflow-hidden rounded-3xl
            border border-gray-200/60 dark:border-white/10
            bg-white dark:bg-[#0d1117]
            shadow-[0_40px_100px_rgba(0,0,0,0.5),0_0_140px_-20px_rgba(16,185,129,0.45)]
            transition-all duration-500 ease-[cubic-bezier(0.34,1.4,0.64,1)]
            ${open
              ? 'opacity-100 scale-100 translate-x-0 translate-y-0'
              : 'opacity-0 scale-[0.15] translate-x-[30vw] translate-y-[35vh]'}`}
        >
          {/* Header: brand gradient with floating sparkles */}
          <div className="relative flex flex-col items-center px-6 pt-5 pb-9 text-center
            bg-gradient-to-br from-emerald-400 via-emerald-500 to-teal-600">
            <div aria-hidden className="pointer-events-none absolute inset-0 bg-dot-grid opacity-30 mix-blend-overlay" />
            <span aria-hidden className="animate-spark-float absolute left-8 top-4 text-xl text-white/80">✦</span>
            <span aria-hidden className="animate-spark-float absolute right-12 top-9 text-base text-white/70 [animation-delay:0.8s]">✦</span>
            <span aria-hidden className="animate-spark-float absolute left-16 bottom-6 text-sm text-white/60 [animation-delay:1.6s]">✦</span>
            <span aria-hidden className="animate-spark-float absolute right-8 bottom-8 text-lg text-white/80 [animation-delay:2.2s]">✦</span>

            <button
              type="button"
              onClick={close}
              aria-label={t.close}
              className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full
                bg-black/15 text-white transition hover:bg-black/30 hover:rotate-90"
            >
              <CloseIcon />
            </button>

            <div className="relative mb-2 h-14 w-14 rounded-full bg-white p-0.5 shadow-[0_0_0_4px_rgba(255,255,255,0.25),0_8px_24px_rgba(0,0,0,0.25)]">
              <Image src="/avatarmarca.png" alt="" width={56} height={56} className="h-full w-full rounded-full object-cover" />
            </div>
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-white/80">{t.kicker}</p>
          </div>

          {/* Body overlaps the header with a rounded top */}
          <div className="relative -mt-5 rounded-t-3xl bg-white dark:bg-[#0d1117] px-6 pb-7 pt-6 sm:px-10">
            {done ? (
              <div className="flex flex-col items-center text-center py-2">
                <span className="animate-pop-in mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
                  <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                </span>
                <h2 className="text-2xl font-extrabold leading-tight text-gray-900 dark:text-white mb-2">{t.doneTitle}</h2>
                <p className="text-sm leading-relaxed text-gray-600 dark:text-gray-400 mb-6">{t.doneBody}</p>
                <a
                  href={`/${locale}/empezar`}
                  className="rounded-xl border border-emerald-400 px-8 py-3 text-base font-bold text-emerald-600 transition-all duration-200 hover:border-transparent hover:bg-emerald-500 hover:text-white dark:border-emerald-500 dark:text-emerald-400 dark:hover:bg-emerald-500 dark:hover:text-white"
                >
                  {t.guide}
                </a>
                <button
                  type="button"
                  onClick={close}
                  className="mt-3 text-sm font-medium text-gray-500 transition hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
                >
                  {t.doneClose}
                </button>
              </div>
            ) : (
              <>
                <h2
                  className={`${canarina.className} whitespace-nowrap text-center leading-[1.1] text-gray-900 dark:text-white mb-3`}
                  style={{ fontSize: 'min(1.4rem, calc((100vw - 5rem) / 21))' }}
                >
                  <HighlightedText text={t.title} keywords={['extra']} />
                </h2>
                <p className="text-center text-sm leading-relaxed text-gray-600 dark:text-gray-400 mb-6">
                  {t.body[0]}<strong className="font-extrabold text-emerald-600 dark:text-emerald-400">{t.body[1]}</strong>{t.body[2]}
                </p>
                <div className="mb-5 rounded-2xl border border-emerald-500/25 bg-emerald-500/10 px-4 py-3">
                  <p className="text-xs text-center font-semibold leading-snug text-emerald-800 dark:text-emerald-300">{t.gift}</p>
                </div>
                {open && <SubscribeForm locale={locale} showTitle={false} stacked large onSuccess={onSuccess} />}
                <ul className="mt-4 flex flex-wrap justify-center gap-x-4 gap-y-1 text-xs font-medium text-gray-500 dark:text-gray-400">
                  {t.perks.map((p) => (
                    <li key={p} className="flex items-center gap-1.5">
                      <span className="text-emerald-500">✓</span>
                      {p}
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Bubble */}
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label={t.open}
        aria-haspopup="dialog"
        className={`fixed bottom-5 right-5 z-[60] flex h-14 w-14 items-center justify-center rounded-full
          bg-gradient-to-br from-emerald-400 to-emerald-600 text-white
          shadow-[0_8px_24px_rgba(16,185,129,0.45)]
          transition-all duration-200 hover:scale-110 active:scale-95
          ${open ? 'scale-0 opacity-0 pointer-events-none' : ''}`}
      >
        <MailIcon />
      </button>
    </>
  );
}

function MailIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <rect x="2" y="4" width="20" height="16" rx="3" />
      <path d="m22 7-10 6L2 7" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden>
      <path d="M6 6l12 12M18 6L6 18" />
    </svg>
  );
}
