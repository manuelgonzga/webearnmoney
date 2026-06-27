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
        stars: 5,
        bonusKey: 'apps.gemsloot.bonus',
      },
      {
        name: 'Freecash',
        slug: 'freecash',
        domain: 'freecash.com',
        url: 'https://freecash.com/r/2OIQHA',
        descriptionKey: 'apps.freecash.description',
        tagKeys: [],
        stars: 3,
        bonusKey: 'apps.freecash.bonus',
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
        bonusKey: 'apps.pawnsapp.bonus',
      },
    ],
  },
  {
    id: 'microtasks',
    titleKey: 'categories.microtasks.title',
    descriptionKey: 'categories.microtasks.description',
    tipKey: 'categories.microtasks.tip',
    slugs: { es: 'microtareas-online', en: 'online-microtasks' },
    apps: [
      {
        name: 'Clickworker',
        slug: 'clickworker',
        domain: 'clickworker.com',
        url: 'https://www.clickworker.com/clickworker?customer=false&utm_source=27688065&utm_campaign=CW4CW&utm_medium=email',
        descriptionKey: 'apps.clickworker.description',
        tagKeys: [],
        stars: 5,
        bonusKey: 'apps.clickworker.bonus',
      },
      {
        name: 'SproutGigs',
        slug: 'sproutgigs',
        domain: 'sproutgigs.com',
        url: 'https://sproutgigs.com/?a=63c4536b',
        descriptionKey: 'apps.sproutgigs.description',
        tagKeys: [],
        stars: 4,
        bonusKey: 'apps.sproutgigs.bonus',
      },
    ],
  },
  {
    id: 'cashback',
    titleKey: 'categories.cashback.title',
    descriptionKey: 'categories.cashback.description',
    tipKey: 'categories.cashback.tip',
    slugs: { es: 'cashback-compras', en: 'cashback-shopping' },
    apps: [
      {
        name: 'TopCashback',
        slug: 'topcashback',
        domain: 'topcashback.es',
        url: 'https://www.topcashback.es/ref/member5538219251',
        descriptionKey: 'apps.topcashback.description',
        tagKeys: [],
        stars: 5,
        bonusKey: 'apps.topcashback.bonus',
      },
      {
        name: 'iGraal',
        slug: 'igraal',
        domain: 'es.igraal.com',
        iconDomain: 'igraal.com',
        url: 'https://es.igraal.com/padrinazgo?padrino=78w6yKen&utm_medium=raf&utm_source=refer_friend',
        descriptionKey: 'apps.igraal.description',
        tagKeys: [],
        stars: 4,
        bonusKey: 'apps.igraal.bonus',
      },
    ],
  },
  {
    id: 'freelance',
    titleKey: 'categories.freelance.title',
    descriptionKey: 'categories.freelance.description',
    tipKey: 'categories.freelance.tip',
    slugs: { es: 'trabajo-freelance', en: 'freelance-work' },
    apps: [
      {
        name: 'Upwork',
        slug: 'upwork',
        domain: 'upwork.com',
        url: 'https://www.upwork.com',
        descriptionKey: 'apps.upwork.description',
        tagKeys: [],
        stars: 4,
        bonusKey: 'apps.upwork.bonus',
      },
      {
        name: 'Fiverr',
        slug: 'fiverr',
        domain: 'fiverr.com',
        url: 'https://go.fiverr.com/visit/?bta=1169491&brand=fiverrmarketplace&landingPage=https%253A%252F%252Fwww.fiverr.com%252Fsellers%252Ffreelance-jobs',
        descriptionKey: 'apps.fiverr.description',
        tagKeys: [],
        stars: 5,
        bonusKey: 'apps.fiverr.bonus',
      },
    ],
  },
  {
    id: 'fintech',
    titleKey: 'categories.fintech.title',
    descriptionKey: 'categories.fintech.description',
    tipKey: 'categories.fintech.tip',
    slugs: { es: 'ahorro-e-inversion', en: 'savings-and-investing' },
    apps: [
      {
        name: 'Binance',
        slug: 'binance',
        domain: 'binance.com',
        url: 'https://www.binance.com/activity/referral-entry/CPA?ref=CPA_005YE8MZNQ',
        descriptionKey: 'apps.binance.description',
        tagKeys: [],
        stars: 4,
        bonusKey: 'apps.binance.bonus',
      },
      {
        name: 'Coinbase',
        slug: 'coinbase',
        domain: 'coinbase.com',
        url: 'https://coinbase.com/join/4RWXGZG?src=referral-link',
        descriptionKey: 'apps.coinbase.description',
        tagKeys: [],
        stars: 5,
        bonusKey: 'apps.coinbase.bonus',
      },
    ],
  },
  {
    id: 'webTesting',
    titleKey: 'categories.webTesting.title',
    descriptionKey: 'categories.webTesting.description',
    tipKey: 'categories.webTesting.tip',
    slugs: { es: 'pruebas-de-usabilidad', en: 'usability-testing' },
    apps: [
      {
        name: 'SerpClix',
        slug: 'serpclix',
        domain: 'serpclix.com',
        url: 'https://serpclix.com/users/referrals/UGWN2CTTWXLK7551EIQGHJRXE',
        descriptionKey: 'apps.serpclix.description',
        tagKeys: [],
        stars: 5,
        bonusKey: 'apps.serpclix.bonus',
      },
      {
        name: 'Test IO',
        slug: 'testio',
        domain: 'test.io',
        url: 'https://tester.test.io/referral/fee41b01cba6386e8bd9fc437144398d',
        descriptionKey: 'apps.testio.description',
        tagKeys: [],
        stars: 4,
        bonusKey: 'apps.testio.bonus',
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
