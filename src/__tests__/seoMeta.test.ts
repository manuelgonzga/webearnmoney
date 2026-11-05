import { articles } from '@/data/articles';
import { categories } from '@/data/methods';
import es from '@/messages/es.json';
import en from '@/messages/en.json';

// Google recorta los títulos hacia los 60 caracteres y las descripciones hacia
// los 160. Este test evita volver a publicar textos que se queden cortados.
const MAX_TITLE = 60;
const MAX_DESCRIPTION = 160;

describe('SEO: artículos', () => {
  const rows = articles.flatMap((a) => [
    { slug: a.slug, locale: 'es', content: a.es },
    { slug: a.slug, locale: 'en', content: a.en },
  ]);

  it.each(rows.map((r) => [`${r.slug} (${r.locale})`, r] as const))(
    '%s: metaTitle y metaDescription caben en la SERP',
    (_label, { content }) => {
      expect(content.metaTitle.length).toBeGreaterThan(20);
      expect(content.metaTitle.length).toBeLessThanOrEqual(MAX_TITLE);
      expect(content.metaDescription.length).toBeGreaterThan(70);
      expect(content.metaDescription.length).toBeLessThanOrEqual(MAX_DESCRIPTION);
    }
  );

  it('relatedArticleSlugs tiene un número par de elementos y todos existen', () => {
    const slugs = new Set(articles.map((a) => a.slug));
    for (const { slug, locale, content } of rows) {
      expect({ slug, locale, parity: content.relatedArticleSlugs.length % 2 }).toEqual({ slug, locale, parity: 0 });
      for (const related of content.relatedArticleSlugs) {
        expect(slugs.has(related)).toBe(true);
      }
    }
  });
});

describe('SEO: categorías', () => {
  it.each(categories.map((c) => [c.id, c] as const))('%s: metaDescription corta en es y en', (_id, cat) => {
    for (const messages of [es, en] as const) {
      const entry = (messages.categories as Record<string, { metaDescription?: string }>)[cat.id];
      expect(entry?.metaDescription).toBeTruthy();
      expect(entry!.metaDescription!.length).toBeLessThanOrEqual(MAX_DESCRIPTION);
      const title = (entry as { metaTitle?: string }).metaTitle;
      expect(title).toBeTruthy();
      expect(title!.length).toBeLessThanOrEqual(MAX_TITLE);
      expect(title!).toMatch(/\| Gami$/);
    }
  });
});

describe('SEO: vídeos', () => {
  it('cada artículo con vídeo tiene la fecha real de subida en ISO 8601', () => {
    for (const a of articles) {
      if (!a.youtubeId) continue;
      expect({ slug: a.slug, ok: !!a.videoUploadDate && !Number.isNaN(Date.parse(a.videoUploadDate)) }).toEqual({ slug: a.slug, ok: true });
    }
  });
});
