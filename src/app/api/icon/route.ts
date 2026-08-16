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
 */
const DOMAIN_RE = /^[a-z0-9.-]+\.[a-z]{2,}$/i;

export async function GET(request: NextRequest) {
  const domain = request.nextUrl.searchParams.get('domain');
  const size = request.nextUrl.searchParams.get('sz') ?? '128';

  if (!domain || !DOMAIN_RE.test(domain)) {
    return NextResponse.json({ error: 'invalid domain' }, { status: 400 });
  }

  const upstream = await fetch(
    `https://www.google.com/s2/favicons?domain=${encodeURIComponent(domain)}&sz=${encodeURIComponent(size)}`,
    { next: { revalidate: 60 * 60 * 24 * 30 } },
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
