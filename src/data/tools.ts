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
];

export function getToolBySlug(slug: string): Tool | undefined {
  return tools.find((t) => t.slug === slug);
}
