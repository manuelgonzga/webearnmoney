'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import { useLocale } from 'next-intl';
import { AppLogo } from './AppLogo';
import { quizQuestions, getRecommendations, isCompleteAnswers, QUIZ_ANSWERS_KEY, type RecommendedApp } from '@/data/quiz';
import { trackReferralClick } from '@/lib/analytics';
import { canarina } from '@/lib/fonts';
import { HighlightedText } from './HighlightedText';

type Lang = 'es' | 'en';
type Screen = 'intro' | 'question' | 'results';

const TOTAL = quizQuestions.length;

const UI = {
  es: {
    headline: '¿Y a ti cuándo te llega la primera?',
    headlineSub: 'Descubre las apps que mejor están pagando y que mejor encajan contigo',
    subtitle: '9 preguntas · 1 minuto · sin registro',
    cta: 'Hacer el test',
    stepOf: (c: number, t: number) => `Pregunta ${c} de ${t}`,
        continue: 'Continuar',
    back: 'Atrás',
    resultsTitle: 'Tu top 3 para descargar hoy',
    resultsSubtitle: 'Elegidas según tus respuestas, de más a menos encaje',
    whyTitle: 'Por qué te encaja',
    caveatTitle: 'Ten en cuenta',
    noResults: 'Con tus respuestas no hay ninguna app que podamos recomendarte: necesitas al menos un móvil o un ordenador. Repite el test si ha sido un error.',
    visit: 'Acceder',
    startFirst: 'Empezar ahora →',
    close: 'Explorar todas las opciones',
    restart: 'Repetir el test',
    dismiss: 'Ahora no, gracias',
  },
  en: {
    headline: "So… when's yours coming?",
    headlineSub: 'Discover the apps that pay best and fit you best',
    subtitle: '9 questions · 1 minute · no sign-up',
    cta: 'Take the test',
    stepOf: (c: number, t: number) => `Question ${c} of ${t}`,
    continue: 'Continue',
    back: 'Back',
    resultsTitle: 'Your top 3 to download today',
    resultsSubtitle: 'Picked from your answers, best fit first',
    whyTitle: 'Why it fits you',
    caveatTitle: 'Keep in mind',
    noResults: 'With your answers there is no app we can recommend: you need at least a phone or a computer. Retake the quiz if that was a mistake.',
    visit: 'Access now',
    startFirst: 'Start now →',
    close: 'Explore all options',
    restart: 'Retake the quiz',
    dismiss: 'Not now, thanks',
  },
} as const;

const PANEL_SHADOW =
  '0 0 0 1px rgba(16,185,129,0.09), 0 32px 80px rgba(0,0,0,0.6), 0 0 120px -24px rgba(16,185,129,0.20)';

type NotifData = { app: string; amount: { es: string; en: string }; time: { es: string; en: string } };

const NOTIFICATIONS: NotifData[] = [
  { app: 'Swagbucks', amount: { es: '12,50 $', en: '$12.50' }, time: { es: 'ahora', en: 'now' } },
  { app: 'Honeygain', amount: { es: '8,40 $', en: '$8.40' }, time: { es: 'hace 2 min', en: '2 min ago' } },
  { app: 'TopCashback', amount: { es: '23,10 $', en: '$23.10' }, time: { es: 'hace 1 h', en: '1 h ago' } },
];

// Lock-screen-style PayPal payment notifications dropping in one by one —
// concrete social proof that reads instantly for a young audience
function NotificationStack({ lang }: { lang: Lang }) {
  return (
    <div className="flex flex-col gap-2 mb-6">
      {NOTIFICATIONS.map((n, i) => (
        <div
          key={n.app}
          className="animate-notif-in flex items-center gap-2.5 px-3.5 py-2.5 rounded-2xl text-left
            bg-white/90 dark:bg-white/[0.07]
            border border-gray-200/60 dark:border-white/[0.08]
            shadow-[0_8px_24px_rgba(0,0,0,0.10)] dark:shadow-[0_8px_24px_rgba(0,0,0,0.35)]
            backdrop-blur-md"
          style={{ animationDelay: `${150 + i * 320}ms` }}
        >
          <div className="flex-shrink-0 w-[30px] h-[30px] rounded-[8px] overflow-hidden">
            <AppLogo domain="paypal.com" name="PayPal" size={30} />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-baseline justify-between gap-2">
              <span className="text-[11.5px] font-bold text-gray-900 dark:text-white">PayPal</span>
              <span className="text-[10px] text-gray-400 dark:text-white/35">{n.time[lang]}</span>
            </div>
            <p className="text-[12px] text-gray-600 dark:text-white/60 leading-tight truncate">
              {lang === 'es'
                ? <>Has recibido <span className="font-bold text-emerald-600 dark:text-emerald-400">{n.amount.es}</span> de {n.app}</>
                : <>You received <span className="font-bold text-emerald-600 dark:text-emerald-400">{n.amount.en}</span> from {n.app}</>}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}

export function QuizModal() {
  const locale = useLocale();

  const [lang, setLang] = useState<Lang>('en');
  const [screen, setScreen] = useState<Screen>('intro');
  const [currentQ, setCurrentQ] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string[]>>({});
  const [multiSelected, setMultiSelected] = useState<Set<string>>(new Set());
  const [animKey, setAnimKey] = useState(0);
  const [animating, setAnimating] = useState(false);
  const [recommendations, setRecommendations] = useState<RecommendedApp[]>([]);
  const [mounted, setMounted] = useState(false);
  const [visible, setVisible] = useState(false);
  const [pendingSingleId, setPendingSingleId] = useState<string | null>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const [showClose, setShowClose] = useState(false);

  useEffect(() => { setLang(locale === 'es' ? 'es' : 'en'); }, [locale]);

  // Show the close button quickly — just after the entrance animation settles
  useEffect(() => {
    if (!visible) {
      setShowClose(false);
      return;
    }
    const timer = setTimeout(() => setShowClose(true), 400);
    return () => clearTimeout(timer);
  }, [visible]);

  // The quiz never opens by itself: only an explicit click (navbar, hero CTA,
  // sections menu) dispatches quiz:open.
  useEffect(() => {
    function handleOpen(e: Event) {
      const detail = (e as CustomEvent).detail as { screen?: Screen } | undefined;
      const targetScreen = detail?.screen ?? 'intro';

      if (targetScreen === 'results') {
        try {
          const stored = localStorage.getItem(QUIZ_ANSWERS_KEY);
          const storedAnswers: unknown = stored ? JSON.parse(stored) : null;
          if (isCompleteAnswers(storedAnswers)) {
            setAnswers(storedAnswers);
            setRecommendations(getRecommendations(storedAnswers));
            setScreen('results');
            setAnimKey((k) => k + 1);
            setMounted(true);
            setVisible(true);
            return;
          }
        } catch { /* ignore */ }
      }

      // Fresh quiz
      setAnswers({});
      setCurrentQ(0);
      setMultiSelected(new Set());
      setPendingSingleId(null);
      setScreen('intro');
      setAnimKey((k) => k + 1);
      setMounted(true);
      setVisible(true);
    }
    window.addEventListener('quiz:open', handleOpen);
    return () => window.removeEventListener('quiz:open', handleOpen);
  }, []);

  const t = UI[lang];
  const q = quizQuestions[currentQ];

  // Transition helper: animate out → change content → animate in
  const transition = useCallback((fn: () => void) => {
    if (animating) return;
    setAnimating(true);
    fn();
    const timer = setTimeout(() => setAnimating(false), 520);
    return () => clearTimeout(timer);
  }, [animating]);

  const finishQuiz = useCallback((finalAnswers: Record<string, string[]>) => {
    const recs = getRecommendations(finalAnswers);
    setRecommendations(recs);
    try { localStorage.setItem(QUIZ_ANSWERS_KEY, JSON.stringify(finalAnswers)); } catch { /* ignore */ }
    window.dispatchEvent(new CustomEvent('quiz:completed'));
    transition(() => {
      setScreen('results');
      setAnimKey((k) => k + 1);
    });
  }, [transition]);

  // Single-select: visual delay then advance
  const handleSingleSelect = useCallback((optionId: string) => {
    if (pendingSingleId || animating) return;
    setPendingSingleId(optionId);
    const newAnswers = { ...answers, [q.id]: [optionId] };
    setAnswers(newAnswers);
    setTimeout(() => {
      setPendingSingleId(null);
      setMultiSelected(new Set());
      if (currentQ < TOTAL - 1) {
        transition(() => {
          setCurrentQ((c) => c + 1);
          setAnimKey((k) => k + 1);
        });
      } else {
        finishQuiz(newAnswers);
      }
    }, 360);
  }, [pendingSingleId, animating, answers, q, currentQ, transition, finishQuiz]);

  // Multi-select: toggle
  const toggleMulti = useCallback((optionId: string) => {
    if (pendingSingleId) return;
    const q_current = quizQuestions[currentQ];
    const isNone = optionId === 'none';
    const maxSelect = q_current.maxSelect ?? Infinity;

    setMultiSelected((prev) => {
      const next = new Set(prev);
      if (isNone) {
        return next.has(optionId) ? new Set() : new Set([optionId]);
      }
      next.delete('none');
      if (next.has(optionId)) {
        next.delete(optionId);
      } else if (next.size < maxSelect) {
        next.add(optionId);
      }
      return next;
    });
  }, [pendingSingleId, currentQ]);

  const handleMultiContinue = useCallback(() => {
    if (multiSelected.size === 0 || animating) return;
    const selected = Array.from(multiSelected);
    const newAnswers = { ...answers, [q.id]: selected };
    setAnswers(newAnswers);
    setMultiSelected(new Set());
    if (currentQ < TOTAL - 1) {
      transition(() => {
        setCurrentQ((c) => c + 1);
        setAnimKey((k) => k + 1);
      });
    } else {
      finishQuiz(newAnswers);
    }
  }, [multiSelected, animating, answers, q, currentQ, transition, finishQuiz]);

  const goBack = useCallback(() => {
    if (animating) return;
    setPendingSingleId(null);
    setMultiSelected(new Set());
    if (currentQ === 0) {
      transition(() => { setScreen('intro'); setAnimKey((k) => k + 1); });
    } else {
      const prevQ = quizQuestions[currentQ - 1];
      const prevSelected = answers[prevQ.id] ?? [];
      setMultiSelected(new Set(prevSelected));
      transition(() => { setCurrentQ((c) => c - 1); setAnimKey((k) => k + 1); });
    }
  }, [animating, currentQ, answers, transition]);

  const handleClose = useCallback(() => {
    setVisible(false);
    setTimeout(() => setMounted(false), 400);
  }, []);

  const handleRestart = useCallback(() => {
    setAnswers({});
    setCurrentQ(0);
    setMultiSelected(new Set());
    setPendingSingleId(null);
    transition(() => { setScreen('intro'); setAnimKey((k) => k + 1); });
  }, [transition]);

  if (!mounted) return null;

  const progress =
    screen === 'intro' ? 0
    : screen === 'results' ? 100
    : ((currentQ + 1) / TOTAL) * 100;

  const isMulti = screen === 'question' && q?.type === 'multi';
  const canContinue = isMulti && multiSelected.size > 0;

  return (
    <div
      className={`fixed inset-0 z-[9999] flex items-end sm:items-center justify-center sm:p-4
        transition-[opacity] duration-200 ease-out
        ${visible ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
      aria-modal="true"
      role="dialog"
    >
      {/* Backdrop */}
      <div
        className={`absolute inset-0 bg-gray-950/80 backdrop-blur-[6px] transition-opacity duration-200
          ${visible ? 'opacity-100' : 'opacity-0'}`}
        onClick={handleClose}
      />

      {/* Panel */}
      <div
        ref={panelRef}
        className={`relative w-full sm:max-w-[448px]
          bg-white dark:bg-[#0d1117]
          border border-gray-200/50 dark:border-white/[0.055]
          rounded-t-[24px] sm:rounded-[20px]
          overflow-hidden
          transition-all duration-200 ease-[cubic-bezier(0.34,1.56,0.64,1)]
          ${visible
            ? 'translate-y-0 scale-100'
            : 'translate-y-8 scale-[0.9] sm:translate-y-0'}`}
        style={{ maxHeight: 'calc(100dvh - 16px)', boxShadow: PANEL_SHADOW }}
      >
        {/* Top accent gradient line */}
        <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-emerald-500/50 to-transparent" />

        {/* Header bar */}
        <div className="flex items-center justify-between px-5 pt-3.5 pb-3">
          <div className="flex items-center gap-0.5 bg-gray-100 dark:bg-white/[0.05] rounded-lg p-0.5">
            {(['es', 'en'] as Lang[]).map((l) => (
              <button
                key={l}
                onClick={() => setLang(l)}
                className={`px-2.5 py-1 rounded-md text-[11px] font-bold tracking-wider transition-all duration-200
                  ${lang === l
                    ? 'bg-white dark:bg-white/10 text-gray-900 dark:text-white shadow-sm'
                    : 'text-gray-400 dark:text-white/25 hover:text-gray-600 dark:hover:text-white/50'}`}
              >
                {l.toUpperCase()}
              </button>
            ))}
          </div>
          <button
            onClick={handleClose}
            aria-hidden={!showClose}
            tabIndex={showClose ? 0 : -1}
            className={`w-7 h-7 flex items-center justify-center rounded-lg text-gray-400 dark:text-white/20
              hover:text-gray-600 dark:hover:text-white/55 hover:bg-gray-100 dark:hover:bg-white/[0.06]
              transition-all duration-200
              ${showClose ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
            aria-label="Close"
          >
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
              <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        {/* Progress bar */}
        <div className="mx-5 h-[3px] bg-gray-100 dark:bg-white/[0.04] rounded-full overflow-hidden">
          <div
            className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-teal-400
              transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
            style={{ width: `${progress}%` }}
          />
        </div>

        {/* Scrollable body — overflow-hidden during transitions to prevent scrollbar flash */}
        <div
          className={animating ? 'overflow-hidden' : 'overflow-y-auto'}
          style={{ maxHeight: 'calc(100dvh - 16px - 74px)' }}
        >

          {/* ── INTRO ── */}
          {screen === 'intro' && (
            <div key={`intro-${animKey}`} className="px-6 pt-7 pb-7 text-center">
              {/* Payment notifications dropping in — the hook */}
              <NotificationStack lang={lang} />

              {/* Challenge line */}
              <div className="animate-notif-in mb-6" style={{ animationDelay: '1250ms' }}>
                <h2 className={`${canarina.className} text-[1.6rem] text-gray-900 dark:text-white leading-[1.2] max-w-[300px] mx-auto`}>
                  <HighlightedText text={t.headline} keywords={lang === 'es' ? ['primera'] : ['yours']} />
                </h2>
                <p className="mt-2 text-[13px] font-medium text-gray-500 dark:text-white/45 leading-snug max-w-[280px] mx-auto">
                  {t.headlineSub}
                </p>
              </div>

              <div className="animate-notif-in" style={{ animationDelay: '1450ms' }}>
                <button
                  onClick={() => { setScreen('question'); setAnimKey((k) => k + 1); }}
                  className="w-full py-4 rounded-xl font-bold text-white text-[15px] tracking-[0.01em]
                    bg-emerald-500 hover:bg-emerald-400 active:bg-emerald-600
                    transition-all duration-200
                    shadow-[0_4px_28px_rgba(16,185,129,0.45)] hover:shadow-[0_4px_36px_rgba(16,185,129,0.6)]
                    hover:-translate-y-[1px] active:translate-y-0"
                >
                  {t.cta}
                </button>
                <p className="mt-3 text-[11.5px] font-medium text-gray-400 dark:text-white/30 tracking-wide">
                  {t.subtitle}
                </p>
                <button
                  onClick={handleClose}
                  className="mt-4 w-full py-1.5 text-[12px] font-medium text-gray-400 dark:text-white/30
                    hover:text-gray-600 dark:hover:text-white/55 underline underline-offset-2 decoration-gray-300 dark:decoration-white/20
                    transition-colors duration-200"
                >
                  {t.dismiss}
                </button>
              </div>
            </div>
          )}

          {/* ── QUESTION ── */}
          {screen === 'question' && (
            <div
              key={`q-${animKey}`}
              className={`px-6 py-6 transition-opacity duration-300
                ${animating ? 'opacity-0' : 'opacity-100 animate-quiz-fade-up'}`}
            >
              {/* Step + dots */}
              <div className="flex items-center justify-between mb-5">
                <span className="text-[10px] font-bold text-gray-400 dark:text-white/22 tracking-[0.14em] uppercase">
                  {t.stepOf(currentQ + 1, TOTAL)}
                </span>
                <div className="flex items-center gap-1">
                  {quizQuestions.map((_, i) => (
                    <div
                      key={i}
                      className={`rounded-full transition-all duration-500 ease-out
                        ${i < currentQ ? 'w-4 h-1.5 bg-emerald-500/60'
                        : i === currentQ ? 'w-5 h-1.5 bg-emerald-500'
                        : 'w-1.5 h-1.5 bg-gray-200 dark:bg-white/[0.08]'}`}
                    />
                  ))}
                </div>
              </div>

              {/* Question */}
              <h3 className="text-[1.15rem] font-black tracking-tight text-gray-900 dark:text-white leading-snug mb-1.5">
                {q.question[lang]}
              </h3>

              {/* Hint for multi */}
              {q.type === 'multi' && q.hint && (
                <p className="text-[11px] text-gray-400 dark:text-white/25 mb-4">
                  {lang === 'es' ? q.hint.es : q.hint.en}
                </p>
              )}
              {q.type === 'single' && <div className="mb-4" />}

              {/* Options */}
              <div className="flex flex-col gap-2">
                {q.options.map((opt, i) => {
                  const isSingle = q.type === 'single';
                  const isPending = pendingSingleId === opt.id;
                  const isChecked = isSingle ? isPending : multiSelected.has(opt.id);

                  return (
                    <button
                      key={opt.id}
                      onClick={() => isSingle ? handleSingleSelect(opt.id) : toggleMulti(opt.id)}
                      style={{ transitionDelay: `${i * 28}ms` }}
                      className={`w-full text-left px-4 py-3.5 rounded-xl border
                        transition-all duration-200 ease-out
                        text-[13px] font-semibold leading-snug
                        ${isChecked
                          ? 'border-emerald-500/60 bg-emerald-500/[0.07] dark:bg-emerald-500/[0.09] text-emerald-700 dark:text-emerald-300 shadow-[inset_0_0_0_1px_rgba(16,185,129,0.25),0_2px_10px_rgba(16,185,129,0.10)]'
                          : 'border-gray-200 dark:border-white/[0.065] bg-gray-50/70 dark:bg-white/[0.025] text-gray-700 dark:text-white/65 hover:border-emerald-400/45 dark:hover:border-emerald-500/25 hover:bg-emerald-50/50 dark:hover:bg-emerald-500/[0.05] hover:text-gray-900 dark:hover:text-white'}`}
                    >
                      <div className="flex items-center gap-3">
                        <span className={`flex-shrink-0 transition-all duration-200
                          ${q.type === 'multi'
                            ? `w-[17px] h-[17px] rounded-[5px] border-[1.5px] flex items-center justify-center
                               ${isChecked ? 'border-emerald-500 bg-emerald-500' : 'border-gray-300 dark:border-white/18'}`
                            : `w-[17px] h-[17px] rounded-full border-[1.5px] flex items-center justify-center
                               ${isChecked ? 'border-emerald-500 bg-emerald-500' : 'border-gray-300 dark:border-white/18'}`}`}
                        >
                          {isChecked && (
                            <svg width="9" height="9" viewBox="0 0 10 10" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                              <polyline points="1.5,5 4,7.5 8.5,2.5" />
                            </svg>
                          )}
                        </span>
                        <span>{opt.label[lang]}</span>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Multi continue button */}
              {q.type === 'multi' && (
                <button
                  onClick={handleMultiContinue}
                  disabled={!canContinue}
                  className={`mt-4 w-full py-3 rounded-xl font-bold text-[13px] tracking-[0.01em]
                    transition-all duration-250
                    ${canContinue
                      ? 'bg-emerald-500 hover:bg-emerald-400 text-white shadow-[0_3px_16px_rgba(16,185,129,0.30)] hover:shadow-[0_3px_22px_rgba(16,185,129,0.44)] hover:-translate-y-[1px] active:translate-y-0 active:bg-emerald-600'
                      : 'bg-gray-100 dark:bg-white/[0.05] text-gray-400 dark:text-white/20 cursor-not-allowed'}`}
                >
                  {t.continue}
                </button>
              )}

              {/* Back */}
              <button
                onClick={goBack}
                className="mt-4 w-full flex items-center justify-center gap-1 text-[11px] text-gray-400 dark:text-white/22
                  hover:text-gray-600 dark:hover:text-white/48 transition-colors duration-200"
              >
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="15 18 9 12 15 6" />
                </svg>
                {t.back}
              </button>
            </div>
          )}

          {/* ── RESULTS ── */}
          {screen === 'results' && (
            <div key={`r-${animKey}`} className="px-5 pt-5 pb-6 animate-quiz-fade-up">
              <div className="text-center mb-5">
                <h3 className="text-[1.15rem] font-black tracking-tight text-gray-900 dark:text-white leading-tight mb-1">
                  {t.resultsTitle}
                </h3>
                <p className="text-[11px] text-gray-400 dark:text-white/28">
                  {t.resultsSubtitle}
                </p>
              </div>

              {recommendations.length === 0 ? (
                <p className="text-[12px] text-center text-gray-500 dark:text-white/40 leading-relaxed py-4">
                  {t.noResults}
                </p>
              ) : (
                <div className="flex flex-col gap-3">
                  {recommendations.map((app, idx) => (
                    <ResultCard
                      key={app.slug}
                      app={app}
                      idx={idx}
                      lang={lang}
                      visitLabel={t.visit}
                      whyTitle={t.whyTitle}
                      caveatTitle={t.caveatTitle}
                    />
                  ))}
                </div>
              )}

              <div className="mt-5 flex flex-col gap-2">
                <div className="flex gap-2">
                  {recommendations[0] && (
                    <button
                      onClick={() => {
                        trackReferralClick(recommendations[0].name);
                        window.open(recommendations[0].url, '_blank', 'noopener,noreferrer');
                      }}
                      className="flex-1 py-3 rounded-xl font-bold text-white text-[13px]
                        bg-gradient-to-r from-emerald-500 to-teal-500
                        hover:from-emerald-400 hover:to-teal-400
                        shadow-[0_4px_24px_rgba(16,185,129,0.4)] hover:shadow-[0_4px_32px_rgba(16,185,129,0.55)]
                        hover:-translate-y-[1px] active:translate-y-0 transition-all duration-200"
                    >
                      {t.startFirst}
                    </button>
                  )}
                  <button
                    onClick={handleClose}
                    className="flex-1 py-3 rounded-xl font-bold text-[13px]
                      bg-gray-100 dark:bg-white/[0.06] text-gray-700 dark:text-white/70
                      hover:bg-gray-200 dark:hover:bg-white/[0.1]
                      transition-all duration-200"
                  >
                    {t.close}
                  </button>
                </div>
                <button
                  onClick={handleRestart}
                  className="w-full py-2 text-[11px] text-gray-400 dark:text-white/20
                    hover:text-gray-500 dark:hover:text-white/40 transition-colors duration-200"
                >
                  {t.restart}
                </button>
              </div>
            </div>
          )}

        </div>
      </div>

    </div>
  );
}

function ResultCard({
  app, idx, lang, visitLabel, whyTitle, caveatTitle,
}: {
  app: RecommendedApp;
  idx: number;
  lang: Lang;
  visitLabel: string;
  whyTitle: string;
  caveatTitle: string;
}) {
  const delay = ['', 'animation-delay-100', 'animation-delay-200'][idx] ?? '';
  const resolvedDomain = app.iconDomain ?? app.domain;

  return (
    <div
      className={`group relative flex items-start gap-3 p-3.5 rounded-xl cursor-pointer
        border bg-white dark:bg-white/[0.025]
        ${idx === 0
          ? 'border-emerald-400 dark:border-emerald-600 ring-1 ring-emerald-400/40 dark:ring-emerald-600/40 mt-2'
          : 'border-gray-200/70 dark:border-white/[0.055]'}
        hover:border-emerald-400/40 dark:hover:border-emerald-500/18
        hover:bg-emerald-50/40 dark:hover:bg-emerald-500/[0.04]
        hover:shadow-[0_2px_20px_rgba(16,185,129,0.07)]
        transition-all duration-250 ease-out
        animate-fade-in-up ${delay}`}
      onClick={() => {
        trackReferralClick(app.name);
        window.open(app.url, '_blank', 'noopener,noreferrer');
      }}
    >
      {idx === 0 && (
        <span className="absolute -top-2.5 left-4 px-2.5 py-0.5 rounded-full bg-emerald-500 text-white text-[10px] font-bold uppercase tracking-wide shadow-sm">
          {lang === 'es' ? 'Recomendado' : 'Recommended'}
        </span>
      )}
      <div className="flex-shrink-0 mt-0.5">
        <AppLogo domain={resolvedDomain} iconUrl={app.iconUrl} name={app.name} size={34} />
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between gap-2 mb-1">
          <span className="font-bold text-[13px] text-gray-900 dark:text-white">
            <span className="text-emerald-600 dark:text-emerald-400 mr-1.5">{idx + 1}.</span>
            {app.name}
          </span>
          <a
            href={app.url}
            target="_blank"
            rel="noopener noreferrer sponsored"
            onClick={(e) => {
              e.stopPropagation();
              trackReferralClick(app.name);
            }}
            className="flex-shrink-0 inline-flex items-center gap-1 px-2.5 py-1 rounded-lg
              bg-emerald-500 hover:bg-emerald-400 active:bg-emerald-600
              text-white text-[10px] font-bold
              shadow-[0_2px_8px_rgba(16,185,129,0.24)] hover:shadow-[0_2px_14px_rgba(16,185,129,0.40)]
              hover:-translate-y-px active:translate-y-0 transition-all duration-150"
          >
            {visitLabel}
            <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
              <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
              <polyline points="15 3 21 3 21 9" />
              <line x1="10" y1="14" x2="21" y2="3" />
            </svg>
          </a>
        </div>
        <p className="text-[11px] text-gray-500 dark:text-white/40 leading-[1.6]">
          {app.pitch[lang]}
        </p>

        {app.why.length > 0 && (
          <div className="mt-2">
            <p className="text-[9.5px] font-bold uppercase tracking-[0.12em] text-emerald-600 dark:text-emerald-400 mb-1">
              {whyTitle}
            </p>
            <ul className="flex flex-col gap-0.5">
              {app.why.map((w) => (
                <li key={w.es} className="flex gap-1.5 text-[11px] text-gray-600 dark:text-white/55 leading-[1.5]">
                  <span aria-hidden className="text-emerald-500">✓</span>
                  <span>{w[lang]}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {app.caveat && (
          <p className="mt-2 text-[10.5px] text-amber-700 dark:text-amber-300/80 leading-[1.5]">
            <span className="font-bold">{caveatTitle}: </span>
            {app.caveat[lang]}
          </p>
        )}
      </div>
    </div>
  );
}
