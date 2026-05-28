import { categories } from '@/data/methods';

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://extraearnings.co';

export const faqsEs = [
  {
    question: '¿Son gratis estas plataformas?',
    answer: 'Sí, todas las plataformas listadas son completamente gratuitas. No necesitas pagar nada para registrarte ni para empezar a ganar dinero. Cualquier plataforma que te pida dinero por adelantado para desbloquear ingresos no es de fiar.',
  },
  {
    question: '¿Cuánto dinero puedo ganar al mes?',
    answer: 'Depende de cuántas uses y de tu perfil. Con WiFi pasivo y encuestas en el móvil lo habitual está entre $30 y $80 al mes. Añadiendo estudios de investigación como Prolific puedes superar los $150. Con IA y trabajo remoto como Outlier o Mercor el techo sube considerablemente si tienes el perfil adecuado.',
  },
  {
    question: '¿Cómo se cobra el dinero ganado?',
    answer: 'La mayoría de plataformas pagan por PayPal, que es el método más habitual. Algunas también ofrecen gift cards de Amazon o Netflix, criptomonedas, Revolut o transferencia bancaria según la plataforma. Lee la guía de cada una para ver qué opciones tiene.',
  },
  {
    question: '¿Es seguro registrarse en estas plataformas?',
    answer: 'Sí. Todas las plataformas listadas son empresas consolidadas con millones de usuarios activos y pagos verificados por la comunidad. Ninguna pide datos bancarios para registrarse. Solo necesitas un correo electrónico y, en algunos casos, verificación por PayPal para cobrar.',
  },
  {
    question: '¿Cuánto tiempo al día hay que dedicar?',
    answer: 'El WiFi pasivo no necesita nada: se instala y trabaja solo. Para encuestas, con 15-30 minutos al día en ratos muertos es suficiente. Los estudios de investigación aparecen de vez en cuando y duran entre 15 y 60 minutos, pero pagan mejor. Las apps de gaming dependen del tiempo que ya pases jugando.',
  },
  {
    question: '¿Se puede hacer desde el móvil?',
    answer: 'Gran parte sí. Attapoll, Swagbucks, Freecash, Gemsloot y Pawns.app tienen apps móviles completas para iOS y Android. Honeygain también tiene app para Android. Prolific y Respondent funcionan bien desde el navegador del móvil. Para Outlier y Mercor se recomienda el ordenador.',
  },
  {
    question: '¿Necesito experiencia previa para empezar?',
    answer: 'No para encuestas, gaming ni WiFi pasivo: cualquiera puede empezar desde cero. Para los estudios de investigación solo necesitas tiempo y atención. Para IA y trabajo remoto como Outlier o Mercor sí se valoran habilidades técnicas como programación, matemáticas o escritura avanzada.',
  },
  {
    question: '¿Desde qué países se puede acceder?',
    answer: 'La mayoría son plataformas globales disponibles en casi todo el mundo. Attapoll, Swagbucks, Freecash y Gemsloot tienen la mayor cobertura internacional. Prolific y Respondent funcionan especialmente bien en Europa y Norteamérica. El reparto de ancho de banda de Honeygain y Pawns.app también varía por zona.',
  },
  {
    question: '¿Cuánto tarda en llegar el primer pago?',
    answer: 'Depende de la plataforma y del mínimo de retiro. En Attapoll y Freecash puedes retirar desde importes bajos en pocos días. En Prolific los pagos se procesan en 1-2 días hábiles. Honeygain requiere acumular $20, lo que puede llevar semanas con un dispositivo. Pawns.app permite retirar desde $5.',
  },
  {
    question: '¿Puedo usar varias plataformas a la vez?',
    answer: 'Sí, es lo más recomendable. Combinar 2 o 3 plataformas complementarias maximiza los ingresos y reduce los tiempos de espera. Las apps de WiFi pasivo como Honeygain y Pawns.app incluso se pueden tener activas simultáneamente en el mismo dispositivo sin que interfieran entre sí.',
  },
  {
    question: '¿Con qué combinación empezaría alguien completamente nuevo?',
    answer: 'Semana 1: instala Honeygain y Pawns.app en el ordenador y Attapoll en el móvil. Nada más. Deja que funcionen solos y observa cómo se acumulan los primeros ingresos. A partir de la semana 3, añade Prolific si quieres algo con mejor paga por hora. Esa combinación cubre tres categorías con esfuerzo mínimo.',
  },
  {
    question: '¿Cuál es la diferencia entre encuestas y estudios de investigación?',
    answer: 'Las encuestas son más cortas (5-15 min) y pagan menos, pero son muy abundantes. Los estudios de investigación de plataformas como Prolific o Respondent duran más (15-60 min) y pagan considerablemente mejor, desde $8 hasta $200 por sesión. Son más exigentes pero mucho más rentables por hora.',
  },
  {
    question: '¿Qué es el reparto de ancho de banda y afecta a mi conexión?',
    answer: 'Apps como Honeygain y Pawns.app usan una pequeña parte del ancho de banda que no estás utilizando para servicios de distribución de contenido y análisis de mercado. En la práctica, la mayoría de usuarios no nota ningún impacto en la velocidad de su conexión habitual.',
  },
  {
    question: '¿Es normal que me descarten de muchas encuestas?',
    answer: 'Completamente normal. Las encuestas buscan perfiles muy concretos y la mayoría descarta participantes en las primeras preguntas. No es un fallo tuyo sino el funcionamiento habitual del sistema. Con el tiempo, a medida que la plataforma conoce tu perfil mejor, las descalificaciones disminuyen.',
  },
  {
    question: '¿Qué es el entrenamiento de IA y cómo funciona?',
    answer: 'Consiste en evaluar, corregir o generar contenido para entrenar modelos de inteligencia artificial. Las empresas tecnológicas necesitan humanos para validar respuestas, escribir ejemplos o puntuar resultados de sus sistemas de IA. Plataformas como Outlier pagan entre $15 y $40 por hora según el perfil.',
  },
  {
    question: '¿Qué plataforma paga más por hora?',
    answer: 'Respondent y Outlier son las que mejor pagan: Respondent puede llegar a $200 por una sesión de 60 minutos, y Outlier paga entre $15 y $40 por hora según las habilidades requeridas. Las encuestas convencionales suelen rendir entre $3 y $8 por hora efectiva.',
  },
  {
    question: '¿Cuánto tiempo debo darle a una app antes de descartarla?',
    answer: 'Al menos dos semanas de uso real. Muchas apps tardan unos días en calibrar tu perfil y mostrarte las mejores oportunidades. Si tras dos semanas constantes no ves resultados razonables, es señal de que no encaja contigo o con tu zona geográfica.',
  },
  {
    question: '¿Puedo hacer esto trabajando o estudiando a tiempo completo?',
    answer: 'Sí, es perfectamente compatible. El WiFi pasivo no requiere nada. Las encuestas se hacen en ratos muertos. Los estudios de investigación son puntuales. Solo las apps de gaming o el trabajo remoto con IA requieren más tiempo activo, pero también pueden ajustarse a los huecos del día.',
  },
  {
    question: '¿Puedo hacer esto como trabajo principal?',
    answer: 'Con encuestas y gaming es difícil alcanzar un salario completo. Sin embargo, con Outlier o Mercor, especialmente si tienes perfil técnico, sí es posible alcanzar ingresos equivalentes a un trabajo a tiempo parcial o incluso completo. Mercor conecta con empresas reales que buscan talento remoto con contratos estables.',
  },
  {
    question: '¿Hay que declarar estos ingresos a Hacienda?',
    answer: 'Si los ingresos son pequeños y esporádicos muchas personas no los declaran. Sin embargo, si superas ciertos umbrales anuales según la legislación de tu país, podrías tener la obligación de declararlos. Consulta con un asesor fiscal para tu situación concreta, especialmente si empiezas a generar cantidades significativas.',
  },
];

export const faqsEn = [
  {
    question: 'Are these platforms free to join?',
    answer: 'Yes, every platform listed here is completely free. You do not need to pay anything to sign up or to start earning. Any platform that asks for money upfront to unlock earnings is not trustworthy.',
  },
  {
    question: 'How much can I realistically earn per month?',
    answer: 'It depends on how many platforms you use and your profile. Passive WiFi plus mobile surveys typically brings in $30 to $80 per month. Adding research studies like Prolific can push that past $150. With AI training and remote work through Outlier or Mercor, the ceiling is much higher if your profile fits.',
  },
  {
    question: 'How do I get paid?',
    answer: 'Most platforms pay via PayPal, which is the most universal option. Some also offer Amazon or Netflix gift cards, cryptocurrency, Revolut, or bank transfer depending on the platform. Check the guide for each one to see what payment methods are available.',
  },
  {
    question: 'Is it safe to sign up for these platforms?',
    answer: 'Yes. All listed platforms are established companies with millions of active users and community-verified payments. None of them ask for bank details to register. You only need an email and, in some cases, PayPal verification to withdraw.',
  },
  {
    question: 'How much time do I need to dedicate each day?',
    answer: 'Passive WiFi needs nothing — install and forget. For surveys, 15 to 30 minutes a day in idle moments is enough. Research studies appear occasionally and take 15 to 60 minutes but pay better. Gaming apps depend on how much time you already spend playing.',
  },
  {
    question: 'Can I do this from my phone?',
    answer: 'Most of it yes. Attapoll, Swagbucks, Freecash, Gemsloot, and Pawns.app all have full mobile apps for iOS and Android. Honeygain also has an Android app. Prolific and Respondent work well from a mobile browser. For Outlier and Mercor a computer is recommended.',
  },
  {
    question: 'Do I need any prior experience?',
    answer: 'Not for surveys, gaming, or passive WiFi — anyone can start from scratch. Research studies just need time and attention. AI training and remote work through Outlier or Mercor do value technical skills like coding, maths, or advanced writing.',
  },
  {
    question: 'Which countries can access these platforms?',
    answer: 'Most are global platforms available in almost every country. Attapoll, Swagbucks, Freecash, and Gemsloot have the widest international coverage. Prolific and Respondent work especially well in Europe and North America. Bandwidth sharing earnings from Honeygain and Pawns.app also vary by region.',
  },
  {
    question: 'How long does the first payment take?',
    answer: 'It depends on the platform and its minimum threshold. Attapoll and Freecash let you withdraw small amounts within days. Prolific processes payments in 1 to 2 business days. Honeygain requires $20 which can take weeks with one device. Pawns.app allows withdrawals from $5.',
  },
  {
    question: 'Can I use multiple platforms at the same time?',
    answer: 'Yes, and it is highly recommended. Combining 2 or 3 complementary platforms maximises income and reduces waiting time. Passive WiFi apps like Honeygain and Pawns.app can even run simultaneously on the same device without interfering with each other.',
  },
  {
    question: 'What combination would you recommend for a complete beginner?',
    answer: 'Week 1: install Honeygain and Pawns.app on your computer and Attapoll on your phone. Nothing else. Let them run and watch the first earnings build up. From week 3, add Prolific if you want something with better hourly pay. That setup covers three different categories with minimal effort.',
  },
  {
    question: 'What is the difference between surveys and research studies?',
    answer: 'Surveys are shorter (5 to 15 minutes) and pay less, but there are plenty of them. Research studies on platforms like Prolific or Respondent take longer (15 to 60 minutes) and pay considerably more — from $8 up to $200 per session. More demanding, but far better hourly rate.',
  },
  {
    question: 'What is bandwidth sharing and does it affect my connection?',
    answer: 'Apps like Honeygain and Pawns.app use a small portion of your unused bandwidth for content delivery networks and market research services. In practice, most users notice no impact at all on their regular browsing or streaming speed.',
  },
  {
    question: 'Is it normal to get screened out of lots of surveys?',
    answer: 'Completely normal. Surveys look for very specific profiles and most screen participants out in the first few questions. It is not a reflection of anything you did wrong — it is just how the system works. Over time, as the platform learns your profile, disqualifications tend to decrease.',
  },
  {
    question: 'What is AI training and how does it work?',
    answer: 'It involves evaluating, correcting, or generating content to train artificial intelligence models. Tech companies need humans to validate responses, write examples, or rate AI outputs. Platforms like Outlier pay between $15 and $40 per hour depending on the required skills.',
  },
  {
    question: 'Which platform pays the most per hour?',
    answer: 'Respondent and Outlier offer the highest hourly rates. Respondent can pay up to $200 for a 60-minute session, and Outlier pays between $15 and $40 per hour depending on the skills required. Standard surveys typically yield between $3 and $8 per effective hour.',
  },
  {
    question: 'How long should I give an app before deciding it is not for me?',
    answer: 'At least two weeks of real use. Many apps take a few days to calibrate your profile and show you the best opportunities. If after two consistent weeks you are not seeing reasonable results, it is a clear sign the app does not fit your profile or geographic area.',
  },
  {
    question: 'Can I do this while working or studying full time?',
    answer: 'Yes, it fits easily around a busy schedule. Passive WiFi needs nothing. Surveys fill idle moments. Research studies are occasional. Only gaming apps and AI remote work require more active time, and even those can be slotted into gaps in your day without affecting your main commitments.',
  },
  {
    question: 'Can I do this as a main source of income?',
    answer: 'With surveys and gaming alone it is hard to replace a full salary. However, with Outlier or Mercor — especially if you have a technical background — it is possible to reach part-time or even full-time equivalent income. Mercor connects you with real companies looking for remote talent on stable contracts.',
  },
  {
    question: 'Do I need to declare this income for taxes?',
    answer: 'Generally, small and occasional earnings go undeclared by many people. However, if you exceed certain annual thresholds under your country\'s tax law, you may be required to report them. Consult a tax adviser for your specific situation, especially if you start generating significant amounts.',
  },
];

type Props = {
  locale: string;
};

export function SchemaMarkup({ locale }: Props) {
  const isEs = locale === 'es';
  const pageUrl = `${SITE_URL}/${locale}`;
  const allApps = categories.flatMap((c) => c.apps);
  const faqs = isEs ? faqsEs : faqsEn;

  const websiteSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: isEs ? 'Ganar desde casa' : 'Earn from home',
    url: SITE_URL,
    description: isEs
      ? 'Métodos verificados para ganar dinero desde casa sin inversión ni engaños'
      : 'Verified methods to earn money from home with no investment and no scams',
    inLanguage: isEs ? 'es' : 'en',
    potentialAction: {
      '@type': 'ReadAction',
      target: pageUrl,
    },
  };

  const itemListSchema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: isEs
      ? 'Las mejores plataformas para ganar dinero desde casa en 2026'
      : 'Best platforms to earn money from home in 2026',
    description: isEs
      ? '10 plataformas verificadas para generar ingresos extra online sin inversión'
      : '10 verified platforms to generate extra income online with no investment',
    url: pageUrl,
    numberOfItems: allApps.length,
    itemListElement: allApps.map((app, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      item: {
        '@type': 'WebApplication',
        name: app.name,
        url: `https://${app.domain}`,
        applicationCategory: 'Finance',
        operatingSystem: 'Web, iOS, Android',
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'USD',
          description: isEs ? 'Registro gratuito' : 'Free to join',
        },
      },
    })),
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
    </>
  );
}
