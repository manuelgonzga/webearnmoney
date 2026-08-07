import { appIconUrl } from '@/lib/appIcon';

describe('appIconUrl', () => {
  it('builds a Google favicon URL for the domain', () => {
    expect(appIconUrl('honeygain.com')).toBe(
      'https://www.google.com/s2/favicons?domain=honeygain.com&sz=128'
    );
  });

  it('honours the requested size', () => {
    expect(appIconUrl('pawns.app', 64)).toContain('sz=64');
  });

  it('never points at logo.clearbit.com, whose DNS no longer resolves', () => {
    for (const domain of ['honeygain.com', 'attapoll.com', 'es.igraal.com']) {
      expect(appIconUrl(domain)).not.toContain('clearbit');
    }
  });

  it('escapes domains so they cannot break out of the query string', () => {
    expect(appIconUrl('evil.com&sz=1')).toBe(
      'https://www.google.com/s2/favicons?domain=evil.com%26sz%3D1&sz=128'
    );
  });
});
