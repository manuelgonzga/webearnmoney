/** @jest-environment node */
import { fetchThreads, isPromoComment } from '@/lib/youtubeThreads';

describe('isPromoComment', () => {
  it.each([
    'codigo nuevo: ORMQR',
    'TLOKV ese es mi código',
    'Recomiendo este código UBGDK',
    'HJVJD Thats my Code. Try this to claim some money to start. Thanks all 💪🏼',
    'Usa mi código de referido abc123x y ganas un bono',
    'Regístrate aquí https://ejemplo.com/ref',
    'entra en www.ejemplo.com',
    'mi enlace: bit.ly/3abcd',
  ])('oculta la autopromoción: %s', (text) => {
    expect(isPromoComment(text)).toBe(true);
  });

  it.each([
    'clickworker y data.annotation no me deja ni siquiera entrar',
    'En Pawns.app llevo 2 dólares',
    'Cuando pongo mi número me envían un código SMS que nunca llega',
    'NO ME LLEGA EL CODIGO DE VERIFICACION',
    'Me sale el error 40312 al poner el código',
    'En la parte de código de DataAnnotation hay que saber PYTHON?... no sé',
    'Yo cobro por PAYPAL sin problema',
    'Hola,que expertise se debe tener para aplicar en esta plataforma?',
  ])('respeta un comentario normal: %s', (text) => {
    expect(isPromoComment(text)).toBe(false);
  });
});

const OWNER = 'canal-propio';

function comment(id: string, text: string, extra: { owner?: boolean; likes?: number; date?: string } = {}) {
  return {
    id,
    snippet: {
      authorDisplayName: `@${id}`,
      authorProfileImageUrl: '',
      authorChannelId: { value: extra.owner ? OWNER : `canal-${id}` },
      textDisplay: text,
      likeCount: extra.likes ?? 0,
      publishedAt: extra.date ?? '2026-10-01T00:00:00Z',
    },
  };
}

function thread(top: ReturnType<typeof comment>, replies: ReturnType<typeof comment>[] = [], total = replies.length) {
  return {
    snippet: { channelId: OWNER, topLevelComment: top, totalReplyCount: total },
    ...(replies.length ? { replies: { comments: replies } } : {}),
  };
}

/** Sustituye la red: cada llamada se resuelve según el endpoint y el pageToken. */
function mockApi(handler: (path: string, params: URLSearchParams) => object | null) {
  const calls: URL[] = [];
  global.fetch = jest.fn(async (input: URL | string) => {
    const url = new URL(String(input));
    calls.push(url);
    const body = handler(url.pathname.split('/').pop()!, url.searchParams);
    return { ok: body !== null, json: async () => body } as Response;
  }) as typeof fetch;
  return calls;
}

const ids = (list: { id: string }[]) => list.map((c) => c.id);

describe('fetchThreads', () => {
  it('pide por fecha y recorre todas las páginas', async () => {
    const calls = mockApi((_path, p) =>
      p.get('pageToken') === 'p2'
        ? { items: [thread(comment('b', 'dos'))] }
        : { items: [thread(comment('a', 'uno'))], nextPageToken: 'p2' }
    );
    const result = await fetchThreads('video', 'clave');
    expect(ids(result)).toEqual(['a', 'b']);
    expect(calls[0].searchParams.get('order')).toBe('time');
    expect(calls[0].searchParams.get('maxResults')).toBe('100');
  });

  it('ordena los hilos por likes y, a igualdad, el más reciente primero', async () => {
    mockApi(() => ({
      items: [
        thread(comment('viejo', 'a', { date: '2026-01-01T00:00:00Z' })),
        thread(comment('nuevo', 'b', { date: '2026-09-01T00:00:00Z' })),
        thread(comment('gustado', 'c', { likes: 3, date: '2025-01-01T00:00:00Z' })),
      ],
    }));
    expect(ids(await fetchThreads('video', 'clave'))).toEqual(['gustado', 'nuevo', 'viejo']);
  });

  it('del creador solo oculta los hilos sin respuestas de otras personas', async () => {
    mockApi(() => ({
      items: [
        thread(comment('fijado-solo', 'mi web https://extraearnings.co', { owner: true })),
        thread(comment('fijado', 'mi web https://extraearnings.co', { owner: true }), [
          comment('pregunta', '¿Qué experiencia piden?'),
        ]),
      ],
    }));
    const result = await fetchThreads('video', 'clave');
    expect(ids(result)).toEqual(['fijado']);
    expect(ids(result[0].replies)).toEqual(['pregunta']);
  });

  it('quita la autopromoción ajena en hilos y respuestas, pero no los enlaces del creador', async () => {
    mockApi(() => ({
      items: [
        thread(comment('spam', 'codigo nuevo: ORMQR')),
        thread(comment('duda', '¿Dónde me apunto?'), [
          comment('spam-respuesta', 'aquí https://ejemplo.com/ref'),
          comment('creador', 'En https://extraearnings.co', { owner: true }),
        ]),
        thread(comment('fijado', 'Accesos abajo', { owner: true }), [comment('spam-2', 'www.ejemplo.com')]),
      ],
    }));
    const result = await fetchThreads('video', 'clave');
    expect(ids(result)).toEqual(['duda']);
    expect(ids(result[0].replies)).toEqual(['creador']);
  });

  it('carga todas las respuestas cuando YouTube solo incluye algunas, de antigua a nueva', async () => {
    const r1 = comment('r1', 'primera', { date: '2026-01-01T00:00:00Z' });
    const r2 = comment('r2', 'segunda', { date: '2026-02-01T00:00:00Z' });
    const calls = mockApi((path) =>
      path === 'comments' ? { items: [r2, r1] } : { items: [thread(comment('top', 'hola'), [r2], 2)] }
    );
    const result = await fetchThreads('video', 'clave');
    expect(ids(result[0].replies)).toEqual(['r1', 'r2']);
    expect(calls[1].searchParams.get('parentId')).toBe('top');
  });

  it('conserva las respuestas incluidas si falla la carga del resto', async () => {
    mockApi((path) =>
      path === 'comments' ? null : { items: [thread(comment('top', 'hola'), [comment('r1', 'una')], 9)] }
    );
    expect(ids((await fetchThreads('video', 'clave'))[0].replies)).toEqual(['r1']);
  });

  it('conserva lo ya leído si falla una página posterior', async () => {
    mockApi((_path, p) =>
      p.get('pageToken') ? null : { items: [thread(comment('a', 'uno'))], nextPageToken: 'p2' }
    );
    expect(ids(await fetchThreads('video', 'clave'))).toEqual(['a']);
  });

  it('devuelve una lista vacía sin clave', async () => {
    const calls = mockApi(() => ({ items: [] }));
    expect(await fetchThreads('video', undefined)).toEqual([]);
    expect(calls).toHaveLength(0);
  });
});
