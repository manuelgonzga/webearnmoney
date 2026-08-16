import { NextRequest, NextResponse } from 'next/server';

/**
 * Proxy same-origin para los favicons de Google.
 *
 * Pedirlos directo desde el navegador (google.com/s2/favicons) hace que
 * cualquier ad-blocker o extensión de privacidad los bloquee — ese dominio
 * está en varias listas de filtros por "tracking", y el bloqueo es intermitente
 * según la lista que tenga cada usuario. Sirviéndolos desde nuestro propio
 * origen, el navegador nunca ve la petición a google.com y el icono siempre
 * llega.
 *
 * El dominio va en la ruta (/api/icon/pawns.app), no en `?domain=`: con
 * query string, la caché de borde de Netlify sirvió el mismo icono cacheado
 * para dominios distintos (honeygain.com devolvía el favicon de pawns.app),
 * probablemente porque no varía la caché de forma fiable por query params.
 * Con el dominio en el path, cada icono tiene una URL única de verdad y no
 * hay forma de que colisionen.
 */
const DOMAIN_RE = /^[a-z0-9.-]+\.[a-z]{2,}$/i;

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ domain: string }> },
) {
  const { domain } = await params;
  const size = request.nextUrl.searchParams.get('sz') ?? '128';

  if (!domain || !DOMAIN_RE.test(domain)) {
    return NextResponse.json({ error: 'invalid domain' }, { status: 400 });
  }

  const upstream = await fetch(
    `https://www.google.com/s2/favicons?domain=${encodeURIComponent(domain)}&sz=${encodeURIComponent(size)}`,
    { cache: 'no-store' },
  );

  if (!upstream.ok || !upstream.body) {
    return NextResponse.json({ error: 'upstream fetch failed' }, { status: 502 });
  }

  return new NextResponse(upstream.body, {
    headers: {
      'Content-Type': upstream.headers.get('content-type') ?? 'image/png',
      'Cache-Control': 'public, max-age=2592000, s-maxage=2592000, immutable',
    },
  });
}
