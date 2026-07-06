'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import { useLocale } from 'next-intl';
import { AppLogo } from './AppLogo';
import { quizQuestions, getRecommendations, type RecommendedApp } from '@/data/quiz';
import { useFirstVisit } from '@/hooks/useFirstVisit';
import { trackReferralClick } from '@/lib/analytics';

type Lang = 'es' | 'en';
type Screen = 'intro' | 'question' | 'results';

const ANSWERS_KEY = 'quiz_answers';
const TOTAL = quizQuestions.length;

const UI = {
  es: {
    badge: 'Menos de 3 minutos · resultado instantáneo',
    title: '¿Cuánto podrías estar ganando ya?',
    subtitle: '10 preguntas sobre tu estilo de vida y te decimos exactamente qué apps instalar primero para empezar a generar ingresos esta semana.',
    cta: 'Descubrir mis apps',
    skip: 'Prefiero explorar por mi cuenta',
    stepOf: (c: number, t: number) => `Pregunta ${c} de ${t}`,
    hint_multi: 'Selecciona todas las que apliquen',
    hint_multi2: 'Puedes elegir hasta 2 opciones',
    continue: 'Continuar',
    back: 'Atrás',
    resultsTitle: 'Tu hoja de ruta personalizada',
    resultsSubtitle: 'Las 4 mejores apps para tu perfil, ordenadas por prioridad',
    visit: 'Acceder',
    startFirst: 'Empezar ahora →',
    close: 'Explorar todas las opciones',
    restart: 'Repetir el test',
  },
  en: {
    badge: 'Less than 3 minutes · instant result',
    title: 'How much could you already be earning?',
    subtitle: '10 questions about your lifestyle and we tell you exactly which apps to install first to start making money this week.',
    cta: 'Find my apps',
    skip: 'I prefer to explore on my own',
    stepOf: (c: number, t: number) => `Question ${c} of ${t}`,
    hint_multi: 'Select all that apply',
    hint_multi2: 'You can choose up to 2 options',
    continue: 'Continue',
    back: 'Back',
    resultsTitle: 'Your personalized roadmap',
    resultsSubtitle: 'The 4 best apps for your profile, ranked by priority',
    visit: 'Access now',
    startFirst: 'Start now →',
    close: 'Explore all options',
    restart: 'Retake the quiz',
  },
} as const;

const PANEL_SHADOW =
  '0 0 0 1px rgba(16,185,129,0.09), 0 32px 80px rgba(0,0,0,0.6), 0 0 120px -24px rgba(16,185,129,0.20)';

const MOBILE_BREAKPOINT = 768;
export function isMobileDevice(): boolean {
  return typeof window !== 'undefined' && window.innerWidth < MOBILE_BREAKPOINT;
}

export function QuizModal() {
  const { isFirstVisit, dismiss } = useFirstVisit();
  const locale = useLocale();

  const [lang, setLang] = useState<Lang>('en');
  const [screen, setScreen] = useState<Screen>('intro');
  const [currentQ, setCurrentQ] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string[]>>({});
  const [multiSelected, setMultiSelected] = useState<Set<string>>(new Set());
  const [animKey, setAnimKey] = useState(0);
  const [animating, setAnimating] = useState(false);
  const [recommendations, setRecommendations] = useState<RecommendedApp[]>([]);
  const [visible, setVisible] = useState(false);
  const [pendingSingleId, setPendingSingleId] = useState<string | null>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => { setLang(locale === 'es' ? 'es' : 'en'); }, [locale]);

  // Auto-show on first visit
  useEffect(() => {
    if (isFirstVisit) {
      const timer = setTimeout(() => setVisible(true), 700);
      return () => clearTimeout(timer);
    }
  }, [isFirstVisit]);

  // Listen for external open event (from navbar button)
  useEffect(() => {
    function handleOpen(e: Event) {
      const detail = (e as CustomEvent).detail as { screen?: Screen } | undefined;
      const targetScreen = detail?.screen ?? 'intro';

      if (targetScreen === 'results') {
        try {
          const stored = localStorage.getItem(ANSWERS_KEY);
          if (stored) {
            const storedAnswers = JSON.parse(stored) as Record<string, string[]>;
            setAnswers(storedAnswers);
            setRecommendations(getRecommendations(storedAnswers, isMobileDevice()));
            setScreen('results');
            setAnimKey((k) => k + 1);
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
    const recs = getRecommendations(finalAnswers, isMobileDevice());
    setRecommendations(recs);
    try { localStorage.setItem(ANSWERS_KEY, JSON.stringify(finalAnswers)); } catch { /* ignore */ }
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
    const maxSelect = q_current.id === 'values' ? 2 : Infinity;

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
    setTimeout(dismiss, 400);
  }, [dismiss]);

  const handleRestart = useCallback(() => {
    setAnswers({});
    setCurrentQ(0);
    setMultiSelected(new Set());
    setPendingSingleId(null);
    transition(() => { setScreen('intro'); setAnimKey((k) => k + 1); });
  }, [transition]);

  if (!isFirstVisit && !visible) return null;

  const progress =
    screen === 'intro' ? 0
    : screen === 'results' ? 100
    : ((currentQ + 1) / TOTAL) * 100;

  const isMulti = screen === 'question' && q?.type === 'multi';
  const canContinue = isMulti && multiSelected.size > 0;

  return (
    <div
      className={`fixed inset-0 z-[9999] flex items-end sm:items-center justify-center sm:p-4
        transition-[opacity] duration-400 ease-out
        ${visible ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
      aria-modal="true"
      role="dialog"
    >
      {/* Backdrop */}
      <div
        className={`absolute inset-0 bg-gray-950/80 backdrop-blur-[6px] transition-opacity duration-400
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
          transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]
          ${visible
            ? 'translate-y-0 sm:scale-100 sm:translate-y-0'
            : 'translate-y-8 sm:scale-[0.96] sm:translate-y-0'}`}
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
            className="w-7 h-7 flex items-center justify-center rounded-lg text-gray-400 dark:text-white/20
              hover:text-gray-600 dark:hover:text-white/55 hover:bg-gray-100 dark:hover:bg-white/[0.06]
              transition-all duration-200"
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
            <div key="intro" className="px-6 py-7 text-center animate-quiz-fade-up">
              {/* Badge */}
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full mb-5
                bg-emerald-500/[0.09] dark:bg-emerald-500/[0.1]
                border border-emerald-500/20
                text-emerald-600 dark:text-emerald-400 text-[11px] font-semibold tracking-wide">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                {t.badge}
              </div>

              {/* Headline */}
              <h2 className="text-[1.65rem] font-black tracking-tight text-gray-900 dark:text-white leading-[1.15] mb-3">
                {t.title}
              </h2>
              <p className="text-[13px] text-gray-500 dark:text-white/38 leading-[1.65] mb-5 max-w-[280px] mx-auto">
                {t.subtitle}
              </p>

              {/* Value props */}
              <div className="flex flex-col gap-2 mb-6 text-left">
                {(lang === 'es' ? [
                  { svg: <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="4"/><line x1="21.17" y1="8" x2="12" y2="8"/><line x1="3.95" y1="6.06" x2="8.54" y2="14"/><line x1="10.88" y1="21.94" x2="15.46" y2="14"/></svg>, text: 'Tu lista personalizada de apps en 3 minutos' },
                  { svg: <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>, text: 'Sin instalarlo todo: solo lo que encaja contigo' },
                  { svg: <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="20" x2="12" y2="4"/><polyline points="6 10 12 4 18 10"/></svg>, text: 'Ordenadas de mejor a peor encaje con tu perfil' },
                ] : [
                  { svg: <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="4"/><line x1="21.17" y1="8" x2="12" y2="8"/><line x1="3.95" y1="6.06" x2="8.54" y2="14"/><line x1="10.88" y1="21.94" x2="15.46" y2="14"/></svg>, text: 'Your personalized app list in 3 minutes' },
                  { svg: <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>, text: 'No clutter: only what actually fits you' },
                  { svg: <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="20" x2="12" y2="4"/><polyline points="6 10 12 4 18 10"/></svg>, text: 'Sorted from best to worst fit for your profile' },
                ]).map((item, i) => (
                  <div key={i} className="flex items-center gap-2.5 px-3 py-2 rounded-lg bg-gray-50 dark:bg-white/[0.03] border border-gray-100 dark:border-white/[0.05]">
                    <span className="text-emerald-500 shrink-0">{item.svg}</span>
                    <span className="text-[12px] font-medium text-gray-700 dark:text-white/60 leading-snug">{item.text}</span>
                  </div>
                ))}
              </div>

              <button
                onClick={() => { setScreen('question'); setAnimKey((k) => k + 1); }}
                className="w-full py-3.5 rounded-xl font-bold text-white text-[13.5px] tracking-[0.01em]
                  bg-emerald-500 hover:bg-emerald-400 active:bg-emerald-600
                  transition-all duration-200
                  shadow-[0_4px_24px_rgba(16,185,129,0.38)] hover:shadow-[0_4px_32px_rgba(16,185,129,0.52)]
                  hover:-translate-y-[1px] active:translate-y-0"
              >
                {t.cta}
              </button>

              <button
                onClick={handleClose}
                className="mt-3 w-full py-2.5 text-[11px] text-gray-400 dark:text-white/20
                  hover:text-gray-500 dark:hover:text-white/40 transition-colors duration-200"
              >
                {t.skip}
              </button>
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

              <div className="flex flex-col gap-2.5">
                {recommendations.map((app, idx) => (
                  <ResultCard key={app.slug} app={app} idx={idx} lang={lang} visitLabel={t.visit} />
                ))}
              </div>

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
  app, idx, lang, visitLabel,
}: {
  app: RecommendedApp;
  idx: number;
  lang: Lang;
  visitLabel: string;
}) {
  const delay = ['', 'animation-delay-100', 'animation-delay-200', 'animation-delay-300', 'animation-delay-200', 'animation-delay-300'][idx] ?? '';
  const resolvedDomain = app.iconDomain ?? app.domain;

  return (
    <div
      className={`group flex items-start gap-3 p-3.5 rounded-xl cursor-pointer
        border border-gray-200/70 dark:border-white/[0.055]
        bg-white dark:bg-white/[0.025]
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
      <div className="flex-shrink-0 mt-0.5">
        <AppLogo domain={resolvedDomain} name={app.name} size={34} />
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between gap-2 mb-1">
          <span className="font-bold text-[13px] text-gray-900 dark:text-white">{app.name}</span>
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
        <p className="text-[11px] text-gray-500 dark:text-white/33 leading-[1.6]">
          {app.reason[lang]}
        </p>
      </div>
    </div>
  );
}
