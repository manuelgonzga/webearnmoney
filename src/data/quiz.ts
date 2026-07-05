export type QuizCategory =
  | 'passive'
  | 'surveys'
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
        scores: { freelance: 7, microtasks: 5 },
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
        scores: { passive: 6, microtasks: 3, webTesting: 3, freelance: 2 },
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
        scores: { passive: 4, surveys: 3, fintech: 3, webTesting: 2 },
      },
    ],
  },

  // Q4 — Crypto/Bitcoin: señal muy fuerte para fintech (Ember)
  {
    id: 'crypto',
    type: 'single',
    question: {
      es: '¿Qué opinas de Bitcoin y las criptomonedas?',
      en: 'What do you think about Bitcoin and cryptocurrencies?',
    },
    options: [
      {
        id: 'interested',
        label: {
          es: 'Me interesa y me gustaría tener algo de Bitcoin',
          en: 'I am interested and would like to have some Bitcoin',
        },
        scores: { fintech: 9 },
      },
      {
        id: 'curious',
        label: {
          es: 'Tengo curiosidad pero no sé muy bien cómo funciona',
          en: 'I am curious but do not fully understand how it works',
        },
        scores: { fintech: 4, gaming: 1 },
      },
      {
        id: 'no',
        label: {
          es: 'No me llama nada, prefiero cobrar en euros o PayPal',
          en: 'Not for me, I prefer to be paid in euros or PayPal',
        },
        scores: { surveys: 2, passive: 2, cashback: 2, microtasks: 1 },
      },
    ],
  },

  // Q5 — Gaming: señal directa para Gemsloot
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

  // Q6 — Habilidades: señal muy clara para freelance (Fiverr) y microtasks (Clickworker)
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
        scores: { freelance: 9, microtasks: 3 },
      },
      {
        id: 'partial',
        label: {
          es: 'Algo de experiencia con tareas digitales básicas',
          en: 'Some experience with basic digital tasks',
        },
        scores: { microtasks: 5, webTesting: 3, freelance: 2 },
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

  // Q7 — Tiempo disponible: separa muy bien freelance/microtasks de todo lo demás
  {
    id: 'time',
    type: 'single',
    question: {
      es: '¿Cuánto tiempo real puedes dedicar a esto cada semana?',
      en: 'How much real time can you put into this each week?',
    },
    options: [
      {
        id: 'none',
        label: {
          es: 'Prácticamente ninguno, necesito algo automático',
          en: 'Practically none, I need something automatic',
        },
        scores: { passive: 6, fintech: 4, cashback: 2 },
      },
      {
        id: 'little',
        label: {
          es: 'Entre 15 minutos y 1 hora al día',
          en: 'Between 15 minutes and 1 hour a day',
        },
        scores: { surveys: 5, gaming: 4, webTesting: 4, fintech: 2 },
      },
      {
        id: 'lots',
        label: {
          es: 'Varias horas, si merece la pena me comprometo',
          en: 'Several hours a week, I commit if it is worth it',
        },
        scores: { freelance: 7, microtasks: 5 },
      },
    ],
  },

  // Q8 — Opinión vs tareas: separa encuestas (Attapoll) de microtareas (Clickworker/SerpClix)
  {
    id: 'style',
    type: 'single',
    question: {
      es: 'Si tuvieras que hacer algo, ¿qué preferirías?',
      en: 'If you had to do something, which would you prefer?',
    },
    options: [
      {
        id: 'opinion',
        label: {
          es: 'Responder preguntas y dar mi opinión sobre temas del día a día',
          en: 'Answering questions and sharing my opinion on everyday topics',
        },
        scores: { surveys: 7, webTesting: 2 },
      },
      {
        id: 'tasks',
        label: {
          es: 'Hacer pequeñas tareas concretas y bien definidas',
          en: 'Completing small, concrete, well-defined tasks',
        },
        scores: { microtasks: 6, webTesting: 5, gaming: 2 },
      },
      {
        id: 'project',
        label: {
          es: 'Trabajar en algo con más fondo donde pueda lucirme',
          en: 'Working on something more substantial where I can show what I can do',
        },
        scores: { freelance: 7, microtasks: 2 },
      },
    ],
  },

  // Q9 — Conexión a internet: señal específica para Honeygain (passive)
  {
    id: 'connection',
    type: 'single',
    question: {
      es: '¿Cómo es tu conexión a internet en casa?',
      en: 'How is your internet connection at home?',
    },
    options: [
      {
        id: 'fast_always',
        label: {
          es: 'Buena y estable, el router está encendido siempre',
          en: 'Good and stable, the router is always on',
        },
        scores: { passive: 6, webTesting: 2, freelance: 1 },
      },
      {
        id: 'normal',
        label: {
          es: 'Normal, suficiente para navegar sin problemas',
          en: 'Normal, enough to browse without issues',
        },
        scores: { surveys: 3, gaming: 3, fintech: 2, microtasks: 2 },
      },
      {
        id: 'mobile_data',
        label: {
          es: 'Uso sobre todo datos del móvil',
          en: 'I mainly use mobile data',
        },
        scores: { surveys: 3, gaming: 3, fintech: 3 },
      },
    ],
  },

  // Q10 — Objetivo económico: cierra bien la distinción entre ingresos simbólicos vs reales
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
        scores: { microtasks: 5, webTesting: 4, passive: 3, surveys: 2 },
      },
      {
        id: 'serious',
        label: {
          es: 'Ingresos serios: más de 200€, estoy dispuesto a trabajarlo',
          en: 'Serious income: over €200, I am willing to work for it',
        },
        scores: { freelance: 8, microtasks: 3 },
      },
    ],
  },
];

export type RecommendedApp = {
  slug: string;
  name: string;
  domain: string;
  iconDomain?: string;
  url: string;
  reason: { es: string; en: string };
};

// One app per category — the one with the most stars
export const appPool: Record<QuizCategory, RecommendedApp> = {
  surveys: {
    slug: 'attapoll',
    name: 'Attapoll',
    domain: 'attapoll.com',
    url: 'https://attapoll.app/join/ykerm',
    reason: {
      es: 'La app de encuestas mejor valorada. Pagos rápidos a PayPal, sin mínimo elevado y sin ningún requisito previo.',
      en: 'The top-rated survey app. Fast PayPal payouts, no high minimum, and no requirements whatsoever.',
    },
  },
  gaming: {
    slug: 'gemsloot',
    name: 'Gemsloot',
    domain: 'gemsloot.com',
    url: 'https://gemsloot.com/?aff=kenkaxnds',
    reason: {
      es: 'Completa misiones en juegos y gana dinero real. Retiros rápidos por PayPal o criptomonedas.',
      en: 'Complete in-game missions and earn real money. Fast withdrawals via PayPal or crypto.',
    },
  },
  passive: {
    slug: 'honeygain',
    name: 'Honeygain',
    domain: 'honeygain.com',
    url: 'https://join.honeygain.com/MANUEAD602',
    reason: {
      es: 'Funciona en segundo plano mientras duermes. Tu conexión genera ingresos pasivos sin que hagas nada.',
      en: 'Runs in the background while you sleep. Your connection earns passive income with zero effort from you.',
    },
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
  },
};

export function getRecommendations(answers: Record<string, string[]>, isMobile: boolean = true): RecommendedApp[] {
  const scores: ScoreMap = {
    passive: 0, surveys: 0, gaming: 0, microtasks: 0,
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

  const firstCat: QuizCategory = isMobile ? 'surveys' : 'passive';

  const sortedCats = (Object.keys(scores) as QuizCategory[])
    .filter((cat) => cat !== firstCat)
    .sort((a, b) => scores[b] - scores[a]);

  const results: RecommendedApp[] = [appPool[firstCat]];

  for (const cat of sortedCats) {
    if (results.length >= 4) break;
    if (scores[cat] === 0) continue;
    results.push(appPool[cat]);
  }

  return results;
}
