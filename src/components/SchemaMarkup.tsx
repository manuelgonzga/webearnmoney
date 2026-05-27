import { categories } from '@/data/methods';

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://extraearnings.co';

export const faqsEs = [
  {
    question: '¿Son gratis estas plataformas?',
    answer:
      'Sí, todas las plataformas listadas son completamente gratuitas. No necesitas pagar nada para registrarte ni para empezar a ganar dinero.',
  },
  {
    question: '¿Cuánto dinero puedo ganar al mes?',
    answer:
      'Combinando varias plataformas puedes superar los $500 al mes. Con encuestas solas lo habitual está entre $30 y $90 mensuales. Las plataformas de trabajo remoto como Outlier o Mercor tienen un potencial bastante mayor.',
  },
  {
    question: '¿Necesito experiencia previa para empezar?',
    answer:
      'No para encuestas ni gaming: cualquiera puede empezar desde cero. Para plataformas de entrenamiento de IA y trabajo remoto como Outlier o Mercor sí se valoran habilidades técnicas como programación, matemáticas o escritura avanzada.',
  },
  {
    question: '¿Cómo se cobra el dinero ganado?',
    answer:
      'La mayoría de plataformas pagan por PayPal, que es el método más habitual. Algunas también ofrecen gift cards de Amazon o Netflix, criptomonedas o transferencia bancaria según la plataforma.',
  },
  {
    question: '¿Es seguro registrarse en estas plataformas?',
    answer:
      'Sí. Todas las plataformas listadas son empresas consolidadas con millones de usuarios activos y pagos verificados por la comunidad. Ninguna pide datos bancarios para registrarse.',
  },
  {
    question: '¿Desde qué países se puede acceder?',
    answer:
      'La mayoría son plataformas globales disponibles en casi todo el mundo. Attapoll, Swagbucks, Freecash y Gemsloot tienen la mayor cobertura. Prolific y Respondent funcionan especialmente bien en Europa y Norteamérica.',
  },
  {
    question: '¿Cuánto tiempo al día hay que dedicar?',
    answer:
      'Con 20 a 30 minutos diarios ya puedes ir acumulando ingresos con encuestas o gaming. Las plataformas de IA y trabajo remoto requieren más dedicación, pero la remuneración por hora es proporcionalmente mayor.',
  },
  {
    question: '¿Se puede hacer desde el móvil?',
    answer:
      'Sí. Attapoll, Swagbucks, Freecash y Gemsloot tienen apps móviles para iOS y Android. Prolific, Respondent, Outlier y Mercor funcionan principalmente desde el navegador en ordenador o móvil.',
  },
  {
    question: '¿Hay un mínimo de edad para registrarse?',
    answer:
      'La mayoría de plataformas requieren tener al menos 18 años. Algunas como Swagbucks permiten el registro a partir de 13 años con consentimiento parental, según el país.',
  },
  {
    question: '¿Cuánto tarda en llegar el primer pago?',
    answer:
      'Depende de la plataforma. En Attapoll y Freecash puedes retirar desde importes muy bajos en pocos días. En Prolific los pagos suelen procesarse en 1-2 días hábiles. Outlier y Mercor pagan quincenalmente o mensualmente.',
  },
  {
    question: '¿Puedo usar varias plataformas a la vez?',
    answer:
      'Sí, es lo más recomendable. Combinar 2 o 3 plataformas complementarias maximiza tus ingresos y reduce los tiempos de espera entre encuestas o tareas disponibles.',
  },
  {
    question: '¿Cuál es la diferencia entre encuestas y estudios de investigación?',
    answer:
      'Las encuestas son más cortas (5-15 min) y pagan menos, pero son muy abundantes. Los estudios de investigación de plataformas como Prolific o Respondent duran más (15-60 min) y pagan considerablemente mejor, desde $8 hasta $200 por sesión.',
  },
  {
    question: '¿Qué es el entrenamiento de IA y cómo funciona?',
    answer:
      'Consiste en evaluar, corregir o generar contenido para entrenar modelos de inteligencia artificial. Las empresas tecnológicas necesitan humanos para validar respuestas, escribir ejemplos o puntuar resultados de sus sistemas de IA. Plataformas como Outlier pagan entre $15 y $40 por hora según el perfil.',
  },
  {
    question: '¿Attapoll o Swagbucks, cuál es mejor para empezar?',
    answer:
      'Attapoll es más sencilla y directa, ideal si solo quieres hacer encuestas desde el móvil. Swagbucks ofrece más variedad de tareas además de encuestas, lo que te permite ganar puntos de más formas. Registrarse en ambas desde el principio es la mejor estrategia.',
  },
  {
    question: '¿Freecash paga de verdad?',
    answer:
      'Sí. Freecash tiene una comunidad activa de usuarios que verifican pagos regularmente. Puedes retirar por PayPal, Bitcoin, Ethereum o gift cards. La clave es completar bien las misiones de juegos para maximizar las ganancias.',
  },
  {
    question: '¿Necesito una cuenta de PayPal para cobrar?',
    answer:
      'No es obligatorio, pero sí muy recomendable porque la mayoría de plataformas lo usan como método principal. Como alternativa puedes usar gift cards de Amazon en Swagbucks o criptomonedas en Freecash y Gemsloot.',
  },
  {
    question: '¿Hay que declarar estos ingresos a Hacienda?',
    answer:
      'En general, si los ingresos son pequeños y esporádicos muchas personas no los declaran. Sin embargo, si superas ciertos umbrales anuales según la legislación de tu país, podrías tener la obligación de declararlos. Consulta con un asesor fiscal para tu situación concreta.',
  },
  {
    question: '¿Se puede vender fotografía generada con IA?',
    answer:
      'Depende de la plataforma. Shutterstock y Adobe Stock han actualizado sus políticas para aceptar imágenes generadas por IA si se declaran como tal y el contenido cumple sus normas. Es un nicho en crecimiento con cada vez más oportunidades.',
  },
  {
    question: '¿Qué plataforma paga más por hora?',
    answer:
      'Respondent y Outlier son las que mejor pagan por hora: Respondent puede llegar a $200 por una sesión de 60 minutos, y Outlier paga entre $15 y $40 por hora según las habilidades requeridas. Las encuestas convencionales suelen rendir entre $3 y $8 por hora efectiva.',
  },
  {
    question: '¿Puedo hacer esto como trabajo principal?',
    answer:
      'Con encuestas y gaming es difícil alcanzar un salario completo. Sin embargo, con Outlier o Mercor, especialmente si tienes perfil técnico, sí es posible alcanzar ingresos equivalentes a un trabajo a tiempo parcial o incluso completo. Mercor conecta con empresas reales que buscan talento remoto con contratos estables.',
  },
];

export const faqsEn = [
  {
    question: 'Are these platforms free to join?',
    answer:
      'Yes, every platform listed here is completely free. You do not need to pay anything to sign up or to start earning money.',
  },
  {
    question: 'How much can I realistically earn per month?',
    answer:
      'Combining several platforms you can realistically reach over $500 a month. Surveys alone typically bring in $30 to $90 per month. AI training and remote work platforms like Outlier or Mercor have significantly higher earning potential.',
  },
  {
    question: 'Do I need any prior experience?',
    answer:
      'No experience needed for surveys or gaming platforms — anyone can start from scratch. For AI training and remote work platforms like Outlier or Mercor, technical skills like coding, math, or advanced writing are valued.',
  },
  {
    question: 'How do I get paid?',
    answer:
      'Most platforms pay through PayPal, which is the most common method. Some also offer Amazon or Netflix gift cards, cryptocurrency, or bank transfers depending on the platform.',
  },
  {
    question: 'Is it safe to sign up?',
    answer:
      'Yes. All listed platforms are established companies with millions of active users and community-verified payments. None of them ask for bank details at sign-up.',
  },
  {
    question: 'Which countries can access these platforms?',
    answer:
      'Most are global platforms available in almost every country. Attapoll, Swagbucks, Freecash, and Gemsloot have the widest coverage. Prolific and Respondent work especially well in Europe and North America.',
  },
  {
    question: 'How much time do I need to dedicate each day?',
    answer:
      'Just 20 to 30 minutes a day is enough to start building income with surveys or gaming. AI training and remote work platforms require more time, but the hourly pay is proportionally higher.',
  },
  {
    question: 'Can I do this from my phone?',
    answer:
      'Yes. Attapoll, Swagbucks, Freecash, and Gemsloot all have mobile apps for iOS and Android. Prolific, Respondent, Outlier, and Mercor work primarily through a browser on desktop or mobile.',
  },
  {
    question: 'Is there a minimum age to sign up?',
    answer:
      'Most platforms require you to be at least 18 years old. Some like Swagbucks allow sign-ups from age 13 with parental consent, depending on your country.',
  },
  {
    question: 'How long does the first payment take?',
    answer:
      'It depends on the platform. With Attapoll and Freecash you can withdraw small amounts within days. Prolific usually processes payments within 1-2 business days. Outlier and Mercor pay bi-weekly or monthly.',
  },
  {
    question: 'Can I use multiple platforms at the same time?',
    answer:
      'Yes, and it is highly recommended. Combining 2 or 3 complementary platforms maximizes your income and reduces waiting time between available tasks or surveys.',
  },
  {
    question: 'What is the difference between surveys and research studies?',
    answer:
      'Surveys are shorter (5-15 min) and pay less, but there are plenty of them. Research studies on platforms like Prolific or Respondent take longer (15-60 min) and pay considerably more — from $8 up to $200 per session.',
  },
  {
    question: 'What is AI training and how does it work?',
    answer:
      'It involves evaluating, correcting, or generating content to train artificial intelligence models. Tech companies need humans to validate responses, write examples, or rate AI outputs. Platforms like Outlier pay between $15 and $40 per hour depending on the required skills.',
  },
  {
    question: 'Attapoll or Swagbucks — which one is better to start with?',
    answer:
      'Attapoll is simpler and more straightforward, ideal if you just want to take surveys from your phone. Swagbucks offers more variety beyond surveys, letting you earn points in more ways. Signing up for both from the start is the best strategy.',
  },
  {
    question: 'Does Freecash actually pay?',
    answer:
      'Yes. Freecash has an active community of users who regularly verify payments. You can withdraw via PayPal, Bitcoin, Ethereum, or gift cards. The key is to complete game missions well to maximize your earnings.',
  },
  {
    question: 'Do I need a PayPal account to get paid?',
    answer:
      'It is not required, but highly recommended since most platforms use it as their primary payment method. As an alternative, you can use Amazon gift cards on Swagbucks or cryptocurrency on Freecash and Gemsloot.',
  },
  {
    question: 'Do I need to declare this income for taxes?',
    answer:
      'Generally, small and occasional earnings go undeclared by many people. However, if you exceed certain annual thresholds under your country\'s tax law, you may be required to report them. Consult a tax advisor for your specific situation.',
  },
  {
    question: 'Can AI-generated photography be sold on stock platforms?',
    answer:
      'It depends on the platform. Shutterstock and Adobe Stock have updated their policies to accept AI-generated images as long as they are declared as such and the content meets their guidelines. It is a growing niche with increasing opportunities.',
  },
  {
    question: 'Which platform pays the most per hour?',
    answer:
      'Respondent and Outlier offer the highest hourly rates. Respondent can pay up to $200 for a 60-minute session, and Outlier pays between $15 and $40 per hour depending on the skills required. Standard surveys typically yield between $3 and $8 per effective hour.',
  },
  {
    question: 'Can I do this as a main source of income?',
    answer:
      'With surveys and gaming alone it is hard to replace a full salary. However, with Outlier or Mercor — especially if you have a technical background — it is possible to reach part-time or even full-time equivalent income. Mercor connects you with real companies looking for remote talent on stable contracts.',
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
