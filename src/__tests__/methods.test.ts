import { categories } from '@/data/methods';

describe('categories data', () => {
  it('has 3 categories', () => {
    expect(categories).toHaveLength(3);
  });

  it('each category has id, titleKey, descriptionKey, and apps', () => {
    for (const cat of categories) {
      expect(cat.id).toBeTruthy();
      expect(cat.titleKey).toBeTruthy();
      expect(cat.descriptionKey).toBeTruthy();
      expect(cat.apps.length).toBeGreaterThan(0);
    }
  });

  it('each app has name, domain, url, descriptionKey, and tagKeys', () => {
    for (const cat of categories) {
      for (const app of cat.apps) {
        expect(app.name).toBeTruthy();
        expect(app.domain).toBeTruthy();
        expect(app.url).toMatch(/^https:\/\//);
        expect(app.descriptionKey).toBeTruthy();
        expect(app.tagKeys.length).toBeGreaterThan(0);
      }
    }
  });

  it('has exactly 6 apps total (2 per category)', () => {
    const total = categories.reduce((sum, cat) => sum + cat.apps.length, 0);
    expect(total).toBe(6);
  });
});
