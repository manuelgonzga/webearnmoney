export type QuizCategory =
  | 'passive'
  | 'surveys'
  | 'gaming'
  | 'microtasks'
  | 'cashback'
  | 'languages'
  | 'tech'
  | 'freelance'
  | 'photo'
  | 'fintech'
  | 'research';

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
  options: QuizOption[];
};

export const quizQuestions: QuizQuestion[] = [
  {
    id: 'time',
    type: 'single',
    question: {
      es: '¿Cuánto tiempo libre tienes a la semana?',
      en: 'How much free time do you have per week?',
    },
    options: [
      {
        id: 'low',
        label: { es: 'Menos de 2 horas en total', en: 'Less than 2 hours total' },
        scores: { passive: 5, cashback: 3 },
      },
      {
        id: 'mid',
        label: { es: 'Entre 2 y 5 horas semanales', en: 'Between 2 and 5 hours a week' },
        scores: { surveys: 4, gaming: 3, microtasks: 3 },
      },
      {
        id: 'high',
        label: { es: 'Más de 5 horas, tengo bastante margen', en: 'More than 5 hours, I have plenty of time' },
        scores: { tech: 3, languages: 3, freelance: 3, research: 3, fintech: 2 },
      },
    ],
  },
  {
    id: 'goal',
    type: 'single',
    question: {
      es: '¿Qué objetivo te describe mejor ahora mismo?',
      en: 'Which goal describes you best right now?',
    },
    options: [
      {
        id: 'passive',
        label: { es: 'Quiero ingresos pasivos que entren solos', en: 'I want passive income that comes in automatically' },
        scores: { passive: 6, cashback: 3 },
      },
      {
        id: 'quick',
        label: { es: 'Prefiero ganar dinero en mis ratos libres', en: 'I prefer earning money in my spare time' },
        scores: { surveys: 5, gaming: 4, microtasks: 4 },
      },
      {
        id: 'skills',
        label: { es: 'Quiero monetizar lo que ya sé hacer', en: 'I want to monetize skills I already have' },
        scores: { languages: 5, tech: 4, freelance: 6, photo: 4 },
      },
    ],
  },
  {
    id: 'devices',
    type: 'single',
    question: {
      es: '¿Qué dispositivos tienes siempre disponibles?',
      en: 'Which devices do you always have available?',
    },
    options: [
      {
        id: 'computer',
        label: { es: 'Ordenador o portátil', en: 'Computer or laptop' },
        scores: { tech: 2, freelance: 2, research: 2, fintech: 1 },
      },
      {
        id: 'smartphone',
        label: { es: 'Smartphone', en: 'Smartphone' },
        scores: { surveys: 2, gaming: 2, passive: 2, cashback: 1 },
      },
      {
        id: 'both',
        label: { es: 'Los dos siempre encendidos', en: 'Both always on' },
        scores: { passive: 2, surveys: 1, tech: 1, freelance: 1 },
      },
    ],
  },
  {
    id: 'shopping',
    type: 'single',
    question: {
      es: '¿Con qué frecuencia compras por internet?',
      en: 'How often do you shop online?',
    },
    options: [
      {
        id: 'often',
        label: { es: 'Muy seguido, casi cada semana', en: 'Very often, almost every week' },
        scores: { cashback: 7 },
      },
      {
        id: 'sometimes',
        label: { es: 'De vez en cuando', en: 'From time to time' },
        scores: { cashback: 3 },
      },
      {
        id: 'rarely',
        label: { es: 'Apenas compro online', en: 'I barely shop online' },
        scores: { cashback: 0 },
      },
    ],
  },
  {
    id: 'skills',
    type: 'multi',
    question: {
      es: '¿Tienes habilidades en alguna de estas áreas?',
      en: 'Do you have skills in any of these areas?',
    },
    hint: { es: 'Selecciona todas las que apliquen', en: 'Select all that apply' },
    options: [
      {
        id: 'languages',
        label: { es: 'Idiomas, inglés u otro', en: 'Languages, English or other' },
        scores: { languages: 7 },
      },
      {
        id: 'tech',
        label: { es: 'Programación o tecnología', en: 'Programming or technology' },
        scores: { tech: 6, fintech: 2 },
      },
      {
        id: 'photo',
        label: { es: 'Fotografía o diseño', en: 'Photography or design' },
        scores: { photo: 6 },
      },
      {
        id: 'writing',
        label: { es: 'Redacción o creatividad', en: 'Writing or creativity' },
        scores: { research: 4, freelance: 4 },
      },
      {
        id: 'none',
        label: { es: 'Ninguna de las anteriores', en: 'None of the above' },
        scores: { surveys: 3, gaming: 2, microtasks: 2 },
      },
    ],
  },
  {
    id: 'barrier',
    type: 'single',
    question: {
      es: '¿Qué te preocupa más al empezar?',
      en: 'What worries you most about getting started?',
    },
    options: [
      {
        id: 'complexity',
        label: { es: 'Que sea complicado de gestionar', en: 'That it will be complicated to manage' },
        scores: { passive: 4, surveys: 2 },
      },
      {
        id: 'choice',
        label: { es: 'No saber qué plataforma elegir', en: "Not knowing which platform to choose" },
        scores: { surveys: 3, gaming: 3, microtasks: 2 },
      },
      {
        id: 'worth',
        label: { es: 'Que el esfuerzo no valga la pena', en: "That the effort won't be worth it" },
        scores: { freelance: 4, tech: 3, fintech: 3, research: 4 },
      },
    ],
  },
  {
    id: 'investing',
    type: 'single',
    question: {
      es: '¿Tienes interés en las inversiones o la crypto?',
      en: 'Are you interested in investing or crypto?',
    },
    options: [
      {
        id: 'yes',
        label: { es: 'Sí, me interesa bastante', en: 'Yes, quite a lot' },
        scores: { fintech: 7 },
      },
      {
        id: 'curious',
        label: { es: 'Tengo curiosidad pero no he empezado', en: "I'm curious but haven't started yet" },
        scores: { fintech: 3 },
      },
      {
        id: 'no',
        label: { es: 'No, prefiero sin riesgo financiero', en: 'No, I prefer no financial risk' },
        scores: { surveys: 2, passive: 2, microtasks: 1 },
      },
    ],
  },
  {
    id: 'values',
    type: 'multi',
    question: {
      es: '¿Qué valoras más en una plataforma?',
      en: 'What do you value most in a platform?',
    },
    hint: { es: 'Puedes elegir hasta 2 opciones', en: 'You can choose up to 2 options' },
    options: [
      {
        id: 'stability',
        label: { es: 'Que sea estable y siempre funcione', en: 'That it is stable and always works' },
        scores: { surveys: 3, passive: 3, microtasks: 2 },
      },
      {
        id: 'potential',
        label: { es: 'Alto potencial económico', en: 'High earning potential' },
        scores: { freelance: 5, tech: 4, fintech: 5, research: 4 },
      },
      {
        id: 'ease',
        label: { es: 'Que sea rápida y fácil de usar', en: 'That it is quick and easy to use' },
        scores: { surveys: 3, gaming: 3, passive: 2, cashback: 2 },
      },
      {
        id: 'flexibility',
        label: { es: 'Flexibilidad total de horario', en: 'Total schedule flexibility' },
        scores: { freelance: 3, languages: 3, surveys: 2, microtasks: 2 },
      },
    ],
  },
  {
    id: 'tech_level',
    type: 'single',
    question: {
      es: '¿Cómo defines tu nivel con la tecnología?',
      en: 'How would you describe your tech level?',
    },
    options: [
      {
        id: 'basic',
        label: { es: 'Básico, prefiero cosas simples', en: 'Basic, I prefer simple things' },
        scores: { surveys: 3, passive: 3, gaming: 2, cashback: 2 },
      },
      {
        id: 'mid',
        label: { es: 'Intermedio, me manejo bastante bien', en: 'Intermediate, I get around pretty well' },
        scores: { microtasks: 3, surveys: 2, gaming: 2, tech: 2 },
      },
      {
        id: 'advanced',
        label: { es: 'Avanzado, lo técnico no me asusta', en: "Advanced, technical things don't scare me" },
        scores: { tech: 5, freelance: 3, fintech: 3, research: 3 },
      },
    ],
  },
  {
    id: 'longterm',
    type: 'single',
    question: {
      es: '¿Cuál es tu objetivo a largo plazo?',
      en: 'What is your long-term goal?',
    },
    options: [
      {
        id: 'modest',
        label: { es: 'Unos ingresos extra modestos pero seguros', en: 'A modest but reliable extra income' },
        scores: { surveys: 3, passive: 3, cashback: 3, microtasks: 2 },
      },
      {
        id: 'significant',
        label: { es: 'Construir una fuente de ingresos significativa', en: 'Build a significant income stream' },
        scores: { freelance: 5, tech: 4, fintech: 4, research: 3, languages: 3 },
      },
      {
        id: 'explore',
        label: { es: 'Explorar primero y decidir después', en: 'Explore first and decide later' },
        scores: { surveys: 3, gaming: 3, microtasks: 2 },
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

export const appPool: Record<QuizCategory, RecommendedApp[]> = {
  surveys: [
    {
      slug: 'attapoll',
      name: 'Attapoll',
      domain: 'attapoll.com',
      url: 'https://attapoll.app/join/ykerm',
      reason: {
        es: 'La app de encuestas mejor valorada. Pagos diarios a PayPal, sin mínimo elevado y compatible con cualquier estilo de vida.',
        en: 'The top-rated survey app. Daily PayPal payouts, no high minimum, and fits any lifestyle.',
      },
    },
    {
      slug: 'swagbucks',
      name: 'Swagbucks',
      domain: 'swagbucks.com',
      url: 'https://www.swagbucks.com/p/register?rb=234753090',
      reason: {
        es: 'Más que encuestas: vídeos, cashback y ofertas diarias. Acumulas puntos de varias formas a la vez.',
        en: 'More than surveys: videos, cashback, and daily offers. Earn points from multiple sources at once.',
      },
    },
  ],
  gaming: [
    {
      slug: 'gemsloot',
      name: 'Gemsloot',
      domain: 'gemsloot.com',
      url: 'https://gemsloot.com/?aff=kenkaxnds',
      reason: {
        es: 'Completa misiones en juegos que ya tienes o que puedes probar gratis. Retiros rápidos y sistema transparente.',
        en: 'Complete missions in games you already have or can try for free. Fast withdrawals and a transparent system.',
      },
    },
    {
      slug: 'freecash',
      name: 'Freecash',
      domain: 'freecash.com',
      url: 'https://freecash.com/r/2OIQHA',
      reason: {
        es: 'Tareas, encuestas y ofertas en una sola plataforma. Uno de los mejores ratios pago por tiempo del mercado.',
        en: 'Tasks, surveys, and offers in one platform. One of the best pay-per-time ratios on the market.',
      },
    },
  ],
  passive: [
    {
      slug: 'honeygain',
      name: 'Honeygain',
      domain: 'honeygain.com',
      url: 'https://join.honeygain.com/MANUEAD602',
      reason: {
        es: 'Funciona en segundo plano mientras duermes. Tu conexión genera ingresos pasivos sin que hagas nada.',
        en: 'Runs in the background while you sleep. Your connection earns passive income with zero effort.',
      },
    },
    {
      slug: 'pawns-app',
      name: 'Pawns.app',
      domain: 'pawns.app',
      url: 'https://pawns.app/?r=19788865',
      reason: {
        es: 'Comparte ancho de banda sin percibirlo y cobra en crypto o PayPal. Lo más pasivo que existe.',
        en: 'Share unused bandwidth invisibly and get paid in crypto or PayPal. As passive as it gets.',
      },
    },
  ],
  microtasks: [
    {
      slug: 'clickworker',
      name: 'Clickworker',
      domain: 'clickworker.com',
      url: 'https://www.clickworker.com/clickworker?customer=false&utm_source=27688065&utm_campaign=CW4CW&utm_medium=email',
      reason: {
        es: 'Microtareas bien pagadas de empresas reales. Sin horarios fijos, trabajas cuando quieres.',
        en: 'Well-paid microtasks from real companies. No fixed schedule, work whenever you want.',
      },
    },
    {
      slug: 'sproutgigs',
      name: 'SproutGigs',
      domain: 'sproutgigs.com',
      url: 'https://sproutgigs.com/?a=63c4536b',
      reason: {
        es: 'Pequeñas tareas digitales que se completan en minutos. Ideal para ingresos constantes sin habilidades técnicas.',
        en: 'Small digital tasks that take minutes to complete. Ideal for steady income with no technical skills needed.',
      },
    },
  ],
  cashback: [
    {
      slug: 'topcashback',
      name: 'TopCashback',
      domain: 'topcashback.es',
      url: 'https://www.topcashback.es/ref/member5538219251',
      reason: {
        es: 'Recupera dinero en cada compra online que ya harías. Los porcentajes de cashback más altos del mercado.',
        en: 'Get cash back on every online purchase you would make anyway. The highest cashback rates on the market.',
      },
    },
    {
      slug: 'igraal',
      name: 'iGraal',
      domain: 'es.igraal.com',
      iconDomain: 'igraal.com',
      url: 'https://es.igraal.com/padrinazgo?padrino=78w6yKen&utm_medium=raf&utm_source=refer_friend',
      reason: {
        es: 'Cashback en miles de tiendas europeas. Si ya compras online, este dinero es tuyo sin esfuerzo adicional.',
        en: 'Cashback at thousands of European stores. If you shop online, this money is already yours.',
      },
    },
  ],
  languages: [
    {
      slug: 'preply',
      name: 'Preply',
      domain: 'preply.com',
      url: 'https://preply.com/es/?pref=MjY4MTA2MDE=&id=1780256312.425638&ep=w2',
      reason: {
        es: 'Da clases de tu idioma nativo a estudiantes de todo el mundo. Horario flexible y pagos semanales garantizados.',
        en: 'Teach your native language to students worldwide. Flexible schedule and guaranteed weekly payments.',
      },
    },
    {
      slug: 'italki',
      name: 'iTalki',
      domain: 'italki.com',
      url: 'https://www.italki.com/es/i/ref/A6bBbE0',
      reason: {
        es: 'Millones de alumnos activos en más de 150 idiomas. Tú fijas tu precio y tu disponibilidad.',
        en: 'Millions of active students across 150+ languages. You set your own price and availability.',
      },
    },
  ],
  tech: [
    {
      slug: 'mercor',
      name: 'Mercor',
      domain: 'mercor.com',
      url: 'https://t.mercor.com/xylZU',
      reason: {
        es: 'Conecta tu perfil tecnológico con proyectos de IA bien remunerados de empresas líderes.',
        en: 'Connect your tech profile with well-paid AI projects from leading companies.',
      },
    },
    {
      slug: 'testio',
      name: 'Test IO',
      domain: 'test.io',
      url: 'https://tester.test.io/referral/fee41b01cba6386e8bd9fc437144398d',
      reason: {
        es: 'Testea apps reales y cobra por cada bug encontrado. Sin experiencia previa, solo atención al detalle.',
        en: 'Test real apps and get paid per bug found. No experience needed, just attention to detail.',
      },
    },
  ],
  freelance: [
    {
      slug: 'fiverr',
      name: 'Fiverr',
      domain: 'fiverr.com',
      url: 'https://go.fiverr.com/visit/?bta=1169491&brand=fiverrmarketplace&landingPage=https%253A%252F%252Fwww.fiverr.com%252Fsellers%252Ffreelance-jobs',
      reason: {
        es: 'Vende cualquier habilidad digital desde cero. La mayor plataforma freelance del mundo con demanda constante.',
        en: "Sell any digital skill from scratch. The world's largest freelance platform with constant demand.",
      },
    },
  ],
  photo: [
    {
      slug: 'shutterstock',
      name: 'Shutterstock',
      domain: 'shutterstock.com',
      url: 'https://submit.shutterstock.com',
      reason: {
        es: 'Vende tus fotos una vez y cobra regalías indefinidamente. La mayor agencia de imágenes del mundo.',
        en: "Sell your photos once and earn royalties indefinitely. The world's largest image agency.",
      },
    },
    {
      slug: 'adobe-stock',
      name: 'Adobe Stock',
      domain: 'stock.adobe.com',
      iconDomain: 'adobe.com',
      url: 'https://contributor.stock.adobe.com',
      reason: {
        es: 'Integrado con Adobe Creative Cloud. Si ya usas Photoshop o Lightroom, subir fotos te lleva minutos.',
        en: 'Integrated with Adobe Creative Cloud. If you already use Photoshop or Lightroom, uploading takes minutes.',
      },
    },
  ],
  fintech: [
    {
      slug: 'coinbase',
      name: 'Coinbase',
      domain: 'coinbase.com',
      url: 'https://coinbase.com/join/4RWXGZG?src=referral-link',
      reason: {
        es: 'La entrada más sencilla al mundo crypto. Interfaz clara, regulada y recomendada para empezar.',
        en: 'The simplest entry into crypto. Clean, regulated, and recommended for those just starting out.',
      },
    },
    {
      slug: 'binance',
      name: 'Binance',
      domain: 'binance.com',
      url: 'https://www.binance.com/activity/referral-entry/CPA?ref=CPA_005YE8MZNQ',
      reason: {
        es: 'El exchange más grande del mundo con staking. Más opciones para quienes ya tienen experiencia.',
        en: "The world's largest exchange with staking. More options for those who already have experience.",
      },
    },
  ],
  research: [
    {
      slug: 'respondent',
      name: 'Respondent',
      domain: 'respondent.io',
      url: 'https://app.respondent.io/r/manuelgonzalezgamito-09234ed27465',
      reason: {
        es: 'Estudios de investigación bien pagados. Empresas y universidades pagan hasta 200€ por sesión.',
        en: 'Well-paid research studies. Companies and universities pay up to €200 per session.',
      },
    },
  ],
};

export function getRecommendations(answers: Record<string, string[]>): RecommendedApp[] {
  const scores: ScoreMap = {
    passive: 0, surveys: 0, gaming: 0, microtasks: 0, cashback: 0,
    languages: 0, tech: 0, freelance: 0, photo: 0, fintech: 0, research: 0,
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

  const sortedCats = (Object.keys(scores) as QuizCategory[]).sort((a, b) => scores[b] - scores[a]);

  const seen = new Set<string>();
  const results: RecommendedApp[] = [];

  // Reserve 1 slot for Attapoll, fill 3 more from top scoring categories
  const attapoll = appPool.surveys[0];
  seen.add(attapoll.slug);

  for (const cat of sortedCats) {
    if (results.length >= 3) break;
    if (scores[cat] === 0) continue;
    if (cat === 'surveys') continue; // Attapoll already covers this category
    for (const app of appPool[cat]) {
      if (!seen.has(app.slug)) {
        seen.add(app.slug);
        results.push(app);
        break;
      }
    }
  }

  // Attapoll always first
  return [attapoll, ...results].slice(0, 4);
}
