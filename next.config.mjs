import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin('./src/i18n/request.ts');

/*
 * Content-Security-Policy.
 *
 * 'unsafe-inline' en script-src es deliberado: el sitio es estático y varias
 * cosas emiten <script> en línea que no podemos firmar sin renderizado dinámico
 * (los defaults de Consent Mode, la config de gtag, el anti-flash de next-themes
 * y los payloads de hidratación de Next). La alternativa, nonces por petición,
 * obliga a renderizar cada página en cada visita y tirar el prerenderizado.
 * Aun con 'unsafe-inline', la lista de hosts sigue bloqueando lo que de verdad
 * importa aquí: que un tercero cargue JS desde un dominio que no sea el suyo.
 *
 * Si algún día se añade un script de terceros, hay que sumarlo a script-src Y a
 * connect-src, o fallará en silencio en la consola del navegador.
 */
/*
 * `next dev` compila con eval() para el hot-reload y los source maps, y abre un
 * websocket para refrescar. Sin estos dos permisos el bundle lanza EvalError,
 * React no llega a hidratar y la página queda muerta: nada de estado, nada de
 * clics. Solo en desarrollo — el build de producción no usa eval.
 */
const isDev = process.env.NODE_ENV !== 'production';
const devScript = isDev ? " 'unsafe-eval'" : '';
const devConnect = isDev ? ' ws: http://localhost:*' : '';

const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${devScript} https://www.googletagmanager.com https://cdn-cookieyes.com`,
  "style-src 'self' 'unsafe-inline' https://cdn-cookieyes.com",
  "img-src 'self' data: blob: https:",
  "font-src 'self' data:",
  `connect-src 'self'${devConnect} https://www.googletagmanager.com https://www.google-analytics.com https://*.google-analytics.com https://*.analytics.google.com https://cdn-cookieyes.com https://log.cookieyes.com https://directives.cookieyes.com`,
  // Los artículos incrustan el vídeo de YouTube en un iframe; sin este origen
  // el navegador lo bloquea con "Este contenido está bloqueado".
  "frame-src 'self' https://www.youtube.com https://www.youtube-nocookie.com",
  // Anti-clickjacking moderno; X-Frame-Options queda como respaldo.
  "frame-ancestors 'self'",
  "base-uri 'self'",
  "form-action 'self'",
  "object-src 'none'",
  'upgrade-insecure-requests',
].join('; ');

const securityHeaders = [
  { key: 'Content-Security-Policy', value: csp },
  { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'geolocation=(), microphone=(), camera=(), payment=(), usb=(), interest-cohort=()' },
  { key: 'Cross-Origin-Opener-Policy', value: 'same-origin' },
  { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains; preload' },
];

/** @type {import('next').NextConfig} */
const nextConfig = {
  // El header `X-Powered-By: Next.js` solo sirve para decirle a un escáner qué
  // exploits probar.
  poweredByHeader: false,
  async headers() {
    return [{ source: '/:path*', headers: securityHeaders }];
  },
  async redirects() {
    return [
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'www.extraearnings.co' }],
        destination: 'https://extraearnings.co/:path*',
        permanent: true,
      },
      // La sección de guías se retiró: ahora cada tarjeta enlaza al blog
      // filtrado por el nombre de la app. Varias de esas URLs estaban
      // indexadas, así que se mandan al índice de artículos con un 301 en vez
      // de dejarlas en 404. El destino no lleva `?q=` porque el slug no
      // coincide con el nombre que buscan los artículos (p. ej. 'pawns-app').
      //
      // Van escritas idioma por idioma a propósito. Con un `source` del tipo
      // '/:locale(es|en)/guia/:slug', el parámetro choca con el segmento
      // dinámico [locale] de las rutas y Next deja de poder prerenderizar las
      // páginas de categoría: todas pasan a fallar con DYNAMIC_SERVER_USAGE.
      { source: '/es/guia/:slug*', destination: '/es/blog', permanent: true },
      { source: '/en/guia/:slug*', destination: '/en/blog', permanent: true },
      // Comparativa SerpClix retirada (SerpClix pasó a ser solo ficha de opinión).
      { source: '/es/comparativa/serpclix-vs-testio', destination: '/es/pruebas-de-usabilidad', permanent: true },
      { source: '/en/comparativa/serpclix-vs-testio', destination: '/en/usability-testing', permanent: true },
      { source: '/es/comparativa/serpclix-vs-usertesting', destination: '/es/pruebas-de-usabilidad', permanent: true },
      { source: '/en/comparativa/serpclix-vs-usertesting', destination: '/en/usability-testing', permanent: true },
      // La categoría "clases de idiomas" pasó a ser "clases online" genérica
      // (se sumaron Superprof, Classgap y TusClasesParticulares, que cubren
      // cualquier materia, no solo idiomas). El slug cambió con ella.
      { source: '/es/clases-de-idiomas', destination: '/es/clases-online', permanent: true },
      { source: '/en/language-tutoring', destination: '/en/online-tutoring', permanent: true },
      // La categoría "minería de criptomonedas" (Kryptex y Ember) se retiró del sitio.
      { source: '/es/mineria-cripto', destination: '/es', permanent: true },
      { source: '/en/crypto-mining', destination: '/en', permanent: true },
      { source: '/es/comparativa/ember-vs-kryptex', destination: '/es', permanent: true },
      { source: '/en/comparativa/ember-vs-kryptex', destination: '/en', permanent: true },
    ];
  },
  images: {
    remotePatterns: [
      // Los favicons de Google ya no se piden directo desde el cliente (ver
      // /api/icon y src/lib/appIcon.ts) — pasan por nuestro propio origen, así
      // que no hace falta declarar google.com aquí.
      { protocol: 'https', hostname: 'images.unsplash.com' },
      { protocol: 'https', hostname: 'img.youtube.com' },
    ],
    // El optimizador sirve lo que le pidan desde estos hosts; sin esto, un SVG
    // remoto manipulado se ejecutaría como contenido activo en nuestro origen.
    dangerouslyAllowSVG: false,
    contentDispositionType: 'attachment',
  },
};

export default withNextIntl(nextConfig);
