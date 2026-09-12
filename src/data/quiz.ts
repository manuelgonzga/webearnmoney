export type QuizCategory =
  | 'passive'
  | 'surveys'
  | 'research'
  | 'aiTraining'
  | 'gaming'
  | 'microtasks'
  | 'cashback'
  | 'freelance'
  | 'fintech'
  | 'webTesting';

type ScoreMap = Record<QuizCategory, number>;

export type QuizOption = {
  id: string;
  label: { es: string; en: string };
  scores: Partial<ScoreMap>;
};

export type QuizQuestion = {
  id: string;
  type: 'single' | 'multi';
  question: { es: string; en: string };
  hint?: { es: string; en: string };
  options: QuizOption[]
};

export const quizQuestions: QuizQuestion[] = [
  // Q1 — Automatismo: distingue passive/fintech/cashback vs activos
  {
    id: 'automation',
    type: 'single',
    question: {
      es: '¿Cómo prefieres ganar dinero extra?',
      en: 'How do you prefer to earn extra money?',
    },
    options: [
      {
        id: 'auto',
        label: {
          es: 'Que funcione solo en segundo plano, sin que yo haga nada',
          en: 'Running automatically in the background with no effort from me',
        },
        scores: { passive: 7, fintech: 3, cashback: 2 },
      },
      {
        id: 'moments',
        label: {
          es: 'Dedicarle unos minutos cuando me apetece',
          en: 'Spending a few minutes on it whenever I feel like it',
        },
        scores: { surveys: 5, gaming: 5, fintech: 3, webTesting: 3 },
      },
      {
        id: 'work',
        label: {
          es: 'Trabajar de verdad en ello si la recompensa es buena',
          en: 'Really working at it if the reward is good enough',
        },
        scores: { freelance: 7, microtasks: 5, aiTraining: 5, research: 4 },
      },
    ],
  },

  // Q2 — Compras online: discrimina cashback con mucha precisión
  {
    id: 'shopping',
    type: 'single',
    question: {
      es: '¿Con qué frecuencia compras por internet?',
      en: 'How often do you buy things online?',
    },
    options: [
      {
        id: 'often',
        label: {
          es: 'Con bastante frecuencia, es algo habitual para mí',
          en: 'Quite often, it is something I do regularly',
        },
        scores: { cashback: 9 },
      },
      {
        id: 'sometimes',
        label: {
          es: 'Alguna vez, sin una frecuencia fija',
          en: 'Sometimes, but not on a regular basis',
        },
        scores: { cashback: 3 },
      },
      {
        id: 'rarely',
        label: {
          es: 'Casi nunca, prefiero las tiendas físicas',
          en: 'Hardly ever, I prefer physical stores',
        },
        scores: { surveys: 1, gaming: 1 },
      },
    ],
  },

  // Q3 — Dispositivo/infraestructura: separa passive (PC encendido) de móvil-first
  {
    id: 'device',
    type: 'single',
    question: {
      es: '¿Qué tienes siempre disponible y encendido?',
      en: 'What device do you always have available and switched on?',
    },
    options: [
      {
        id: 'pc_on',
        label: {
          es: 'Un ordenador o portátil que está encendido muchas horas al día',
          en: 'A computer or laptop that is on for many hours a day',
        },
        scores: { passive: 6, microtasks: 3, webTesting: 3, aiTraining: 3, freelance: 2, research: 3 },
      },
      {
        id: 'mobile',
        label: {
          es: 'Mi móvil, que siempre llevo encima',
          en: 'My phone, which I always carry with me',
        },
        scores: { surveys: 4, gaming: 4, fintech: 4, cashback: 1 },
      },
      {
        id: 'both',
        label: {
          es: 'Los dos, móvil y ordenador todo el día',
          en: 'Both, phone and computer all day long',
        },
        scores: { passive: 4, surveys: 3, fintech: 3, webTesting: 2, aiTraining: 2 },
      },
    ],
  },

  // Q4 — Gaming: señal directa para Gemsloot
  {
    id: 'gaming',
    type: 'single',
    question: {
      es: '¿Juegas a videojuegos o juegos en el móvil?',
      en: 'Do you play video games or mobile games?',
    },
    options: [
      {
        id: 'yes',
        label: {
          es: 'Sí, es algo que hago habitualmente',
          en: 'Yes, it is something I do regularly',
        },
        scores: { gaming: 8 },
      },
      {
        id: 'sometimes',
        label: {
          es: 'A veces, si el juego me engancha',
          en: 'Sometimes, if the game hooks me',
        },
        scores: { gaming: 4, surveys: 1 },
      },
      {
        id: 'no',
        label: {
          es: 'No, los juegos no son lo mío',
          en: 'No, gaming is not really my thing',
        },
        scores: { surveys: 2, passive: 2, microtasks: 1 },
      },
    ],
  },

  // Q5 — Habilidades: señal muy clara para freelance (Fiverr) y microtasks (Clickworker)
  {
    id: 'skills',
    type: 'single',
    question: {
      es: '¿Tienes alguna habilidad que podrías ofrecer como servicio?',
      en: 'Do you have any skills you could offer as a service?',
    },
    options: [
      {
        id: 'yes',
        label: {
          es: 'Sí: diseño, programación, redacción, marketing, vídeo u otras',
          en: 'Yes: design, coding, writing, marketing, video, or similar',
        },
        scores: { freelance: 9, aiTraining: 7, research: 5, microtasks: 3 },
      },
      {
        id: 'partial',
        label: {
          es: 'Algo de experiencia con tareas digitales básicas',
          en: 'Some experience with basic digital tasks',
        },
        scores: { microtasks: 5, webTesting: 3, freelance: 2, aiTraining: 2 },
      },
      {
        id: 'no',
        label: {
          es: 'No tengo nada especial, prefiero algo sin requisitos',
          en: 'Nothing specific, I prefer something with no requirements',
        },
        scores: { surveys: 3, gaming: 3, passive: 3, fintech: 2 },
      },
    ],
  },

  // Q6 — Objetivo económico: cierra bien la distinción entre ingresos simbólicos vs reales
  {
    id: 'income_goal',
    type: 'single',
    question: {
      es: '¿Qué esperas ganar de forma realista al mes?',
      en: 'What do you realistically expect to earn per month?',
    },
    options: [
      {
        id: 'symbolic',
        label: {
          es: 'Algo simbólico: café, una suscripción, algún capricho',
          en: 'Something symbolic: a coffee, a subscription, a small treat',
        },
        scores: { surveys: 4, gaming: 4, passive: 3, fintech: 3, cashback: 3 },
      },
      {
        id: 'supplement',
        label: {
          es: 'Un complemento real: entre 50€ y 200€ al mes',
          en: 'A real supplement: between €50 and €200 a month',
        },
        scores: { microtasks: 5, webTesting: 4, passive: 3, surveys: 2, research: 4, aiTraining: 2 },
      },
      {
        id: 'serious',
        label: {
          es: 'Ingresos serios: más de 200€, estoy dispuesto a trabajarlo',
          en: 'Serious income: over €200, I am willing to work for it',
        },
        scores: { freelance: 8, aiTraining: 7, research: 4, microtasks: 3 },
      },
    ],
  },
];

export type Platform = 'mobile' | 'desktop';

export type RecommendedApp = {
  slug: string;
  name: string;
  domain: string;
  iconDomain?: string;
  url: string;
  reason: { es: string; en: string };
  platforms: Platform[];
};

// The surveys pick alternates by device: Attapoll on mobile, Swagbucks on
// desktop. Kept separate from appPool.surveys (used below) since that record
// only holds one app per category.
const surveysPickMobile: RecommendedApp = {
  slug: 'attapoll',
  name: 'Attapoll',
  domain: 'attapoll.com',
  url: 'https://attapoll.app/join/ykerm',
  reason: {
    es: 'App de encuestas simple y rápida, pensada para el móvil. Pago directo en efectivo por cada encuesta, sin puntos ni conversiones, y mínimo de retiro muy bajo.',
    en: 'A simple, fast survey app built for mobile. Direct cash payment for every survey, no points or conversions, and a very low withdrawal minimum.',
  },
  platforms: ['mobile', 'desktop'],
};

const surveysPickDesktop: RecommendedApp = {
  slug: 'swagbucks',
  name: 'Swagbucks',
  domain: 'swagbucks.com',
  url: 'https://www.swagbucks.com/p/register?rb=234753090',
  reason: {
    es: 'Encuestas, vídeos, compras online y ofertas: muchas formas de sumar a la vez. Bono de bienvenida y pagos por PayPal o gift cards de más de 50 tiendas.',
    en: 'Surveys, videos, online shopping, and offers: plenty of ways to add up at once. Welcome bonus and payouts via PayPal or gift cards from 50+ stores.',
  },
  platforms: ['mobile', 'desktop'],
};

// One app per category — the one with the most stars
export const appPool: Record<QuizCategory, RecommendedApp> = {
  surveys: surveysPickDesktop,
  aiTraining: {
    slug: 'micro1',
    name: 'micro1',
    domain: 'micro1.ai',
    url: 'https://refer.micro1.ai/referral/jobs?referralCode=99988a51-0054-42c1-ab1c-e0e3e126bab5&utm_source=referral&utm_medium=share&utm_campaign=job_referral',
    reason: {
      es: 'Entrena y evalúa modelos de IA para los grandes laboratorios. Se cobra por hora trabajada y la criba inicial es una entrevista con su propia IA.',
      en: 'Train and evaluate AI models for the major labs. You are paid by the hour and the initial screening is an interview with their own AI.',
    },
    platforms: ['desktop'],
  },
  research: {
    slug: 'respondent',
    name: 'Respondent',
    domain: 'respondent.io',
    url: 'https://app.respondent.io/r/manuelgonzalezgamito-09234ed27465',
    reason: {
      es: 'Entrevistas y estudios de empresas reales que pagan hasta $200 por sesión. El mejor pago por hora de todo el sector.',
      en: 'Interviews and studies from real companies paying up to $200 per session. The best hourly rate in the sector.',
    },
    platforms: ['mobile', 'desktop'],
  },
  gaming: {
    slug: 'gemsloot',
    name: 'Gemsloot',
    domain: 'gemsloot.com',
    url: 'https://gemsloot.com/?aff=extra',
    reason: {
      es: 'Completa misiones en juegos y gana dinero real. Retiros rápidos por PayPal o criptomonedas.',
      en: 'Complete in-game missions and earn real money. Fast withdrawals via PayPal or crypto.',
    },
    platforms: ['desktop'],
  },
  passive: {
    slug: 'honeygain',
    name: 'Honeygain',
    domain: 'honeygain.com',
    url: 'https://join.honeygain.com/MANUEAD602',
    reason: {
      es: 'Comparte tu ancho de banda sobrante y gana dinero de forma automática cada mes. Recibes $3 de bienvenida en tu saldo nada más registrarte, con pagos predecibles y sin nada que hacer.',
      en: 'Share your spare bandwidth and earn money automatically every month. You get a $3 welcome bonus in your balance just for signing up, with predictable payouts and nothing to do.',
    },
    platforms: ['mobile', 'desktop'],
  },
  microtasks: {
    slug: 'clickworker',
    name: 'Clickworker',
    domain: 'clickworker.com',
    url: 'https://www.clickworker.com/clickworker?customer=false&utm_source=27688065&utm_campaign=CW4CW&utm_medium=email',
    reason: {
      es: 'Microtareas bien pagadas de empresas reales: transcripciones, redacción y clasificación de datos. Sin horario fijo.',
      en: 'Well-paid microtasks from real companies: transcription, writing, and data categorisation. No fixed schedule.',
    },
    platforms: ['mobile', 'desktop'],
  },
  cashback: {
    slug: 'topcashback',
    name: 'TopCashback',
    domain: 'topcashback.es',
    url: 'https://www.topcashback.es/ref/member5538219251',
    reason: {
      es: 'Recupera dinero en cada compra online que ya harías de todas formas. Los porcentajes de cashback más altos del mercado.',
      en: 'Get money back on every online purchase you would make anyway. The highest cashback rates on the market.',
    },
    platforms: ['mobile', 'desktop'],
  },
  freelance: {
    slug: 'fiverr',
    name: 'Fiverr',
    domain: 'fiverr.com',
    url: 'https://go.fiverr.com/visit/?bta=1169491&brand=fiverrmarketplace&landingPage=https%253A%252F%252Fwww.fiverr.com%252Fsellers%252Ffreelance-jobs',
    reason: {
      es: 'Vende cualquier habilidad digital desde cero. La mayor plataforma freelance del mundo con demanda constante.',
      en: "Sell any digital skill from scratch. The world's largest freelance platform with constant demand.",
    },
    platforms: ['mobile', 'desktop'],
  },
  fintech: {
    slug: 'ember',
    name: 'Ember',
    domain: 'emberfund.io',
    url: 'https://emberfund.onelink.me/ljTI/g5epzm7y?mining_referrer_id=MNG75OAMVAI',
    reason: {
      es: 'App móvil gratuita para acumular satoshis de Bitcoin. Un toque al día, sin hardware ni conocimientos técnicos.',
      en: 'Free mobile app to stack Bitcoin satoshis. One tap a day, no hardware or technical knowledge needed.',
    },
    platforms: ['mobile'],
  },
  webTesting: {
    slug: 'serpclix',
    name: 'SerpClix',
    domain: 'serpclix.com',
    url: 'https://serpclix.com/users/referrals/UGWN2CTTWXLK7551EIQGHJRXE',
    reason: {
      es: 'Cobra por hacer búsquedas en Google y clicar en resultados. Sin habilidades técnicas, desde cualquier ordenador.',
      en: 'Get paid to search on Google and click on results. No technical skills needed, works from any computer.',
    },
    platforms: ['desktop'],
  },
};

export function getRecommendations(answers: Record<string, string[]>, isMobile: boolean = true): RecommendedApp[] {
  const scores: ScoreMap = {
    passive: 0, surveys: 0, research: 0, gaming: 0, microtasks: 0, aiTraining: 0,
    cashback: 0, freelance: 0, fintech: 0, webTesting: 0,
  };

  quizQuestions.forEach((q) => {
    const selectedIds = answers[q.id] ?? [];
    selectedIds.forEach((optionId) => {
      const option = q.options.find((o) => o.id === optionId);
      if (!option) return;
      (Object.entries(option.scores) as [QuizCategory, number][]).forEach(([cat, score]) => {
        scores[cat] += score;
      });
    });
  });

  const device: Platform = isMobile ? 'mobile' : 'desktop';
  // Surveys is always the top recommendation, on any device — the pick itself
  // alternates: Attapoll on mobile, Swagbucks on desktop.
  const firstCat: QuizCategory = 'surveys';
  const firstApp: RecommendedApp = isMobile ? surveysPickMobile : surveysPickDesktop;

  // Only recommend apps that actually work on the visitor's device
  const sortedCats = (Object.keys(scores) as QuizCategory[])
    .filter((cat) => cat !== firstCat && appPool[cat].platforms.includes(device))
    .sort((a, b) => scores[b] - scores[a]);

  const results: RecommendedApp[] = [firstApp];

  for (const cat of sortedCats) {
    if (results.length >= 4) break;
    if (scores[cat] === 0) continue;
    results.push(appPool[cat]);
  }

  return results;
}
