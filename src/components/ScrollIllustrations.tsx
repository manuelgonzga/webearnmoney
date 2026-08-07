'use client';

import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';

/**
 * Flat-style money illustrations distributed down the whole page, AttaPoll-onboarding
 * style: chunky characters, flat fills, minimal faces, bold clothing colors, plus
 * object vignettes (coins, wallet, piggy bank, money plant…).
 * The layer is absolute (not fixed) so new drawings keep appearing as you scroll.
 * Decorative only — no pointer events, hidden from screen readers, desktop margins only.
 *
 * Shared palette:
 *   skin   #F2BE9A / #B98164 / #E8A87C
 *   gold   #FFC93D / #E8A820 / light #FFD966 / ink #B97E10
 *   green  #10B981 / #0B8A62 / light #34D399 / pale #ECFDF5
 *   red #D9463E   blue #4F6BD8   orange #E8703A   pink #F28CA8   slate #1F2937
 */

/* ── Characters ── */

function GuyWallet({ width = 120 }: { width?: number }) {
  return (
    <svg width={width} viewBox="0 0 130 150" aria-hidden="true">
      <rect x="55" y="60" width="20" height="18" rx="6" fill="#F2BE9A" />
      <ellipse cx="65" cy="42" rx="21" ry="23" fill="#F2BE9A" />
      <circle cx="43" cy="45" r="4" fill="#F2BE9A" />
      <circle cx="87" cy="45" r="4" fill="#F2BE9A" />
      <path d="M44 42 C42 20 54 11 66 11 C80 11 89 22 87 40 C82 29 75 25 67 25 C57 25 49 31 44 42 Z" fill="#EBBB4D" />
      <circle cx="57" cy="45" r="2.3" fill="#33302E" />
      <circle cx="74" cy="45" r="2.3" fill="#33302E" />
      <path d="M59 55 Q65 60 71 55" stroke="#C97B5A" strokeWidth="2" fill="none" strokeLinecap="round" />
      <rect x="25" y="76" width="80" height="74" rx="24" fill="#D9463E" />
      <rect x="50" y="72" width="30" height="9" rx="4.5" fill="#B93832" />
      <rect x="18" y="88" width="20" height="46" rx="10" fill="#D9463E" transform="rotate(-18 28 111)" />
      <rect x="92" y="88" width="20" height="46" rx="10" fill="#D9463E" transform="rotate(18 102 111)" />
      <g>
        <rect x="50" y="100" width="13" height="18" rx="2" fill="#10B981" transform="rotate(-9 56 109)" />
        <rect x="59" y="98" width="13" height="18" rx="2" fill="#34D399" />
        <rect x="68" y="100" width="13" height="18" rx="2" fill="#10B981" transform="rotate(9 74 109)" />
      </g>
      <rect x="42" y="112" width="46" height="28" rx="7" fill="#FFC93D" />
      <rect x="42" y="112" width="46" height="9" rx="4.5" fill="#E8A820" />
      <circle cx="42" cy="130" r="7" fill="#F2BE9A" />
      <circle cx="88" cy="130" r="7" fill="#F2BE9A" />
    </svg>
  );
}

function WomanBack({ width = 100 }: { width?: number }) {
  return (
    <svg width={width} viewBox="0 0 110 140" aria-hidden="true">
      <rect x="30" y="114" width="50" height="26" rx="7" fill="#5570D4" />
      <rect x="22" y="56" width="66" height="64" rx="22" fill="#4E9B6F" />
      <rect x="12" y="66" width="18" height="46" rx="9" fill="#4E9B6F" transform="rotate(6 21 89)" />
      <rect x="80" y="66" width="18" height="46" rx="9" fill="#4E9B6F" transform="rotate(-6 89 89)" />
      <rect x="40" y="54" width="30" height="8" rx="4" fill="#3D7C58" />
      <rect x="47" y="44" width="16" height="14" rx="5" fill="#B98164" />
      <circle cx="55" cy="32" r="19" fill="#8D9096" />
      <circle cx="55" cy="12" r="9" fill="#75787E" />
      <circle cx="73" cy="38" r="2.5" fill="#FFC93D" />
    </svg>
  );
}

function CoinLifter({ width = 110 }: { width?: number }) {
  return (
    <svg width={width} viewBox="0 0 130 160" aria-hidden="true">
      <circle cx="65" cy="33" r="28" fill="#E8A820" />
      <circle cx="65" cy="33" r="22.5" fill="#FFC93D" />
      <path d="M65 5 A28 28 0 0 1 93 33 A22.5 22.5 0 0 0 65 10.5 Z" fill="#FFD966" />
      <text x="65" y="42" textAnchor="middle" fontSize="24" fontWeight="800" fill="#B97E10" fontFamily="system-ui, sans-serif">€</text>
      <rect x="32" y="48" width="17" height="52" rx="8.5" fill="#4F6BD8" transform="rotate(20 40 74)" />
      <rect x="81" y="48" width="17" height="52" rx="8.5" fill="#4F6BD8" transform="rotate(-20 90 74)" />
      <circle cx="46" cy="52" r="6.5" fill="#F2BE9A" />
      <circle cx="84" cy="52" r="6.5" fill="#F2BE9A" />
      <ellipse cx="65" cy="86" rx="18" ry="19" fill="#F2BE9A" />
      <path d="M48 84 C48 68 56 62 65 62 C74 62 82 68 82 84 C77 74 71 71 65 71 C59 71 53 74 48 84 Z" fill="#3F3A36" />
      <circle cx="58" cy="88" r="2.2" fill="#33302E" />
      <circle cx="72" cy="88" r="2.2" fill="#33302E" />
      <path d="M60 96 Q65 100 70 96" stroke="#C97B5A" strokeWidth="2" fill="none" strokeLinecap="round" />
      <rect x="30" y="104" width="70" height="56" rx="22" fill="#4F6BD8" />
    </svg>
  );
}

function PhoneGirl({ width = 108 }: { width?: number }) {
  return (
    <svg width={width} viewBox="0 0 120 150" aria-hidden="true">
      <path d="M38 36 C38 18 48 10 60 10 C72 10 82 18 82 36 L84 74 C84 82 76 84 72 80 L48 80 C44 84 36 82 36 74 Z" fill="#4A3728" />
      <ellipse cx="60" cy="40" rx="17" ry="19" fill="#E8A87C" />
      <path d="M43 38 C43 22 51 16 60 16 C69 16 77 22 77 38 C72 28 66 26 60 26 C54 26 48 28 43 38 Z" fill="#4A3728" />
      <circle cx="54" cy="42" r="2.2" fill="#33302E" />
      <circle cx="67" cy="42" r="2.2" fill="#33302E" />
      <path d="M56 51 Q60 54 64 51" stroke="#B96F4E" strokeWidth="2" fill="none" strokeLinecap="round" />
      <rect x="26" y="74" width="68" height="76" rx="22" fill="#E8703A" />
      <rect x="46" y="70" width="28" height="8" rx="4" fill="#C55A28" />
      <rect x="76" y="86" width="17" height="44" rx="8.5" fill="#E8703A" transform="rotate(-38 84 108)" />
      <circle cx="96" cy="82" r="6.5" fill="#E8A87C" />
      <rect x="88" y="52" width="20" height="34" rx="5" fill="#1F2937" transform="rotate(8 98 69)" />
      <rect x="91" y="56" width="14" height="26" rx="3" fill="#ECFDF5" transform="rotate(8 98 69)" />
      <circle cx="99" cy="66" r="4.5" fill="#FFC93D" transform="rotate(8 98 69)" />
    </svg>
  );
}

/* ── Objects ── */

function CoinStack({ width = 110 }: { width?: number }) {
  return (
    <svg width={width} viewBox="0 0 120 110" aria-hidden="true">
      <circle cx="84" cy="40" r="27" fill="#E8A820" />
      <circle cx="84" cy="40" r="21.5" fill="#FFC93D" />
      <path d="M84 13 A27 27 0 0 1 111 40 A21.5 21.5 0 0 0 84 18.5 Z" fill="#FFD966" />
      <text x="84" y="49" textAnchor="middle" fontSize="24" fontWeight="800" fill="#B97E10" fontFamily="system-ui, sans-serif">€</text>
      <g>
        <rect x="14" y="76" width="60" height="16" rx="8" fill="#E8A820" />
        <ellipse cx="44" cy="76" rx="30" ry="10" fill="#FFC93D" />
        <rect x="14" y="60" width="60" height="16" rx="8" fill="#E8A820" />
        <ellipse cx="44" cy="60" rx="30" ry="10" fill="#FFC93D" />
        <rect x="14" y="44" width="60" height="16" rx="8" fill="#E8A820" />
        <ellipse cx="44" cy="44" rx="30" ry="10" fill="#FFD966" />
        <ellipse cx="44" cy="44" rx="20" ry="6.5" fill="#FFC93D" />
      </g>
    </svg>
  );
}

function PhoneCash({ width = 78 }: { width?: number }) {
  return (
    <svg width={width} viewBox="0 0 90 150" aria-hidden="true">
      <rect x="10" y="4" width="70" height="142" rx="15" fill="#1F2937" />
      <rect x="16" y="13" width="58" height="124" rx="9" fill="#ECFDF5" />
      <rect x="36" y="8" width="18" height="3.5" rx="1.75" fill="#111827" />
      <circle cx="45" cy="48" r="17" fill="#E8A820" />
      <circle cx="45" cy="48" r="13.5" fill="#FFC93D" />
      <text x="45" y="54" textAnchor="middle" fontSize="15" fontWeight="800" fill="#B97E10" fontFamily="system-ui, sans-serif">€</text>
      <rect x="22" y="76" width="46" height="27" rx="6" fill="#ffffff" />
      <circle cx="32" cy="89.5" r="6" fill="#10B981" />
      <path d="M29.5 89.5 L31.5 91.5 L35 87.5" stroke="#ffffff" strokeWidth="1.8" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="41" y="83.5" width="21" height="4" rx="2" fill="#334155" />
      <rect x="41" y="91" width="14" height="3.5" rx="1.75" fill="#94A3B8" />
      <rect x="22" y="110" width="46" height="10" rx="5" fill="#D1FAE5" />
      <rect x="30" y="131" width="30" height="3.5" rx="1.75" fill="#CBD5E1" />
    </svg>
  );
}

function FlyingNote({ width = 132 }: { width?: number }) {
  return (
    <svg width={width} viewBox="0 0 140 90" aria-hidden="true">
      <path d="M6 64 C16 62 22 58 28 52" stroke="#A7F3D0" strokeWidth="4" fill="none" strokeLinecap="round" />
      <path d="M10 76 C24 74 32 68 40 60" stroke="#A7F3D0" strokeWidth="4" fill="none" strokeLinecap="round" />
      <g transform="rotate(-10 78 42)">
        <rect x="34" y="20" width="88" height="44" rx="6" fill="#10B981" />
        <rect x="39" y="25" width="78" height="34" rx="4" fill="#34D399" />
        <circle cx="78" cy="42" r="13" fill="#ECFDF5" />
        <text x="78" y="47" textAnchor="middle" fontSize="14" fontWeight="800" fill="#0B8A62" fontFamily="system-ui, sans-serif">€</text>
        <rect x="44" y="30" width="8" height="5" rx="1.5" fill="#0B8A62" />
        <rect x="104" y="49" width="8" height="5" rx="1.5" fill="#0B8A62" />
      </g>
    </svg>
  );
}

function Wallet({ width = 112 }: { width?: number }) {
  return (
    <svg width={width} viewBox="0 0 120 100" aria-hidden="true">
      <g transform="rotate(-6 60 30)">
        <rect x="32" y="12" width="60" height="38" rx="6" fill="#E2E8F0" />
        <rect x="32" y="20" width="60" height="7" fill="#94A3B8" />
        <rect x="38" y="34" width="22" height="4" rx="2" fill="#CBD5E1" />
      </g>
      <rect x="12" y="36" width="96" height="52" rx="11" fill="#0B8A62" />
      <rect x="12" y="50" width="96" height="38" rx="11" fill="#10B981" />
      <rect x="82" y="56" width="26" height="20" rx="7" fill="#0B8A62" />
      <circle cx="95" cy="66" r="5.5" fill="#FFC93D" />
      <circle cx="26" cy="84" r="14" fill="#E8A820" />
      <circle cx="26" cy="84" r="11" fill="#FFC93D" />
      <text x="26" y="89" textAnchor="middle" fontSize="12" fontWeight="800" fill="#B97E10" fontFamily="system-ui, sans-serif">€</text>
    </svg>
  );
}

function PiggyBank({ width = 118 }: { width?: number }) {
  return (
    <svg width={width} viewBox="0 0 130 105" aria-hidden="true">
      <circle cx="62" cy="14" r="11" fill="#E8A820" />
      <circle cx="62" cy="14" r="8.5" fill="#FFC93D" />
      <text x="62" y="18.5" textAnchor="middle" fontSize="10" fontWeight="800" fill="#B97E10" fontFamily="system-ui, sans-serif">€</text>
      <path d="M80 8 C83 10 84 12 84 15" stroke="#FFD966" strokeWidth="3" fill="none" strokeLinecap="round" />
      <path d="M44 8 C41 10 40 12 40 15" stroke="#FFD966" strokeWidth="3" fill="none" strokeLinecap="round" />
      <path d="M34 40 L28 28 L44 33 Z" fill="#DC6E8F" />
      <path d="M84 38 L92 27 L98 40 Z" fill="#F28CA8" />
      <ellipse cx="63" cy="66" rx="44" ry="33" fill="#F28CA8" />
      <path d="M22 74 C28 90 46 99 63 99 C80 99 98 90 104 74 C94 86 78 91 63 91 C48 91 32 86 22 74 Z" fill="#DC6E8F" />
      <rect x="50" y="32" width="26" height="6" rx="3" fill="#B24E6F" />
      <rect x="34" y="92" width="12" height="12" rx="4" fill="#DC6E8F" />
      <rect x="80" y="92" width="12" height="12" rx="4" fill="#DC6E8F" />
      <ellipse cx="102" cy="62" rx="10" ry="8" fill="#DC6E8F" />
      <circle cx="99" cy="62" r="1.8" fill="#8F3D57" />
      <circle cx="105" cy="62" r="1.8" fill="#8F3D57" />
      <circle cx="86" cy="52" r="2.6" fill="#33302E" />
      <ellipse cx="80" cy="62" rx="5" ry="3" fill="#F9B7CB" />
      <path d="M20 62 C12 60 12 52 19 52 C24 52 24 58 19 58" stroke="#DC6E8F" strokeWidth="3.5" fill="none" strokeLinecap="round" />
    </svg>
  );
}

function MoneyPlant({ width = 100 }: { width?: number }) {
  return (
    <svg width={width} viewBox="0 0 110 130" aria-hidden="true">
      {/* stems */}
      <path d="M55 92 C55 70 55 58 55 42" stroke="#0B8A62" strokeWidth="4" fill="none" strokeLinecap="round" />
      <path d="M55 76 C44 70 38 62 36 52" stroke="#0B8A62" strokeWidth="3.5" fill="none" strokeLinecap="round" />
      <path d="M55 68 C66 62 72 54 74 44" stroke="#0B8A62" strokeWidth="3.5" fill="none" strokeLinecap="round" />
      {/* leaves */}
      <ellipse cx="46" cy="58" rx="8" ry="5" fill="#34D399" transform="rotate(-32 46 58)" />
      <ellipse cx="65" cy="52" rx="8" ry="5" fill="#34D399" transform="rotate(28 65 52)" />
      {/* coin "fruit" */}
      <circle cx="55" cy="34" r="12" fill="#E8A820" />
      <circle cx="55" cy="34" r="9.5" fill="#FFC93D" />
      <text x="55" y="38.5" textAnchor="middle" fontSize="11" fontWeight="800" fill="#B97E10" fontFamily="system-ui, sans-serif">€</text>
      <circle cx="34" cy="44" r="9" fill="#E8A820" />
      <circle cx="34" cy="44" r="7" fill="#FFC93D" />
      <circle cx="77" cy="37" r="9" fill="#E8A820" />
      <circle cx="77" cy="37" r="7" fill="#FFC93D" />
      {/* pot */}
      <path d="M30 92 L80 92 L74 126 L36 126 Z" fill="#E8703A" />
      <rect x="26" y="88" width="58" height="10" rx="5" fill="#C55A28" />
    </svg>
  );
}

function ChartUp({ width = 110 }: { width?: number }) {
  return (
    <svg width={width} viewBox="0 0 120 100" aria-hidden="true">
      <rect x="14" y="62" width="20" height="32" rx="5" fill="#A7F3D0" />
      <rect x="44" y="44" width="20" height="50" rx="5" fill="#34D399" />
      <rect x="74" y="24" width="20" height="70" rx="5" fill="#10B981" />
      {/* rising arrow */}
      <path d="M12 52 C34 46 52 36 74 16" stroke="#FFC93D" strokeWidth="5" fill="none" strokeLinecap="round" />
      <path d="M62 12 L76 14 L72 27" stroke="#FFC93D" strokeWidth="5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function EnvelopeCash({ width = 112 }: { width?: number }) {
  return (
    <svg width={width} viewBox="0 0 120 95" aria-hidden="true">
      {/* bills poking out */}
      <rect x="34" y="8" width="22" height="30" rx="3" fill="#10B981" transform="rotate(-10 45 23)" />
      <rect x="52" y="4" width="22" height="32" rx="3" fill="#34D399" />
      <rect x="70" y="9" width="22" height="30" rx="3" fill="#10B981" transform="rotate(10 81 24)" />
      {/* envelope */}
      <rect x="20" y="34" width="80" height="54" rx="8" fill="#F8FAFC" />
      <path d="M20 42 L60 70 L100 42 L100 80 C100 84.4 96.4 88 92 88 L28 88 C23.6 88 20 84.4 20 80 Z" fill="#E2E8F0" />
      <circle cx="60" cy="74" r="6" fill="#FFC93D" />
    </svg>
  );
}

function Trophy({ width = 88 }: { width?: number }) {
  return (
    <svg width={width} viewBox="0 0 100 110" aria-hidden="true">
      {/* handles */}
      <path d="M24 26 C10 26 10 46 26 50" stroke="#E8A820" strokeWidth="6" fill="none" strokeLinecap="round" />
      <path d="M76 26 C90 26 90 46 74 50" stroke="#E8A820" strokeWidth="6" fill="none" strokeLinecap="round" />
      {/* cup */}
      <path d="M26 16 L74 16 C74 40 68 58 50 58 C32 58 26 40 26 16 Z" fill="#FFC93D" />
      <path d="M26 16 L74 16 L74 22 L26 22 Z" fill="#FFD966" />
      <text x="50" y="44" textAnchor="middle" fontSize="18" fontWeight="800" fill="#B97E10" fontFamily="system-ui, sans-serif">€</text>
      {/* stem + base */}
      <rect x="44" y="58" width="12" height="14" fill="#E8A820" />
      <rect x="32" y="72" width="36" height="9" rx="4" fill="#FFC93D" />
      <rect x="26" y="82" width="48" height="12" rx="5" fill="#1F2937" />
    </svg>
  );
}

function Sparkle({ width = 26 }: { width?: number }) {
  return (
    <svg width={width} viewBox="0 0 30 30" aria-hidden="true">
      <path d="M15 1 C17 9 21 13 29 15 C21 17 17 21 15 29 C13 21 9 17 1 15 C9 13 13 9 15 1" fill="#FFD966" />
    </svg>
  );
}

/* ── Layout ── */

type Spot = {
  Art: (props: { width?: number }) => React.ReactNode;
  /** Rendered height in px, derived from the art's viewBox at its render width. */
  height: number;
  side: 'left' | 'right';
  offset: string;
  rotate: number;
  width?: number;
};

type Placed = Spot & { top: number };

/*
 * The order drawings appear in as you scroll. Their vertical positions are NOT
 * listed here on purpose: they are measured at runtime (see `placeArt`).
 *
 * Hardcoded positions were tried twice and cannot work. `vh` values are only
 * correct at one window height — the same page measures ~1285vh on a 720px-tall
 * viewport and ~873vh on a 1080px one, so elsewhere the drawings drifted out of
 * their gaps or fell past the end of the page and were silently clipped (11 of
 * 15 were invisible on most routes). Percentages fix the clipping but still
 * drift, because section heights change as text rewraps at different widths.
 * Both variants also had to be hand-retuned every time a category was added or
 * reordered, which is exactly when they got out of sync and drawings ended up
 * stacked on top of each other.
 */
const ART_SEQUENCE: Spot[] = [
  { Art: FlyingNote, height: 85, side: 'right', offset: '4%', rotate: 4 },
  { Art: CoinStack, height: 101, side: 'left', offset: '2.5%', rotate: -8 },
  { Art: Sparkle, height: 26, side: 'right', offset: '9%', rotate: 12, width: 22 },
  { Art: WomanBack, height: 127, side: 'left', offset: '3%', rotate: -4 },
  { Art: PiggyBank, height: 95, side: 'right', offset: '2%', rotate: -5 },
  { Art: GuyWallet, height: 138, side: 'left', offset: '2.5%', rotate: -5 },
  { Art: Sparkle, height: 28, side: 'right', offset: '8%', rotate: 20, width: 24 },
  { Art: MoneyPlant, height: 118, side: 'left', offset: '3%', rotate: 4 },
  { Art: PhoneGirl, height: 135, side: 'right', offset: '3%', rotate: 4 },
  { Art: Trophy, height: 97, side: 'left', offset: '3.5%', rotate: 5 },
  { Art: CoinLifter, height: 135, side: 'right', offset: '2.5%', rotate: 4 },
  { Art: EnvelopeCash, height: 89, side: 'left', offset: '2.5%', rotate: -6 },
  { Art: ChartUp, height: 92, side: 'right', offset: '2.5%', rotate: 3 },
  { Art: Wallet, height: 93, side: 'left', offset: '2.5%', rotate: 4 },
  { Art: PhoneCash, height: 130, side: 'right', offset: '3%', rotate: 6 },
];

/**
 * Clearance kept around every themed SectionDoodle, in px. This is the gap
 * BETWEEN the two art layers — raising it only pushes these drawings further
 * away from the section art, it does not change how far apart they sit from
 * each other (that is SLOT).
 */
const CLEARANCE = 140;
/** Closest two drawings may ever get, measured along the free space. */
const SLOT = 230;
/** A gap shorter than this cannot hold a drawing, so it is not a candidate. */
const MIN_BAND = 170;
/** Below this the side margins are too narrow to hold a second drawing. */
const MIN_WIDTH = 1024;

/**
 * Places the drawings in the vertical bands the themed SectionDoodle art leaves
 * free. Working from the live layout instead of hardcoded offsets is what makes
 * the two layers impossible to stack: a band is only a candidate if no doodle
 * occupies it, so the drawings re-flow on their own when the window resizes or a
 * category is added, removed or reordered.
 */
function placeArt(layer: HTMLElement): Placed[] {
  if (window.innerWidth < MIN_WIDTH) return [];

  const layerTop = layer.getBoundingClientRect().top + window.scrollY;
  const layerHeight = layer.offsetHeight;
  if (layerHeight <= 0) return [];

  const blocked = Array.from(document.querySelectorAll<HTMLElement>('[data-doodle]'))
    .filter((el) => el.offsetParent !== null)
    .map((el) => {
      const r = el.getBoundingClientRect();
      return {
        top: r.top + window.scrollY - layerTop - CLEARANCE,
        bottom: r.bottom + window.scrollY - layerTop + CLEARANCE,
      };
    })
    .sort((a, b) => a.top - b.top);

  // Merge overlapping blocked ranges, then invert them into free bands.
  const merged: { top: number; bottom: number }[] = [];
  for (const b of blocked) {
    const last = merged[merged.length - 1];
    if (last && b.top <= last.bottom) last.bottom = Math.max(last.bottom, b.bottom);
    else merged.push({ ...b });
  }

  const bands: { top: number; bottom: number }[] = [];
  let cursor = 0;
  for (const m of merged) {
    if (m.top > cursor) bands.push({ top: cursor, bottom: Math.min(m.top, layerHeight) });
    cursor = Math.max(cursor, m.bottom);
  }
  if (cursor < layerHeight) bands.push({ top: cursor, bottom: layerHeight });

  // Treat every usable gap as one continuous "free axis" and spread the drawings
  // evenly along it. Filling gaps in order instead would exhaust the art on the
  // first screens and leave the rest of a long page — an article, typically —
  // completely bare, which is the failure mode this replaced.
  const usable = bands.filter((b) => b.bottom - b.top >= MIN_BAND);
  const freeHeight = usable.reduce((sum, b) => sum + (b.bottom - b.top), 0);
  const count = Math.min(ART_SEQUENCE.length, Math.floor(freeHeight / SLOT));
  if (count < 1) return [];

  const step = freeHeight / count;
  const placed: Placed[] = [];

  for (let i = 0; i < count; i++) {
    const target = step * (i + 0.5);

    // Walk the bands to turn that free-axis offset back into a page position.
    let band = usable[usable.length - 1];
    let local = band.bottom - band.top;
    let seen = 0;
    for (const b of usable) {
      const h = b.bottom - b.top;
      if (target <= seen + h) {
        band = b;
        local = target - seen;
        break;
      }
      seen += h;
    }

    const art = ART_SEQUENCE[i];
    const centred = band.top + local - art.height / 2;
    placed.push({
      ...art,
      // MIN_BAND is taller than the tallest drawing, so this always fits.
      top: Math.min(Math.max(centred, band.top), band.bottom - art.height),
    });
  }
  return placed;
}

export function ScrollIllustrations() {
  const pathname = usePathname() ?? '';
  const layerRef = useRef<HTMLDivElement>(null);
  const [placed, setPlaced] = useState<Placed[]>([]);

  useEffect(() => {
    let frame = 0;
    const measure = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        if (layerRef.current) setPlaced(placeArt(layerRef.current));
      });
    };

    measure();
    window.addEventListener('resize', measure);
    // Late-loading images and fonts change section heights after first paint.
    window.addEventListener('load', measure);
    const observer = new ResizeObserver(measure);
    observer.observe(document.body);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('resize', measure);
      window.removeEventListener('load', measure);
      observer.disconnect();
    };
  }, [pathname]);

  return (
    <div
      ref={layerRef}
      className="pointer-events-none absolute inset-0 -z-10 overflow-hidden
        opacity-[0.85] dark:opacity-[0.38]"
      aria-hidden="true"
    >
      {placed.map(({ Art, top, side, offset, rotate, width }, i) => (
        <div
          key={i}
          className="absolute hidden lg:block"
          style={{ top: `${top}px`, [side]: offset, transform: `rotate(${rotate}deg)` }}
        >
          <Art width={width} />
        </div>
      ))}
    </div>
  );
}
