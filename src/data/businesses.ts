import { tools } from './tools';

export type BusinessTool = {
  name: string;
  domain: string;
  /** Affiliate or official URL. */
  url: string;
  /** What this tool is used for inside the business. */
  es: string;
  en: string;
};

export type Business = {
  slug: string;
  /** Blog article that teaches the whole business. */
  guideSlug?: string;
  es: { title: string; tagline: string };
  en: { title: string; tagline: string };
  tools: BusinessTool[];
};

function fromTools(slug: string, es: string, en: string): BusinessTool {
  const t = tools.find((x) => x.slug === slug);
  if (!t) throw new Error(`Unknown tool slug: ${slug}`);
  return { name: t.name, domain: t.domain, url: t.url, es, en };
}

export const businesses: Business[] = [
  {
    slug: 'dropshipping',
    guideSlug: 'guia-completa-dropshipping-ia-y-proveedores',
    es: {
      title: 'Dropshipping',
      tagline: 'Una tienda online sin stock propio: las herramientas para montarla, surtirla y llenarla de visitas.',
    },
    en: {
      title: 'Dropshipping',
      tagline: 'An online store with no stock of your own: the tools to build it, supply it, and drive traffic to it.',
    },
    tools: [
      {
        name: 'Shopify',
        domain: 'shopify.com',
        url: 'https://shopify.pxf.io/OYJZ3G',
        es: 'Tu tienda online',
        en: 'Your online store',
      },
      {
        name: 'BigBuy',
        domain: 'bigbuy.eu',
        url: 'https://www.bigbuy.eu',
        es: 'Proveedor con almacén en Europa',
        en: 'Supplier with EU warehouses',
      },
      {
        name: 'Printful',
        domain: 'printful.com',
        url: 'https://www.printful.com/a/15710564:0afcac148a02fbf34578179ba79e0786',
        es: 'Impresión bajo demanda',
        en: 'Print on demand',
      },
      {
        name: 'Dropi',
        domain: 'dropi.co',
        url: 'https://app.dropi.co/auth/register?afl=1026097',
        es: 'Contra entrega en Latinoamérica',
        en: 'Cash on delivery in Latin America',
      },
      fromTools('creatify', 'Vídeos y anuncios con IA', 'AI videos and ads'),
    ],
  },
  {
    slug: 'youtube-faceless',
    es: {
      title: 'Canales faceless',
      tagline: 'Canales de vídeo (YouTube, TikTok…) sin salir en cámara ni grabar tu voz. Iremos añadiendo el resto de herramientas.',
    },
    en: {
      title: 'Faceless channels',
      tagline: 'Video channels (YouTube, TikTok…) without showing your face or recording your voice. More tools will be added.',
    },
    tools: [fromTools('elevenlabs', 'La voz de tus vídeos', 'The voice of your videos')],
  },
];
