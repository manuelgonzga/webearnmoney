'use client';

import { useEffect, useRef } from 'react';

const CANVAS_WIDTH = 640;
const CANVAS_HEIGHT = 360;

/**
 * Renders the AI-generated ambient loop with real per-pixel transparency:
 * the source video has a black background, so alpha is derived from each
 * pixel's luminance (black -> transparent, color -> opaque). This works
 * correctly in both light and dark mode, unlike mix-blend-mode:screen,
 * which washes fully white (i.e. invisible) against a light background.
 */
export function HeroOrb({ className }: { className?: string }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    const canvas = canvasRef.current;
    if (!video || !canvas) return;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;

    // `motion-reduce:hidden` solo oculta el bloque con CSS; el vídeo y el bucle
    // de píxeles seguirían gastando CPU. Con "reducir movimiento" no arrancamos.
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (reduceMotion.matches) return;

    canvas.width = CANVAS_WIDTH;
    canvas.height = CANVAS_HEIGHT;

    let raf = 0;
    let frameCount = 0;
    let started = false;

    const draw = () => {
      raf = requestAnimationFrame(draw);
      // Throttle to ~15fps — plenty smooth for a slow ambient loop, much cheaper on CPU.
      frameCount += 1;
      if (frameCount % 2 !== 0) return;

      if (video.readyState >= 2) {
        ctx.drawImage(video, 0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
        const frame = ctx.getImageData(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
        const data = frame.data;
        for (let i = 0; i < data.length; i += 4) {
          data[i + 3] = Math.max(data[i], data[i + 1], data[i + 2]);
        }
        ctx.putImageData(frame, 0, 0);
      }
    };

    const start = () => {
      if (started || document.hidden) return;
      started = true;
      // The `autoplay` attribute is unreliable once the element is inserted by React
      // and kept off-screen — force playback explicitly instead of trusting it.
      video.playbackRate = 0.6;
      video.play().catch(() => {});
      raf = requestAnimationFrame(draw);
    };

    // Pestaña oculta: se para el vídeo y el bucle; al volver se retoma.
    const onVisibility = () => {
      if (document.hidden) {
        cancelAnimationFrame(raf);
        video.pause();
        started = false;
      } else {
        start();
      }
    };
    document.addEventListener('visibilitychange', onVisibility);

    // Arranque diferido: el fondo es decorativo, no debe competir con el LCP ni
    // con las primeras interacciones.
    // Safari no implementa requestIdleCallback: ahí se usa un timeout.
    const hasIdle = 'requestIdleCallback' in window;
    const idle = hasIdle
      ? window.requestIdleCallback(start, { timeout: 2000 })
      : window.setTimeout(start, 1200);

    return () => {
      document.removeEventListener('visibilitychange', onVisibility);
      if (hasIdle) window.cancelIdleCallback(idle);
      else window.clearTimeout(idle);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    // No data-doodle: this instance lives in a `fixed` ambient background layer,
    // which doesn't occupy real space in the scrollable page. ScrollIllustrations
    // treats every data-doodle element as document-flow content to avoid, so
    // tagging a fixed element made it block a huge chunk of the page near the
    // scroll position it happened to measure at, pushing every drawing down.
    <div
      aria-hidden="true"
      className={`motion-reduce:hidden pointer-events-none ${className ?? ''}`}
    >
      {/* Kept off-screen rather than display:none — Chrome stops decoding
          frames for display:none video elements, which froze the canvas. */}
      <video
        ref={videoRef}
        muted
        loop
        playsInline
        preload="none"
        className="absolute w-px h-px opacity-0 -z-50"
      >
        <source src="/video/hero-orb.webm" type="video/webm" />
        <source src="/video/hero-orb.mp4" type="video/mp4" />
      </video>
      <canvas ref={canvasRef} className="w-full h-full" />
    </div>
  );
}
