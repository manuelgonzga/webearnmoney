'use client';

import { useEffect, useRef } from 'react';

// Hilera de hormigas (vista desde arriba) que sigue una curva en S por el fondo,
// de la esquina inferior izquierda a la superior derecha. Capa fija y decorativa.
// Una sola animación rAF que solo mueve transforms; se pausa con la pestaña oculta
// y no se monta con prefers-reduced-motion.

const SVG_NS = 'http://www.w3.org/2000/svg';

function buildPath(w: number, h: number) {
  const m = 60;
  return (
    `M ${-m} ${h + m} ` +
    `C ${w * 0.8} ${h * 0.98}, ${w * 0.85} ${h * 0.55}, ${w * 0.5} ${h * 0.5} ` +
    `S ${w * 0.15} ${h * 0.02}, ${w + m} ${-m}`
  );
}

type Carry = 'usd' | 'eur' | 'note' | 'gem' | 'gift';
const CARRIES: Carry[] = ['usd', 'note', 'gem', 'eur', 'gift'];

// Lo que lleva la hormiga por delante (centrado en x=94).
function Cargo({ kind }: { kind: Carry }) {
  const coin = (sym: string) => (
    <g stroke="none">
      <circle cx="94" cy="22" r="16" fill="#fbbf24" />
      <circle cx="94" cy="22" r="16" fill="none" stroke="#b45309" strokeWidth="1.4" />
      <text x="94" y="30" textAnchor="middle" fontSize="23" fontWeight="800" fill="#92400e" fontFamily="sans-serif">{sym}</text>
    </g>
  );
  if (kind === 'usd') return coin('$');
  if (kind === 'eur') return coin('€');
  if (kind === 'note')
    return (
      <g stroke="none">
        <rect x="77" y="10" width="34" height="24" rx="3.5" fill="#4ade80" />
        <rect x="77" y="10" width="34" height="24" rx="3.5" fill="none" stroke="#166534" strokeWidth="1.4" />
        <circle cx="94" cy="22" r="7.5" fill="none" stroke="#166534" strokeWidth="1.3" />
        <text x="94" y="27" textAnchor="middle" fontSize="13" fontWeight="800" fill="#166534" fontFamily="sans-serif">$</text>
      </g>
    );
  if (kind === 'gem')
    return (
      <g stroke="none">
        <polygon points="94,5 110,17 94,39 78,17" fill="#22d3ee" />
        <polygon points="94,5 110,17 78,17" fill="#67e8f9" />
        <polygon points="94,39 86,17 102,17" fill="#0891b2" />
        <polygon points="94,5 110,17 94,39 78,17" fill="none" stroke="#0e7490" strokeWidth="1.3" strokeLinejoin="round" />
      </g>
    );
  return (
    <g stroke="none">
      <rect x="79" y="18" width="30" height="19" rx="2.5" fill="#f43f5e" />
      <rect x="77" y="12" width="34" height="8" rx="2.5" fill="#fb7185" />
      <rect x="91.5" y="12" width="5" height="25" fill="#fde047" />
      <circle cx="89" cy="9" r="4.5" fill="none" stroke="#fde047" strokeWidth="2.4" />
      <circle cx="99" cy="9" r="4.5" fill="none" stroke="#fde047" strokeWidth="2.4" />
    </g>
  );
}

// Hormiga mirando hacia +x (derecha), vista cenital.
function AntTop() {
  return (
    <svg viewBox="0 0 112 44" fill="currentColor" stroke="currentColor" aria-hidden="true" style={{ display: 'block', width: '140%', height: 'auto', overflow: 'visible' }}>
      {/* patas cortas y gorditas */}
      <g className="ant-legs-a" fill="none" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
        <path d="M32 17 L26 7 M32 27 L26 37" />
        <path d="M46 17 L51 7 M46 27 L51 37" />
      </g>
      <g className="ant-legs-b" fill="none" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
        <path d="M39 16 L38 6 M39 28 L38 38" />
      </g>
      {/* antenitas con bolita */}
      <g fill="none" strokeWidth="2.6" strokeLinecap="round">
        <path d="M66 14 Q72 8 75 9" />
        <path d="M66 30 Q72 36 75 35" />
      </g>
      <circle cx="76" cy="9" r="2.6" stroke="none" />
      <circle cx="76" cy="35" r="2.6" stroke="none" />
      {/* cuerpo redondito */}
      <ellipse cx="15" cy="22" rx="14" ry="12" stroke="none" />
      <ellipse cx="39" cy="22" rx="9" ry="8" stroke="none" />
      <circle cx="58" cy="22" r="12" stroke="none" />
      {/* ojitos */}
      <g stroke="none">
        <circle cx="62" cy="16.5" r="4" fill="white" />
        <circle cx="62" cy="27.5" r="4" fill="white" />
        <circle cx="63.4" cy="16.5" r="2" fill="#064e3b" />
        <circle cx="63.4" cy="27.5" r="2" fill="#064e3b" />
      </g>
      {/* Todas las cargas van dibujadas y ocultas; al empezar cada vuelta se
          sortea (50 %) si la hormiga lleva algo y cuál, sin re-renderizar. */}
      <g className="ant-cargo">
        {CARRIES.map((kind) => (
          <g key={kind} data-cargo={kind} style={{ display: 'none' }}>
            <Cargo kind={kind} />
          </g>
        ))}
      </g>
    </svg>
  );
}

const COUNT = 30;
const CARRY_CHANCE = 0.5;
const CARGO_SCALE = 1.25;

export function AntTrail() {
  const wrap = useRef<HTMLDivElement>(null);
  const svg = useRef<SVGSVGElement>(null);
  const pathEl = useRef<SVGPathElement | null>(null);
  const items = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const path = document.createElementNS(SVG_NS, 'path');
    path.setAttribute('fill', 'none');
    path.setAttribute('stroke', 'currentColor');
    path.setAttribute('stroke-width', '1.5');
    path.setAttribute('stroke-dasharray', '2 10');
    path.setAttribute('stroke-linecap', 'round');
    path.setAttribute('class', 'ant-path');
    svg.current?.appendChild(path);
    pathEl.current = path;

    let len = 1;
    let mobile = false;
    const layout = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      mobile = w < 768;
      path.setAttribute('d', buildPath(w, h));
      len = path.getTotalLength();
      svg.current?.setAttribute('viewBox', `0 0 ${w} ${h}`);
    };
    layout();
    window.addEventListener('resize', layout);

    const speed = 24; // px/s
    const laps: number[] = [];
    const rollCargo = (el: HTMLElement) => {
      const pick = Math.random() < CARRY_CHANCE ? CARRIES[Math.floor(Math.random() * CARRIES.length)] : null;
      el.querySelectorAll<SVGGElement>('[data-cargo]').forEach((g) => {
        g.style.display = g.dataset.cargo === pick ? '' : 'none';
      });
    };
    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const t = (now - start) / 1000;
      const spacing = len / COUNT;
      items.current.forEach((el, i) => {
        if (!el) return;
        if (mobile && i % 2) { el.style.display = 'none'; return; }
        el.style.display = '';
        const raw = t * speed + i * spacing;
        const lap = Math.floor(raw / len);
        if (laps[i] !== lap) { laps[i] = lap; rollCargo(el); }
        const d = raw % len;
        const p = path.getPointAtLength(d);
        const q = path.getPointAtLength(Math.min(d + 2, len));
        const a = (Math.atan2(q.y - p.y, q.x - p.x) * 180) / Math.PI;
        // más grandes hacia el centro de la pantalla no hace falta: tamaño fijo
        el.style.transform = `translate(${p.x}px, ${p.y}px) rotate(${a}deg) translate(-50%, -50%)`;
        // la carga se contra-rota para que siempre se vea derecha (el "$" no se da la vuelta)
        const cargo = el.querySelector('.ant-cargo');
        if (cargo) cargo.setAttribute('transform', `translate(94 22) rotate(${-a}) scale(${CARGO_SCALE}) translate(-94 -22)`);
      });
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', layout);
      path.remove();
    };
  }, []);

  return (
    <div ref={wrap} className="ant-trail pointer-events-none fixed inset-0 -z-10 overflow-hidden" aria-hidden="true">
      <svg ref={svg} className="absolute inset-0 h-full w-full" preserveAspectRatio="none" />
      {Array.from({ length: COUNT }, (_, i) => (
        <div
          key={i}
          ref={(el) => { items.current[i] = el; }}
          className="ant-item absolute left-0 top-0 w-7 will-change-transform"
          style={{ transform: 'translate(-200px, -200px)' }}
        >
          <AntTop />
        </div>
      ))}
    </div>
  );
}
