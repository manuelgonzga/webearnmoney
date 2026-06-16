'use client';

import { useState, useEffect, useCallback } from 'react';

type StarParticle = { id: number; x: number; y: number; stars: { dx: number; dy: number }[] };

export function SparkleEffect() {
  const [particles, setParticles] = useState<StarParticle[]>([]);

  const spawnParticles = useCallback((cx: number, cy: number) => {
    const count = 8;
    const stars = Array.from({ length: count }, (_, i) => {
      const angle = (360 / count) * i + (Math.random() - 0.5) * 25;
      const dist = 30 + Math.random() * 30;
      return {
        dx: Math.cos((angle * Math.PI) / 180) * dist,
        dy: Math.sin((angle * Math.PI) / 180) * dist,
      };
    });
    const id = Date.now() + Math.random();
    setParticles((prev) => [...prev, { id, x: cx, y: cy, stars }]);
    setTimeout(() => setParticles((prev) => prev.filter((p) => p.id !== id)), 800);
  }, []);

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      spawnParticles(e.clientX, e.clientY);
    }
    window.addEventListener('click', handleClick);
    return () => window.removeEventListener('click', handleClick);
  }, [spawnParticles]);

  return (
    <>
      {particles.map((p) =>
        p.stars.map((s, i) => (
          <span
            key={`${p.id}-${i}`}
            aria-hidden="true"
            style={{
              position: 'fixed',
              left: p.x,
              top: p.y,
              zIndex: 99999,
              animationDelay: `${i * 18}ms`,
              '--tx': `${s.dx}px`,
              '--ty': `${s.dy}px`,
            } as React.CSSProperties}
            className={`animate-star-burst text-[13px] leading-none select-none pointer-events-none
              ${i % 3 === 0 ? 'text-emerald-300' : i % 3 === 1 ? 'text-emerald-400' : 'text-teal-400'}`}
          >
            {i % 2 === 0 ? '✦' : '✧'}
          </span>
        ))
      )}
    </>
  );
}
