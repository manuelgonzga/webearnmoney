export type App = {
  name: string;
  slug: string;
  domain: string;
  iconDomain?: string;
  url: string;
  descriptionKey: string;
  tagKeys: string[];
  /** 1-5 rentabilidad estimada */
  stars: number;
  /** Rango estimado de ingresos en dólares, ej: "$60-$120" */
  earningsRange: string;
  /** Clave del período para traducción: 'month' | 'hour' | 'session' */
  periodKey: 'month' | 'hour' | 'session';
  /** Clave de traducción del bonus al acceder */
  bonusKey: string;
};

export type Category = {
  id: string;
  titleKey: string;
  descriptionKey: string;
  tipKey: string;
  apps: App[];
  /** Slugs de URL por idioma */
  slugs: { es: string; en: string };
};

export const categories: Category[] = [
  {
    id: 'surveys',
    titleKey: 'categories.surveys.title',
    descriptionKey: 'categories.surveys.description',
    tipKey: 'categories.surveys.tip',
    slugs: { es: 'encuestas-remuneradas', en: 'paid-surveys' },
    apps: [
      {
        name: 'Attapoll',
        slug: 'attapoll',
        domain: 'attapoll.com',
        url: 'https://attapoll.app/join/ykerm',
        descriptionKey: 'apps.attapoll.description',
        tagKeys: [],
        stars: 5,
        earningsRange: '$30–$90',
        periodKey: 'month',
        bonusKey: 'apps.attapoll.bonus',
      },
      {
        name: 'Swagbucks',
        slug: 'swagbucks',
        domain: 'swagbucks.com',
        url: 'https://www.swagbucks.com/p/register?rb=234753090',
        descriptionKey: 'apps.swagbucks.description',
        tagKeys: [],
        stars: 4,
        earningsRange: '$40–$80',
        periodKey: 'month',
        bonusKey: 'apps.swagbucks.bonus',
      },
    ],
  },
  {
    id: 'gaming',
    titleKey: 'categories.gaming.title',
    descriptionKey: 'categories.gaming.description',
    tipKey: 'categories.gaming.tip',
    slugs: { es: 'ganar-jugando', en: 'gaming-rewards' },
    apps: [
      {
        name: 'Gemsloot',
        slug: 'gemsloot',
        domain: 'gemsloot.com',
        url: 'https://gemsloot.com/?aff=kenkaxnds',
        descriptionKey: 'apps.gemsloot.description',
        tagKeys: [],
        stars: 4,
        earningsRange: '$40–$80',
        periodKey: 'month',
        bonusKey: 'apps.gemsloot.bonus',
      },
      {
        name: 'Freecash',
        slug: 'freecash',
        domain: 'freecash.com',
        url: 'https://freecash.com/r/2OIQHA',
        descriptionKey: 'apps.freecash.description',
        tagKeys: [],
        stars: 4,
        earningsRange: '$30–$90',
        periodKey: 'month',
        bonusKey: 'apps.freecash.bonus',
      },
    ],
  },
  {
    id: 'research',
    titleKey: 'categories.research.title',
    descriptionKey: 'categories.research.description',
    tipKey: 'categories.research.tip',
    slugs: { es: 'estudios-de-investigacion', en: 'research-studies' },
    apps: [
      {
        name: 'Prolific',
        slug: 'prolific',
        domain: 'prolific.com',
        url: 'https://www.prolific.com',
        descriptionKey: 'apps.prolific.description',
        tagKeys: [],
        stars: 4,
        earningsRange: '$40–$90',
        periodKey: 'month',
        bonusKey: 'apps.prolific.bonus',
      },
      {
        name: 'Respondent',
        slug: 'respondent',
        domain: 'respondent.io',
        url: 'https://app.respondent.io/r/manuelgonzalezgamito-09234ed27465',
        descriptionKey: 'apps.respondent.description',
        tagKeys: [],
        stars: 5,
        earningsRange: '$50–$200',
        periodKey: 'session',
        bonusKey: 'apps.respondent.bonus',
      },
    ],
  },
  {
    id: 'aiRemote',
    titleKey: 'categories.aiRemote.title',
    descriptionKey: 'categories.aiRemote.description',
    tipKey: 'categories.aiRemote.tip',
    slugs: { es: 'entrenamiento-ia-trabajo-remoto', en: 'ai-training-remote-work' },
    apps: [
      {
        name: 'Outlier',
        slug: 'outlier',
        domain: 'outlier.ai',
        url: 'https://app.outlier.ai/expert/referrals/link/uDeQOhdpp-ZkexT_SQnovmcBFaE',
        descriptionKey: 'apps.outlier.description',
        tagKeys: [],
        stars: 4,
        earningsRange: '$15–$50',
        periodKey: 'hour',
        bonusKey: 'apps.outlier.bonus',
      },
      {
        name: 'Mercor',
        slug: 'mercor',
        domain: 'mercor.com',
        url: 'https://t.mercor.com/xylZU',
        descriptionKey: 'apps.mercor.description',
        tagKeys: [],
        stars: 5,
        earningsRange: '$30–$100',
        periodKey: 'hour',
        bonusKey: 'apps.mercor.bonus',
      },
    ],
  },
  {
    id: 'bandwidth',
    titleKey: 'categories.bandwidth.title',
    descriptionKey: 'categories.bandwidth.description',
    tipKey: 'categories.bandwidth.tip',
    slugs: { es: 'ingresos-pasivos-internet', en: 'passive-internet-income' },
    apps: [
      {
        name: 'Honeygain',
        slug: 'honeygain',
        domain: 'honeygain.com',
        url: 'https://join.honeygain.com/MANUEAD602',
        descriptionKey: 'apps.honeygain.description',
        tagKeys: [],
        stars: 5,
        earningsRange: '$5–$50',
        periodKey: 'month',
        bonusKey: 'apps.honeygain.bonus',
      },
      {
        name: 'Pawns.app',
        slug: 'pawns-app',
        domain: 'pawns.app',
        url: 'https://pawns.app/?r=19788865',
        descriptionKey: 'apps.pawnsapp.description',
        tagKeys: [],
        stars: 4,
        earningsRange: '$5–$30',
        periodKey: 'month',
        bonusKey: 'apps.pawnsapp.bonus',
      },
    ],
  },
  {
    id: 'photography',
    titleKey: 'categories.photography.title',
    descriptionKey: 'categories.photography.description',
    tipKey: 'categories.photography.tip',
    slugs: { es: 'venta-de-fotos', en: 'selling-photos' },
    apps: [
      {
        name: 'Shutterstock',
        slug: 'shutterstock',
        domain: 'shutterstock.com',
        url: 'https://submit.shutterstock.com',
        descriptionKey: 'apps.shutterstock.description',
        tagKeys: [],
        stars: 3,
        earningsRange: '$10–$40',
        periodKey: 'month',
        bonusKey: 'apps.shutterstock.bonus',
      },
      {
        name: 'Adobe Stock',
        slug: 'adobe-stock',
        domain: 'stock.adobe.com',
        iconDomain: 'adobe.com',
        url: 'https://contributor.stock.adobe.com',
        descriptionKey: 'apps.adobestock.description',
        tagKeys: [],
        stars: 3,
        earningsRange: '$10–$50',
        periodKey: 'month',
        bonusKey: 'apps.adobestock.bonus',
      },
    ],
  },
];

export function getCategoryBySlug(slug: string, locale: string): Category | undefined {
  return categories.find((c) =>
    locale === 'es' ? c.slugs.es === slug : c.slugs.en === slug
  );
}

export function getAppBySlug(slug: string): { app: App; category: Category } | undefined {
  for (const category of categories) {
    const app = category.apps.find((a) => a.slug === slug);
    if (app) return { app, category };
  }
  return undefined;
}
