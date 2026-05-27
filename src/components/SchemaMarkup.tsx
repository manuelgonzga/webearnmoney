import { categories } from '@/data/methods';

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://extraearnings.co';

const faqsEs = [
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
];

const faqsEn = [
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
