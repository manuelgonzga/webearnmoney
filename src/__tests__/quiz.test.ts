import { categories } from '@/data/methods';
import { getRecommendations, isCompleteAnswers, quizQuestions } from '@/data/quiz';

const base: Record<string, string[]> = {
  phone: ['android'],
  computer: ['sometimes'],
  style: ['light'],
  time: ['short'],
  goal: ['supplement'],
  urgency: ['weeks'],
  skills: ['basic'],
  english: ['basic'],
  comfort: ['none'],
};

const slugs = (a: Record<string, string[]>) => getRecommendations(a).map((r) => r.slug);
const recommendedSlugs = categories.map((c) => c.apps[0].slug);

describe('quiz recommendations', () => {
  it('returns exactly 3 apps', () => {
    expect(getRecommendations(base)).toHaveLength(3);
  });

  it('only ever recommends the recommended (first) app of a category', () => {
    for (const phone of ['iphone', 'android', 'none']) {
      for (const style of ['passive', 'light', 'active']) {
        const r = slugs({ ...base, phone: [phone], style: [style], comfort: ['shop', 'gaming', 'crypto', 'talk'] });
        r.forEach((s) => expect(recommendedSlugs).toContain(s));
      }
    }
  });

  it('is not hardcoded: different profiles give different top picks', () => {
    const passive = slugs({ ...base, style: ['passive'], time: ['tiny'], goal: ['symbolic'], comfort: ['bandwidth', 'shop'] });
    const pro = slugs({ ...base, computer: ['always_on'], style: ['active'], time: ['long'], goal: ['serious'], skills: ['pro'], english: ['fluent'], comfort: ['talk'] });
    expect(passive[0]).not.toBe(pro[0]);
    expect(passive).not.toEqual(pro);
  });

  it('never recommends iPhone-only Atlas Capture to an Android user', () => {
    const r = slugs({ ...base, phone: ['android'], comfort: ['film'], style: ['light'], urgency: ['asap'] });
    expect(r).not.toContain('atlas-capture');
  });

  it('can recommend Atlas Capture to an iPhone user comfortable filming', () => {
    const r = slugs({ ...base, phone: ['iphone'], computer: ['none'], comfort: ['film'], urgency: ['asap'] });
    expect(r).toContain('atlas-capture');
  });

  it('does not recommend computer-only apps without a computer', () => {
    const r = slugs({ ...base, phone: ['android'], computer: ['none'], skills: ['pro'], english: ['fluent'], style: ['active'] });
    expect(r).not.toContain('micro1');
    expect(r).not.toContain('serpclix');
    expect(r).not.toContain('gemsloot');
  });

  it('skips cashback for people who do not shop online', () => {
    const r = slugs({ ...base, comfort: ['bandwidth', 'gaming'] });
    expect(r).not.toContain('topcashback');
  });

  it('explains each pick with reasons drawn from the answers', () => {
    const recs = getRecommendations({ ...base, style: ['passive'], comfort: ['bandwidth'] });
    const honey = recs.find((r) => r.slug === 'honeygain');
    expect(honey?.why.some((w) => w.es.includes('conexión'))).toBe(true);
  });

  it('returns nothing when there is no usable device', () => {
    expect(getRecommendations({ ...base, phone: ['none'], computer: ['none'] })).toEqual([]);
  });
});

describe('isCompleteAnswers', () => {
  it('accepts a full, valid answer set', () => {
    expect(isCompleteAnswers(base)).toBe(true);
  });

  it('rejects answers from an older quiz or with unknown options', () => {
    expect(isCompleteAnswers({ automation: ['auto'] })).toBe(false);
    expect(isCompleteAnswers({ ...base, phone: ['windows-phone'] })).toBe(false);
    expect(isCompleteAnswers(null)).toBe(false);
  });

  it('covers every question', () => {
    expect(quizQuestions.every((q) => base[q.id])).toBe(true);
  });
});
