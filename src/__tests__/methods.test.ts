import { categories } from '@/data/methods';

describe('categories data', () => {
  it('has categories', () => {
    expect(categories.length).toBeGreaterThan(0);
  });

  it('each category has id, titleKey, descriptionKey, and apps', () => {
    for (const cat of categories) {
      expect(cat.id).toBeTruthy();
      expect(cat.titleKey).toBeTruthy();
      expect(cat.descriptionKey).toBeTruthy();
      expect(cat.apps.length).toBeGreaterThan(0);
    }
  });

  it('each app has name, domain, url, and descriptionKey', () => {
    for (const cat of categories) {
      for (const app of cat.apps) {
        expect(app.name).toBeTruthy();
        expect(app.domain).toBeTruthy();
        expect(app.url).toMatch(/^https:\/\//);
        expect(app.descriptionKey).toBeTruthy();
      }
    }
  });

  it('has at least 2 apps per category', () => {
    for (const cat of categories) {
      expect(cat.apps.length).toBeGreaterThanOrEqual(2);
    }
  });
});
