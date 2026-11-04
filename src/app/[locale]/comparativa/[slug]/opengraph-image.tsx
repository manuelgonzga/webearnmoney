import { getComparison } from '@/data/comparisons';
import { renderOgImage, OG_SIZE } from '@/lib/ogImage';

export const size = OG_SIZE;
export const contentType = 'image/png';
export const alt = 'Gami · ExtraEarnings';

export default async function Image({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale, slug } = await params;
  const comparison = getComparison(slug);
  const isEs = locale === 'es';
  const title = comparison ? (isEs ? comparison.es.title : comparison.en.title) : 'Gami · ExtraEarnings';
  return renderOgImage({ kicker: isEs ? 'Comparativa' : 'Comparison', title });
}
