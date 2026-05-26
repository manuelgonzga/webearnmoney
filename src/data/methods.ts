export type App = {
  name: string;
  domain: string;
  iconDomain?: string;
  url: string;
  descriptionKey: string;
  tagKeys: string[];
  /** 1–5 rentabilidad estimada */
  stars: number;
  /** Rango estimado de ingresos en dólares, ej: "$60–$120/mes" */
  earningsRange: string;
  /** Clave de traducción del bonus al acceder */
  bonusKey: string;
};

export type Category = {
  id: string;
  titleKey: string;
  descriptionKey: string;
  tipKey: string;
  apps: App[];
};

export const categories: Category[] = [
  {
    id: 'surveys',
    titleKey: 'categories.surveys.title',
    descriptionKey: 'categories.surveys.description',
    tipKey: 'categories.surveys.tip',
    apps: [
      {
        name: 'Attapoll',
        domain: 'attapoll.com',
        url: 'https://attapoll.app/join/ykerm',
        descriptionKey: 'apps.attapoll.description',
        tagKeys: [],
        stars: 5,
        earningsRange: '$30–$90/mes',
        bonusKey: 'apps.attapoll.bonus',
      },
      {
        name: 'Swagbucks',
        domain: 'swagbucks.com',
        url: 'https://www.swagbucks.com/p/register?rb=234753090',
        descriptionKey: 'apps.swagbucks.description',
        tagKeys: [],
        stars: 4,
        earningsRange: '$40–$80/mes',
        bonusKey: 'apps.swagbucks.bonus',
      },
    ],
  },
  {
    id: 'gaming',
    titleKey: 'categories.gaming.title',
    descriptionKey: 'categories.gaming.description',
    tipKey: 'categories.gaming.tip',
    apps: [
      {
        name: 'Gemsloot',
        domain: 'gemsloot.com',
        url: 'https://gemsloot.com/?aff=kenkaxnds',
        descriptionKey: 'apps.gemsloot.description',
        tagKeys: [],
        stars: 4,
        earningsRange: '$40–$80/mes',
        bonusKey: 'apps.gemsloot.bonus',
      },
      {
        name: 'Freecash',
        domain: 'freecash.com',
        url: 'https://freecash.com/r/2OIQHA',
        descriptionKey: 'apps.freecash.description',
        tagKeys: [],
        stars: 4,
        earningsRange: '$30–$90/mes',
        bonusKey: 'apps.freecash.bonus',
      },
    ],
  },
  {
    id: 'research',
    titleKey: 'categories.research.title',
    descriptionKey: 'categories.research.description',
    tipKey: 'categories.research.tip',
    apps: [
      {
        name: 'Prolific',
        domain: 'prolific.com',
        url: 'https://www.prolific.com',
        descriptionKey: 'apps.prolific.description',
        tagKeys: [],
        stars: 4,
        earningsRange: '$40–$90/mes',
        bonusKey: 'apps.prolific.bonus',
      },
      {
        name: 'Respondent',
        domain: 'respondent.io',
        url: 'https://app.respondent.io/r/manuelgonzalezgamito-09234ed27465',
        descriptionKey: 'apps.respondent.description',
        tagKeys: [],
        stars: 5,
        earningsRange: '$50–$200/ses.',
        bonusKey: 'apps.respondent.bonus',
      },
    ],
  },
  {
    id: 'aiRemote',
    titleKey: 'categories.aiRemote.title',
    descriptionKey: 'categories.aiRemote.description',
    tipKey: 'categories.aiRemote.tip',
    apps: [
      {
        name: 'Outlier',
        domain: 'outlier.ai',
        url: 'https://app.outlier.ai/expert/referrals/link/uDeQOhdpp-ZkexT_SQnovmcBFaE',
        descriptionKey: 'apps.outlier.description',
        tagKeys: [],
        stars: 4,
        earningsRange: '$15–$50/h',
        bonusKey: 'apps.outlier.bonus',
      },
      {
        name: 'Mercor',
        domain: 'mercor.com',
        url: 'https://t.mercor.com/xylZU',
        descriptionKey: 'apps.mercor.description',
        tagKeys: [],
        stars: 5,
        earningsRange: '$30–$100/h',
        bonusKey: 'apps.mercor.bonus',
      },
    ],
  },
  {
    id: 'photography',
    titleKey: 'categories.photography.title',
    descriptionKey: 'categories.photography.description',
    tipKey: 'categories.photography.tip',
    apps: [
      {
        name: 'Shutterstock',
        domain: 'shutterstock.com',
        url: 'https://submit.shutterstock.com',
        descriptionKey: 'apps.shutterstock.description',
        tagKeys: [],
        stars: 3,
        earningsRange: '$10–$40/mes',
        bonusKey: 'apps.shutterstock.bonus',
      },
      {
        name: 'Adobe Stock',
        domain: 'stock.adobe.com',
        iconDomain: 'adobe.com',
        url: 'https://contributor.stock.adobe.com',
        descriptionKey: 'apps.adobestock.description',
        tagKeys: [],
        stars: 3,
        earningsRange: '$10–$50/mes',
        bonusKey: 'apps.adobestock.bonus',
      },
    ],
  },
];
