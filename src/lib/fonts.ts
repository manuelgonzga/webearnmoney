import localFont from 'next/font/local';

/**
 * Canarina (SIL OFL) — display font reserved for genuinely important titles
 * (hero, section headers, page headlines), not spread across every heading.
 * See src/fonts/canarina/LICENSE.txt.
 */
export const canarina = localFont({
  src: '../fonts/canarina/Canarina-Grande.woff2',
  display: 'swap',
  weight: '400',
});
