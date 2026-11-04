import { defineRouting } from 'next-intl/routing';

export const routing = defineRouting({
  locales: ['es', 'en'],
  defaultLocale: 'en',
  localeDetection: true,
  // Las cabeceras `Link` hreflang del middleware apuntaban el x-default a una
  // URL sin idioma que redirige (307) y contradecían las etiquetas del HTML.
  // La única fuente de hreflang son los `alternates` de cada página.
  alternateLinks: false,
});
