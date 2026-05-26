export type App = {
  name: string;
  domain: string;
  url: string;
  descriptionKey: string;
  tagKeys: string[];
};

export type Category = {
  id: string;
  titleKey: string;
  descriptionKey: string;
  apps: App[];
};

export const categories: Category[] = [
  {
    id: 'surveys',
    titleKey: 'categories.surveys.title',
    descriptionKey: 'categories.surveys.description',
    apps: [
      {
        name: 'Attapoll',
        domain: 'attapoll.com',
        url: 'https://attapoll.com',
        descriptionKey: 'apps.attapoll.description',
        tagKeys: ['tags.free', 'tags.mobileApp', 'tags.paypal'],
      },
      {
        name: 'Swagbucks',
        domain: 'swagbucks.com',
        url: 'https://www.swagbucks.com',
        descriptionKey: 'apps.swagbucks.description',
        tagKeys: ['tags.free', 'tags.global', 'tags.paypalGiftCards'],
      },
    ],
  },
  {
    id: 'research',
    titleKey: 'categories.research.title',
    descriptionKey: 'categories.research.description',
    apps: [
      {
        name: 'Prolific',
        domain: 'prolific.com',
        url: 'https://www.prolific.com',
        descriptionKey: 'apps.prolific.description',
        tagKeys: ['tags.free', 'tags.highPay', 'tags.paypal'],
      },
      {
        name: 'Respondent',
        domain: 'respondent.io',
        url: 'https://www.respondent.io',
        descriptionKey: 'apps.respondent.description',
        tagKeys: ['tags.free', 'tags.highPay', 'tags.bankTransfer'],
      },
    ],
  },
  {
    id: 'aiRemote',
    titleKey: 'categories.aiRemote.title',
    descriptionKey: 'categories.aiRemote.description',
    apps: [
      {
        name: 'Outlier',
        domain: 'outlier.ai',
        url: 'https://outlier.ai',
        descriptionKey: 'apps.outlier.description',
        tagKeys: ['tags.free', 'tags.highPay', 'tags.bankTransfer'],
      },
      {
        name: 'Mercor',
        domain: 'mercor.com',
        url: 'https://mercor.com',
        descriptionKey: 'apps.mercor.description',
        tagKeys: ['tags.free', 'tags.remoteWork', 'tags.highPay'],
      },
    ],
  },
];
