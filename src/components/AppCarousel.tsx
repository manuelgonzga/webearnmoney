'use client';

import { useCallback, useEffect, useRef, useState } from 'react';

/**
 * Infinite one-step carousel.
 *
 * The slide list is tripled and the viewport parked on the middle copy, so
 * stepping off either end lands on a real (cloned) neighbour instead of a gap.
 * Once the animation settles we snap the index back into the middle copy with
 * the transition disabled — visually identical, so the loop is seamless in both
 * directions: 1·2 → 2·3 → 3·4 → 4·1 → 1·2 …
 *
 * How many cards fit is decided in CSS (`--per`), never in JS, so there is no
 * resize listener and no hydration mismatch. Both `flex-basis` and `translateX`
 * resolve their percentages against the same box (the track, which is exactly
 * the viewport's width), so the step distance always equals one card + one gap.
 */

function ArrowIcon({ dir }: { dir: 'left' | 'right' }) {
  return (
    <svg
      width="17"
      height="17"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={dir === 'left' ? 'rotate-180' : undefined}
    >
      {/* Shaft grows out of the chevron on hover, so the arrow "reaches" forward. */}
      <path
        d="M4 12h11"
        className="origin-right opacity-0 scale-x-0 transition-all duration-300 ease-out group-hover/arrow:opacity-100 group-hover/arrow:scale-x-100"
      />
      <path d="M13 6l6 6-6 6" />
    </svg>
  );
}

/* Controls sit below the track, never over it — an arrow floating on the card
   covered the logo on mobile and clipped the copy on desktop. */
const ARROW_CLASS =
  'group/arrow flex items-center justify-center shrink-0 ' +
  'w-9 h-9 rounded-full text-gray-500 dark:text-gray-400 ' +
  'bg-white dark:bg-gray-900 ' +
  'border border-gray-200 dark:border-gray-800 ' +
  'hover:text-emerald-600 dark:hover:text-emerald-400 ' +
  'hover:border-emerald-400/70 dark:hover:border-emerald-500/60 ' +
  'hover:shadow-md hover:shadow-emerald-500/10 active:scale-90 ' +
  'transition-all duration-200 ease-out';

export function AppCarousel({ children }: { children: React.ReactNode[] }) {
  const total = children.length;

  const [index, setIndex] = useState(0);
  const [instant, setInstant] = useState(false);
  const animating = useRef(false);
  const unlockTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const touchStart = useRef<{ x: number; y: number } | null>(null);

  const slides = [...children, ...children, ...children];
  const position = index + total; // park on the middle copy

  const lock = useCallback(() => {
    animating.current = true;
    // transitionend is the normal unlock; this only covers the case where it
    // never fires (transitions disabled by the OS, an extension, a hidden tab).
    if (unlockTimer.current) clearTimeout(unlockTimer.current);
    unlockTimer.current = setTimeout(() => {
      animating.current = false;
    }, 900);
  }, []);

  const moveTo = useCallback(
    (target: number) => {
      if (animating.current || target === index) return;
      lock();
      setIndex(target);
    },
    [index, lock],
  );

  const go = useCallback((dir: 1 | -1) => moveTo(index + dir), [index, moveTo]);

  useEffect(() => () => {
    if (unlockTimer.current) clearTimeout(unlockTimer.current);
  }, []);

  // Re-enable the transition the frame after a silent index normalisation.
  useEffect(() => {
    if (!instant) return;
    const id = requestAnimationFrame(() => setInstant(false));
    return () => cancelAnimationFrame(id);
  }, [instant]);

  const handleTransitionEnd = (e: React.TransitionEvent<HTMLDivElement>) => {
    // Cards animate their own hover states, and transitionend bubbles.
    if (e.target !== e.currentTarget || e.propertyName !== 'transform') return;
    if (unlockTimer.current) clearTimeout(unlockTimer.current);
    animating.current = false;
    if (index >= total || index < 0) {
      setInstant(true);
      setIndex(((index % total) + total) % total);
    }
  };

  const onTouchStart = (e: React.TouchEvent) => {
    touchStart.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
  };

  const onTouchEnd = (e: React.TouchEvent) => {
    const start = touchStart.current;
    touchStart.current = null;
    if (!start) return;
    const dx = e.changedTouches[0].clientX - start.x;
    const dy = e.changedTouches[0].clientY - start.y;
    // Ignore mostly-vertical drags so page scrolling still works.
    if (Math.abs(dx) < 45 || Math.abs(dx) < Math.abs(dy)) return;
    go(dx < 0 ? 1 : -1);
  };

  const active = ((index % total) + total) % total;

  return (
    <div className="relative">
      <div
        className="overflow-hidden py-3 -my-3"
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
      >
        <div
          onTransitionEnd={handleTransitionEnd}
          className={`flex items-stretch [--per:1] sm:[--per:2] ${
            instant ? '' : 'transition-transform duration-[520ms] ease-[cubic-bezier(0.32,0.72,0,1)]'
          }`}
          style={{
            '--gap': '1rem',
            '--slide': 'calc((100% - (var(--per) - 1) * var(--gap)) / var(--per))',
            '--step': 'calc(var(--slide) + var(--gap))',
            gap: 'var(--gap)',
            transform: `translateX(calc(-1 * ${position} * var(--step)))`,
          } as React.CSSProperties}
        >
          {slides.map((child, i) => (
            <div key={i} className="shrink-0 grow-0 basis-[var(--slide)]">
              {child}
            </div>
          ))}
        </div>
      </div>

      {/* Control row: arrows flank the progress pills, clear of the cards. */}
      <div className="flex items-center justify-center gap-4 mt-5">
        <button
          type="button"
          onClick={() => go(-1)}
          aria-label="Anterior"
          className={ARROW_CLASS}
        >
          <ArrowIcon dir="left" />
        </button>

        <div className="flex items-center gap-1.5">
          {children.map((_, i) => (
            <button
              key={i}
              type="button"
              aria-label={`Ir a la tarjeta ${i + 1}`}
              onClick={() => moveTo(i)}
              className={`h-1.5 rounded-full transition-all duration-300 ease-out ${
                i === active
                  ? 'w-6 bg-emerald-500'
                  : 'w-1.5 bg-gray-300 dark:bg-gray-700 hover:bg-gray-400 dark:hover:bg-gray-600'
              }`}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={() => go(1)}
          aria-label="Siguiente"
          className={ARROW_CLASS}
        >
          <ArrowIcon dir="right" />
        </button>
      </div>
    </div>
  );
}
