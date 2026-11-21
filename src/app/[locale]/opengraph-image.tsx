import { renderOgImage, OG_SIZE } from '@/lib/ogImage';

export const size = OG_SIZE;
export const contentType = 'image/png';
export const alt = 'Gami · ExtraEarnings';

// Imagen social por defecto de todo el sitio; los artículos tienen la suya.
export default async function Image({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const isEs = locale === 'es';
  return renderOgImage({
    kicker: isEs ? 'Apps verificadas · Sin engaños' : 'Verified apps · No scams',
    title: isEs
      ? 'Apps verificadas para sacarte un extra desde casa'
      : 'Verified apps for extra income from home',
  });
}
