import type { Metadata } from 'next';

/**
 * Imagen social por defecto de cada idioma (la genera app/[locale]/opengraph-image).
 * Las páginas que declaran su propio `openGraph` no heredan la imagen del
 * segmento padre, así que hay que indicarla de forma explícita.
 */
export function defaultOgImage(locale: string) {
  return { url: `/${locale}/opengraph-image`, width: 1200, height: 630, alt: 'Gami · ExtraEarnings' };
}

/**
 * Open Graph + Twitter de una página, con el mismo patrón que la portada.
 * La imagen no se indica aquí: la aporta el `opengraph-image` más cercano.
 */
export function socialMeta({
  title,
  description,
  url,
  locale,
  type = 'website',
}: {
  title: string;
  description: string;
  url: string;
  locale: string;
  type?: 'website' | 'article';
}): Pick<Metadata, 'openGraph' | 'twitter'> {
  return {
    openGraph: {
      type,
      url,
      title,
      description,
      siteName: 'Gami · ExtraEarnings',
      locale: locale === 'es' ? 'es_ES' : 'en_US',
      images: [defaultOgImage(locale)],
    },
    twitter: { card: 'summary_large_image', title, description, images: [defaultOgImage(locale).url] },
  };
}
