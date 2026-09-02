export type ToolContent = {
  /** Short label under the name, e.g. "Voz con IA". */
  tagline: string;
  /** What the tool is, in one paragraph. */
  description: string;
  /** How you can actually make money with it — the angle of this site. */
  earnWith: string;
};

export type Tool = {
  slug: string;
  name: string;
  domain: string;
  url: string;
  /** Blog article teaching how to earn with it. Without one the card shows an
      inert "coming soon" button instead of a link. */
  guideSlug?: string;
  es: ToolContent;
  en: ToolContent;
};

export const tools: Tool[] = [
  {
    slug: 'elevenlabs',
    name: 'ElevenLabs',
    domain: 'elevenlabs.io',
    url: 'https://try.elevenlabs.io/pt2xla34uooy',
    guideSlug: 'ganar-dinero-con-elevenlabs',
    es: {
      tagline: 'Voces con inteligencia artificial',
      description:
        'Convierte cualquier texto en una locución que suena humana, con miles de voces y un español muy realista. También dobla vídeos a otros idiomas.',
      earnWith:
        'Canales faceless de YouTube y TikTok: escribes el guion, ella pone la voz y publicas sin grabar nada. También audiolibros y locuciones para clientes.',
    },
    en: {
      tagline: 'AI voice generation',
      description:
        'Turns any text into a voiceover that sounds human, with thousands of voices across dozens of languages. It also dubs videos into other languages.',
      earnWith:
        'Faceless YouTube and TikTok channels: you write the script, it provides the voice, and you publish without recording. Also audiobooks and voiceovers for clients.',
    },
  },
  {
    slug: 'creatify',
    name: 'Creatify',
    domain: 'creatify.ai',
    url: 'https://app.creatify.ai/?via=gami',
    guideSlug: 'creatify-crear-anuncios-con-ia',
    es: {
      tagline: 'Anuncios en vídeo con IA',
      description:
        'Convierte un enlace de producto o un texto en anuncios de vídeo listos para redes, con avatares de IA, guion y edición automáticos.',
      earnWith:
        'Crea y vende anuncios para marcas de ecommerce como freelance, o lanza tu propia tienda con anuncios generados sin equipo de producción.',
    },
    en: {
      tagline: 'AI video ads',
      description:
        'Turns a product link or a text prompt into ready-to-run video ads for social media, with AI avatars, scripting, and editing done automatically.',
      earnWith:
        'Create and sell ads for ecommerce brands as a freelancer, or launch your own store with generated ads and no production team.',
    },
  },
];

export function getToolBySlug(slug: string): Tool | undefined {
  return tools.find((t) => t.slug === slug);
}
