import { getArticleBySlug } from '@/data/articles';
import { renderOgImage, OG_SIZE } from '@/lib/ogImage';

export const size = OG_SIZE;
export const contentType = 'image/png';
export const alt = 'Gami · ExtraEarnings';

export default async function Image({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale, slug } = await params;
  const article = getArticleBySlug(slug);
  const isEs = locale === 'es';
  const title = article ? (isEs ? article.es.title : article.en.title) : 'Gami · ExtraEarnings';
  return renderOgImage({ kicker: isEs ? 'Artículo' : 'Article', title });
}
