export type App = {
  name: string;
  slug: string;
  domain: string;
  iconDomain?: string;
  /**
   * Ruta local a un icono servido directamente (p. ej. `/app-icons/foo.png`),
   * para apps cuyo favicon de dominio no coincide con el icono real de la app
   * (subdominios sin favicon propio, iconos de tienda de apps, etc). Si está
   * presente, tiene prioridad sobre `domain`/`iconDomain`.
   */
  iconUrl?: string;
  url: string;
  descriptionKey: string;
  tagKeys: string[];
  /** 1-5 rentabilidad estimada */
  stars: number;
  /** Clave de traducción del bonus al acceder */
  bonusKey: string;
  /** Valoración pública real y verificable (fuente externa) */
  publicRating: {
    score: number;
    count: string;
    source: string;
  };
  /**
   * Clave de traducción del rango de ganancias mensuales estimadas.
   * Opcional: ya no se muestra en la tarjeta, así que las categorías nuevas
   * no declaran rango en vez de estimar uno que nadie llega a leer.
   */
  monthlyEarningsKey?: string;
  /**
   * Si se define, la insignia "Recomendada" solo aparece en ese tipo de
   * dispositivo ('mobile' = móvil y tablet, 'desktop' = ordenador) y sustituye
   * a la regla por defecto (primera app de la categoría).
   */
  recommendedOn?: 'mobile' | 'desktop';
  /**
   * Solo tiene página de opiniones (`/opiniones/[slug]`): no aparece como tarjeta
   * en las secciones de categoría, ni en el carrusel de logos, ni en las
   * alternativas de otras fichas. Sigue registrada aquí porque la ficha la busca.
   */
  reviewOnly?: boolean;
};

/** Apps que se muestran como tarjeta/listado (excluye las `reviewOnly`). */
export function listedApps(apps: App[]): App[] {
  return apps.filter((a) => !a.reviewOnly);
}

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
        name: 'Prime Opinion',
        slug: 'prime-opinion',
        domain: 'primeopinion.com',
        url: 'https://primeopinion.com/register?ref=a2b477f5-d305-41d2-a290-40108e4d1053',
        descriptionKey: 'apps.primeopinion.description',
        tagKeys: [],
        stars: 4,
        bonusKey: 'apps.primeopinion.bonus',
        publicRating: { score: 4.7, count: '48K', source: 'App Store' },
        monthlyEarningsKey: 'apps.primeopinion.monthlyEarnings',
        recommendedOn: 'desktop',
      },
      {
        name: 'Attapoll',
        slug: 'attapoll',
        domain: 'attapoll.com',
        url: 'https://attapoll.app/join/ykerm',
        descriptionKey: 'apps.attapoll.description',
        tagKeys: [],
        stars: 5,
        bonusKey: 'apps.attapoll.bonus',
        publicRating: { score: 4.6, count: '344K', source: 'Google Play' },
        monthlyEarningsKey: 'apps.attapoll.monthlyEarnings',
        recommendedOn: 'mobile',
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
        publicRating: { score: 4.26, count: '440K', source: 'Google Play' },
        monthlyEarningsKey: 'apps.swagbucks.monthlyEarnings',
      },
      {
        name: 'TopSurveys',
        slug: 'topsurveys',
        domain: 'topsurveys.app',
        // TODO: sustituir por el enlace de referido propio.
        url: 'https://topsurveys.app/register?ref=a1bf3a33-1951-4fca-9a97-85217d15287f',
        descriptionKey: 'apps.topsurveys.description',
        tagKeys: [],
        stars: 4,
        bonusKey: 'apps.topsurveys.bonus',
        publicRating: { score: 4.0, count: '4.9K', source: 'Trustpilot' },
      },
      {
        name: 'Ipsos iSay',
        slug: 'ipsos-isay',
        domain: 'isay.ipsos.com',
        // Ni el favicon del subdominio "isay" ni el del ipsos.com raíz son el
        // icono real de la app (ese es el logo corporativo de Ipsos, no el de
        // iSay): usamos el icono real de su ficha en Google Play.
        iconUrl: '/app-icons/ipsos-isay.png',
        // TODO: sustituir por el enlace de referido propio.
        url: 'https://isay.ipsos.com/',
        descriptionKey: 'apps.ipsosisay.description',
        tagKeys: [],
        stars: 4,
        bonusKey: 'apps.ipsosisay.bonus',
        publicRating: { score: 4.1, count: '3K+', source: 'Trustpilot' },
      },
      {
        name: 'PaidViewpoint',
        slug: 'paidviewpoint',
        domain: 'paidviewpoint.com',
        url: 'https://paidviewpoint.com/landing/?r=xv5ugo',
        descriptionKey: 'apps.paidviewpoint.description',
        tagKeys: [],
        stars: 4,
        bonusKey: 'apps.paidviewpoint.bonus',
        publicRating: { score: 4.7, count: '3.4K', source: 'SurveyPolice' },
      },
    ],
  },
  {
    id: 'aiTraining',
    titleKey: 'categories.aiTraining.title',
    descriptionKey: 'categories.aiTraining.description',
    tipKey: 'categories.aiTraining.tip',
    slugs: { es: 'entrenamiento-de-ia', en: 'ai-training-jobs' },
    apps: [
      {
        name: 'micro1',
        slug: 'micro1',
        domain: 'micro1.ai',
        url: 'https://refer.micro1.ai/referral/jobs?referralCode=99988a51-0054-42c1-ab1c-e0e3e126bab5&utm_source=referral&utm_medium=share&utm_campaign=job_referral',
        descriptionKey: 'apps.micro1.description',
        tagKeys: [],
        stars: 5,
        bonusKey: 'apps.micro1.bonus',
        publicRating: { score: 4.7, count: '9K+', source: 'Trustpilot' },
      },
      {
        name: 'Alignerr',
        slug: 'alignerr',
        domain: 'alignerr.com',
        // TODO: sustituir por el enlace de referido propio.
        url: 'https://alignerr.com/',
        descriptionKey: 'apps.alignerr.description',
        tagKeys: [],
        stars: 4,
        bonusKey: 'apps.alignerr.bonus',
        publicRating: { score: 4.0, count: '2.2K', source: 'Trustpilot' },
      },
      {
        name: 'Outlier',
        slug: 'outlier',
        domain: 'outlier.ai',
        // TODO: sustituir por el enlace de referido propio.
        url: 'https://outlier.ai/',
        descriptionKey: 'apps.outlier.description',
        tagKeys: [],
        stars: 4,
        bonusKey: 'apps.outlier.bonus',
        publicRating: { score: 3.9, count: '900+', source: 'Trustpilot' },
      },
      {
        name: 'DataAnnotation',
        slug: 'dataannotation',
        domain: 'dataannotation.tech',
        // TODO: sustituir por el enlace de referido propio.
        url: 'https://www.dataannotation.tech/',
        descriptionKey: 'apps.dataannotation.description',
        tagKeys: [],
        stars: 4,
        bonusKey: 'apps.dataannotation.bonus',
        publicRating: { score: 4.4, count: '1.5K', source: 'Trustpilot' },
      },
      {
        name: 'Meridial',
        slug: 'meridial',
        domain: 'meridial.ai',
        // TODO: sustituir por el enlace de referido propio.
        url: 'https://www.meridial.ai/',
        descriptionKey: 'apps.meridial.description',
        tagKeys: [],
        stars: 3,
        bonusKey: 'apps.meridial.bonus',
        publicRating: { score: 3.7, count: '49', source: 'Glassdoor' },
      },
      {
        name: 'Appen',
        slug: 'appen',
        domain: 'appen.com',
        // TODO: sustituir por el enlace de referido propio (si existe).
        url: 'https://appenexperts.com/',
        descriptionKey: 'apps.appen.description',
        tagKeys: [],
        stars: 3,
        bonusKey: 'apps.appen.bonus',
        publicRating: { score: 1.5, count: '367', source: 'Trustpilot' },
        reviewOnly: true,
      },
    ],
  },
  {
    id: 'remoteJobs',
    titleKey: 'categories.remoteJobs.title',
    descriptionKey: 'categories.remoteJobs.description',
    tipKey: 'categories.remoteJobs.tip',
    slugs: { es: 'trabajos-remotos', en: 'remote-jobs' },
    apps: [
      {
        name: 'Mercor',
        slug: 'mercor',
        domain: 'mercor.com',
        url: 'https://t.mercor.com/xylZU',
        descriptionKey: 'apps.mercor.description',
        tagKeys: [],
        stars: 5,
        bonusKey: 'apps.mercor.bonus',
        publicRating: { score: 4.4, count: '1.3K', source: 'Trustpilot' },
      },
      {
        name: 'BairesDev',
        slug: 'bairesdev',
        domain: 'bairesdev.com',
        url: 'https://applicants.bairesdev.com/register?referrer=zwy4jLaDEJT5',
        descriptionKey: 'apps.bairesdev.description',
        tagKeys: [],
        stars: 4,
        bonusKey: 'apps.bairesdev.bonus',
        publicRating: { score: 4.0, count: '142', source: 'Indeed' },
      },
    ],
  },
  {
    id: 'mysteryShopping',
    titleKey: 'categories.mysteryShopping.title',
    descriptionKey: 'categories.mysteryShopping.description',
    tipKey: 'categories.mysteryShopping.tip',
    slugs: { es: 'cliente-misterioso', en: 'mystery-shopper' },
    apps: [
      {
        name: 'BeMyEye',
        slug: 'bemyeye',
        domain: 'bemyeye.com',
        // El favicon del dominio es un marcador genérico de Google, no el logo real: usamos el icono de su ficha en la App Store.
        iconUrl: '/app-icons/bemyeye.jpg',
        url: 'https://invitation.bemyeye.com/invitation/5z6p63k?lc=en_GB',
        descriptionKey: 'apps.bemyeye.description',
        tagKeys: [],
        stars: 4,
        bonusKey: 'apps.bemyeye.bonus',
        publicRating: { score: 4.4, count: '1.9K', source: 'App Store' },
      },
      {
        name: 'Roamler',
        slug: 'roamler',
        domain: 'roamler.com',
        // TODO: sustituir por el enlace de referido propio.
        url: 'https://www.roamler.com/',
        descriptionKey: 'apps.roamler.description',
        tagKeys: [],
        stars: 4,
        bonusKey: 'apps.roamler.bonus',
        publicRating: { score: 4.2, count: '1.8K', source: 'Trustpilot' },
      },
      {
        name: 'Premise',
        slug: 'premise',
        domain: 'premise.com',
        // TODO: sustituir por el enlace de referido propio.
        url: 'https://www.premise.com/',
        descriptionKey: 'apps.premise.description',
        tagKeys: [],
        stars: 4,
        bonusKey: 'apps.premise.bonus',
        publicRating: { score: 4.5, count: '8.9K', source: 'App Store' },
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
        stars: 4,
        bonusKey: 'apps.honeygain.bonus',
        publicRating: { score: 4.6, count: '23K+', source: 'Trustpilot' },
        monthlyEarningsKey: 'apps.honeygain.monthlyEarnings',
      },
      {
        name: 'Bytelixir',
        slug: 'bytelixir',
        domain: 'bytelixir.com',
        url: 'https://bytelixir.com/r/VZLGVZMEDTSW',
        descriptionKey: 'apps.bytelixir.description',
        tagKeys: [],
        stars: 5,
        bonusKey: 'apps.bytelixir.bonus',
        publicRating: { score: 4.5, count: '100+', source: 'Trustpilot' },
      },
      {
        name: 'Repocket',
        slug: 'repocket',
        domain: 'repocket.com',
        url: 'https://link.repocket.com/Mx7i',
        descriptionKey: 'apps.repocket.description',
        tagKeys: [],
        stars: 4,
        bonusKey: 'apps.repocket.bonus',
        publicRating: { score: 4.0, count: '', source: 'App Store' },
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
        publicRating: { score: 4.4, count: '8.4K', source: 'Trustpilot' },
        monthlyEarningsKey: 'apps.pawnsapp.monthlyEarnings',
      },
      {
        name: 'SMS Profit',
        slug: 'sms-profit',
        domain: 'smsprofit.net',
        url: 'https://smsprofit.net/',
        descriptionKey: 'apps.smsprofit.description',
        tagKeys: [],
        stars: 2,
        bonusKey: 'apps.smsprofit.bonus',
        publicRating: { score: 4.2, count: '71', source: 'Trustpilot' },
        reviewOnly: true,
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
        publicRating: { score: 4.6, count: '13K+', source: 'Trustpilot' },
        monthlyEarningsKey: 'apps.topcashback.monthlyEarnings',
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
        publicRating: { score: 4.6, count: '40K+', source: 'Trustpilot' },
        monthlyEarningsKey: 'apps.igraal.monthlyEarnings',
      },
      {
        name: 'beruby',
        slug: 'beruby',
        domain: 'beruby.com',
        // El favicon del dominio no es el logo real de la app: usamos el icono de su ficha en la App Store.
        iconUrl: '/app-icons/beruby.jpg',
        // TODO: sustituir por el enlace de referido propio.
        url: 'https://es.beruby.com/',
        descriptionKey: 'apps.beruby.description',
        tagKeys: [],
        stars: 4,
        bonusKey: 'apps.beruby.bonus',
        publicRating: { score: 4.7, count: '111', source: 'App Store' },
      },
      {
        name: 'La Cuponera',
        slug: 'la-cuponera',
        domain: 'lacuponera.es',
        // lacuponera.es no sirve favicon: usamos el icono de su ficha en la App Store.
        iconUrl: '/app-icons/la-cuponera.jpg',
        // TODO: sustituir por el enlace de referido propio.
        url: 'https://www.lacuponera.es/',
        descriptionKey: 'apps.lacuponera.description',
        tagKeys: [],
        stars: 3,
        bonusKey: 'apps.lacuponera.bonus',
        publicRating: { score: 4.7, count: '17K', source: 'App Store' },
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
        url: 'https://gemsloot.com/?aff=extra',
        descriptionKey: 'apps.gemsloot.description',
        tagKeys: [],
        stars: 5,
        bonusKey: 'apps.gemsloot.bonus',
        publicRating: { score: 4.4, count: '100+', source: 'Trustpilot' },
        monthlyEarningsKey: 'apps.gemsloot.monthlyEarnings',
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
        publicRating: { score: 4.7, count: '264K+', source: 'Trustpilot' },
        monthlyEarningsKey: 'apps.freecash.monthlyEarnings',
      },
    ],
  },
  {
    id: 'research',
    titleKey: 'categories.research.title',
    descriptionKey: 'categories.research.description',
    tipKey: 'categories.research.tip',
    slugs: { es: 'estudios-remunerados', en: 'paid-research-studies' },
    apps: [
      {
        name: 'Prolific',
        slug: 'prolific',
        domain: 'prolific.com',
        url: 'https://www.prolific.com',
        descriptionKey: 'apps.prolific.description',
        tagKeys: [],
        stars: 5,
        bonusKey: 'apps.prolific.bonus',
        publicRating: { score: 4.2, count: '14K', source: 'Trustpilot' },
        monthlyEarningsKey: 'apps.prolific.monthlyEarnings',
      },
      {
        name: 'Respondent',
        slug: 'respondent',
        domain: 'respondent.io',
        url: 'https://app.respondent.io/r/manuelgonzalezgamito-09234ed27465',
        descriptionKey: 'apps.respondent.description',
        tagKeys: [],
        stars: 4,
        bonusKey: 'apps.respondent.bonus',
        publicRating: { score: 4.0, count: '1.4K', source: 'Trustpilot' },
        monthlyEarningsKey: 'apps.respondent.monthlyEarnings',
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
        name: 'Atlas Capture',
        slug: 'atlas-capture',
        domain: 'atlascapture.io',
        iconUrl: '/app-icons/atlas-capture.jpg',
        url: 'https://apps.apple.com/app/id6755671397',
        descriptionKey: 'apps.atlascapture.description',
        tagKeys: [],
        stars: 5,
        bonusKey: 'apps.atlascapture.bonus',
        publicRating: { score: 4.7, count: '475', source: 'App Store' },
        monthlyEarningsKey: 'apps.atlascapture.monthlyEarnings',
      },
      {
        name: 'Clickworker',
        slug: 'clickworker',
        domain: 'clickworker.com',
        url: 'https://www.clickworker.com/clickworker?customer=false&utm_source=27688065&utm_campaign=CW4CW&utm_medium=email',
        descriptionKey: 'apps.clickworker.description',
        tagKeys: [],
        stars: 5,
        bonusKey: 'apps.clickworker.bonus',
        publicRating: { score: 4.3, count: '', source: 'App Store' },
        monthlyEarningsKey: 'apps.clickworker.monthlyEarnings',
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
        publicRating: { score: 3.1, count: '542', source: 'Sitejabber' },
        monthlyEarningsKey: 'apps.sproutgigs.monthlyEarnings',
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
        name: 'Fiverr',
        slug: 'fiverr',
        domain: 'fiverr.com',
        url: 'https://go.fiverr.com/visit/?bta=1169491&brand=fiverrmarketplace&landingPage=https%253A%252F%252Fwww.fiverr.com%252Fsellers%252Ffreelance-jobs',
        descriptionKey: 'apps.fiverr.description',
        tagKeys: [],
        stars: 5,
        bonusKey: 'apps.fiverr.bonus',
        publicRating: { score: 4.92, count: '570K', source: 'Google Play' },
        monthlyEarningsKey: 'apps.fiverr.monthlyEarnings',
      },
      {
        name: 'Upwork',
        slug: 'upwork',
        domain: 'upwork.com',
        url: 'https://www.upwork.com',
        descriptionKey: 'apps.upwork.description',
        tagKeys: [],
        stars: 4,
        bonusKey: 'apps.upwork.bonus',
        publicRating: { score: 4.64, count: '66K', source: 'App Store' },
        monthlyEarningsKey: 'apps.upwork.monthlyEarnings',
      },
    ],
  },
  {
    id: 'languages',
    titleKey: 'categories.languages.title',
    descriptionKey: 'categories.languages.description',
    tipKey: 'categories.languages.tip',
    slugs: { es: 'clases-online', en: 'online-tutoring' },
    apps: [
      {
        name: 'Preply',
        slug: 'preply',
        domain: 'preply.com',
        url: 'https://preply.com/es/?pref=MjY4MTA2MDE=&id=1787758379.168611&ep=w1',
        descriptionKey: 'apps.preply.description',
        tagKeys: [],
        stars: 5,
        bonusKey: 'apps.preply.bonus',
        publicRating: { score: 4.0, count: '24K+', source: 'Trustpilot' },
      },
      {
        name: 'iTalki',
        slug: 'italki',
        domain: 'italki.com',
        url: 'https://www.italki.com/es/i/ref/A6bBbE0?hl=es&utm_medium=user_referral&utm_source=copylink_share',
        descriptionKey: 'apps.italki.description',
        tagKeys: [],
        stars: 3,
        bonusKey: 'apps.italki.bonus',
        publicRating: { score: 4.3, count: '14K+', source: 'Trustpilot' },
      },
      {
        name: 'Superprof',
        slug: 'superprof',
        domain: 'superprof.es',
        url: 'https://www.superprof.es/apuntarse.html',
        descriptionKey: 'apps.superprof.description',
        tagKeys: [],
        stars: 4,
        bonusKey: 'apps.superprof.bonus',
        publicRating: { score: 3.9, count: '5K+', source: 'Trustpilot' },
      },
      {
        name: 'Classgap',
        slug: 'classgap',
        domain: 'classgap.com',
        url: 'https://www.classgap.com/es/hazte-profesor',
        descriptionKey: 'apps.classgap.description',
        tagKeys: [],
        stars: 4,
        bonusKey: 'apps.classgap.bonus',
        publicRating: { score: 4.1, count: '2.3K', source: 'Trustpilot' },
      },
      {
        name: 'TusClasesParticulares',
        slug: 'tusclasesparticulares',
        domain: 'tusclasesparticulares.com',
        url: 'https://www.tusclasesparticulares.com/hazte-profe',
        descriptionKey: 'apps.tusclasesparticulares.description',
        tagKeys: [],
        stars: 4,
        bonusKey: 'apps.tusclasesparticulares.bonus',
        publicRating: { score: 4.3, count: '4K+', source: 'Trustpilot' },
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
        name: 'UserTesting',
        slug: 'usertesting',
        domain: 'usertesting.com',
        url: 'https://www.usertesting.com/get-paid-to-test',
        descriptionKey: 'apps.usertesting.description',
        tagKeys: [],
        stars: 5,
        bonusKey: 'apps.usertesting.bonus',
        publicRating: { score: 4.0, count: '3.6K', source: 'Trustpilot' },
        monthlyEarningsKey: 'apps.usertesting.monthlyEarnings',
      },
      {
        name: 'SerpClix',
        slug: 'serpclix',
        domain: 'serpclix.com',
        url: 'https://www.serpclix.com/',
        descriptionKey: 'apps.serpclix.description',
        tagKeys: [],
        stars: 4,
        bonusKey: 'apps.serpclix.bonus',
        publicRating: { score: 4.0, count: '1.1K', source: 'Trustpilot' },
        monthlyEarningsKey: 'apps.serpclix.monthlyEarnings',
        // Vende clics para manipular el CTR en Google: no la recomendamos, solo ficha informativa.
        reviewOnly: true,
      },
      {
        name: 'Testio',
        slug: 'testio',
        domain: 'test.io',
        url: 'https://tester.test.io/referral/fee41b01cba6386e8bd9fc437144398d',
        descriptionKey: 'apps.testio.description',
        tagKeys: [],
        stars: 4,
        bonusKey: 'apps.testio.bonus',
        publicRating: { score: 4.2, count: '1K+', source: 'Trustpilot' },
      },
      {
        name: 'Userlytics',
        slug: 'userlytics',
        domain: 'userlytics.com',
        url: 'https://www.userlytics.com/panelists/',
        descriptionKey: 'apps.userlytics.description',
        tagKeys: [],
        stars: 4,
        bonusKey: 'apps.userlytics.bonus',
        publicRating: { score: 4.3, count: '359', source: 'Trustpilot' },
        monthlyEarningsKey: 'apps.userlytics.monthlyEarnings',
      },
      {
        name: 'Testbirds',
        slug: 'testbirds',
        domain: 'testbirds.com',
        url: 'https://nest.testbirds.com/',
        descriptionKey: 'apps.testbirds.description',
        tagKeys: [],
        stars: 3,
        bonusKey: 'apps.testbirds.bonus',
        publicRating: { score: 3.7, count: '179', source: 'Trustpilot' },
      },
    ],
  },
  {
    id: 'investing',
    titleKey: 'categories.investing.title',
    descriptionKey: 'categories.investing.description',
    tipKey: 'categories.investing.tip',
    slugs: { es: 'inversion', en: 'investing' },
    apps: [
      {
        name: 'Bit2Me',
        slug: 'bit2me',
        domain: 'bit2me.com',
        url: 'https://bit2me.com/es/registro?prm=5RF100&utm_medium=desktop&utm_source=standard_referral&utm_campaign=5euros100&mkt_kind=referral&ref=3QV-DQ0-EIY',
        descriptionKey: 'apps.bit2me.description',
        tagKeys: [],
        stars: 5,
        bonusKey: 'apps.bit2me.bonus',
        publicRating: { score: 4.5, count: '3.8K', source: 'App Store' },
      },
      {
        name: 'Coinbase',
        slug: 'coinbase',
        domain: 'coinbase.com',
        url: 'https://coinbase.com/join/4RWXGZG?src=referral-link',
        descriptionKey: 'apps.coinbase.description',
        tagKeys: [],
        stars: 4,
        bonusKey: 'apps.coinbase.bonus',
        publicRating: { score: 4.0, count: '23K', source: 'Trustpilot' },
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
