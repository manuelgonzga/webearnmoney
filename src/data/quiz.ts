import { categories, type App } from './methods';

/* ───────────────────────────────────────────────────────────────────────────
 * Test rápido: perfil del usuario → top 3 apps para descargar hoy.
 *
 * Nada de resultados fijos. El flujo es:
 *   1. Las respuestas se convierten en un perfil (dispositivos, tiempo, estilo,
 *      objetivo, urgencia, habilidades, inglés, gustos y comodidades).
 *   2. El catálogo candidato sale de `categories` (methods.ts): la app
 *      recomendada —la primera— de cada categoría. Si la recomendada de una
 *      categoría cambia en la web, el test la sigue sola.
 *   3. Cada candidata tiene un perfil de rasgos (APP_TRAITS) y se puntúa
 *      contra el perfil del usuario. Las razones que se enseñan se generan
 *      de los factores que de verdad han sumado o restado puntos.
 * ─────────────────────────────────────────────────────────────────────────── */

export const QUIZ_ANSWERS_KEY = 'quiz_answers_v2';

type Bilingual = { es: string; en: string };

/* ── Preguntas ───────────────────────────────────────────────────────────── */

export type QuizOption = { id: string; label: Bilingual };

export type QuizQuestion = {
  id: string;
  type: 'single' | 'multi';
  question: Bilingual;
  hint?: Bilingual;
  /** Máximo de opciones elegibles en una pregunta multi. */
  maxSelect?: number;
  options: QuizOption[];
};

export const quizQuestions: QuizQuestion[] = [
  {
    id: 'phone',
    type: 'single',
    question: { es: '¿Qué móvil usas?', en: 'What phone do you use?' },
    options: [
      { id: 'iphone', label: { es: 'iPhone', en: 'iPhone' } },
      { id: 'android', label: { es: 'Android', en: 'Android' } },
      { id: 'none', label: { es: 'Prefiero no usar el móvil para esto', en: 'I would rather not use my phone for this' } },
    ],
  },
  {
    id: 'computer',
    type: 'single',
    question: { es: '¿Y ordenador?', en: 'And a computer?' },
    options: [
      { id: 'always_on', label: { es: 'Sí, y suele estar encendido muchas horas', en: 'Yes, and it is usually on for many hours' } },
      { id: 'sometimes', label: { es: 'Sí, pero lo uso solo a ratos', en: 'Yes, but I only use it now and then' } },
      { id: 'none', label: { es: 'No tengo o no quiero usarlo', en: 'I do not have one or do not want to use it' } },
    ],
  },
  {
    id: 'style',
    type: 'single',
    question: { es: '¿Cómo prefieres ganar dinero extra?', en: 'How do you prefer to earn extra money?' },
    options: [
      { id: 'passive', label: { es: 'Que funcione solo, sin que yo haga nada', en: 'Running on its own with nothing from me' } },
      { id: 'light', label: { es: 'Unos minutos sueltos cuando me apetezca', en: 'A few spare minutes whenever I feel like it' } },
      { id: 'active', label: { es: 'Trabajarlo de verdad si compensa', en: 'Really working at it if it pays off' } },
    ],
  },
  {
    id: 'time',
    type: 'single',
    question: { es: '¿Cuánto tiempo al día podrías dedicarle?', en: 'How much time a day could you give it?' },
    options: [
      { id: 'tiny', label: { es: 'Casi nada, menos de 10 minutos', en: 'Almost none, under 10 minutes' } },
      { id: 'short', label: { es: 'Unos 30 minutos', en: 'About 30 minutes' } },
      { id: 'medium', label: { es: 'Una hora más o menos', en: 'Around an hour' } },
      { id: 'long', label: { es: 'Dos horas o más', en: 'Two hours or more' } },
    ],
  },
  {
    id: 'goal',
    type: 'single',
    question: { es: '¿Qué esperas ganar al mes de forma realista?', en: 'What do you realistically expect to earn per month?' },
    options: [
      { id: 'symbolic', label: { es: 'Algo simbólico: un café, una suscripción', en: 'Something symbolic: a coffee, a subscription' } },
      { id: 'supplement', label: { es: 'Un complemento real, de 50 € a 200 €', en: 'A real supplement, €50 to €200' } },
      { id: 'serious', label: { es: 'Ingresos serios, más de 200 €', en: 'Serious income, over €200' } },
    ],
  },
  {
    id: 'urgency',
    type: 'single',
    question: { es: '¿Cuándo te gustaría ver tu primer cobro?', en: 'When would you like to see your first payout?' },
    options: [
      { id: 'asap', label: { es: 'Cuanto antes, esta semana si puede ser', en: 'As soon as possible, this week if I can' } },
      { id: 'weeks', label: { es: 'En unas semanas me parece bien', en: 'A few weeks is fine' } },
      { id: 'later', label: { es: 'Me da igual, pienso a largo plazo', en: 'I do not mind, I am thinking long term' } },
    ],
  },
  {
    id: 'skills',
    type: 'single',
    question: { es: '¿Tienes algún oficio o habilidad que vender?', en: 'Do you have a trade or skill you could sell?' },
    options: [
      { id: 'pro', label: { es: 'Sí: diseño, programación, redacción, idiomas, marketing…', en: 'Yes: design, coding, writing, languages, marketing…' } },
      { id: 'basic', label: { es: 'Solo manejo básico del ordenador y el móvil', en: 'Just basic computer and phone skills' } },
      { id: 'none', label: { es: 'Nada especial, prefiero algo sin requisitos', en: 'Nothing special, I prefer no requirements' } },
    ],
  },
  {
    id: 'english',
    type: 'single',
    question: { es: '¿Qué tal tu inglés?', en: 'How is your English?' },
    hint: { es: 'Muchas plataformas pagan más pero trabajan en inglés', en: 'Many platforms pay more but work in English' },
    options: [
      { id: 'fluent', label: { es: 'Bueno, puedo trabajar en inglés', en: 'Good, I can work in English' } },
      { id: 'basic', label: { es: 'Me defiendo con instrucciones sencillas', en: 'I can follow simple instructions' } },
      { id: 'none', label: { es: 'Prefiero todo en mi idioma', en: 'I prefer everything in my own language' } },
    ],
  },
  {
    id: 'comfort',
    type: 'multi',
    question: { es: '¿Qué de esto te parecería bien?', en: 'Which of these would you be fine with?' },
    hint: { es: 'Elige todas las que apliquen', en: 'Select all that apply' },
    options: [
      { id: 'bandwidth', label: { es: 'Compartir mi conexión a internet sobrante', en: 'Sharing my spare internet connection' } },
      { id: 'film', label: { es: 'Grabarme con el móvil haciendo tareas del día a día', en: 'Filming myself on my phone doing everyday tasks' } },
      { id: 'talk', label: { es: 'Hablar por videollamada con desconocidos', en: 'Talking on video calls with strangers' } },
      { id: 'shop', label: { es: 'Comprar por internet lo que ya iba a comprar', en: 'Buying online what I was going to buy anyway' } },
      { id: 'gaming', label: { es: 'Jugar a videojuegos o juegos del móvil', en: 'Playing video games or mobile games' } },
      { id: 'crypto', label: { es: 'Meterme en criptomonedas', en: 'Getting into crypto' } },
      { id: 'none', label: { es: 'Ninguna de estas', en: 'None of these' } },
    ],
  },
];

/* ── Perfil del usuario ──────────────────────────────────────────────────── */

type Device = 'iphone' | 'android' | 'computer';
type Comfort = 'bandwidth' | 'film' | 'talk' | 'shop' | 'gaming' | 'crypto';

export type UserProfile = {
  devices: Set<Device>;
  /** 0 = automático · 1 = ratos sueltos · 2 = trabajo activo */
  style: 0 | 1 | 2;
  /** Minutos diarios disponibles */
  minutes: number;
  /** 0 = simbólico · 1 = complemento · 2 = serio */
  ambition: 0 | 1 | 2;
  /** 0 = largo plazo · 1 = semanas · 2 = cuanto antes */
  urgency: 0 | 1 | 2;
  /** 0 = sin habilidad · 1 = básicas · 2 = oficio */
  skill: 0 | 1 | 2;
  /** 0 = nada · 1 = básico · 2 = fluido */
  english: 0 | 1 | 2;
  comforts: Set<Comfort>;
  /** El usuario no quiere móvil ni ordenador: no hay nada que recomendar. */
  noDevice: boolean;
};

export function buildProfile(answers: Record<string, string[]>): UserProfile {
  const one = (id: string) => answers[id]?.[0];

  const devices = new Set<Device>();
  if (one('phone') === 'iphone') devices.add('iphone');
  if (one('phone') === 'android') devices.add('android');
  if (one('computer') && one('computer') !== 'none') devices.add('computer');

  const style = ({ passive: 0, light: 1, active: 2 } as const)[one('style') as 'passive'] ?? 1;
  const minutes = ({ tiny: 8, short: 30, medium: 60, long: 120 } as const)[one('time') as 'tiny'] ?? 30;
  const ambition = ({ symbolic: 0, supplement: 1, serious: 2 } as const)[one('goal') as 'symbolic'] ?? 1;
  const urgency = ({ later: 0, weeks: 1, asap: 2 } as const)[one('urgency') as 'later'] ?? 1;
  const skill = ({ none: 0, basic: 1, pro: 2 } as const)[one('skills') as 'none'] ?? 0;
  const english = ({ none: 0, basic: 1, fluent: 2 } as const)[one('english') as 'none'] ?? 0;

  const comforts = new Set<Comfort>(
    (answers.comfort ?? []).filter((c): c is Comfort => c !== 'none'),
  );

  return { devices, style, minutes, ambition, urgency, skill, english, comforts, noDevice: devices.size === 0 };
}

/** Un conjunto de respuestas guardado solo vale si cubre todas las preguntas actuales. */
export function isCompleteAnswers(answers: unknown): answers is Record<string, string[]> {
  if (!answers || typeof answers !== 'object') return false;
  const a = answers as Record<string, unknown>;
  return quizQuestions.every((q) => {
    const v = a[q.id];
    return Array.isArray(v) && v.length > 0 && v.every((x) => q.options.some((o) => o.id === x));
  });
}

/* ── Rasgos de cada app candidata ────────────────────────────────────────── */

type Traits = {
  /** Dispositivos donde funciona. */
  devices: Device[];
  /** 0 = automático · 1 = ratos sueltos · 2 = trabajo activo */
  mode: 0 | 1 | 2;
  /** Minutos diarios que pide para rendir. */
  minutes: number;
  /** Techo de ingresos: 0 simbólico · 1 complemento · 2 serio */
  ceiling: 0 | 1 | 2;
  /** Rapidez hasta el primer cobro: 0 lento · 1 normal · 2 rápido */
  speed: 0 | 1 | 2;
  /** Habilidad necesaria: 0 ninguna · 1 básica · 2 oficio */
  skill: 0 | 1 | 2;
  /** Inglés necesario: 0 ninguno · 1 básico · 2 fluido */
  english: 0 | 1 | 2;
  /** Cosas con las que el usuario debe sentirse cómodo para sacarle partido. */
  requires: Comfort[];
  pitch: Bilingual;
  /** Aviso honesto que se muestra en la tarjeta si aplica. */
  caveat?: Bilingual;
};

// Rasgos por id de categoría; la app concreta (la recomendada) sale de methods.ts.
const CATEGORY_TRAITS: Record<string, Traits> = {
  surveys: {
    devices: ['iphone', 'android', 'computer'], mode: 1, minutes: 15, ceiling: 1, speed: 2, skill: 0, english: 0, requires: [],
    pitch: {
      es: 'Encuestas cortas con pago directo y retiro mínimo muy bajo.',
      en: 'Short surveys with direct payment and a very low payout minimum.',
    },
  },
  aiTraining: {
    devices: ['computer'], mode: 2, minutes: 90, ceiling: 2, speed: 0, skill: 2, english: 2, requires: [],
    pitch: {
      es: 'Entrena y evalúa modelos de IA y cobra por hora trabajada.',
      en: 'Train and evaluate AI models and get paid by the hour.',
    },
    caveat: {
      es: 'Trabaja en inglés y empieza con una entrevista de selección.',
      en: 'Works in English and starts with a screening interview.',
    },
  },
  remoteJobs: {
    devices: ['computer'], mode: 2, minutes: 90, ceiling: 2, speed: 0, skill: 2, english: 2, requires: [],
    pitch: {
      es: 'Trabaja en remoto por horas para empresas de todo el mundo y cobra cada semana.',
      en: 'Work remotely by the hour for companies around the world and get paid every week.',
    },
    caveat: {
      es: 'Pide un perfil profesional e inglés fluido, y la disponibilidad depende de tu país.',
      en: 'It calls for a professional profile and fluent English, and availability depends on your country.',
    },
  },
  mysteryShopping: {
    devices: ['iphone', 'android'], mode: 1, minutes: 20, ceiling: 1, speed: 1, skill: 0, english: 0, requires: [],
    pitch: {
      es: 'Haz misiones sencillas en tiendas de tu zona y cobra por cada una.',
      en: 'Complete simple missions at stores near you and get paid for each one.',
    },
    caveat: {
      es: 'La cantidad de misiones depende mucho de tu ciudad y de las tiendas cercanas.',
      en: 'How many missions you get depends a lot on your city and nearby stores.',
    },
  },
  bandwidth: {
    devices: ['iphone', 'android', 'computer'], mode: 0, minutes: 0, ceiling: 0, speed: 0, skill: 0, english: 0, requires: ['bandwidth'],
    pitch: {
      es: 'Comparte tu conexión sobrante y cobra cada mes sin hacer nada.',
      en: 'Share your spare connection and get paid every month with nothing to do.',
    },
    caveat: {
      es: 'Los ingresos son pequeños y tardas en llegar al mínimo de retiro.',
      en: 'Earnings are small and it takes a while to reach the payout minimum.',
    },
  },
  cashback: {
    devices: ['iphone', 'android', 'computer'], mode: 0, minutes: 2, ceiling: 1, speed: 0, skill: 0, english: 0, requires: ['shop'],
    pitch: {
      es: 'Recupera dinero de las compras online que ya ibas a hacer.',
      en: 'Get money back on the online purchases you were going to make anyway.',
    },
    caveat: {
      es: 'Solo rinde si compras por internet con cierta frecuencia.',
      en: 'It only pays off if you shop online fairly often.',
    },
  },
  gaming: {
    devices: ['computer'], mode: 1, minutes: 30, ceiling: 1, speed: 2, skill: 0, english: 1, requires: ['gaming'],
    pitch: {
      es: 'Completa misiones dentro de juegos y retira rápido a PayPal o cripto.',
      en: 'Complete missions inside games and withdraw fast to PayPal or crypto.',
    },
  },
  research: {
    devices: ['iphone', 'android', 'computer'], mode: 2, minutes: 45, ceiling: 2, speed: 1, skill: 1, english: 2, requires: ['talk'],
    pitch: {
      es: 'Estudios y entrevistas de empresas reales con el mejor pago por hora del sector.',
      en: 'Studies and interviews from real companies with the best hourly pay in the sector.',
    },
    caveat: {
      es: 'Las entrevistas suelen ser en inglés y no hay estudios todos los días.',
      en: 'Interviews are usually in English and there are not studies every day.',
    },
  },
  fintech: {
    devices: ['iphone', 'android'], mode: 0, minutes: 2, ceiling: 0, speed: 0, skill: 0, english: 0, requires: ['crypto'],
    pitch: {
      es: 'Acumula satoshis de Bitcoin con un toque al día desde el móvil.',
      en: 'Stack Bitcoin satoshis with one tap a day from your phone.',
    },
    caveat: {
      es: 'Es un extra simbólico; no esperes ingresos relevantes.',
      en: 'It is a symbolic extra; do not expect meaningful income.',
    },
  },
  microtasks: {
    devices: ['iphone'], mode: 1, minutes: 30, ceiling: 1, speed: 2, skill: 0, english: 1, requires: ['film'],
    pitch: {
      es: 'Graba clips cortos con tu iPhone para entrenar IA, con el pago visible antes de empezar.',
      en: 'Record short clips with your iPhone to train AI, with the pay shown before you start.',
    },
    caveat: {
      es: 'Solo disponible para iPhone y necesitas un soporte de cabeza.',
      en: 'iPhone only for now and you need a head mount.',
    },
  },
  freelance: {
    devices: ['iphone', 'android', 'computer'], mode: 2, minutes: 90, ceiling: 2, speed: 0, skill: 2, english: 1, requires: [],
    pitch: {
      es: 'Vende tu habilidad a clientes de todo el mundo desde cero.',
      en: 'Sell your skill to clients all over the world from scratch.',
    },
    caveat: {
      es: 'Los primeros encargos cuestan: toca construir perfil y reseñas.',
      en: 'The first gigs take effort: you need to build a profile and reviews.',
    },
  },
  languages: {
    devices: ['iphone', 'android', 'computer'], mode: 2, minutes: 60, ceiling: 2, speed: 1, skill: 2, english: 0, requires: ['talk'],
    pitch: {
      es: 'Da clases online con tu propia tarifa y horario; la plataforma te trae alumnos.',
      en: 'Teach online with your own rate and schedule; the platform brings you students.',
    },
  },
  webTesting: {
    devices: ['computer'], mode: 1, minutes: 15, ceiling: 1, speed: 2, skill: 0, english: 0, requires: [],
    pitch: {
      es: 'Cobra por hacer búsquedas en Google y clicar resultados, sin habilidades técnicas.',
      en: 'Get paid to search on Google and click results, no technical skills needed.',
    },
  },
  investing: {
    devices: ['iphone', 'android', 'computer'], mode: 1, minutes: 15, ceiling: 0, speed: 1, skill: 0, english: 0, requires: ['crypto'],
    pitch: {
      es: 'Compra tu primera cripto de forma sencilla y llévate un bonus de bienvenida.',
      en: 'Buy your first crypto the easy way and get a welcome bonus.',
    },
    caveat: {
      es: 'Es inversión, no un ingreso: puedes perder dinero.',
      en: 'This is investing, not income: you can lose money.',
    },
  },
};

/* ── Puntuación ──────────────────────────────────────────────────────────── */

type Factor = {
  key: string;
  points: number;
  /** Frase para el usuario si el factor suma y merece enseñarse. */
  reason?: Bilingual;
};

function scoreApp(profile: UserProfile, t: Traits): { total: number; factors: Factor[] } | null {
  // Dispositivo: sin dispositivo compatible no hay recomendación posible.
  const usable = t.devices.filter((d) => profile.devices.has(d));
  if (usable.length === 0) return null;

  const factors: Factor[] = [];
  const add = (key: string, points: number, reason?: Bilingual) => factors.push({ key, points, reason });

  // Estilo: lo que pide la app contra lo que el usuario quiere hacer.
  const styleGap = Math.abs(profile.style - t.mode);
  if (styleGap === 0) {
    add('style', 5, {
      es: profile.style === 0 ? 'Funciona sola, justo como querías' : profile.style === 1 ? 'Se hace en ratos sueltos, como prefieres' : 'Es trabajo de verdad, y estás dispuesto a ello',
      en: profile.style === 0 ? 'It runs on its own, just like you wanted' : profile.style === 1 ? 'It fits spare moments, as you prefer' : 'It is real work, and you are up for it',
    });
  } else {
    add('style', -2.5 * styleGap);
  }

  // Tiempo: penaliza si pide más del que tiene; premia encajar con holgura.
  if (t.minutes > profile.minutes) {
    add('time', -Math.min(6, ((t.minutes - profile.minutes) / 30) * 2.5));
  } else if (t.minutes > 0) {
    add('time', 1.5, {
      es: 'Te cabe en el tiempo que tienes al día',
      en: 'It fits in the time you have each day',
    });
  }

  // Objetivo económico contra el techo de la app.
  const ambitionGap = profile.ambition - t.ceiling;
  if (ambitionGap === 0) {
    add('ceiling', 3, {
      es: profile.ambition === 2 ? 'Tiene techo para los ingresos serios que buscas' : profile.ambition === 1 ? 'Apunta al complemento real que quieres' : 'Va bien para un extra sin grandes pretensiones',
      en: profile.ambition === 2 ? 'It has the ceiling for the serious income you want' : profile.ambition === 1 ? 'It aims at the real supplement you want' : 'It suits a modest extra with no big expectations',
    });
  } else if (ambitionGap > 0) {
    // El usuario quiere más de lo que la app puede dar.
    add('ceiling', -2.5 * ambitionGap);
  } else {
    // La app da más de lo que el usuario pide: casi no penaliza.
    add('ceiling', -0.5 * Math.abs(ambitionGap));
  }

  // Urgencia: solo cuenta si el usuario tiene prisa; si no, no se premia ni se castiga.
  if (profile.urgency === 2) {
    if (t.speed === 2) {
      add('speed', 3, { es: 'Es de las que antes llegan al primer cobro', en: 'It is one of the quickest to a first payout' });
    } else if (t.speed === 0) {
      add('speed', -3);
    }
  } else if (profile.urgency === 0 && t.speed === 0) {
    add('speed', 1);
  }

  // Habilidad.
  if (t.skill > profile.skill) {
    add('skill', -4 * (t.skill - profile.skill));
  } else if (t.skill === 2 && profile.skill === 2) {
    add('skill', 4, { es: 'Aprovecha la habilidad que ya tienes', en: 'It puts the skill you already have to work' });
  }

  // Inglés.
  if (t.english > profile.english) {
    add('english', -3.5 * (t.english - profile.english));
  } else if (t.english === 2 && profile.english === 2) {
    add('english', 1.5, { es: 'Tu inglés te abre sus mejores tareas', en: 'Your English opens up its best work' });
  }

  // Comodidades requeridas: cada una cubierta suma; cada una que falta resta fuerte.
  for (const need of t.requires) {
    if (profile.comforts.has(need)) {
      add(`like:${need}`, 5, COMFORT_REASON[need]);
    } else {
      add(`miss:${need}`, -9);
    }
  }

  // Dispositivo: el móvil primero si solo funciona en uno que el usuario tiene.
  if (usable.length === 1 && t.devices.length === 1 && usable[0] === 'iphone') {
    add('device', 1, { es: 'Funciona con tu iPhone', en: 'It works with your iPhone' });
  }

  return { total: factors.reduce((n, f) => n + f.points, 0), factors };
}

const COMFORT_REASON: Record<Comfort, Bilingual> = {
  bandwidth: { es: 'Dijiste que no te importa compartir tu conexión', en: 'You said you are fine sharing your connection' },
  film: { es: 'Dijiste que te parece bien grabarte haciendo tareas', en: 'You said you are fine filming yourself doing tasks' },
  talk: { es: 'Dijiste que te parece bien hablar por videollamada', en: 'You said you are fine talking on video calls' },
  shop: { es: 'Compras por internet, así que cobras por lo que ya haces', en: 'You shop online, so you get paid for what you already do' },
  gaming: { es: 'Te gustan los juegos, así que cobras por jugar', en: 'You like games, so you get paid to play' },
  crypto: { es: 'Dijiste que te interesan las criptomonedas', en: 'You said you are interested in crypto' },
};

/* ── Resultado ───────────────────────────────────────────────────────────── */

export type RecommendedApp = {
  slug: string;
  name: string;
  domain: string;
  iconDomain?: string;
  iconUrl?: string;
  url: string;
  /** Qué es la app, en una línea. */
  pitch: Bilingual;
  /** Por qué le encaja a ESTA persona, generado de sus respuestas. */
  why: Bilingual[];
  /** Aviso honesto (solo iPhone, inglés…), si hay uno que le afecte. */
  caveat?: Bilingual;
};

const MAX_RESULTS = 3;
const MAX_REASONS = 3;

/** Una app candidata por categoría: la recomendada, es decir, la primera. */
function candidates(): { app: App; categoryId: string }[] {
  return categories.flatMap((c) => (c.apps[0] && CATEGORY_TRAITS[c.id] ? [{ app: c.apps[0], categoryId: c.id }] : []));
}

export function getRecommendations(answers: Record<string, string[]>): RecommendedApp[] {
  const profile = buildProfile(answers);
  if (profile.noDevice) return [];

  const scored = candidates()
    .map(({ app, categoryId }) => {
      const traits = CATEGORY_TRAITS[categoryId];
      const result = scoreApp(profile, traits);
      return result ? { app, traits, ...result } : null;
    })
    .filter((x): x is NonNullable<typeof x> => x !== null)
    // Mayor puntuación primero; en empate, la de mejor valoración de la web.
    .sort((a, b) => b.total - a.total || b.app.stars - a.app.stars);

  return scored.slice(0, MAX_RESULTS).map(({ app, traits, factors }) => {
    const why = factors
      .filter((f) => f.points > 0 && f.reason)
      .sort((a, b) => b.points - a.points)
      .slice(0, MAX_REASONS)
      .map((f) => f.reason as Bilingual);

    // El aviso solo se enseña si le afecta a este usuario.
    const hits = traits.caveat && affectsUser(profile, traits);

    return {
      slug: app.slug,
      name: app.name,
      domain: app.domain,
      iconDomain: app.iconDomain,
      iconUrl: app.iconUrl,
      url: app.url,
      pitch: traits.pitch,
      why,
      caveat: hits ? traits.caveat : undefined,
    };
  });
}

function affectsUser(profile: UserProfile, t: Traits): boolean {
  return (
    t.devices.length === 1 ||
    t.english > profile.english ||
    t.skill > profile.skill ||
    t.ceiling < profile.ambition
  );
}

