import { categories } from '@/data/methods';
import { jsonLd } from '@/lib/jsonLd';

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://extraearnings.co';

export const faqsEs = [
  {
    question: '¿Son gratis estas plataformas?',
    answer: 'Sí, todas las plataformas listadas son completamente gratuitas. No necesitas pagar nada para registrarte ni para empezar a ganar dinero. Cualquier plataforma que te pida dinero por adelantado para desbloquear ingresos no es de fiar.',
  },
  {
    question: '¿Cuánto dinero puedo ganar al mes?',
    answer: 'Depende de las categorías que uses y de tu perfil. Con métodos completamente pasivos lo habitual son entre $15 y $50 al mes. Combinando encuestas, microtareas y estudios de investigación puedes superar los $150. Con freelance, clases de idiomas o trabajo en IA el techo sube considerablemente según tus habilidades.',
  },
  {
    question: '¿Cómo se cobra el dinero ganado?',
    answer: 'PayPal es el método más habitual y el que aceptan prácticamente todas las plataformas. Según la categoría también puedes cobrar por transferencia bancaria, Payoneer, criptomonedas o gift cards. Las plataformas de ahorro remunerado generan interés directamente sobre tu saldo sin necesidad de retirar.',
  },
  {
    question: '¿Es seguro registrarse en estas plataformas?',
    answer: 'Sí. Todas las plataformas listadas son empresas consolidadas con millones de usuarios y pagos verificados por la comunidad. Ninguna pide datos bancarios para registrarse. Solo necesitas un correo electrónico y, según la plataforma, verificación de identidad o cuenta de PayPal para cobrar.',
  },
  {
    question: '¿Cuánto tiempo al día hay que dedicar?',
    answer: 'Depende de la categoría. Los métodos pasivos como el ancho de banda compartido, el cashback o el ahorro remunerado no requieren ninguna acción diaria. Las encuestas y microtareas funcionan bien con 20 a 30 minutos en ratos muertos. El freelance y las clases de idiomas dependen de los compromisos que quieras asumir.',
  },
  {
    question: '¿Necesito experiencia previa para empezar?',
    answer: 'No para la mayoría de categorías. Las encuestas, el ancho de banda pasivo, el cashback, el ahorro y las microtareas no requieren ninguna experiencia. Los estudios de investigación solo piden tiempo y atención. Para freelance, clases de idiomas o entrenamiento de IA sí se necesitan habilidades concretas, pero la curva de entrada varía mucho según la plataforma.',
  },
  {
    question: '¿Se puede hacer desde el móvil?',
    answer: 'En gran parte sí. Las encuestas, el gaming y las microtareas tienen apps móviles completas. Las plataformas de ancho de banda pasivo funcionan en Android. El cashback se activa con una extensión del navegador desde cualquier dispositivo. Para freelance y trabajo en IA se recomienda el ordenador.',
  },
  {
    question: '¿Puedo usar varios métodos a la vez?',
    answer: 'Sí, y es lo más recomendable. La clave está en combinar métodos de distintas capas: uno o dos completamente pasivos como base, alguno activo ligero para ratos muertos, y uno de mayor potencial si tienes la habilidad. Tres métodos bien usados generan más que diez a medias.',
  },
  {
    question: '¿Qué diferencia hay entre encuestas y estudios de investigación?',
    answer: 'Las encuestas son más cortas (5 a 15 minutos) y más abundantes, pero pagan menos por hora. Los estudios de investigación académica o de mercado duran más (15 a 60 minutos) y pagan significativamente mejor, pudiendo llegar a $200 por sesión. Son más exigentes pero mucho más rentables si tu perfil encaja.',
  },
  {
    question: '¿Qué son las microtareas online?',
    answer: 'Son pequeñas tareas digitales que empresas y particulares publican en plataformas especializadas: clasificar imágenes, transcribir audio, hacer búsquedas web, dejar reseñas o probar aplicaciones. Cada tarea dura entre uno y diez minutos y se cobra de forma individual. No requieren experiencia previa y suelen estar disponibles en todo momento.',
  },
  {
    question: '¿Cómo funciona el cashback en compras?',
    answer: 'Las plataformas de cashback acuerdan con tiendas online que te devuelvan un porcentaje de cada compra si accedes a través de su enlace. Instalas una extensión en el navegador, esta te avisa cuando entras en una tienda con cashback disponible, y el dinero se acredita automáticamente tras la compra. Sin cambiar tus hábitos y sin coste.',
  },
  {
    question: '¿Qué es el ancho de banda pasivo y afecta a mi conexión?',
    answer: 'Algunas plataformas utilizan una pequeña parte del ancho de banda que no estás usando para servicios de distribución de contenido e inteligencia empresarial. Tú no haces nada: instalas la app y generas ingresos en segundo plano. En la práctica, la mayoría de usuarios no nota ningún impacto en la velocidad de su conexión.',
  },
  {
    question: '¿Puedo ganar dinero si domino un idioma?',
    answer: 'Sí. Si tienes un nivel avanzado en cualquier idioma puedes registrarte como tutor en plataformas de clases online y cobrar por hora desde casa. No necesitas titulación oficial para empezar como tutor comunitario. El inglés es el más demandado, pero hay alumnos buscando profesores de español, francés, alemán, chino y muchos más.',
  },
  {
    question: '¿Qué son las cuentas de ahorro remuneradas y cómo funcionan?',
    answer: 'Son cuentas bancarias digitales que ofrecen un porcentaje anual sobre el saldo depositado, acreditado de forma automática y diaria. No requieren ninguna acción: ingresas dinero y el interés se va acumulando solo. Algunas también dan acceso a acciones y ETFs si decides dar ese paso.',
  },
  {
    question: '¿Puedo empezar a hacer freelance sin experiencia ni clientes?',
    answer: 'Sí, pero requiere paciencia. Las plataformas de freelance te permiten publicar tus servicios o aplicar a proyectos desde el primer día. La dificultad inicial es conseguir las primeras valoraciones sin historial previo. La estrategia habitual es empezar con tarifas más bajas para construir reputación y subirlas progresivamente.',
  },
  {
    question: '¿Es normal que me descarten de muchas encuestas?',
    answer: 'Completamente normal. Las encuestas buscan perfiles muy concretos y la mayoría descarta participantes en las primeras preguntas de filtro. No refleja nada negativo sobre ti: es el funcionamiento habitual del sistema. Con el tiempo, a medida que la plataforma aprende tu perfil, los descartes disminuyen.',
  },
  {
    question: '¿Cuánto tarda en llegar el primer pago?',
    answer: 'Depende de la plataforma y de su mínimo de retiro. En encuestas y microtareas puedes cobrar en pocos días si alcanzas el mínimo rápido. En estudios de investigación los pagos suelen procesarse en 1 a 7 días. El ancho de banda pasivo puede tardar semanas en acumular el mínimo necesario con un solo dispositivo.',
  },
  {
    question: '¿Puedo hacer esto mientras trabajo o estudio a tiempo completo?',
    answer: 'Sí, es perfectamente compatible. Los métodos pasivos no requieren nada. Las encuestas y microtareas se hacen en ratos muertos. Los estudios de investigación son puntuales. El freelance y las clases de idiomas sí requieren bloques de tiempo, pero tú decides cuántos compromisos asumir y cuándo.',
  },
  {
    question: '¿Hay que declarar estos ingresos fiscalmente?',
    answer: 'Depende del país y del importe. Los ingresos pequeños y esporádicos muchas veces quedan por debajo de los umbrales de declaración obligatoria. Sin embargo, si empiezas a generar cantidades significativas o de forma recurrente, es posible que debas declararlos. Consulta siempre con un asesor fiscal para tu situación concreta.',
  },
  {
    question: '¿Por dónde empezaría alguien desde cero?',
    answer: 'Primero activa los métodos que no requieren nada: instala las apps de ancho de banda pasivo en los dispositivos que ya tienes encendidos, pon la extensión de cashback en el navegador y si tienes dinero parado ábrelo en una cuenta de ahorro remunerada. Con esa base pasiva funcionando, añade encuestas en el móvil para ratos muertos. A partir de ahí, explora las categorías de mayor potencial según tus habilidades.',
  },
];

export const faqsEn = [
  {
    question: 'Are these platforms free to join?',
    answer: 'Yes, every platform listed here is completely free. You do not need to pay anything to sign up or to start earning. Any platform that asks for money upfront to unlock earnings is not trustworthy.',
  },
  {
    question: 'How much can I realistically earn per month?',
    answer: 'It depends on the categories you use and your profile. Fully passive methods typically bring in $15 to $50 per month. Combining surveys, microtasks, and research studies can push that past $150. With freelance work, language tutoring, or AI training the ceiling rises considerably depending on your skills.',
  },
  {
    question: 'How do I get paid?',
    answer: 'PayPal is the most common payment method and is accepted by almost every platform. Depending on the category you can also get paid via bank transfer, Payoneer, cryptocurrency, or gift cards. Paid savings accounts work differently — interest accumulates automatically on your balance without any withdrawal needed.',
  },
  {
    question: 'Is it safe to sign up for these platforms?',
    answer: 'Yes. All listed platforms are established companies with millions of active users and community-verified payments. None of them ask for bank details to register. You only need an email address and, depending on the platform, identity verification or a PayPal account to withdraw.',
  },
  {
    question: 'How much time do I need to dedicate each day?',
    answer: 'It depends on the category. Passive methods like bandwidth sharing, cashback, and paid savings accounts require no daily action at all. Surveys and microtasks work well with 20 to 30 minutes during idle moments. Freelance work and language tutoring depend on how many commitments you choose to take on.',
  },
  {
    question: 'Do I need any prior experience?',
    answer: 'Not for most categories. Surveys, passive bandwidth sharing, cashback, savings, and microtasks require no experience whatsoever. Research studies only need time and attention. For freelance work, language tutoring, or AI training you do need specific skills, though the entry barrier varies significantly by platform.',
  },
  {
    question: 'Can I do this from my phone?',
    answer: 'Largely yes. Surveys and gaming apps have full mobile apps for iOS and Android. Passive bandwidth apps run on Android. Cashback extensions work in mobile browsers. For freelance work and AI training a computer is generally recommended for the best experience.',
  },
  {
    question: 'Can I use multiple methods at the same time?',
    answer: 'Yes, and it is highly recommended. The key is combining methods from different layers: one or two fully passive ones as a base, something light and active for idle moments, and one higher-potential method if you have the right skills. Three methods used well generate more than ten used halfway.',
  },
  {
    question: 'What is the difference between surveys and research studies?',
    answer: 'Surveys are shorter (5 to 15 minutes) and more plentiful, but pay less per hour. Academic and market research studies take longer (15 to 60 minutes) and pay significantly more — potentially up to $200 per session. They are more demanding but far more profitable per hour if your profile is a good match.',
  },
  {
    question: 'What are online microtasks?',
    answer: 'Microtasks are small digital jobs posted by companies and individuals on specialised platforms: sorting images, transcribing audio, doing web lookups, leaving reviews, or testing apps. Each task takes one to ten minutes and pays individually. No prior experience is needed and tasks are almost always available.',
  },
  {
    question: 'How does cashback shopping work?',
    answer: 'Cashback platforms have agreements with online retailers that return a percentage of each purchase to you when you access the store through their link. You install a browser extension, it alerts you when you visit a store with available cashback, and the money is credited automatically after the purchase — no changes to your shopping habits required.',
  },
  {
    question: 'What is passive bandwidth sharing and does it affect my connection?',
    answer: 'Some platforms use a small portion of your unused internet bandwidth for content delivery services and business intelligence. You do not have to do anything: install the app and it generates income in the background. In practice, most users notice no impact at all on their connection speed.',
  },
  {
    question: 'Can I earn money if I speak a language well?',
    answer: 'Yes. If you have an advanced level in any language you can register as a tutor on online tutoring platforms and charge by the hour from home. No official teaching qualification is required to start as a community tutor. English is the most in demand, but students are looking for teachers in Spanish, French, German, Chinese, and many others.',
  },
  {
    question: 'What are paid savings accounts and how do they work?',
    answer: 'These are digital bank accounts that offer an annual percentage on your deposited balance, credited automatically and daily. No action is required: you deposit money and the interest builds up on its own. Some also give access to stocks and ETFs if you decide to take that step.',
  },
  {
    question: 'Can I start freelancing with no experience and no clients?',
    answer: 'Yes, but it takes patience. Freelance platforms let you publish your services or apply to projects from day one. The main challenge is landing the first reviews without a prior track record. The standard approach is to start at lower rates to build a reputation and raise them progressively once you have solid reviews.',
  },
  {
    question: 'Is it normal to get screened out of lots of surveys?',
    answer: 'Completely normal. Surveys look for very specific profiles and most screen participants out in the first few filter questions. It is not a reflection of anything you did wrong — it is simply how the system works. Over time, as the platform learns your profile, disqualifications tend to decrease.',
  },
  {
    question: 'How long does the first payment take?',
    answer: 'It depends on the platform and its minimum withdrawal threshold. For surveys and microtasks you can often get paid within days of reaching the minimum. Research study payments are usually processed within one to seven days. Passive bandwidth can take several weeks to accumulate the minimum with a single device.',
  },
  {
    question: 'Can I do this while working or studying full time?',
    answer: 'Yes, it fits easily around a full schedule. Passive methods need nothing from you. Surveys and microtasks fill idle moments. Research studies are occasional. Freelance work and language tutoring do require dedicated time blocks, but you decide how many commitments to take on and when.',
  },
  {
    question: 'Do I need to declare this income for taxes?',
    answer: 'It depends on your country and the amounts involved. Small and occasional earnings often fall below the mandatory declaration threshold. However, if you start generating significant or recurring amounts you may be required to report them. Always consult a tax adviser for your specific situation.',
  },
  {
    question: 'Where should a complete beginner start?',
    answer: 'First activate the methods that require nothing from you: install passive bandwidth apps on devices you already leave running, add the cashback extension to your browser, and if you have money sitting idle consider opening a paid savings account. With that passive base in place, add surveys on your phone for idle moments. From there, explore higher-potential categories based on your own skills and interests.',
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
    name: 'Gami · ExtraEarnings',
    alternateName: 'ExtraEarnings',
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
        dangerouslySetInnerHTML={{ __html: jsonLd(websiteSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(itemListSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(faqSchema) }}
      />
    </>
  );
}
