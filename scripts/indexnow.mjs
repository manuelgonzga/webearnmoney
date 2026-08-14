#!/usr/bin/env node
/**
 * Avisa a los buscadores que soportan IndexNow (Bing, Yandex, DuckDuckGo,
 * Naver, Seznam) de que hay URLs nuevas o actualizadas, en lugar de esperar
 * a que las rastreen por su cuenta.
 *
 *   npm run indexnow                      -> envía todas las URLs del sitemap
 *   npm run indexnow -- /es/blog/foo ...  -> envía solo esas rutas
 *
 * La clave vive en public/<clave>.txt y se sirve desde la raíz del dominio;
 * es así como el buscador comprueba que quien avisa controla el sitio. Si
 * cambia la clave hay que renombrar ese archivo y actualizar INDEXNOW_KEY.
 */

const INDEXNOW_KEY = '27c4f502283e43b29f9f7d95e58d3b36';
const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://extraearnings.co';
const ENDPOINT = 'https://api.indexnow.org/indexnow';

// IndexNow acepta como mucho 10.000 URLs por envío.
const MAX_URLS = 10000;

function host(url) {
  return new URL(url).host;
}

async function urlsFromSitemap() {
  const sitemapUrl = `${SITE_URL}/sitemap.xml`;
  const res = await fetch(sitemapUrl);
  if (!res.ok) {
    throw new Error(`No se pudo leer ${sitemapUrl}: HTTP ${res.status}`);
  }
  const xml = await res.text();
  const locs = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim());
  if (locs.length === 0) {
    throw new Error(`${sitemapUrl} no contiene ninguna <loc>`);
  }
  return locs;
}

function urlsFromArgs(args) {
  return args.map((arg) => {
    // Git Bash convierte "/es/blog/x" en "C:/Program Files/Git/es/blog/x" antes
    // de que el argumento llegue aquí. Se detecta y se avisa en vez de enviar
    // basura que el buscador tardaría días en descartar.
    if (/^[A-Za-z]:[\\/]/.test(arg)) {
      throw new Error(
        `"${arg}" parece una ruta de Windows: Git Bash ha reescrito el argumento.\n` +
          'Usa la URL completa (https://…) o antepone MSYS_NO_PATHCONV=1 al comando.'
      );
    }

    const url = arg.startsWith('http') ? arg : `${SITE_URL}${arg.startsWith('/') ? '' : '/'}${arg}`;

    let parsed;
    try {
      parsed = new URL(url);
    } catch {
      throw new Error(`"${arg}" no produce una URL válida`);
    }
    if (parsed.host !== host(SITE_URL)) {
      throw new Error(`${url} no pertenece a ${host(SITE_URL)}; IndexNow lo rechazaría`);
    }
    return parsed.toString();
  });
}

async function main() {
  const args = process.argv.slice(2);
  const urlList = args.length > 0 ? urlsFromArgs(args) : await urlsFromSitemap();

  if (urlList.length > MAX_URLS) {
    throw new Error(`${urlList.length} URLs superan el límite de ${MAX_URLS} por envío`);
  }

  const payload = {
    host: host(SITE_URL),
    key: INDEXNOW_KEY,
    keyLocation: `${SITE_URL}/${INDEXNOW_KEY}.txt`,
    urlList,
  };

  console.log(`Enviando ${urlList.length} URL(s) a IndexNow desde ${payload.host}...`);

  const res = await fetch(ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify(payload),
  });

  // 200 = aceptado, 202 = aceptado pero la clave aún se está validando.
  if (res.status === 200 || res.status === 202) {
    console.log(`OK (HTTP ${res.status}). Las URLs entran en la cola de rastreo.`);
    return;
  }

  const body = await res.text();
  // 403 casi siempre significa que la clave no se sirve todavía en producción.
  if (res.status === 403) {
    console.error(
      `Rechazado (403): el buscador no encuentra o no valida ${payload.keyLocation}.\n` +
        'Comprueba que el archivo esté desplegado antes de reintentar.'
    );
  } else {
    console.error(`Fallo (HTTP ${res.status}): ${body || '(sin cuerpo)'}`);
  }
  process.exitCode = 1;
}

main().catch((err) => {
  console.error(err.message);
  process.exitCode = 1;
});
