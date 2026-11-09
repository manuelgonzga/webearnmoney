export type ComparisonCriterion = {
  label: string;
  app1: string;
  app2: string;
  winner: 'app1' | 'app2' | 'tie';
};

export type ComparisonGuide = {
  title: string;
  intro: string;
  criteria: ComparisonCriterion[];
  verdict: string;
  bestFor1: string;
  bestFor2: string;
};

export type Comparison = {
  slug: string;
  app1Slug: string;
  app2Slug: string;
  es: ComparisonGuide;
  en: ComparisonGuide;
};

export const comparisons: Comparison[] = [

  /* ── SURVEYS: Attapoll (5★) vs Prime Opinion (4★) → EMPATE 3-3 empates 3 ── */
  {
    slug: 'attapoll-vs-prime-opinion',
    app1Slug: 'attapoll',
    app2Slug: 'prime-opinion',
    es: {
      title: 'Attapoll vs Prime Opinion: ¿qué app de encuestas conviene más?',
      intro: 'Attapoll y Prime Opinion son dos plataformas de encuestas remuneradas con enfoques parecidos pero matices distintos. Attapoll destaca por su app móvil sencilla y muy bien valorada; Prime Opinion por su sistema de puntos que te recompensa incluso cuando te descartan y por sus encuestas en vídeo mejor pagadas. La diferencia entre ambas es pequeña, así que aquí te contamos en qué se separan.',
      criteria: [
        { label: 'Facilidad para empezar', app1: 'Muy sencillo. Descarga la app, crea cuenta y recibes encuestas desde el primer día.', app2: 'También sencillo, aunque con algo más de configuración de perfil al inicio.', winner: 'app1' },
        { label: 'Experiencia móvil', app1: 'App nativa para iOS y Android, fluida y pensada para el móvil.', app2: 'Funciona bien, pero la experiencia está menos centrada en la app móvil.', winner: 'app1' },
        { label: 'Ingresos mensuales', app1: 'Realista $25–$50/mes siendo constante.', app2: 'Realista $20–$40/mes siendo constante.', winner: 'app1' },
        { label: 'Valoración pública', app1: '4,6 en Google Play con 344K valoraciones.', app2: '4,7 en App Store (48K) y 4,5 en Google Play (266K): ligeramente mejor valorada.', winner: 'app2' },
        { label: 'Tasa de descarte', app1: 'Si te descartan de una encuesta, normalmente no recibes nada por ese intento.', app2: 'Sistema de puntos por participación: casi nunca pierdes el tiempo del todo.', winner: 'app2' },
        { label: 'Tipos de encuestas', app1: 'Encuestas estándar, rápidas y directas.', app2: 'Buena variedad y encuestas en vídeo mejor pagadas que la media.', winner: 'app2' },
        { label: 'Bono de bienvenida', app1: '$0.50 acreditados al instante al registrarte, sin condiciones.', app2: 'Un 10% extra en todo lo que ganes durante tus primeras 24 horas: rinde más si empiezas con ganas.', winner: 'tie' },
        { label: 'Métodos de pago', app1: 'PayPal y gift cards.', app2: 'PayPal y cheque regalo de Amazon.', winner: 'tie' },
        { label: 'Mínimo de retiro', app1: 'Desde $2–$3. Uno de los más bajos del mercado.', app2: 'Mínimo de retiro bajo.', winner: 'tie' },
      ],
      verdict: 'Empate. Attapoll gana en sencillez, experiencia móvil e ingresos potenciales algo mayores; Prime Opinion, en valoración pública, en compensar con puntos cuando te descartan y en variedad de encuestas (incluidas las de vídeo, mejor pagadas). En pagos, mínimo de retiro y bono de bienvenida van parejas. Por eso la elección depende de tu dispositivo: desde el móvil o la tablet, Attapoll; desde el ordenador, Prime Opinion. Lo más rentable es registrarse en las dos y usarlas en paralelo para que casi nunca te quedes sin encuestas.',
      bestFor1: 'Quien quiere la app de encuestas más simple y directa para usar en el móvil.',
      bestFor2: 'Quien quiere que cada intento cuente, incluso cuando le descartan, y le interesan las encuestas en vídeo y una app mejor valorada.',
    },
    en: {
      title: 'Attapoll vs Prime Opinion: which survey app is better?',
      intro: 'Attapoll and Prime Opinion are two paid survey platforms with similar approaches but different nuances. Attapoll stands out for its simple, highly rated mobile app; Prime Opinion for a points system that rewards you even when you get screened out and for better-paid video surveys. The gap between them is small, so here is where they differ.',
      criteria: [
        { label: 'Ease of getting started', app1: 'Very simple. Download the app, create an account, and surveys arrive from day one.', app2: 'Also simple, though with a bit more profile setup at the start.', winner: 'app1' },
        { label: 'Mobile experience', app1: 'Native app for iOS and Android, smooth and built for mobile.', app2: 'Works well, but the experience is less centred on the mobile app.', winner: 'app1' },
        { label: 'Monthly earnings', app1: 'Realistically $25–$50/mo being consistent.', app2: 'Realistically $20–$40/mo being consistent.', winner: 'app1' },
        { label: 'Public rating', app1: '4.6 on Google Play with 344K ratings.', app2: '4.7 on the App Store (48K) and 4.5 on Google Play (266K): rated slightly higher.', winner: 'app2' },
        { label: 'Disqualification rate', app1: 'If you are screened out of a survey, you normally get nothing for that attempt.', app2: 'Points for participation: you almost never waste your time completely.', winner: 'app2' },
        { label: 'Survey types', app1: 'Standard surveys, quick and direct.', app2: 'Good variety and video surveys that pay better than average.', winner: 'app2' },
        { label: 'Welcome bonus', app1: '$0.50 credited instantly when you sign up, no conditions attached.', app2: 'An extra 10% on everything you earn in your first 24 hours: worth more if you start with energy.', winner: 'tie' },
        { label: 'Payment methods', app1: 'PayPal and gift cards.', app2: 'PayPal and Amazon gift card.', winner: 'tie' },
        { label: 'Minimum withdrawal', app1: 'From $2–$3. One of the lowest thresholds in the market.', app2: 'Low minimum withdrawal.', winner: 'tie' },
      ],
      verdict: 'It is a tie. Attapoll wins on simplicity, mobile experience and slightly higher earnings potential; Prime Opinion wins on public rating, on compensating you with points when you are screened out and on survey variety (including better-paid video surveys). Payment methods, minimum withdrawal and welcome bonus are level. So the choice comes down to your device: Attapoll on mobile or tablet, Prime Opinion on a computer. The most profitable approach is to sign up for both and use them in parallel so you almost never run out of surveys.',
      bestFor1: 'Anyone who wants the simplest and most direct survey app for mobile use.',
      bestFor2: 'Anyone who wants every attempt to count, even when screened out, and is interested in video surveys and a higher-rated app.',
    },
  },

  /* ── SURVEYS: Attapoll (5★) vs Swagbucks (4★) → Swagbucks 4-3 empates 2 ── */
  {
    slug: 'attapoll-vs-swagbucks',
    app1Slug: 'attapoll',
    app2Slug: 'swagbucks',
    es: {
      title: 'Attapoll vs Swagbucks: ¿cuál es mejor para ganar dinero con encuestas?',
      intro: 'Attapoll y Swagbucks son las dos plataformas de encuestas remuneradas más usadas, pero funcionan de forma bastante diferente. Attapoll es una app móvil muy sencilla enfocada exclusivamente en encuestas; Swagbucks es una plataforma más amplia que combina encuestas con vídeos, compras y tareas. La mejor opción depende de lo que busques: simplicidad o variedad.',
      criteria: [
        { label: 'Facilidad para empezar', app1: 'Muy sencillo. Descarga la app, crea cuenta y ya recibes encuestas desde el primer día.', app2: 'Algo más complejo por la variedad de secciones, pero intuitivo una vez que lo conoces.', winner: 'app1' },
        { label: 'Disponibilidad de encuestas', app1: 'Varía según el país y el perfil. Algunas rachas de pocas encuestas disponibles.', app2: 'Mayor volumen gracias a la combinación con otras tareas como vídeos y ofertas.', winner: 'app2' },
        { label: 'Pago por encuesta', app1: 'Pago directo en efectivo por cada encuesta completada, sin conversiones.', app2: 'Puntos SB que luego se canjean. El valor real es algo menos transparente.', winner: 'app1' },
        { label: 'Mínimo de retiro', app1: 'Desde $2–$3. Uno de los más bajos del mercado.', app2: 'Desde $3 en PayPal, aunque hay opciones de gift cards más baratas.', winner: 'tie' },
        { label: 'Métodos de pago', app1: 'PayPal y gift cards.', app2: 'PayPal, gift cards de Amazon, Netflix y más de 50 tiendas.', winner: 'app2' },
        { label: 'Experiencia móvil', app1: 'App nativa para iOS y Android, muy bien valorada y fluida.', app2: 'App disponible pero la experiencia principal está optimizada para web.', winner: 'app1' },
        { label: 'Ingresos adicionales', app1: 'Solo encuestas.', app2: 'Encuestas, vídeos, compras online, tareas diarias y ofertas de apps.', winner: 'app2' },
        { label: 'Bono de bienvenida', app1: '$0.50 acreditados al instante al registrarte, sin condiciones.', app2: '300 SB ($3) tras ganar tus primeros 300 SB: mayor cantidad, pero hay que ganárselo primero.', winner: 'tie' },
        { label: 'Tasa de descarte', app1: 'Al estar centrada en encuestas, el perfil suele encajar algo mejor con los estudios disponibles.', app2: 'Tasa parecida, pero cuando te descartan de una encuesta puedes seguir ganando al instante con vídeos y ofertas, así que pierdes mucho menos tiempo.', winner: 'app2' },
      ],
      verdict: 'Swagbucks gana por su versatilidad: más formas de ganar (vídeos, compras, ofertas y tareas diarias además de encuestas), más métodos de pago y un bono de bienvenida algo mayor. Attapoll sigue siendo imbatible si solo quieres encuestas puras, rápidas y en el móvil, con pago directo sin puntos. Para la mayoría, Swagbucks rinde más a final de mes, y combinar las dos es lo más habitual.',
      bestFor1: 'Quien quiere la app de encuestas más simple y directa para usar en el móvil.',
      bestFor2: 'Quien quiere variedad de formas de ganar y no le importa trabajar con un sistema de puntos.',
    },
    en: {
      title: 'Attapoll vs Swagbucks: which is better for earning money with surveys?',
      intro: 'Attapoll and Swagbucks are the two most widely used paid survey platforms, but they work quite differently. Attapoll is a very simple mobile app focused exclusively on surveys; Swagbucks is a broader platform that combines surveys with videos, shopping, and tasks. The best option depends on what you are looking for: simplicity or variety.',
      criteria: [
        { label: 'Ease of getting started', app1: 'Very simple. Download the app, create an account, and surveys start arriving from day one.', app2: 'Slightly more complex due to the variety of sections, but intuitive once you get to know it.', winner: 'app1' },
        { label: 'Survey availability', app1: 'Varies by country and profile. Some dry spells with few surveys available.', app2: 'Higher volume thanks to the combination with other tasks like videos and offers.', winner: 'app2' },
        { label: 'Pay per survey', app1: 'Direct cash payment for each completed survey, no conversions needed.', app2: 'SB points that are later redeemed. The real value is slightly less transparent.', winner: 'app1' },
        { label: 'Minimum withdrawal', app1: 'From $2–$3. One of the lowest thresholds in the market.', app2: 'From $3 via PayPal, though gift card options can be cheaper.', winner: 'tie' },
        { label: 'Payment methods', app1: 'PayPal and gift cards.', app2: 'PayPal, gift cards from Amazon, Netflix, and 50+ stores.', winner: 'app2' },
        { label: 'Mobile experience', app1: 'Native app for iOS and Android, highly rated and smooth.', app2: 'App available but the main experience is optimised for web.', winner: 'app1' },
        { label: 'Additional earnings', app1: 'Surveys only.', app2: 'Surveys, videos, online shopping, daily tasks, and app offers.', winner: 'app2' },
        { label: 'Welcome bonus', app1: '$0.50 credited instantly when you sign up, no conditions attached.', app2: '300 SB ($3) after you earn your first 300 SB: a larger amount, but you have to work for it first.', winner: 'tie' },
        { label: 'Disqualification rate', app1: 'Being survey-focused means profile matching tends to be slightly better.', app2: 'Similar rate, but when you get screened out of a survey you can keep earning instantly with videos and offers, so you waste far less time.', winner: 'app2' },
      ],
      verdict: 'Swagbucks wins on versatility: more ways to earn (videos, shopping, offers, and daily tasks on top of surveys), more payment methods, and a slightly larger welcome bonus. Attapoll is still unbeatable if you only want pure, fast surveys on mobile, with direct cash payments and no points. For most people, Swagbucks earns more over the month, and using both together is the most common approach.',
      bestFor1: 'Anyone who wants the simplest and most direct survey app for mobile use.',
      bestFor2: 'Anyone who wants variety in how they earn and does not mind working with a points system.',
    },
  },

  /* ── GAMING: Gemsloot (5★) vs Freecash (3★) → Gemsloot 5-2 empates 1 ── */
  {
    slug: 'gemsloot-vs-freecash',
    app1Slug: 'gemsloot',
    app2Slug: 'freecash',
    es: {
      title: 'Gemsloot vs Freecash: ¿cuál paga más por jugar y completar tareas?',
      intro: 'Gemsloot y Freecash son dos plataformas de gaming rewards muy populares, pero con enfoques distintos. Gemsloot destaca por sus opciones con criptomonedas y sus cajas de recompensa; Freecash tiene una de las comunidades más grandes del sector y paga bien por misiones de apps. Esta comparativa te ayuda a decidir con cuál empezar o si vale la pena usar las dos.',
      criteria: [
        { label: 'Facilidad para empezar', app1: 'Registro sencillo y caja gratuita de bienvenida al instante.', app2: 'Registro rápido, aunque la interfaz tiene más secciones que explorar.', winner: 'app1' },
        { label: 'Bono de bienvenida', app1: 'Caja gratuita al registrarse con premios de hasta $250.', app2: 'Posibilidad de abrir cajas gratis con premios de hasta $50.', winner: 'app1' },
        { label: 'Variedad de tareas', app1: 'Juegos, ofertas, encuestas y ruletas. Buena variedad general.', app2: 'Misiones de apps, juegos y offerwalls de múltiples redes. Mayor volumen de ofertas.', winner: 'app2' },
        { label: 'Opciones de retiro', app1: 'PayPal, criptomonedas y gift cards. Muy completo para cripto.', app2: 'PayPal, criptomonedas y gift cards. Variedad similar.', winner: 'tie' },
        { label: 'Pago por misiones de apps', app1: 'Buena remuneración, aunque algo inferior en algunas categorías.', app2: 'Una de las mejores tasas del mercado para misiones de aplicaciones.', winner: 'app2' },
        { label: 'Valoraciones de la comunidad', app1: 'Muy bien valorada, con buenas reseñas en las principales plataformas.', app2: 'Gran comunidad activa pero con más quejas en períodos de alta demanda.', winner: 'app1' },
        { label: 'Mínimo de retiro', app1: 'Mínimos bajos y retiro accesible desde el primer día.', app2: 'Mínimos similares pero el proceso puede ser algo más lento.', winner: 'app1' },
        { label: 'Soporte', app1: 'Soporte ágil y bien valorado por los usuarios.', app2: 'Soporte funcional pero con tiempos de respuesta más variables.', winner: 'app1' },
      ],
      verdict: 'Gemsloot gana claramente en la mayoría de criterios: mejor bono de bienvenida, mejor experiencia de usuario, mejor soporte y opciones de retiro más ágiles. Freecash es superior en el volumen de misiones de apps, lo que puede resultar ventajoso si ese es tu tipo de tarea favorito. Para la mayoría de usuarios Gemsloot es la mejor opción principal, con Freecash como complemento.',
      bestFor1: 'Quien quiere la mejor experiencia general de gaming rewards con buen soporte y opciones cripto.',
      bestFor2: 'Quien prefiere un gran volumen de misiones de apps y una comunidad muy activa.',
    },
    en: {
      title: 'Gemsloot vs Freecash: which pays more for gaming and completing tasks?',
      intro: 'Gemsloot and Freecash are two very popular gaming rewards platforms, but with different approaches. Gemsloot stands out for its crypto options and reward cases; Freecash has one of the largest communities in the industry and pays well for app missions. This comparison helps you decide which one to start with or whether it is worth using both.',
      criteria: [
        { label: 'Ease of getting started', app1: 'Simple registration and instant free welcome case.', app2: 'Quick registration, though the interface has more sections to explore.', winner: 'app1' },
        { label: 'Welcome bonus', app1: 'Free case on sign-up with prizes up to $250.', app2: 'Chance to open free cases with prizes up to $50.', winner: 'app1' },
        { label: 'Task variety', app1: 'Games, offers, surveys, and spin wheels. Good overall variety.', app2: 'App missions, games, and offerwalls from multiple networks. Higher offer volume.', winner: 'app2' },
        { label: 'Withdrawal options', app1: 'PayPal, crypto, and gift cards. Very solid for crypto users.', app2: 'PayPal, crypto, and gift cards. Similar variety.', winner: 'tie' },
        { label: 'App mission payouts', app1: 'Good rates, though slightly lower in some categories.', app2: 'One of the best rates on the market for app-based missions.', winner: 'app2' },
        { label: 'Community ratings', app1: 'Very well rated with strong reviews across major platforms.', app2: 'Large active community but more complaints during high-demand periods.', winner: 'app1' },
        { label: 'Minimum withdrawal', app1: 'Low minimums and accessible withdrawals from day one.', app2: 'Similar minimums but the process can be slightly slower.', winner: 'app1' },
        { label: 'Support', app1: 'Responsive support, well rated by users.', app2: 'Functional support but with more variable response times.', winner: 'app1' },
      ],
      verdict: 'Gemsloot wins clearly across most criteria: better welcome bonus, better user experience, better support, and more agile withdrawal options. Freecash is superior in app mission volume, which can be an advantage if that is your preferred task type. For most users Gemsloot is the better primary choice, with Freecash as a complement.',
      bestFor1: 'Anyone who wants the best overall gaming rewards experience with good support and crypto options.',
      bestFor2: 'Anyone who prefers a high volume of app missions and a very active community.',
    },
  },

  /* ── RESEARCH: Prolific (5★) vs Respondent (4★) → Prolific 4-3 empates 2 ── */
  {
    slug: 'prolific-vs-respondent',
    app1Slug: 'prolific',
    app2Slug: 'respondent',
    es: {
      title: 'Prolific vs Respondent: ¿cuál paga más por estudios de investigación?',
      intro: 'Prolific y Respondent son las dos plataformas de referencia para ganar dinero participando en estudios académicos y de mercado. Prolific tiene más volumen de estudios y es más accesible para perfiles generales; Respondent tiene menos proyectos pero los que hay pagan significativamente más. La elección correcta depende de tu perfil y de cuánto tiempo estás dispuesto a esperar entre proyectos.',
      criteria: [
        { label: 'Facilidad para empezar', app1: 'Registro sencillo y primeros estudios disponibles casi de inmediato.', app2: 'Proceso de perfil más detallado. Apunta a perfiles más profesionales.', winner: 'app1' },
        { label: 'Volumen de estudios', app1: 'Alta disponibilidad constante. Siempre hay algo para casi cualquier perfil.', app2: 'Menor volumen pero cada proyecto está muy bien seleccionado.', winner: 'app1' },
        { label: 'Pago por hora', app1: 'Media de $8 a $12 por hora de estudio activo. Estándar del sector.', app2: 'Proyectos de entrevistas que pueden superar los $100 por sesión de 45–60 minutos.', winner: 'app2' },
        { label: 'Tipo de estudios', app1: 'Encuestas académicas, tests psicológicos y estudios online. Variado.', app2: 'Principalmente entrevistas en profundidad con empresas y marcas reales.', winner: 'app1' },
        { label: 'Velocidad de pago', app1: 'Pago en 21 días a través de Circle o Paypal.', app2: 'Pago en 5–7 días tras completar el estudio. Más rápido.', winner: 'app2' },
        { label: 'Seguridad y reputación', app1: 'Muy consolidada en el mundo académico. Pago garantizado siempre.', app2: 'Plataforma de confianza con clientes empresariales reales. Pago garantizado.', winner: 'tie' },
        { label: 'Mínimo de retiro', app1: '£5 en Circle (antes PayPal). Accesible desde el principio.', app2: '$10 por PayPal. Muy accesible dado el tamaño de los proyectos.', winner: 'tie' },
        { label: 'Potencial de ingresos', app1: 'Ingresos constantes pero limitados por el pago por hora del sector.', app2: 'Una sola sesión puede superar lo que ganas en una semana de encuestas.', winner: 'app2' },
        { label: 'Perfil requerido', app1: 'Cualquier persona adulta. Cuanto más completo el perfil, mejor.', app2: 'Preferiblemente perfiles profesionales o con experiencia específica.', winner: 'app1' },
      ],
      verdict: 'Prolific gana por poco: es más fácil de empezar, siempre tiene estudios disponibles y encaja con casi cualquier perfil, así que es la opción que casi todo el mundo puede aprovechar desde el primer día. Respondent se queda muy cerca porque paga mucho más por sesión (una sola entrevista puede superar semanas de encuestas) y cobra más rápido, pero los proyectos llegan con cuentagotas y piden un perfil más profesional. Lo ideal es tener las dos: Prolific para el día a día y Respondent para los proyectos bien pagados.',
      bestFor1: 'Quien quiere un flujo constante de estudios accesibles sin importar el perfil profesional.',
      bestFor2: 'Quien tiene perfil profesional o especializado y prioriza la paga alta sobre la frecuencia.',
    },
    en: {
      title: 'Prolific vs Respondent: which pays more for research studies?',
      intro: 'Prolific and Respondent are the two reference platforms for earning money by participating in academic and market research studies. Prolific has more study volume and is more accessible for general profiles; Respondent has fewer projects but the ones available pay significantly more. The right choice depends on your profile and how long you are willing to wait between projects.',
      criteria: [
        { label: 'Ease of getting started', app1: 'Simple registration and first studies available almost immediately.', app2: 'More detailed profile process. Aimed at more professional profiles.', winner: 'app1' },
        { label: 'Study volume', app1: 'Consistently high availability. Always something for almost any profile.', app2: 'Lower volume but each project is very well curated.', winner: 'app1' },
        { label: 'Hourly pay', app1: 'Average of $8 to $12 per active study hour. Industry standard.', app2: 'Interview projects that can exceed $100 for a 45–60 minute session.', winner: 'app2' },
        { label: 'Study type', app1: 'Academic surveys, psychological tests, and online studies. Varied.', app2: 'Primarily in-depth interviews with real companies and brands.', winner: 'app1' },
        { label: 'Payment speed', app1: 'Payment within 21 days via Circle or PayPal.', app2: 'Payment within 5–7 days of completing the study. Faster.', winner: 'app2' },
        { label: 'Safety and reputation', app1: 'Very well established in the academic world. Payment always guaranteed.', app2: 'Trusted platform with real business clients. Payment guaranteed.', winner: 'tie' },
        { label: 'Minimum withdrawal', app1: '£5 via Circle. Accessible from the start.', app2: '$10 via PayPal. Very accessible given the size of the projects.', winner: 'tie' },
        { label: 'Earnings potential', app1: 'Consistent earnings but capped by the industry hourly rate.', app2: 'A single session can exceed what you earn in a week of regular surveys.', winner: 'app2' },
        { label: 'Profile required', app1: 'Any adult. The more complete the profile, the better the match.', app2: 'Preferably professional profiles or those with specific experience.', winner: 'app1' },
      ],
      verdict: 'Prolific wins by a narrow margin: it is easier to start, always has studies available and suits almost any profile, so nearly everyone can make use of it from day one. Respondent stays very close because it pays far more per session (a single interview can beat weeks of surveys) and pays faster, but projects arrive in a trickle and call for a more professional profile. Ideally use both: Prolific for everyday earnings and Respondent for the high-paying projects.',
      bestFor1: 'Anyone who wants a consistent flow of accessible studies regardless of professional profile.',
      bestFor2: 'Anyone with a professional or specialised profile who prioritises high pay over frequency.',
    },
  },

  /* ── AI REMOTE: Outlier (4★) vs Mercor (5★) → Mercor 4-3 empates 2 ── */
  {
    slug: 'outlier-vs-mercor',
    app1Slug: 'outlier',
    app2Slug: 'mercor',
    es: {
      title: 'Outlier vs Mercor: ¿cuál es mejor para trabajar en IA y trabajo remoto?',
      intro: 'Outlier y Mercor son dos plataformas muy distintas dentro del mundo del trabajo digital bien pagado. Outlier se especializa en tareas de entrenamiento y evaluación de modelos de IA para grandes empresas tecnológicas; Mercor conecta a desarrolladores y perfiles técnicos con trabajo remoto real en empresas. Ambas pagan notablemente por encima de la media pero apuntan a objetivos y perfiles diferentes.',
      criteria: [
        { label: 'Accesibilidad', app1: 'Proceso de acceso más sencillo. Varios tipos de perfil admitidos.', app2: 'Proceso de selección riguroso con entrevistas técnicas. Más exigente.', winner: 'app1' },
        { label: 'Pago por hora', app1: 'Entre $15 y $50 por hora según la tarea y el perfil.', app2: 'Entre $30 y $100+ por hora para proyectos técnicos reales.', winner: 'app2' },
        { label: 'Estabilidad de proyectos', app1: 'Los proyectos pueden ser irregulares. Períodos sin trabajo son comunes.', app2: 'Trabajo remoto real con mayor continuidad una vez dentro.', winner: 'app2' },
        { label: 'Flexibilidad horaria', app1: 'Alta flexibilidad. Trabajas cuando quieres dentro de los plazos.', app2: 'Algo menos flexible al tratarse de proyectos con clientes reales.', winner: 'app1' },
        { label: 'Variedad de tareas', app1: 'Evaluación de IA, redacción, programación y razonamiento lógico.', app2: 'Proyectos de desarrollo, diseño y otros perfiles técnicos. Variedad comparable.', winner: 'tie' },
        { label: 'Potencial de ingresos', app1: 'Buen ingreso extra pero difícilmente sustituye un sueldo completo.', app2: 'Puede convertirse en el trabajo principal. Salarios de mercado completos.', winner: 'app2' },
        { label: 'Perfil requerido', app1: 'Redacción, código, matemáticas o razonamiento. Varios perfiles válidos.', app2: 'Principalmente desarrolladores y perfiles STEM con experiencia demostrable.', winner: 'tie' },
        { label: 'Proceso de pago', app1: 'Pago semanal o quincenal por las tareas completadas.', app2: 'Pago según el acuerdo con el cliente. Generalmente mensual.', winner: 'tie' },
        { label: 'Reputación', app1: 'Muy consolidada para tareas de IA. Clientes como Google, Meta y OpenAI.', app2: 'Respaldo de grandes inversores y empresas tech de primer nivel. Creciendo rápidamente.', winner: 'app2' },
      ],
      verdict: 'Mercor gana para quienes buscan trabajo remoto estable y bien pagado a largo plazo: los salarios son más altos y los proyectos más continuos. Outlier gana en accesibilidad y flexibilidad, siendo la mejor entrada para quien quiere empezar en el sector IA sin pasar por un proceso de selección tan exigente. Para un ingreso extra flexible Outlier es superior; para convertirlo en trabajo principal Mercor es la mejor opción.',
      bestFor1: 'Quien quiere un ingreso extra flexible trabajando en IA sin proceso de selección muy exigente.',
      bestFor2: 'Desarrolladores y perfiles técnicos que buscan trabajo remoto real con salario de mercado.',
    },
    en: {
      title: 'Outlier vs Mercor: which is better for AI work and remote jobs?',
      intro: 'Outlier and Mercor are two very different platforms within the world of well-paid digital work. Outlier specialises in AI training and evaluation tasks for major tech companies; Mercor connects developers and technical profiles with real remote work at companies. Both pay well above average but target different goals and profiles.',
      criteria: [
        { label: 'Accessibility', app1: 'Simpler access process. Multiple profile types accepted.', app2: 'Rigorous selection process with technical interviews. More demanding.', winner: 'app1' },
        { label: 'Hourly pay', app1: 'Between $15 and $50 per hour depending on the task and profile.', app2: 'Between $30 and $100+ per hour for real technical projects.', winner: 'app2' },
        { label: 'Project stability', app1: 'Projects can be irregular. Periods without work are common.', app2: 'Real remote work with greater continuity once you are in.', winner: 'app2' },
        { label: 'Schedule flexibility', app1: 'High flexibility. Work when you want within deadlines.', app2: 'Slightly less flexible since these are real client projects.', winner: 'app1' },
        { label: 'Task variety', app1: 'AI evaluation, writing, coding, and logical reasoning.', app2: 'Development, design, and other technical profiles. Comparable variety.', winner: 'tie' },
        { label: 'Earnings potential', app1: 'Good extra income but unlikely to replace a full salary.', app2: 'Can become your main job. Full market-rate salaries.', winner: 'app2' },
        { label: 'Profile required', app1: 'Writing, coding, maths, or reasoning. Multiple valid profiles.', app2: 'Primarily developers and STEM profiles with demonstrable experience.', winner: 'tie' },
        { label: 'Payment process', app1: 'Weekly or biweekly payment for completed tasks.', app2: 'Payment according to client agreement. Generally monthly.', winner: 'tie' },
        { label: 'Reputation', app1: 'Very well established for AI tasks. Clients include Google, Meta, and OpenAI.', app2: 'Backed by major investors and top-tier tech companies. Growing fast.', winner: 'app2' },
      ],
      verdict: 'Mercor wins for those looking for stable, well-paid remote work long-term: salaries are higher and projects more continuous. Outlier wins on accessibility and flexibility, making it the best entry point for those who want to start in the AI sector without going through such a demanding selection process. For flexible extra income Outlier is better; for making it your main work Mercor is the best option.',
      bestFor1: 'Anyone who wants flexible extra income working in AI without a very demanding selection process.',
      bestFor2: 'Developers and technical profiles looking for real remote work at market-rate salaries.',
    },
  },

  /* ── BANDWIDTH: Repocket (4★) vs Honeygain (4★) → Honeygain 3-2 empates 3 ──
     Verificado (ago 2026): Honeygain 4.5-4.6/5 "Excelente" en Trustpilot (~23K
     reseñas) vs Repocket 2.8-2.9/5 "Bueno"; Honeygain permite hasta 10
     dispositivos por cuenta (Repocket, 5) y sigue con apps móviles nativas
     (Repocket retiró su app de Google Play y ya solo funciona en escritorio);
     Honeygain reporta varios millones de usuarios frente al "+1 millón" que
     anuncia Repocket. La tarifa por GB de ambas ronda un rango similar y
     varía mucho por país/tipo de conexión, así que se deja en empate. ── */
  {
    slug: 'repocket-vs-honeygain',
    app1Slug: 'repocket',
    app2Slug: 'honeygain',
    es: {
      title: 'Repocket vs Honeygain: ¿cuál paga más por compartir tu conexión?',
      intro: 'Repocket y Honeygain comparten el mismo modelo básico —cobrar por el ancho de banda que no usas— pero apuestan por estrategias distintas. Repocket construye su propuesta alrededor de un programa de referidos muy generoso y una disponibilidad amplia por países; Honeygain apuesta por la fiabilidad, la compatibilidad total (incluido el móvil) y una comunidad mucho mayor. Esta comparativa te ayuda a decidir cuál encaja mejor con lo que buscas.',
      criteria: [
        { label: 'Bono de bienvenida', app1: '$3 en saldo al registrarte desde un enlace de referido, acreditados al instante.', app2: '$3 en saldo al registrarte, acreditados al instante. El mismo bono que Repocket.', winner: 'tie' },
        { label: 'Tarifa por GB compartido', app1: 'Ronda un rango similar al de Honeygain, aunque varía mucho según el país y si tu IP es residencial o de centro de datos.', app2: 'Ronda un rango similar al de Repocket, con la misma dependencia del país y el tipo de conexión.', winner: 'tie' },
        { label: 'Programa de referidos', app1: 'El más completo de los dos: comisión continua sobre lo que ganen las personas que invitas, no solo un bono puntual.', app2: 'Sin programa de referidos comparable.', winner: 'app1' },
        { label: 'Disponibilidad por países', app1: 'Activo en más de 195 países, según la propia plataforma.', app2: 'Activo en más de 150 países. Amplia cobertura, pero algo por detrás de Repocket.', winner: 'app1' },
        { label: 'Dispositivos y compatibilidad', app1: 'Máximo 5 dispositivos por cuenta. Retiró su app de Google Play y ya no ofrece cliente móvil: solo funciona en Windows, Mac, Linux y Docker.', app2: 'Hasta 10 dispositivos por cuenta, con apps nativas para Windows, macOS, Linux, Android e iOS. Cobertura total.', winner: 'app2' },
        { label: 'Fiabilidad de los retiros', app1: 'Reseñas recientes reportan más quejas sobre retiros o saldo bloqueado.', app2: 'Historial de pagos más consistente, con menos quejas de ese tipo.', winner: 'app2' },
        { label: 'Reputación pública', app1: 'Valorado como "Bueno" (2.8-2.9/5) en Trustpilot.', app2: 'Valorado como "Excelente" (4.5-4.6/5) en Trustpilot, con más de 20.000 reseñas.', winner: 'app2' },
        { label: 'Tamaño de la comunidad', app1: 'Supera el millón de usuarios registrados, según la propia plataforma.', app2: 'Varios millones de usuarios activos, según distintas fuentes: la comunidad más grande de las dos con diferencia.', winner: 'app2' },
        { label: 'Facilidad de uso', app1: 'Instala y olvida, sin nada que configurar.', app2: 'Igual de simple, instala y olvida.', winner: 'tie' },
      ],
      verdict: 'Honeygain gana por un margen ajustado: mejor reputación y fiabilidad de pagos en Trustpilot, permite más dispositivos por cuenta y sigue ofreciendo app móvil, algo que Repocket ya no tiene tras retirar su cliente de Google Play. Repocket compensa con un programa de referidos más completo y disponibilidad en más países, y en tarifa por GB y bono de bienvenida están prácticamente empatadas. Si solo vas a compartir tu propia conexión sin construir una red de referidos, Honeygain es hoy la opción más segura; si tienes pensado invitar activamente a otras personas o tu país aún no está cubierto por Honeygain, Repocket sigue mereciendo la pena.',
      bestFor1: 'Quien piensa invitar activamente a otras personas para aprovechar el programa de referidos, o vive en un país donde Honeygain todavía no está disponible.',
      bestFor2: 'Quien busca la opción con mejor reputación, más dispositivos permitidos y compatibilidad total, incluido el móvil.',
    },
    en: {
      title: 'Repocket vs Honeygain: which pays more for sharing your connection?',
      intro: 'Repocket and Honeygain share the same basic model — getting paid for the bandwidth you are not using — but they bet on different strategies. Repocket builds its pitch around a very generous referral program and broad country availability; Honeygain bets on reliability, full compatibility (mobile included), and a much larger community. This comparison helps you decide which one fits what you are looking for.',
      criteria: [
        { label: 'Welcome bonus', app1: '$3 in balance when you sign up through a referral link, credited instantly.', app2: '$3 in balance when you sign up, credited instantly. The same bonus as Repocket.', winner: 'tie' },
        { label: 'Per-GB shared rate', app1: 'In a similar range to Honeygain, though it varies a lot depending on your country and whether your IP is residential or datacenter.', app2: 'In a similar range to Repocket, with the same dependency on country and connection type.', winner: 'tie' },
        { label: 'Referral program', app1: 'The more complete of the two: an ongoing commission on what the people you invite earn, not just a one-off bonus.', app2: 'No comparable referral program.', winner: 'app1' },
        { label: 'Country availability', app1: 'Active in over 195 countries, according to the platform itself.', app2: 'Active in over 150 countries. Broad coverage, but a bit behind Repocket.', winner: 'app1' },
        { label: 'Devices and compatibility', app1: 'Capped at 5 devices per account. Pulled its app from Google Play and no longer offers a mobile client: desktop only (Windows, Mac, Linux, Docker).', app2: 'Up to 10 devices per account, with native apps for Windows, macOS, Linux, Android, and iOS. Full coverage.', winner: 'app2' },
        { label: 'Withdrawal reliability', app1: 'Recent reviews report more complaints about withdrawals or frozen balances.', app2: 'More consistent payment track record, with fewer complaints of that kind.', winner: 'app2' },
        { label: 'Public reputation', app1: 'Rated "Good" (2.8-2.9/5) on Trustpilot.', app2: 'Rated "Excellent" (4.5-4.6/5) on Trustpilot, with over 20,000 reviews.', winner: 'app2' },
        { label: 'Community size', app1: 'Over 1 million registered users, according to the platform itself.', app2: 'Several million active users across various sources: by far the larger community of the two.', winner: 'app2' },
        { label: 'Ease of use', app1: 'Install and forget, nothing to configure.', app2: 'Just as simple, install and forget.', winner: 'tie' },
      ],
      verdict: 'Honeygain wins by a narrow margin: better reputation and payment reliability on Trustpilot, more devices allowed per account, and it still offers a mobile app, something Repocket no longer has after pulling its client from Google Play. Repocket makes up for it with a more complete referral program and availability in more countries, and the per-GB rate and welcome bonus are practically tied. If you are only going to share your own connection without building a referral network, Honeygain is the safer pick today; if you plan on actively inviting other people or your country is not yet covered by Honeygain, Repocket is still worth it.',
      bestFor1: 'Anyone who plans on actively inviting other people to make the most of the referral program, or who lives in a country Honeygain does not yet cover.',
      bestFor2: 'Anyone looking for the option with the better reputation, more allowed devices, and full compatibility, mobile included.',
    },
  },

  /* ── BANDWIDTH: Bytelixir (5★) vs Honeygain (4★) → Honeygain 4-3 empates 2 ── */
  {
    slug: 'bytelixir-vs-honeygain',
    app1Slug: 'bytelixir',
    app2Slug: 'honeygain',
    es: {
      title: 'Bytelixir vs Honeygain: ¿cuál paga más por compartir tu conexión?',
      intro: 'Bytelixir es la incorporación más reciente a las apps de ancho de banda pasivo y ya compite de tú a tú con Honeygain, la más veterana del sector. Bytelixir apuesta por un modelo sin límite de dispositivos y tarifas por GB más altas en datos móviles; Honeygain apuesta por la compatibilidad total y más años de trayectoria. Esta comparativa te ayuda a decidir con cuál empezar.',
      criteria: [
        { label: 'Bono de bienvenida', app1: '$1 en saldo al registrarte desde el enlace de un referido.', app2: '$3 en saldo al registrarte. El bono inicial más alto de los dos.', winner: 'app2' },
        { label: 'Mínimo de retiro', app1: 'Solo $5, uno de los más bajos del sector.', app2: '$20 en PayPal. Bastante más alto que Bytelixir.', winner: 'app1' },
        { label: 'Ingresos por dispositivo', app1: 'Sin límite de dispositivos conectados y hasta $0.85 por GB en datos móviles, la tarifa más alta de los dos.', app2: 'Enfocado en conexiones domésticas fijas, con tarifas más conservadoras por dispositivo.', winner: 'app1' },
        { label: 'Compatibilidad', app1: 'Solo Windows y Android por ahora. Sin cliente para Mac, Linux ni iOS.', app2: 'Windows, macOS, Linux, Android e iOS. Cobertura total.', winner: 'app2' },
        { label: 'Métodos de pago', app1: 'Solo criptomonedas.', app2: 'PayPal, criptomonedas y gift cards de Amazon. Más flexible para cobrar.', winner: 'app2' },
        { label: 'Reputación', app1: 'Más reciente en el mercado, pero valorada como "Excelente" (4.5/5) en Trustpilot.', app2: 'Más de 6 años en el mercado y la marca más reconocida del sector.', winner: 'tie' },
        { label: 'Programa de referidos', app1: '50% de por vida de lo que ganen las personas que invites, además del bono inicial de $1 para ellas.', app2: 'Sin programa de referidos comparable.', winner: 'app1' },
        { label: 'Facilidad de uso', app1: 'Instala y olvida, sin nada que configurar.', app2: 'Igual de simple, instala y olvida.', winner: 'tie' },
        { label: 'Potencial de ingresos totales', app1: 'El modelo sin límite de dispositivos y las tarifas móviles más altas le dan un techo por dispositivo algo mayor sobre el papel.', app2: 'La compatibilidad total y varios años de estabilidad hacen que, sumando todos tus dispositivos reales, termine generando más ingresos acumulados en la práctica.', winner: 'app2' },
      ],
      verdict: 'Honeygain gana por un margen ajustado: compatibilidad total (Mac, Linux, iOS), más métodos de pago y varios años de trayectoria que se traducen en más ingresos acumulados en la práctica al poder usarlo en todos tus dispositivos. Bytelixir sigue siendo una alternativa sólida con mínimo de retiro más bajo y mejores tarifas por dispositivo en móvil, además de un programa de referidos más generoso. Para exprimir el máximo, lo ideal es tener las dos activas a la vez si tu dispositivo lo permite.',
      bestFor1: 'Quien quiere maximizar ingresos por dispositivo y no le importa cobrar en criptomonedas.',
      bestFor2: 'Quien busca la opción más fiable y compatible con cualquier dispositivo, con más formas de cobrar.',
    },
    en: {
      title: 'Bytelixir vs Honeygain: which pays more for sharing your connection?',
      intro: 'Bytelixir is the newest addition to the passive bandwidth space and already goes toe to toe with Honeygain, the sector veteran. Bytelixir bets on an unlimited-device model with higher per-GB rates on mobile data; Honeygain bets on full compatibility and more years in the market. This comparison helps you decide which one to start with.',
      criteria: [
        { label: 'Welcome bonus', app1: '$1 in balance when you sign up through a referral link.', app2: '$3 in balance when you sign up. The higher of the two starting bonuses.', winner: 'app2' },
        { label: 'Minimum withdrawal', app1: 'Just $5, one of the lowest in the sector.', app2: '$20 via PayPal. Considerably higher than Bytelixir.', winner: 'app1' },
        { label: 'Earnings per device', app1: 'No limit on connected devices and up to $0.85 per GB on mobile data, the higher rate of the two.', app2: 'Focused on fixed home connections, with more conservative rates per device.', winner: 'app1' },
        { label: 'Compatibility', app1: 'Windows and Android only for now. No Mac, Linux, or iOS client.', app2: 'Windows, macOS, Linux, Android, and iOS. Full coverage.', winner: 'app2' },
        { label: 'Payment methods', app1: 'Cryptocurrency only.', app2: 'PayPal, crypto, and Amazon gift cards. More flexible cash-out options.', winner: 'app2' },
        { label: 'Reputation', app1: 'Newer to the market, but rated "Excellent" (4.5/5) on Trustpilot.', app2: 'Over 6 years on the market and the most recognised brand in the sector.', winner: 'tie' },
        { label: 'Referral program', app1: 'A lifetime 50% of what the people you invite earn, plus a $1 starting bonus for them.', app2: 'No comparable referral program.', winner: 'app1' },
        { label: 'Ease of use', app1: 'Install and forget, nothing to configure.', app2: 'Just as simple, install and forget.', winner: 'tie' },
        { label: 'Overall earnings potential', app1: 'The unlimited-device model and higher mobile rates give it a somewhat higher ceiling per device on paper.', app2: 'Full compatibility and several years of stability mean that, added up across all your real devices, it ends up generating more accumulated earnings in practice.', winner: 'app2' },
      ],
      verdict: 'Honeygain wins by a narrow margin: full compatibility (Mac, Linux, iOS), more payment methods, and several years in the market that translate into more accumulated earnings in practice once you count every device you actually own. Bytelixir remains a solid alternative with a lower minimum withdrawal, better per-device rates on mobile, and a more generous referral program. To get the most out of both, running them side by side is ideal if your device allows it.',
      bestFor1: 'Anyone who wants to maximise earnings per device and does not mind getting paid in crypto.',
      bestFor2: 'Anyone who wants the most reliable, widely compatible option with more ways to cash out.',
    },
  },

  /* ── BANDWIDTH: Honeygain (5★) vs Pawns.app (4★) → Pawns.app 4-2 empates 3 ── */
  {
    slug: 'honeygain-vs-pawns-app',
    app1Slug: 'honeygain',
    app2Slug: 'pawns-app',
    es: {
      title: 'Honeygain vs Pawns.app: ¿cuál paga más por compartir tu conexión?',
      intro: 'Honeygain y Pawns.app son las dos apps de ancho de banda pasivo más populares y se pueden usar a la vez en el mismo dispositivo. Honeygain lleva más tiempo en el mercado y es más conocida; Pawns.app añade encuestas y juegos como fuentes de ingreso adicionales. Esta comparativa te ayuda a entender cuál da más y si merece la pena usar las dos.',
      criteria: [
        { label: 'Bono de bienvenida', app1: '$3 en saldo al registrarte. Se abona al instante.', app2: '$3 en saldo al registrarte. El mismo bono que Honeygain.', winner: 'tie' },
        { label: 'Ingresos pasivos puros', app1: 'Enfocada 100% en el ancho de banda. Sin distracciones.', app2: 'Ancho de banda es solo una de las tres fuentes de ingresos.', winner: 'app1' },
        { label: 'Ingresos adicionales', app1: 'Solo ancho de banda (más Lucky Pot diario).', app2: 'Encuestas y juegos opcionales que pueden duplicar los ingresos.', winner: 'app2' },
        { label: 'Mínimo de retiro', app1: '$20 en PayPal. Algo elevado para ingresos pequeños.', app2: '$5 mínimo. Mucho más accesible.', winner: 'app2' },
        { label: 'Compatibilidad', app1: 'Windows, macOS, Linux, Android e iOS.', app2: 'Windows, macOS, Linux, Android e iOS. Igual de completo.', winner: 'tie' },
        { label: 'Reputación y antigüedad', app1: 'Más de 6 años en el mercado. Marca de referencia del sector.', app2: 'Plataforma más reciente pero bien consolidada y con buenas reseñas.', winner: 'app1' },
        { label: 'Facilidad de uso', app1: 'Instala y olvida. No hay nada que configurar.', app2: 'Igual de simple para el ancho de banda; las encuestas y juegos son opcionales.', winner: 'tie' },
        { label: 'Métodos de pago', app1: 'PayPal, criptomonedas y gift cards de Amazon.', app2: 'PayPal, Revolut, Wise, Bitcoin y gift cards. Más opciones de cobro.', winner: 'app2' },
        { label: 'Potencial con varios dispositivos', app1: 'Escala bien con múltiples dispositivos. Más ganas cuantos más tienes.', app2: 'También escala bien, con el añadido de las encuestas por dispositivo.', winner: 'app2' },
      ],
      verdict: 'Pawns.app gana en el cómputo global: el mismo bono de bienvenida que Honeygain pero con un mínimo de retiro mucho más bajo, más métodos de pago y la posibilidad de sumar ingresos con encuestas y juegos además del ancho de banda. Honeygain mantiene su ventaja en reputación y en simplicidad pura. Aun así, se pueden (y se suelen) usar las dos a la vez en los mismos dispositivos, que es justo lo que recomendamos.',
      bestFor1: 'Quien quiere la app de ancho de banda más consolidada y simple, sin nada más que configurar.',
      bestFor2: 'Quien quiere maximizar ingresos pasivos combinando ancho de banda con encuestas y juegos.',
    },
    en: {
      title: 'Honeygain vs Pawns.app: which pays more for sharing your connection?',
      intro: 'Honeygain and Pawns.app are the two most popular passive bandwidth apps and can be used simultaneously on the same device. Honeygain has been on the market longer and is better known; Pawns.app adds surveys and games as additional income streams. This comparison helps you understand which pays more and whether it is worth using both.',
      criteria: [
        { label: 'Welcome bonus', app1: '$3 in balance when you sign up. Credited instantly.', app2: '$3 in balance when you sign up. The same bonus as Honeygain.', winner: 'tie' },
        { label: 'Pure passive income', app1: '100% focused on bandwidth sharing. No distractions.', app2: 'Bandwidth is just one of three income sources.', winner: 'app1' },
        { label: 'Additional earnings', app1: 'Bandwidth only (plus daily Lucky Pot).', app2: 'Optional surveys and games that can double your income.', winner: 'app2' },
        { label: 'Minimum withdrawal', app1: '$20 via PayPal. Slightly high for small earnings.', app2: '$5 minimum. Much more accessible.', winner: 'app2' },
        { label: 'Compatibility', app1: 'Windows, macOS, Linux, Android, and iOS.', app2: 'Windows, macOS, Linux, Android, and iOS. Equally complete.', winner: 'tie' },
        { label: 'Reputation and track record', app1: 'Over 6 years on the market. The reference brand in the sector.', app2: 'More recent platform but well established with good reviews.', winner: 'app1' },
        { label: 'Ease of use', app1: 'Install and forget. Nothing to configure.', app2: 'Just as simple for bandwidth sharing; the surveys and games are optional.', winner: 'tie' },
        { label: 'Payment methods', app1: 'PayPal, crypto, and Amazon gift cards.', app2: 'PayPal, Revolut, Wise, Bitcoin, and gift cards. More cash-out options.', winner: 'app2' },
        { label: 'Multi-device potential', app1: 'Scales well with multiple devices. More devices means more earnings.', app2: 'Also scales well, with the added benefit of surveys per device.', winner: 'app2' },
      ],
      verdict: 'Pawns.app wins overall: the same welcome bonus as Honeygain but with a much lower withdrawal minimum, more payment methods, and the option to add income from surveys and games on top of bandwidth. Honeygain keeps its edge on reputation and pure simplicity. Even so, you can (and most people do) run both at once on the same devices, which is exactly what we recommend.',
      bestFor1: 'Anyone who wants the most established and simple bandwidth app with nothing else to configure.',
      bestFor2: 'Anyone who wants to maximise passive income by combining bandwidth sharing with surveys and games.',
    },
  },

  /* ── MICROTASKS: Atlas Capture (5★) vs Clickworker (5★) → Atlas Capture 5-2 empates 2 ── */
  {
    slug: 'atlas-capture-vs-clickworker',
    app1Slug: 'atlas-capture',
    app2Slug: 'clickworker',
    es: {
      title: 'Atlas Capture vs Clickworker: ¿qué app de microtareas conviene más?',
      intro: 'Atlas Capture y Clickworker son dos formas muy distintas de ganar dinero con microtareas. Atlas Capture te paga por grabar vídeos cortos con tu iPhone para entrenar IA, y de momento solo está disponible para iPhone. Clickworker es una plataforma veterana con tareas variadas que funciona en cualquier dispositivo. Aquí te explicamos cuál encaja mejor contigo.',
      criteria: [
        { label: 'Facilidad para empezar', app1: 'Descargas la app, te registras y grabas. Sin evaluación larga.', app2: 'Requiere pasar evaluaciones iniciales. Proceso de algunos días.', winner: 'app1' },
        { label: 'Disponibilidad de dispositivos', app1: 'Solo iPhone (iOS 16.4 o superior) por ahora. Hace falta un soporte de cabeza.', app2: 'Funciona desde navegador y móvil, en iPhone, Android u ordenador.', winner: 'app2' },
        { label: 'Transparencia del pago', app1: 'Cada tarea muestra cuánto paga antes de empezar.', app2: 'El pago varía por tipo de tarea y puntuación de calidad.', winner: 'app1' },
        { label: 'Variedad de tareas', app1: 'Principalmente grabaciones de vídeo de actividades cotidianas.', app2: 'Transcripción, redacción, búsquedas, clasificación, voz y más.', winner: 'app2' },
        { label: 'Tipo de trabajo', app1: 'Tareas sencillas y repetitivas: grabas lo que haces normalmente.', app2: 'Tareas más variadas que a veces exigen concentración o redacción.', winner: 'app1' },
        { label: 'Métodos de pago', app1: 'Wise o cripto, con pagos quincenales a partir de $20.', app2: 'PayPal y transferencia bancaria SEPA. Pagos semanales automáticos.', winner: 'tie' },
        { label: 'Potencial de ingresos', app1: 'Unos $6/hora de media según usuarios, más un bonus de hasta $160 al registrarte. Realista $20–$100/mes.', app2: 'Hasta $150/mes siendo constante, pero con ritmo irregular según la disponibilidad de tareas.', winner: 'app1' },
        { label: 'Programa de referidos', app1: 'Hasta $160 de bonus al registrarte con un código de referido.', app2: 'Programa de referidos disponible, con menos protagonismo.', winner: 'app1' },
        { label: 'Estabilidad y trayectoria', app1: 'Plataforma nueva (2025). Valoración de 4,7 en App Store, pero poco historial.', app2: 'Más de 15 años de actividad y millones de encargos completados.', winner: 'tie' },
      ],
      verdict: 'Atlas Capture gana por sencillez: empiezas rápido, ves el pago de cada tarea antes de grabar y tiene buena valoración entre los usuarios de iPhone. Clickworker gana en variedad y disponibilidad de dispositivos, y es la alternativa clara si no tienes iPhone. Si tienes iPhone, empieza por Atlas Capture; si no, Clickworker es tu opción.',
      bestFor1: 'Quien tiene iPhone y quiere empezar rápido con tareas sencillas y pagos claros por adelantado.',
      bestFor2: 'Quien quiere variedad de tareas, usa Android u ordenador y no le importa pasar una evaluación inicial.',
    },
    en: {
      title: 'Atlas Capture vs Clickworker: which microtask app is better?',
      intro: 'Atlas Capture and Clickworker are two very different ways to earn with microtasks. Atlas Capture pays you to record short videos with your iPhone to train AI, and for now it is iPhone-only. Clickworker is a veteran platform with varied tasks that works on any device. Here we explain which one fits you best.',
      criteria: [
        { label: 'Ease of getting started', app1: 'Download the app, sign up and record. No long assessment.', app2: 'Requires passing initial assessments. A process of a few days.', winner: 'app1' },
        { label: 'Device availability', app1: 'iPhone only (iOS 16.4 or later) for now. A head mount is required.', app2: 'Works from browser and mobile, on iPhone, Android or computer.', winner: 'app2' },
        { label: 'Pay transparency', app1: 'Every task shows what it pays before you start.', app2: 'Pay varies by task type and quality score.', winner: 'app1' },
        { label: 'Task variety', app1: 'Mainly video recordings of everyday activities.', app2: 'Transcription, writing, web research, categorisation, voice and more.', winner: 'app2' },
        { label: 'Type of work', app1: 'Simple, repetitive tasks: you record what you normally do.', app2: 'More varied tasks that sometimes require focus or writing.', winner: 'app1' },
        { label: 'Payment methods', app1: 'Wise or crypto, with twice-monthly payouts from $20.', app2: 'PayPal and SEPA bank transfer. Automatic weekly payments.', winner: 'tie' },
        { label: 'Earnings potential', app1: 'Around $6/hour on average per users, plus a bonus of up to $160 on sign-up. Realistically $20–$100/mo.', app2: 'Up to $150/mo being consistent, but with an irregular pace depending on task availability.', winner: 'app1' },
        { label: 'Referral program', app1: 'Up to a $160 bonus when you sign up with a referral code.', app2: 'A referral program is available, with less emphasis.', winner: 'app1' },
        { label: 'Stability and track record', app1: 'New platform (2025). 4.7 App Store rating, but little history.', app2: 'Over 15 years of activity and millions of completed jobs.', winner: 'tie' },
      ],
      verdict: 'Atlas Capture wins on simplicity: you start quickly, see each task\'s pay before recording, and it is well rated by iPhone users. Clickworker wins on variety and device availability, and is the clear alternative if you do not have an iPhone. If you have an iPhone, start with Atlas Capture; if not, Clickworker is your option.',
      bestFor1: 'Anyone with an iPhone who wants to start fast with simple tasks and clear upfront pay.',
      bestFor2: 'Anyone who wants task variety, uses Android or a computer, and does not mind an initial assessment.',
    },
  },

  /* ── MICROTASKS: Clickworker (5★) vs SproutGigs (4★) → Clickworker 4-3 empates 2 ── */
  {
    slug: 'clickworker-vs-sproutgigs',
    app1Slug: 'clickworker',
    app2Slug: 'sproutgigs',
    es: {
      title: 'Clickworker vs SproutGigs: ¿cuál paga más por microtareas online?',
      intro: 'Clickworker y SproutGigs son dos enfoques muy distintos para las microtareas. Clickworker es una plataforma profesional con más de 15 años de historia que paga mejor pero requiere pasar evaluaciones; SproutGigs es un marketplace abierto sin evaluación donde se puede empezar el mismo día aunque con tarifas más bajas. Aquí te explicamos cuál encaja mejor según tu situación.',
      criteria: [
        { label: 'Facilidad para empezar', app1: 'Requiere pasar evaluaciones iniciales. Proceso de algunos días.', app2: 'Sin evaluación previa. Puedes empezar a hacer tareas el mismo día.', winner: 'app2' },
        { label: 'Calidad de las tareas', app1: 'Tareas de mayor valor: transcripciones, redacción, clasificación de datos.', app2: 'Tareas más simples: seguir cuentas, dejar reseñas, probar apps.', winner: 'app1' },
        { label: 'Pago por tarea', app1: 'Claramente superior. Las tareas de redacción y voz pagan muy bien.', app2: 'Más bajo por tarea individual, generalmente entre $0.05 y $1.', winner: 'app1' },
        { label: 'Disponibilidad de tareas', app1: 'Varía según el país y la puntuación de calidad.', app2: 'Siempre hay algo disponible. El catálogo es prácticamente inagotable.', winner: 'app2' },
        { label: 'Estabilidad de ingresos', app1: 'Más estable a largo plazo con buena puntuación de calidad.', app2: 'Más variable. Depende de los compradores activos en cada momento.', winner: 'app1' },
        { label: 'Métodos de pago', app1: 'PayPal y transferencia bancaria SEPA. Pagos semanales automáticos.', app2: 'PayPal, Payoneer y criptomonedas. Retirada desde $5.', winner: 'tie' },
        { label: 'Potencial de ingresos', app1: 'Hasta $150/mes siendo constante. Más con tareas de redacción.', app2: 'Realista esperar $20–$80/mes siendo constante.', winner: 'app1' },
        { label: 'Riesgo de cuenta', app1: 'Puntuación baja = menos tareas. Hay que cuidar la calidad.', app2: 'Cuenta suspendida si hay muchos envíos incorrectos. Gestión del soporte variable.', winner: 'tie' },
        { label: 'Variedad de categorías', app1: 'Transcripción, redacción, búsquedas, clasificación, voz y UHRS.', app2: 'Redes sociales, apps, webs, encuestas, capturas. Alta variedad.', winner: 'app2' },
      ],
      verdict: 'Clickworker gana como plataforma de microtareas seria: paga mejor, es más estable y tiene mayor potencial de ingresos para quien supera las evaluaciones y mantiene buena puntuación. SproutGigs gana en accesibilidad y variedad, siendo la mejor opción para empezar sin requisitos ni esperas. Para ingresos serios a largo plazo Clickworker es superior; para probar sin barreras SproutGigs es la entrada ideal.',
      bestFor1: 'Quien quiere maximizar ingresos en microtareas y no le importa pasar evaluaciones iniciales.',
      bestFor2: 'Quien quiere empezar a hacer microtareas sin evaluación y con disponibilidad inmediata.',
    },
    en: {
      title: 'Clickworker vs SproutGigs: which pays more for online microtasks?',
      intro: 'Clickworker and SproutGigs are two very different approaches to microtasks. Clickworker is a professional platform with over 15 years of history that pays better but requires passing assessments; SproutGigs is an open marketplace with no assessment where you can start the same day, though at lower rates. Here we explain which one fits better depending on your situation.',
      criteria: [
        { label: 'Ease of getting started', app1: 'Requires passing initial assessments. A process of a few days.', app2: 'No prior assessment. You can start doing tasks the same day.', winner: 'app2' },
        { label: 'Task quality', app1: 'Higher-value tasks: transcription, writing, data categorisation.', app2: 'Simpler tasks: following accounts, leaving reviews, testing apps.', winner: 'app1' },
        { label: 'Pay per task', app1: 'Clearly superior. Writing and voice tasks pay very well.', app2: 'Lower per individual task, generally between $0.05 and $1.', winner: 'app1' },
        { label: 'Task availability', app1: 'Varies by country and quality score.', app2: 'Always something available. The catalogue is practically endless.', winner: 'app2' },
        { label: 'Income stability', app1: 'More stable long-term with a good quality score.', app2: 'More variable. Depends on active buyers at any given moment.', winner: 'app1' },
        { label: 'Payment methods', app1: 'PayPal and SEPA bank transfer. Automatic weekly payments.', app2: 'PayPal, Payoneer, and crypto. Withdrawal from $5.', winner: 'tie' },
        { label: 'Earnings potential', app1: 'Up to $150/mo being consistent. More with writing tasks.', app2: 'Realistically $20–$80/mo being consistent.', winner: 'app1' },
        { label: 'Account risk', app1: 'Low score = fewer tasks. Quality must be maintained.', app2: 'Account suspended for too many incorrect submissions. Variable support.', winner: 'tie' },
        { label: 'Category variety', app1: 'Transcription, writing, web research, categorisation, voice, and UHRS.', app2: 'Social media, apps, websites, surveys, screenshots. High variety.', winner: 'app2' },
      ],
      verdict: 'Clickworker wins as a serious microtask platform: it pays better, is more stable, and has higher earnings potential for those who pass the assessments and maintain a good quality score. SproutGigs wins on accessibility and variety, being the best option to start with no requirements or waiting. For serious long-term earnings Clickworker is superior; for trying things out without barriers SproutGigs is the ideal entry point.',
      bestFor1: 'Anyone who wants to maximise microtask earnings and does not mind passing initial assessments.',
      bestFor2: 'Anyone who wants to start doing microtasks immediately with no assessment and instant availability.',
    },
  },

  /* ── LANGUAGES: Preply (5★) vs iTalki (3★) → Preply 5-2 empates 1 ── */
  {
    slug: 'preply-vs-italki',
    app1Slug: 'preply',
    app2Slug: 'italki',
    es: {
      title: 'Preply vs iTalki: ¿cuál es mejor plataforma para dar clases de idiomas?',
      intro: 'Preply e iTalki son las dos mayores plataformas de tutoría de idiomas online, pero tienen modelos de negocio bastante distintos. Preply asigna alumnos activamente y tiene un sistema de visibilidad que impulsa los perfiles nuevos; iTalki es un marketplace más libre donde tú controlas el precio y aceptas solo las reservas que quieres. La mejor opción depende de si prefieres más control o más alumnos.',
      criteria: [
        { label: 'Volumen de alumnos', app1: 'Millones de alumnos activos. Asignación activa por la plataforma.', app2: 'Gran base de alumnos pero tienes que atraerlos tú con el perfil.', winner: 'app1' },
        { label: 'Visibilidad para nuevos tutores', app1: 'El algoritmo da visibilidad inicial a perfiles nuevos. Más fácil empezar.', app2: 'Sin impulso inicial. La visibilidad depende del número de reseñas.', winner: 'app1' },
        { label: 'Control sobre el precio', app1: 'Pones tu tarifa pero la plataforma influye en el posicionamiento.', app2: 'Control total sobre precio, horario y condiciones. Sin restricciones.', winner: 'app2' },
        { label: 'Comisión de la plataforma', app1: 'Comisión alta en las primeras horas con cada alumno (hasta 33%).', app2: 'Comisión fija del 15%. Más baja y predecible.', winner: 'app2' },
        { label: 'Herramientas de enseñanza', app1: 'Aula virtual integrada con pizarra, materiales y seguimiento.', app2: 'Herramientas básicas. Muchos tutores usan Zoom externo.', winner: 'app1' },
        { label: 'Retención de alumnos', app1: 'El sistema premia la retención: más alumnos que repiten = más visibilidad.', app2: 'Depende del tutor. No hay sistema de retención integrado.', winner: 'app1' },
        { label: 'Velocidad de pago', app1: 'Pagos semanales por PayPal o Payoneer.', app2: 'Sistema de créditos. Retirada por PayPal, Payoneer o transferencia.', winner: 'tie' },
        { label: 'Clase de prueba', app1: 'Permite ofrecer clase de prueba a precio reducido.', app2: 'Las Trial Lessons son una herramienta clave y muy usada.', winner: 'app1' },
      ],
      verdict: 'Preply gana claramente para la mayoría de tutores: más alumnos, mejor visibilidad desde el principio y mejores herramientas de enseñanza integradas. iTalki es mejor si valoras el control total sobre tus precios y condiciones y tienes paciencia para construir tu reputación desde cero. Para empezar rápido a conseguir alumnos y ingresos Preply es notablemente superior.',
      bestFor1: 'Quien quiere empezar a tener alumnos rápido con apoyo de la plataforma.',
      bestFor2: 'Quien quiere control total sobre sus precios, horario y condiciones sin restricciones.',
    },
    en: {
      title: 'Preply vs iTalki: which is the better platform for teaching languages online?',
      intro: 'Preply and iTalki are the two largest online language tutoring platforms, but they have quite different business models. Preply actively assigns students and has a visibility system that boosts new profiles; iTalki is a freer marketplace where you control the price and only accept the bookings you want. The best option depends on whether you prefer more control or more students.',
      criteria: [
        { label: 'Student volume', app1: 'Millions of active students. Active assignment by the platform.', app2: 'Large student base but you have to attract them yourself with your profile.', winner: 'app1' },
        { label: 'Visibility for new tutors', app1: 'The algorithm gives initial visibility to new profiles. Easier to start.', app2: 'No initial boost. Visibility depends on the number of reviews.', winner: 'app1' },
        { label: 'Price control', app1: 'You set your rate but the platform influences your ranking.', app2: 'Full control over price, schedule, and conditions. No restrictions.', winner: 'app2' },
        { label: 'Platform commission', app1: 'High commission on the first hours with each student (up to 33%).', app2: 'Fixed 15% commission. Lower and more predictable.', winner: 'app2' },
        { label: 'Teaching tools', app1: 'Integrated virtual classroom with whiteboard, materials, and tracking.', app2: 'Basic tools. Many tutors use external Zoom.', winner: 'app1' },
        { label: 'Student retention', app1: 'The system rewards retention: more repeat students = more visibility.', app2: 'Depends on the tutor. No integrated retention system.', winner: 'app1' },
        { label: 'Payment speed', app1: 'Weekly payments via PayPal or Payoneer.', app2: 'Credit system. Withdrawal via PayPal, Payoneer, or bank transfer.', winner: 'tie' },
        { label: 'Trial lessons', app1: 'Allows offering a trial lesson at a reduced price.', app2: 'Trial Lessons are a key tool and widely used by tutors.', winner: 'app1' },
      ],
      verdict: 'Preply wins clearly for most tutors: more students, better visibility from the start, and better integrated teaching tools. iTalki is better if you value full control over your prices and conditions and have patience to build your reputation from scratch. For getting students and income quickly Preply is noticeably superior.',
      bestFor1: 'Anyone who wants to start getting students quickly with platform support.',
      bestFor2: 'Anyone who wants full control over their prices, schedule, and conditions without restrictions.',
    },
  },

  /* ── CASHBACK: TopCashback (5★) vs iGraal (4★) → TopCashback 4-3 empates 2 ── */
  {
    slug: 'topcashback-vs-igraal',
    app1Slug: 'topcashback',
    app2Slug: 'igraal',
    es: {
      title: 'TopCashback vs iGraal: ¿cuál devuelve más dinero en tus compras?',
      intro: 'TopCashback e iGraal son dos de las plataformas de cashback más populares en España, y muchos usuarios las usan a la vez para cubrir más tiendas. TopCashback destaca por tener las tasas de cashback más altas del mercado; iGraal tiene un catálogo especialmente fuerte en moda, viajes y supermercados online. Esta comparativa te ayuda a entender cuál encaja mejor con tus hábitos de compra.',
      criteria: [
        { label: 'Tasas de cashback', app1: 'Entre las más altas del mercado en la mayoría de categorías.', app2: 'Tasas competitivas, especialmente en moda, viajes y supermercados.', winner: 'app1' },
        { label: 'Número de tiendas', app1: 'Más de 4.000 tiendas asociadas. Uno de los catálogos más grandes.', app2: 'Más de 1.800 tiendas. Menor catálogo pero bien seleccionado.', winner: 'app1' },
        { label: 'Extensión del navegador', app1: 'Extensión disponible con alertas automáticas en tiendas compatibles.', app2: 'Extensión muy bien valorada con alertas claras y visuales.', winner: 'tie' },
        { label: 'Cobertura en España', app1: 'Muy buena cobertura en tiendas internacionales y españolas.', app2: 'Especialmente fuerte en tiendas españolas y del mercado europeo.', winner: 'app2' },
        { label: 'Velocidad de validación', app1: 'Variable según la tienda. Puede tardar semanas en algunas.', app2: 'Similar. Los tiempos de validación dependen del comercio.', winner: 'tie' },
        { label: 'Facilidad de uso', app1: 'Interfaz clara y proceso de activación sencillo.', app2: 'Muy intuitiva. Bien valorada por usuarios principiantes.', winner: 'app2' },
        { label: 'Métodos de cobro', app1: 'PayPal, transferencia bancaria y gift cards con bonus adicional.', app2: 'PayPal y otras opciones. También permite donar a causas sociales.', winner: 'app1' },
        { label: 'Reputación', app1: 'Plataforma muy consolidada y con excelentes reseñas globales.', app2: 'Muy popular en España y Francia. Bien valorada localmente.', winner: 'app1' },
        { label: 'Moda y viajes', app1: 'Buena cobertura en estas categorías.', app2: 'Especialmente fuerte. Mejores tasas en estas categorías concretas.', winner: 'app2' },
      ],
      verdict: 'TopCashback gana por sus tasas más altas y su mayor catálogo de tiendas, lo que la convierte en la mejor opción principal para la mayoría de usuarios. iGraal gana en facilidad de uso y en cobertura específica de moda y viajes. La estrategia más rentable es usar las dos: TopCashback como base general y comprobar iGraal para tiendas de moda y viajes donde puede ofrecer mejor tasa.',
      bestFor1: 'Quien quiere el mayor cashback posible en el mayor número de tiendas.',
      bestFor2: 'Quien compra mucho en moda, viajes o supermercados online y busca una interfaz muy sencilla.',
    },
    en: {
      title: 'TopCashback vs iGraal: which gives back more money on your purchases?',
      intro: 'TopCashback and iGraal are two of the most popular cashback platforms in Spain, and many users run both simultaneously to cover more stores. TopCashback stands out for having the highest cashback rates on the market; iGraal has a particularly strong catalogue in fashion, travel, and online supermarkets. This comparison helps you understand which one fits your shopping habits better.',
      criteria: [
        { label: 'Cashback rates', app1: 'Among the highest on the market across most categories.', app2: 'Competitive rates, especially in fashion, travel, and supermarkets.', winner: 'app1' },
        { label: 'Number of stores', app1: 'Over 4,000 partner stores. One of the largest catalogues available.', app2: 'Over 1,800 stores. Smaller catalogue but well curated.', winner: 'app1' },
        { label: 'Browser extension', app1: 'Extension available with automatic alerts on partner stores.', app2: 'Very well rated extension with clear visual alerts.', winner: 'tie' },
        { label: 'Coverage in Spain', app1: 'Very good coverage across international and Spanish stores.', app2: 'Particularly strong in Spanish and European market stores.', winner: 'app2' },
        { label: 'Validation speed', app1: 'Varies by store. Can take weeks in some cases.', app2: 'Similar. Validation times depend on the retailer.', winner: 'tie' },
        { label: 'Ease of use', app1: 'Clear interface and simple activation process.', app2: 'Very intuitive. Well rated by beginner users.', winner: 'app2' },
        { label: 'Payment methods', app1: 'PayPal, bank transfer, and gift cards with additional bonus.', app2: 'PayPal and other options. Also allows donating to social causes.', winner: 'app1' },
        { label: 'Reputation', app1: 'Very well established with excellent global reviews.', app2: 'Very popular in Spain and France. Well rated locally.', winner: 'app1' },
        { label: 'Fashion and travel', app1: 'Good coverage in these categories.', app2: 'Particularly strong. Better rates in these specific categories.', winner: 'app2' },
      ],
      verdict: 'TopCashback wins for its higher rates and larger store catalogue, making it the best primary option for most users. iGraal wins on ease of use and specific coverage of fashion and travel. The most profitable strategy is to use both: TopCashback as the general base and checking iGraal for fashion and travel stores where it may offer a better rate.',
      bestFor1: 'Anyone who wants the highest possible cashback across the largest number of stores.',
      bestFor2: 'Anyone who buys a lot in fashion, travel, or online supermarkets and wants a very simple interface.',
    },
  },

  /* ── FREELANCE: Upwork (4★) vs Fiverr (5★) → Fiverr 5-3 empates 1 ── */
  {
    slug: 'upwork-vs-fiverr',
    app1Slug: 'upwork',
    app2Slug: 'fiverr',
    es: {
      title: 'Upwork vs Fiverr: ¿cuál es mejor plataforma para trabajar como freelancer?',
      intro: 'Upwork y Fiverr son las dos plataformas de freelance más conocidas del mundo, pero funcionan de formas muy distintas. En Upwork tú aplicas a proyectos publicados por clientes; en Fiverr publicas tus servicios y los clientes te encuentran. Fiverr destaca por su accesibilidad, su enorme base de compradores internacionales y su modelo pasivo que permite escalar sin buscar clientes activamente.',
      criteria: [
        { label: 'Potencial de ingresos', app1: 'Proyectos grandes y contratos largos, pero requiere tiempo y reseñas para crecer.', app2: 'Escalable sin techo: paquetes, extras y upsells permiten multiplicar ingresos desde el primer gig.', winner: 'app2' },
        { label: 'Facilidad para empezar', app1: 'Perfil y propuestas. Los primeros contratos sin reseñas son difíciles de conseguir.', app2: 'Publica un gig y espera pedidos. Mucho más accesible para cualquier nivel.', winner: 'app2' },
        { label: 'Tipo de proyectos', app1: 'Proyectos grandes, relaciones largas con clientes y trabajo por horas.', app2: 'Servicios concretos, empaquetados y con precio fijo. Ideal para creativos y técnicos digitales.', winner: 'app2' },
        { label: 'Comisión de la plataforma', app1: 'Del 20% al 5% según la facturación acumulada con cada cliente.', app2: '20% fija sobre cada venta, sin reducción progresiva.', winner: 'app1' },
        { label: 'Protección de pagos', app1: 'Sistema de escrow integrado. Pago garantizado por horas con Time Tracker.', app2: 'Pago retenido 14 días como garantía antes de liberar. Sólido y predecible.', winner: 'app1' },
        { label: 'Visibilidad orgánica', app1: 'Difícil sin reseñas. Las propuestas personalizadas son clave para destacar.', app2: 'El algoritmo puede posicionarte con un gig bien optimizado incluso sin experiencia previa.', winner: 'app2' },
        { label: 'Clientes recurrentes', app1: 'Buenas relaciones largas pero hay que trabajarlas activamente con cada cliente.', app2: 'Sistema de favoritos y reseñas que genera compradores recurrentes de forma natural.', winner: 'app2' },
        { label: 'Alcance internacional', app1: 'Global, con clientes de empresas grandes y startups.', app2: 'Global, con una base de compradores muy diversa y especialmente activa en pymes y creadores.', winner: 'app2' },
        { label: 'Perfil ideal', app1: 'Freelancers con habilidades definidas que buscan proyectos de mayor envergadura.', app2: 'Creativos y técnicos con servicios concretos y repetibles que quieren ingresos más pasivos.', winner: 'tie' },
      ],
      verdict: 'Fiverr gana claramente gracias a su mayor accesibilidad, su modelo de ingresos más pasivo y su enorme base de compradores internacionales. No necesitas buscar clientes: publicas, optimizas y los pedidos llegan. Upwork sigue siendo superior para contratos largos y proyectos de gran envergadura donde la comisión baja al 5%, pero la barrera de entrada es mucho mayor. Para la mayoría de freelancers que empiezan o quieren escalar servicios digitales, Fiverr es la mejor opción.',
      bestFor1: 'Freelancers con experiencia que buscan contratos largos y relaciones estables con empresas.',
      bestFor2: 'Creativos y técnicos que quieren lanzar servicios con precio fijo y recibir pedidos sin buscar clientes.',
    },
    en: {
      title: 'Upwork vs Fiverr: which is the better platform for working as a freelancer?',
      intro: 'Upwork and Fiverr are the two most well-known freelance platforms in the world, but they work in very different ways. On Upwork you apply to projects posted by clients; on Fiverr you publish your services and clients find you. Fiverr stands out for its accessibility, its huge international buyer base, and its passive model that lets you scale without actively searching for clients.',
      criteria: [
        { label: 'Earnings potential', app1: 'Large projects and long contracts, but requires time and reviews to grow.', app2: 'Unlimited ceiling: packages, extras, and upsells let you multiply income from your first gig.', winner: 'app2' },
        { label: 'Ease of getting started', app1: 'Profile and proposals. First contracts without reviews are hard to land.', app2: 'Publish a gig and wait for orders. Much more accessible for any experience level.', winner: 'app2' },
        { label: 'Project type', app1: 'Large projects, long client relationships, and hourly work.', app2: 'Specific, packaged services at a fixed price. Ideal for digital creatives and technical people.', winner: 'app2' },
        { label: 'Platform commission', app1: 'From 20% down to 5% based on cumulative billing with each client.', app2: 'Fixed 20% on every sale, no progressive reduction.', winner: 'app1' },
        { label: 'Payment protection', app1: 'Integrated escrow system. Guaranteed hourly payment with Time Tracker.', app2: 'Payment held for 14 days as a guarantee before being released. Solid and predictable.', winner: 'app1' },
        { label: 'Organic visibility', app1: 'Hard without reviews. Personalised proposals are key to stand out.', app2: 'The algorithm can rank you with a well-optimised gig even without prior experience.', winner: 'app2' },
        { label: 'Recurring clients', app1: 'Good long-term relationships but require active work with each client.', app2: 'Favourites and review system naturally generates repeat buyers over time.', winner: 'app2' },
        { label: 'International reach', app1: 'Global, with clients from large companies and startups.', app2: 'Global, with a very diverse buyer base especially active among SMEs and creators.', winner: 'app2' },
        { label: 'Ideal profile', app1: 'Freelancers with defined skills looking for larger-scale projects.', app2: 'Creatives and technical people with specific repeatable services seeking more passive income.', winner: 'tie' },
      ],
      verdict: 'Fiverr wins clearly thanks to its greater accessibility, its more passive income model, and its huge international buyer base. You do not need to hunt for clients: publish, optimise, and orders come to you. Upwork remains superior for long contracts and large-scale projects where the commission drops to 5%, but the barrier to entry is much higher. For most freelancers starting out or wanting to scale digital services, Fiverr is the best option.',
      bestFor1: 'Experienced freelancers looking for long-term contracts and stable relationships with companies.',
      bestFor2: 'Creatives and technical people who want to launch fixed-price services and receive orders without searching for clients.',
    },
  },

  /* ── CRYPTO: Ember (4★) vs Kryptex (5★) → Kryptex 4-3 empates 2 ── */
  {
    slug: 'ember-vs-kryptex',
    app1Slug: 'ember',
    app2Slug: 'kryptex',
    es: {
      title: 'Ember vs Kryptex: ¿cuál es mejor para ganar Bitcoin desde casa?',
      intro: 'Ember y Kryptex son dos formas muy distintas de ganar Bitcoin. Ember es una app móvil de recompensas: entras una vez al día, pulsas un botón y acumulas pequeñas cantidades de satoshis sin necesidad de ningún hardware especial. Kryptex, en cambio, es un software para PC que usa la potencia real de tu GPU o CPU para minar criptomonedas. Son enfoques completamente diferentes: uno es accesible para cualquiera con un móvil, el otro requiere un ordenador con buena tarjeta gráfica pero puede generar ingresos realmente significativos.',
      criteria: [
        { label: 'Accesibilidad', app1: 'Máxima. Solo necesitas un móvil y una cuenta. Sin configuración, sin hardware, sin conocimientos.', app2: 'Requiere un PC con GPU o CPU y la instalación del software. Más sencillo que otras alternativas, pero más exigente que Ember.', winner: 'app1' },
        { label: 'Dispositivo necesario', app1: 'Smartphone (iOS o Android). No consume recursos del teléfono de forma significativa.', app2: 'Ordenador con Windows. Cuanto mejor sea la GPU, más se genera.', winner: 'app1' },
        { label: 'Potencial de ingresos', app1: 'Muy bajo. Son pequeñas recompensas en satoshis. No esperes ingresos significativos.', app2: 'Significativamente mayor. Con una buena GPU, los ingresos mensuales pueden ser notables.', winner: 'app2' },
        { label: 'Esfuerzo diario', app1: 'Mínimo: solo un toque al día para activar el temporizador de acumulación.', app2: 'Casi ninguno: se instala una vez y corre en segundo plano automáticamente.', winner: 'app2' },
        { label: 'Consumo eléctrico', app1: 'Ninguno. No usa el hardware del móvil para minar.', app2: 'Consume electricidad real. En tarifas altas, reduce el beneficio neto.', winner: 'app1' },
        { label: 'Métodos de retiro', app1: 'Bitcoin. Algunos satoshis requieren usarse en juegos o torneos antes de poder retirarse.', app2: 'Bitcoin, dólares y PayPal directo. Mayor flexibilidad para quien prefiere moneda fiat.', winner: 'app2' },
        { label: 'Funcionalidades extra', app1: 'Torneos, juegos y predicciones deportivas para ganar satoshis adicionales.', app2: 'Estadísticas detalladas, selección automática de la cripto más rentable.', winner: 'tie' },
        { label: 'Reputación y comunidad', app1: 'Plataforma en crecimiento con buena valoración en las tiendas de apps.', app2: 'Plataforma consolidada con años de actividad y comunidad activa. Mayor historial verificable.', winner: 'app2' },
        { label: 'Ideal para', app1: 'Cualquiera que quiera empezar con Bitcoin sin invertir nada ni necesitar ningún hardware.', app2: 'Quien tiene un PC potente y quiere convertir el tiempo inactivo del ordenador en ingresos reales.', winner: 'tie' },
      ],
      verdict: 'Kryptex gana por poco. Ember y Kryptex son complementarios, no rivales directos. Ember es la opción perfecta para quien quiere una intro al mundo Bitcoin sin ningún requisito: solo un móvil y un toque diario. Las ganancias serán mínimas pero la barrera de entrada es cero. Kryptex, en cambio, es para quien tiene un PC con buena GPU y quiere sacarle partido económico real a ese hardware en sus horas de inactividad. Kryptex se lleva la victoria por ingresos, retiro más flexible, trayectoria y por no requerir ni el toque diario. Si no tienes un ordenador potente, Ember es la mejor forma de ganar algo de Bitcoin gratis.',
      bestFor1: 'Quien quiere ganar pequeñas recompensas en Bitcoin desde el móvil sin ningún hardware ni inversión.',
      bestFor2: 'Quien tiene un PC con buena GPU y quiere convertir el tiempo inactivo del ordenador en ingresos reales.',
    },
    en: {
      title: 'Ember vs Kryptex: which is better for earning Bitcoin from home?',
      intro: 'Ember and Kryptex are two very different ways to earn Bitcoin. Ember is a mobile rewards app: open it once a day, tap a button, and earn small amounts of satoshis with no special hardware needed. Kryptex, on the other hand, is a PC software that uses the real power of your GPU or CPU to mine cryptocurrencies. These are completely different approaches: one is accessible to anyone with a smartphone, the other requires a computer with a good graphics card but can generate genuinely meaningful income.',
      criteria: [
        { label: 'Accessibility', app1: 'Maximum. You only need a smartphone and an account. No setup, no hardware, no technical knowledge.', app2: 'Requires a PC with a GPU or CPU and software installation. Simpler than most alternatives, but more demanding than Ember.', winner: 'app1' },
        { label: 'Device required', app1: 'Smartphone (iOS or Android). Does not meaningfully consume phone resources.', app2: 'Windows PC. The better the GPU, the more you earn.', winner: 'app1' },
        { label: 'Earning potential', app1: 'Very low. These are small satoshi rewards. Do not expect significant income.', app2: 'Significantly higher. With a good GPU, monthly earnings can be meaningful.', winner: 'app2' },
        { label: 'Daily effort', app1: 'Minimal: just one tap a day to activate the accumulation timer.', app2: 'Almost none: install once and it runs automatically in the background.', winner: 'app2' },
        { label: 'Electricity consumption', app1: 'None. Does not use phone hardware for actual mining.', app2: 'Consumes real electricity. At high energy rates, reduces net profit.', winner: 'app1' },
        { label: 'Withdrawal methods', app1: 'Bitcoin. Some satoshis require spending in games or tournaments before they can be withdrawn.', app2: 'Bitcoin, dollars, and direct PayPal. More flexibility for those who prefer fiat currency.', winner: 'app2' },
        { label: 'Extra features', app1: 'Tournaments, games, and sports predictions to earn additional satoshis.', app2: 'Detailed statistics, automatic selection of the most profitable crypto.', winner: 'tie' },
        { label: 'Reputation and community', app1: 'Growing platform with strong app store ratings.', app2: 'Established platform with years of activity and an active community. More verifiable track record.', winner: 'app2' },
        { label: 'Best for', app1: 'Anyone who wants to get started with Bitcoin without investing anything or needing any hardware.', app2: 'Anyone with a powerful PC who wants to turn idle computer time into real income.', winner: 'tie' },
      ],
      verdict: 'Kryptex wins by a narrow margin. Ember and Kryptex are complementary rather than direct rivals. Ember is the perfect option for anyone who wants a Bitcoin introduction with zero requirements: just a smartphone and one daily tap. Earnings will be minimal but the barrier to entry is zero. Kryptex, on the other hand, is for those with a powerful PC who want to make real economic use of that hardware during idle hours. Kryptex takes the win on income, more flexible withdrawals, track record, and not even needing a daily tap. If you do not have a powerful computer, Ember is the best way to earn some free Bitcoin.',
      bestFor1: 'Anyone who wants to earn small Bitcoin rewards from their phone with no hardware or investment.',
      bestFor2: 'Anyone with a powerful GPU PC who wants to turn idle computer time into real income.',
    },
  },

  /* ── WEB TESTING: SerpClix (4★) vs UserTesting (5★) → UserTesting 4-3 empates 2 ── */
  {
    slug: 'serpclix-vs-usertesting',
    app1Slug: 'serpclix',
    app2Slug: 'usertesting',
    es: {
      title: 'SerpClix vs UserTesting: ¿cuál es mejor para ganar dinero probando la web?',
      intro: 'SerpClix y UserTesting son dos formas muy distintas de ganar dinero desde el navegador. SerpClix paga a usuarios reales por buscar palabras clave en Google y hacer clic en resultados concretos: céntimos por misión, pero siempre hay misiones. UserTesting paga $10 por grabarte navegando una web durante 20 minutos y contando en voz alta lo que piensas: mucho más por hora, pero los tests llegan cuando tu perfil encaja, no cuando tú quieres. Una da poco de forma constante; la otra da bastante de forma irregular.',
      criteria: [
        { label: 'Facilidad para empezar', app1: 'Registro inmediato y primeras misiones disponibles el mismo día. Sin requisitos.', app2: 'Hay que superar un test de práctica que evalúa si sabes narrar mientras navegas.', winner: 'app1' },
        { label: 'Conocimientos necesarios', app1: 'Ninguno. Solo necesitas saber usar Google.', app2: 'Ninguno técnico, pero sí soltura verbal: hay que hablar sin parar durante 20 minutos.', winner: 'app1' },
        { label: 'Regularidad de tareas', app1: 'Misiones disponibles de forma más constante y predecible.', app2: 'Irregular. Depende de tu perfil demográfico y hay que reaccionar rápido al aviso.', winner: 'app1' },
        { label: 'Pago por tarea', app1: 'Pequeño pero constante: céntimos por clic, acumulables fácilmente.', app2: '$10 por test de 20 minutos, con tests en directo mejor pagados. Unos $30/hora.', winner: 'app2' },
        { label: 'Potencial mensual', app1: 'Modesto pero fiable: $20–$60/mes.', app2: 'Más alto pero variable: $40–$200/mes según cuántos tests te toquen.', winner: 'app2' },
        { label: 'Velocidad de pago', app1: 'Pagos por PayPal al alcanzar el mínimo, que a céntimos por clic tarda en llegar.', app2: 'PayPal a los 7 días exactos de cada test completado, sin mínimo que acumular.', winner: 'app2' },
        { label: 'Crecimiento con el tiempo', app1: 'Poco margen: el pago por clic es fijo y no escala con la experiencia.', app2: 'Margen moderado: mantener buena valoración trae más avisos y tests mejor pagados.', winner: 'app2' },
        { label: 'Compatibilidad con otros ingresos', app1: 'Compatible con cualquier otra plataforma o trabajo.', app2: 'Compatible con cualquier otra plataforma o trabajo.', winner: 'tie' },
        { label: 'Perfil ideal', app1: 'Quien quiere algo mecánico que se pueda hacer con la tele de fondo.', app2: 'Quien se expresa con soltura y no le importa grabarse hablando solo.', winner: 'tie' },
      ],
      verdict: 'UserTesting gana por poco, y por motivos opuestos a los de SerpClix. SerpClix gana en todo lo que tiene que ver con la constancia: empiezas hoy, siempre hay misiones y no dependes de nadie. UserTesting gana en todo lo que tiene que ver con el dinero: $30 por hora efectiva frente a céntimos por clic, y cobras a los 7 días sin acumular mínimos. El problema de UserTesting no es cuánto paga, es cuántos tests te llegan, y eso no lo controlas tú. Lo sensato es tener las dos: SerpClix como suelo constante y UserTesting para los meses en que tu perfil encaje.',
      bestFor1: 'Quien quiere ingresos pequeños pero predecibles sin depender de que le seleccionen.',
      bestFor2: 'Quien habla con soltura y prefiere cobrar bastante más por hora aunque sea a rachas.',
    },
    en: {
      title: 'SerpClix vs UserTesting: which is better for earning money testing the web?',
      intro: 'SerpClix and UserTesting are two very different ways of earning money from your browser. SerpClix pays real users to search keywords on Google and click specific results: cents per mission, but there are always missions. UserTesting pays $10 to record yourself browsing a website for 20 minutes while narrating your thoughts out loud: far more per hour, but tests arrive when your profile matches, not when you want them. One pays little consistently; the other pays well irregularly.',
      criteria: [
        { label: 'Ease of getting started', app1: 'Immediate sign-up and first missions available the same day. No requirements.', app2: 'You must pass a practice test that assesses whether you can narrate while browsing.', winner: 'app1' },
        { label: 'Skills required', app1: 'None. You just need to know how to use Google.', app2: 'Nothing technical, but you need verbal fluency: you talk non-stop for 20 minutes.', winner: 'app1' },
        { label: 'Task regularity', app1: 'Missions available more consistently and predictably.', app2: 'Irregular. Depends on your demographic profile and you must react fast to alerts.', winner: 'app1' },
        { label: 'Pay per task', app1: 'Small but consistent: cents per click, easy to accumulate.', app2: '$10 per 20-minute test, with better-paid live sessions. Around $30 an hour.', winner: 'app2' },
        { label: 'Monthly potential', app1: 'Modest but reliable: $20–$60 a month.', app2: 'Higher but variable: $40–$200 a month depending on how many tests you get.', winner: 'app2' },
        { label: 'Payment speed', app1: 'PayPal once you hit the minimum, which takes a while at cents per click.', app2: 'PayPal exactly 7 days after each completed test, with no minimum to build up.', winner: 'app2' },
        { label: 'Growth over time', app1: 'Limited upside: pay per click is fixed and does not scale with experience.', app2: 'Moderate upside: keeping a good rating brings more alerts and better-paid tests.', winner: 'app2' },
        { label: 'Compatibility with other income', app1: 'Compatible with any other platform or job.', app2: 'Compatible with any other platform or job.', winner: 'tie' },
        { label: 'Ideal profile', app1: 'Anyone who wants something mechanical they can do with the TV on.', app2: 'Anyone who speaks fluently and does not mind recording themselves talking alone.', winner: 'tie' },
      ],
      verdict: 'UserTesting wins by a narrow margin, and for opposite reasons to SerpClix. SerpClix wins on everything to do with consistency: you start today, there are always missions, and you depend on nobody. UserTesting wins on everything to do with money: $30 per effective hour against cents per click, and you get paid within 7 days with no minimum to accumulate. UserTesting\'s problem is not how much it pays, it is how many tests reach you — and that is not under your control. The sensible move is to run both: SerpClix as your steady floor and UserTesting for the months your profile matches.',
      bestFor1: 'Anyone who wants small but predictable income without depending on being selected.',
      bestFor2: 'Anyone who speaks fluently and prefers a much higher hourly rate even if it comes in waves.',
    },
  },

  /* ── PHOTOGRAPHY: Shutterstock (3★) vs Adobe Stock (3★) → empate 4-4 empates 1 ── */
  {
    slug: 'shutterstock-vs-adobe-stock',
    app1Slug: 'shutterstock',
    app2Slug: 'adobe-stock',
    es: {
      title: 'Shutterstock vs Adobe Stock: ¿cuál paga más por vender tus fotos?',
      intro: 'Shutterstock y Adobe Stock son las dos mayores plataformas de stock del mundo. Shutterstock es la más grande en volumen de compradores; Adobe Stock paga comisiones más altas y está integrada en el ecosistema Adobe donde trabajan millones de creativos. Ambas tienen 3 estrellas porque los ingresos son modestos al principio y escalan lentamente. Esta comparativa te ayuda a priorizar cuál trabajar primero.',
      criteria: [
        { label: 'Comisión por descarga', app1: 'Entre el 15% y el 40% según el plan del comprador y tu nivel.', app2: 'Entre el 33% y el 35% por descarga. Más alta y consistente.', winner: 'app2' },
        { label: 'Volumen de compradores', app1: 'La mayor base de compradores activos del mercado de stock.', app2: 'Millones de creativos dentro del ecosistema Adobe, algo menor al total de Shutter.', winner: 'app1' },
        { label: 'Facilidad de registro', app1: 'Registro sencillo y aprobación de tu cuenta relativamente rápida.', app2: 'Registro con Adobe ID igual de sencillo. Proceso muy similar.', winner: 'tie' },
        { label: 'Proceso de revisión', app1: 'Revisiones rápidas y estables. Los curadores humanos fallan poco.', app2: 'Revisiones muy ágiles con gran apoyo de IA automatizada.', winner: 'tie' },
        { label: 'Herramientas de metadata', app1: 'El panel web es extremadamente veloz para editar por lotes.', app2: 'Su panel web es más lento, pero subir desde Bridge/Lightroom es perfecto.', winner: 'tie' },
        { label: 'Mínimo de retiro', app1: '$25 por PayPal o Skrill. Bastante razonable y rápido de alcanzar.', app2: '$25 por PayPal o Payoneer. Exactamente igual de accesible.', winner: 'tie' },
        { label: 'Tipos de contenido', app1: 'Fotos, vídeos, vectores, música e ilustraciones tradicionales.', app2: 'Acepta todo lo anterior y además lidera aceptando imágenes generadas por IA.', winner: 'app2' },
        { label: 'Exclusividad requerida', app1: 'No requiere exclusividad. Puedes subir en varias plataformas.', app2: 'No requiere exclusividad en absoluto. Eres dueño de tu obra.', winner: 'tie' },
        { label: 'Visibilidad para nuevos', app1: 'El inmenso tráfico corporativo ayuda a vender pronto si tienes temas comerciales.', app2: 'Mercado más selecto; si tu obra no es muy precisa, cuesta más ganar tracción inicial.', winner: 'app1' },
      ],
      verdict: 'Es un empate muy ajustado entre dos plataformas complementarias. Adobe Stock gana en comisiones, proceso de revisión y herramientas para creadores dentro del ecosistema Adobe. Shutterstock gana en volumen de compradores y visibilidad inicial. La estrategia recomendada es subir el mismo contenido a las dos desde el principio, ya que no hay exclusividad y cada descarga cuenta.',
      bestFor1: 'Quien quiere el mayor volumen de compradores potenciales para su contenido.',
      bestFor2: 'Quien ya usa herramientas Adobe y quiere las mejores comisiones con un proceso de revisión más ágil.',
    },
    en: {
      title: 'Shutterstock vs Adobe Stock: which pays more for selling your photos?',
      intro: 'Shutterstock and Adobe Stock are the two largest stock platforms in the world. Shutterstock has the biggest buyer volume; Adobe Stock pays higher commissions and is integrated into the Adobe ecosystem where millions of creatives work. Both have 3 stars because earnings are modest at first and scale slowly. This comparison helps you prioritise which one to focus on first.',
      criteria: [
        { label: 'Commission per download', app1: 'Between 15% and 40% depending on the buyer\'s plan and your level.', app2: 'Between 33% and 35% per download. Higher and more consistent.', winner: 'app2' },
        { label: 'Buyer volume', app1: 'The largest active buyer base in the stock market.', app2: 'Millions of creatives in the Adobe ecosystem, slightly fewer than Shutter overall.', winner: 'app1' },
        { label: 'Registration ease', app1: 'Simple registration and relatively quick account approval.', app2: 'Sign up with an Adobe ID is just as simple. Very similar process.', winner: 'tie' },
        { label: 'Review process', app1: 'Fast and stable reviews. Human curators perform reliably.', app2: 'Very agile reviews with strong automated AI support.', winner: 'tie' },
        { label: 'Metadata tools', app1: 'The web dashboard is extraordinarily fast for batch editing.', app2: 'Web upload is slower, but uploading via Bridge/Lightroom is perfect.', winner: 'tie' },
        { label: 'Minimum withdrawal', app1: '$25 via PayPal or Skrill. Quite fair and quick to reach.', app2: '$25 via PayPal or Payoneer. Just as accessible.', winner: 'tie' },
        { label: 'Content types', app1: 'Photos, videos, vectors, music, and traditional illustrations.', app2: 'Accepts all the above and continues to lead by accepting AI-generated images.', winner: 'app2' },
        { label: 'Exclusivity required', app1: 'No exclusivity required. You can upload to multiple platforms.', app2: 'Absolutely no exclusivity required. You own your work.', winner: 'tie' },
        { label: 'Visibility for newcomers', app1: 'Huge corporate traffic helps you sell quickly if your themes are highly commercial.', app2: 'More specialist market; if your work isn\'t highly precise, gaining early traction is harder.', winner: 'app1' },
      ],
      verdict: 'It is a very tight tie between two complementary platforms. Adobe Stock wins on commissions, review process, and creator tools within the Adobe ecosystem. Shutterstock wins on buyer volume and initial visibility. The recommended strategy is to upload the same content to both from the start, since there is no exclusivity and every download counts.',
      bestFor1: 'Anyone who wants the largest pool of potential buyers for their content.',
      bestFor2: 'Anyone already using Adobe tools who wants the best commissions with a more agile review process.',
    },
  },

  /* ── TRABAJOS REMOTOS: Mercor (5★) vs BairesDev (4★) → Mercor 4-3 empates 2 ── */
  {
    slug: 'mercor-vs-bairesdev',
    app1Slug: 'mercor',
    app2Slug: 'bairesdev',
    es: {
      title: 'Mercor vs BairesDev: ¿cuál es mejor para trabajar en remoto?',
      intro: 'Mercor y BairesDev son dos formas de trabajar en remoto para empresas de todo el mundo, pero funcionan de manera muy distinta. Mercor te conecta con proyectos por horas y te deja elegir cuándo y en qué trabajas. BairesDev te integra como profesional tecnológico en el equipo de un cliente internacional, con un puesto estable y a largo plazo. Una es flexible y rápida de empezar; la otra es más segura pero mucho más exigente.',
      criteria: [
        { label: 'Facilidad para empezar', app1: 'Entrevista en vídeo de unos 20 minutos, verificación de identidad y a esperar proyecto.', app2: 'Proceso largo: pruebas técnicas, entrevistas y evaluación de inglés antes de que haya oferta.', winner: 'app1' },
        { label: 'Perfiles admitidos', app1: 'Desde perfiles generalistas hasta especialistas en medicina, derecho, finanzas o programación.', app2: 'Casi exclusivamente perfiles tecnológicos: desarrollo, datos, diseño de producto y similares.', winner: 'app1' },
        { label: 'Flexibilidad de horario', app1: 'Contratista por horas: eliges proyectos y organizas tu tiempo dentro de cada uno.', app2: 'Jornada habitual de un puesto fijo, coordinada con el equipo del cliente.', winner: 'app1' },
        { label: 'Techo de ingresos por hora', app1: 'Desde unos $16 por hora en perfiles generalistas hasta $200 en especialistas senior.', app2: 'Sueldo acordado según tu seniority, sin tarifas altas por hora para perfiles puntuales.', winner: 'app1' },
        { label: 'Estabilidad del trabajo', app1: 'Los proyectos aparecen y terminan; pueden acabarse o cambiar de tarifa con poco aviso.', app2: 'Puesto a largo plazo integrado en un equipo, con continuidad entre proyectos.', winner: 'app2' },
        { label: 'Previsibilidad de ingresos', app1: 'Cobras cada semana, pero lo que cobras depende de las horas que haya disponibles.', app2: 'Ingreso periódico estable, sin depender de que aparezca el siguiente proyecto.', winner: 'app2' },
        { label: 'Desarrollo profesional', app1: 'Trabajo suelto por proyecto; ganas experiencia pero no una carrera dentro de la plataforma.', app2: 'Equipos grandes, clientes internacionales y opciones de crecer dentro de la empresa.', winner: 'app2' },
        { label: 'Nivel de inglés', app1: 'Imprescindible: entrevista y proyectos se hacen en inglés.', app2: 'Imprescindible: se evalúa en el proceso y se trabaja con clientes internacionales.', winner: 'tie' },
        { label: 'Disponibilidad por país', app1: 'Depende del país: varios no pueden darse de alta. Mira si el tuyo está admitido.', app2: 'Las ofertas suelen limitarse a ciertos países, sobre todo de Latinoamérica.', winner: 'tie' },
      ],
      verdict: 'Mercor gana por poco. Es más fácil de empezar, admite muchos más perfiles y te deja elegir tu horario, con un techo de ingresos por hora muy superior para perfiles senior. BairesDev se queda muy cerca por lo que Mercor no puede ofrecer: estabilidad, ingresos previsibles y una carrera dentro de la empresa. Si tienes perfil tecnológico y tu país está admitido, puedes aplicar a las dos: Mercor para empezar a cobrar por horas pronto y BairesDev para aspirar a un puesto fijo.',
      bestFor1: 'Quien quiere trabajar por horas en remoto, elegir sus proyectos y empezar a cobrar pronto.',
      bestFor2: 'Perfil tecnológico que busca un puesto estable y a largo plazo, y acepta un proceso de selección más exigente.',
    },
    en: {
      title: 'Mercor vs BairesDev: which is better for working remotely?',
      intro: 'Mercor and BairesDev are two ways to work remotely for companies around the world, but they work very differently. Mercor connects you with hourly projects and lets you choose when and what you work on. BairesDev places you as a tech professional on an international client\'s team, in a stable long-term position. One is flexible and quick to start; the other is safer but far more demanding.',
      criteria: [
        { label: 'Ease of getting started', app1: 'Roughly 20-minute video interview, identity verification, then wait for a project.', app2: 'Long process: technical tests, interviews and an English assessment before there is an offer.', winner: 'app1' },
        { label: 'Profiles accepted', app1: 'From generalist profiles to specialists in medicine, law, finance or programming.', app2: 'Almost exclusively tech profiles: development, data, product design and similar.', winner: 'app1' },
        { label: 'Schedule flexibility', app1: 'Hourly contractor: you pick projects and organise your time within each one.', app2: 'The usual hours of a permanent role, coordinated with the client\'s team.', winner: 'app1' },
        { label: 'Hourly earnings ceiling', app1: 'From about $16 an hour for generalist profiles up to $200 for senior specialists.', app2: 'A salary agreed by seniority, without high hourly rates for one-off profiles.', winner: 'app1' },
        { label: 'Job stability', app1: 'Projects come and go; they can end or change rate with little notice.', app2: 'Long-term position embedded in a team, with continuity between projects.', winner: 'app2' },
        { label: 'Income predictability', app1: 'You are paid every week, but what you earn depends on the hours available.', app2: 'Steady periodic income that does not depend on the next project showing up.', winner: 'app2' },
        { label: 'Career development', app1: 'One-off project work; you gain experience but not a career inside the platform.', app2: 'Large teams, international clients and room to grow inside the company.', winner: 'app2' },
        { label: 'English level', app1: 'Essential: the interview and projects are in English.', app2: 'Essential: assessed in the process and you work with international clients.', winner: 'tie' },
        { label: 'Availability by country', app1: 'Depends on the country: several cannot sign up. Check whether yours is accepted.', app2: 'Openings are usually limited to certain countries, mainly in Latin America.', winner: 'tie' },
      ],
      verdict: 'Mercor wins by a narrow margin. It is easier to start, accepts far more profiles and lets you set your own hours, with a much higher hourly ceiling for senior profiles. BairesDev stays very close because of what Mercor cannot offer: stability, predictable income and a career inside the company. If you have a tech profile and your country is eligible, you can apply to both: Mercor to start earning by the hour soon and BairesDev to aim for a permanent role.',
      bestFor1: 'Anyone who wants to work remotely by the hour, choose their projects and start earning soon.',
      bestFor2: 'Tech professionals looking for a stable long-term position who can handle a more demanding selection process.',
    },
  },

  /* ── ENTRENAMIENTO DE IA: micro1 (5★) vs Alignerr (4★) → micro1 5-2 empates 2 ── */
  {
    slug: 'micro1-vs-alignerr',
    app1Slug: 'micro1',
    app2Slug: 'alignerr',
    es: {
      title: 'micro1 vs Alignerr: ¿qué plataforma de entrenamiento de IA compensa más?',
      intro: 'micro1 y Alignerr son las dos vías más accesibles para cobrar por entrenar y evaluar modelos de inteligencia artificial, pero funcionan de forma muy distinta. micro1 se parece a un proceso de selección de verdad: entrevista con su IA, revisión humana, contrato y un equipo asignado. Alignerr es un tablón de ofertas del equipo de Labelbox donde te registras y vas aplicando. La entrada es más fácil en Alignerr; lo que viene después está bastante mejor resuelto en micro1.',
      criteria: [
        { label: 'Facilidad para entrar', app1: 'Entrevista en vídeo con Zara, su reclutadora de IA, y una sola oportunidad por oferta. Después la revisa un humano.', app2: 'Registro abierto y solicitudes libres. La evaluación técnica solo se pide en algunos roles y la muestra de voz en otros.', winner: 'app2' },
        { label: 'Tiempo hasta el primer proyecto', app1: 'Unos 30 días de media desde la entrevista, aunque hay quien ha firmado en dos semanas.', app2: 'Semanas o meses. Un mes de espera antes del primer proyecto es lo habitual.', winner: 'tie' },
        { label: 'Transparencia del pago', app1: 'El modelo viene definido en cada anuncio, pero hay que leer bien si es por hora o por tarea: varios usuarios acabaron cobrando muy por debajo de lo anunciado.', app2: 'Además del pago por hora existe la "hora terminada", donde solo cuenta el tiempo que el sistema considera productivo. Es donde más distancia se reporta con la tarifa anunciada.', winner: 'app1' },
        { label: 'Regularidad de los cobros', app1: 'Nómina quincenal con fechas fijas: el trabajo del 1 al 15 se paga hacia el día 20, y el del 16 a fin de mes hacia el día 5.', app2: 'Los pagos van ligados a la validación de cada proyecto, sin un calendario tan claro ni tan previsible.', winner: 'app1' },
        { label: 'Acompañamiento durante el proyecto', app1: 'Canal de Slack con un HDM y un responsable de proyecto asignados, más una comunidad muy atendida.', app2: 'Soporte por panel y correo. Bastante más impersonal y con menos respuesta.', winner: 'app1' },
        { label: 'Estabilidad del trabajo', app1: 'Los proyectos se pausan y algunos se cierran sin aviso previo.', app2: 'Pausas muy frecuentes y rachas secas que pueden durar meses.', winner: 'tie' },
        { label: 'Perfiles no técnicos', app1: 'Admite redacción, locución y oficios, pero todo pasa por superar la entrevista con Zara.', app2: 'Entra bien con redacción, traducción o voz completando la evaluación correspondiente, sin entrevista eliminatoria.', winner: 'app2' },
        { label: 'Crecimiento dentro de la plataforma', app1: 'Ruta clara de Experto a Revisor y de ahí a puestos de gestión. Estando dentro, encadenar proyectos es más fácil.', app2: 'No hay una progresión definida: cada proyecto se solicita desde cero.', winner: 'app1' },
        { label: 'Riesgo de perder el acceso', app1: 'No hay reportes de cierres de cuenta arbitrarios; lo habitual es quedarse sin proyecto asignado.', app2: 'Varios usuarios describen cierres sin aviso, en algún caso por el estado o país desde el que trabajaban.', winner: 'app1' },
      ],
      verdict: 'micro1 gana con claridad, y sobre todo en lo que se nota cuando ya estás trabajando: sabes qué días cobras, tienes a quién preguntar y hay una progresión por delante. Alignerr tiene la puerta de entrada más ancha, lo cual no es poco si estás empezando o si tu perfil no es técnico, pero su irregularidad la convierte en mala apuesta como fuente principal. Lo más sensato no es elegir: regístrate en las dos, prioriza micro1 y usa Alignerr para cubrir los huecos, porque en este sector los proyectos van por rachas en ambas.',
      bestFor1: 'Quien quiera tratar esto como un trabajo de verdad, con contrato, equipo y cobros en fechas fijas.',
      bestFor2: 'Quien empieza sin experiencia previa, o llega desde redacción, traducción o voz, y quiere una segunda plataforma que cubra las pausas.',
    },
    en: {
      title: 'micro1 vs Alignerr: which AI training platform is worth more?',
      intro: 'micro1 and Alignerr are the two most accessible ways to get paid for training and evaluating AI models, but they work very differently. micro1 feels like a genuine hiring process: an interview with their AI, a human review, a contract, and an assigned team. Alignerr is a job board run by the Labelbox team where you sign up and keep applying. Getting in is easier at Alignerr; what happens afterwards is handled considerably better at micro1.',
      criteria: [
        { label: 'Ease of getting in', app1: 'A video interview with Zara, their AI recruiter, with one attempt per listing. A human reviews it afterwards.', app2: 'Open sign-up and free applications. A technical assessment is only requested for some roles, and a voice sample for others.', winner: 'app2' },
        { label: 'Time to a first project', app1: 'Around 30 days on average after the interview, though some people have signed within two weeks.', app2: 'Weeks or months. A month of waiting before a first project is the norm.', winner: 'tie' },
        { label: 'Payment transparency', app1: 'The model is stated in each listing, but you must read carefully whether it is hourly or per task: several users ended up earning far below the advertised rate.', app2: 'Alongside hourly pay there is the "finished hour" model, where only the time the system counts as productive is paid. This is where the widest gap with the advertised rate is reported.', winner: 'app1' },
        { label: 'Payment reliability', app1: 'Semi-monthly payroll on fixed dates: work from the 1st to the 15th is paid around the 20th, and from the 16th to month end around the 5th.', app2: 'Payments are tied to each project being validated, with no calendar that is anywhere near as clear or predictable.', winner: 'app1' },
        { label: 'Support during the project', app1: 'A Slack channel with an assigned HDM and project lead, plus a very actively managed community.', app2: 'Support through the dashboard and email. Considerably more impersonal and less responsive.', winner: 'app1' },
        { label: 'Stability of the work', app1: 'Projects get paused and some close without prior notice.', app2: 'Very frequent pauses and dry spells that can last months.', winner: 'tie' },
        { label: 'Non-technical profiles', app1: 'Takes writing, voice work, and skilled trades, but everything goes through passing the Zara interview.', app2: 'Writing, translation, or voice get in well by completing the relevant assessment, with no knockout interview.', winner: 'app2' },
        { label: 'Growth within the platform', app1: 'A clear ladder from Expert to Reviewer and on into management roles. Once inside, lining up projects is easier.', app2: 'No defined progression: every project is applied for from scratch.', winner: 'app1' },
        { label: 'Risk of losing access', app1: 'No reports of arbitrary account closures; the usual outcome is simply having no project assigned.', app2: 'Several users describe closures without warning, in at least one case over the state or country they worked from.', winner: 'app1' },
      ],
      verdict: 'micro1 wins clearly, and mostly on the things you feel once you are actually working: you know which days you get paid, you have someone to ask, and there is a path ahead of you. Alignerr has the wider front door, which counts for a lot if you are starting out or your profile is not technical, but its unevenness makes it a poor bet as a main source. The sensible move is not to choose: sign up for both, put micro1 first, and use Alignerr to cover the gaps, because in this field the work comes in waves on both.',
      bestFor1: 'Anyone who wants to treat this as a real job, with a contract, a team, and payment on fixed dates.',
      bestFor2: 'Anyone starting with no prior experience, or coming from writing, translation, or voice work, who wants a second platform to cover the quiet spells.',
    },
  },

  /* ── INVESTING: Bit2Me (5★) vs Coinbase (4★) → Bit2Me 4-3 empates 2 ── */
  {
    slug: 'bit2me-vs-coinbase',
    app1Slug: 'bit2me',
    app2Slug: 'coinbase',
    es: {
      title: 'Bit2Me vs Coinbase: ¿cuál es mejor para empezar a invertir en cripto?',
      intro: 'Bit2Me y Coinbase son dos de los exchanges más usados para comprar criptomonedas. Bit2Me es una plataforma cripto con presencia en varios mercados; Coinbase es el gigante internacional cotizado en bolsa, con una de las interfaces más cuidadas del sector. La diferencia entre ambos es pequeña, y la mejor opción depende de si priorizas atención y costes o catálogo y marca.',
      criteria: [
        { label: 'Facilidad para empezar', app1: 'Registro y verificación sencillos, aunque la plataforma ofrece muchas secciones y puede abrumar al principio.', app2: 'Una de las interfaces más limpias y simples del mercado. Ideal para comprar tu primera cripto sin enredarte.', winner: 'app2' },
        { label: 'Atención al cliente', app1: 'Soporte 24/7 en varios idiomas y con trato cercano.', app2: 'Soporte funcional, pero más impersonal y con tiempos de respuesta más variables.', winner: 'app1' },
        { label: 'Comisiones', app1: 'Su modalidad Pro permite operar con comisiones por tramos más ajustadas que las de la compra rápida.', app2: 'La compra sencilla suele incluir comisiones más altas; las tarifas bajan en su plataforma avanzada.', winner: 'app1' },
        { label: 'Catálogo de criptomonedas', app1: 'Catálogo amplio con las principales criptomonedas y bastantes alternativas.', app2: 'Catálogo más extenso, con muchas más monedas y novedades antes que la mayoría.', winner: 'app2' },
        { label: 'Staking y rendimientos', app1: 'Productos de rentabilidad sobre tus criptos con distintas condiciones según el activo.', app2: 'Staking disponible en varias monedas, con un proceso muy simple.', winner: 'tie' },
        { label: 'Regulación y seguridad', app1: 'Plataforma registrada y regulada, con custodia en cold wallet y certificaciones de seguridad.', app2: 'Cotizada en bolsa, con licencias en distintas jurisdicciones y una larga trayectoria.', winner: 'tie' },
        { label: 'Tarjeta cripto y extras', app1: 'Ofrece una tarjeta cripto con cashback y compras recurrentes automáticas para invertir poco a poco.', app2: 'Opciones similares según el país, pero menos centradas en el uso diario de tus criptos.', winner: 'app1' },
        { label: 'Educación y herramientas', app1: 'Academia propia con contenidos para aprender desde cero y herramientas como informes fiscales.', app2: 'Buenos contenidos educativos, con menos herramientas de apoyo al inversor.', winner: 'app1' },
        { label: 'Reputación de marca', app1: '4,5 sobre 5 en la App Store con más de 3.800 valoraciones, con quejas puntuales por verificaciones largas.', app2: '4,0 sobre 5 en Trustpilot con más de 23.000 reseñas y reconocimiento mundial.', winner: 'app2' },
      ],
      verdict: 'Bit2Me gana por muy poco: ofrece mejor atención al cliente, comisiones más competitivas en su versión Pro, una tarjeta cripto con extras y más herramientas educativas. Coinbase responde con una interfaz más sencilla, un catálogo mayor y una marca más sólida, y empatan en staking y regulación. Si buscas atención cercana y costes ajustados, Bit2Me es la mejor opción principal; si lo que más valoras es la simplicidad y el catálogo, Coinbase es una alternativa excelente. Esta comparativa es solo informativa y no constituye consejo de inversión: invertir en criptos implica riesgo y solo debes invertir lo que puedas permitirte perder.',
      bestFor1: 'Quien prioriza atención al cliente, costes ajustados y extras como la tarjeta cripto.',
      bestFor2: 'Quien quiere la interfaz más simple y el mayor catálogo de criptomonedas.',
    },
    en: {
      title: 'Bit2Me vs Coinbase: which is better for starting to invest in crypto?',
      intro: 'Bit2Me and Coinbase are two of the most widely used exchanges for buying crypto. Bit2Me is a crypto platform with a presence in several markets; Coinbase is the publicly listed international giant, with one of the most polished interfaces in the sector. The gap between them is small, and the best choice depends on whether you prioritise support and costs or catalogue and brand.',
      criteria: [
        { label: 'Ease of getting started', app1: 'Simple sign-up and verification, though the platform has many sections and can feel overwhelming at first.', app2: 'One of the cleanest, simplest interfaces on the market. Ideal for buying your first crypto without getting lost.', winner: 'app2' },
        { label: 'Customer support', app1: '24/7 support in several languages with a personal touch.', app2: 'Functional support, but more impersonal and with more variable response times.', winner: 'app1' },
        { label: 'Fees', app1: 'Its Pro mode lets you trade with tiered fees that are tighter than quick-buy pricing.', app2: 'Simple purchases usually carry higher fees; rates drop on its advanced platform.', winner: 'app1' },
        { label: 'Crypto catalogue', app1: 'Broad catalogue with the major cryptocurrencies and plenty of alternatives.', app2: 'Larger catalogue, with many more coins and new listings before most platforms.', winner: 'app2' },
        { label: 'Staking and yield', app1: 'Yield products on your crypto with conditions that vary by asset.', app2: 'Staking available on several coins, with a very simple process.', winner: 'tie' },
        { label: 'Regulation and security', app1: 'Registered and regulated platform, with cold-wallet custody and security certifications.', app2: 'Publicly listed, licensed in several jurisdictions, with a long track record.', winner: 'tie' },
        { label: 'Crypto card and extras', app1: 'Offers a crypto card with cashback and automatic recurring purchases to invest gradually.', app2: 'Similar options depending on the country, but less focused on everyday use of your crypto.', winner: 'app1' },
        { label: 'Education and tools', app1: 'Its own academy with content to learn from scratch and tools such as tax reports.', app2: 'Good educational content, with fewer investor support tools.', winner: 'app1' },
        { label: 'Brand reputation', app1: '4.5 out of 5 on the App Store with over 3,800 ratings, with occasional complaints about long verifications.', app2: '4.0 out of 5 on Trustpilot with over 23,000 reviews and worldwide recognition.', winner: 'app2' },
      ],
      verdict: 'Bit2Me wins by a very narrow margin: it offers better customer support, more competitive fees on its Pro version, a crypto card with extras, and more educational tools. Coinbase answers with a simpler interface, a bigger catalogue, and a stronger brand, and they tie on staking and regulation. If you want close support and tight costs, Bit2Me is the best main option; if simplicity and catalogue matter most, Coinbase is an excellent alternative. This comparison is for information only and is not investment advice: investing in crypto carries risk and you should only invest what you can afford to lose.',
      bestFor1: 'Anyone who prioritises customer support, tight costs, and extras like the crypto card.',
      bestFor2: 'Anyone who wants the simplest interface and the largest crypto catalogue.',
    },
  },

  /* ── MYSTERY SHOPPING: BeMyEye (4★) vs Roamler (4★) → BeMyEye 5-2 empates 1 ── */
  {
    slug: 'bemyeye-vs-roamler',
    app1Slug: 'bemyeye',
    app2Slug: 'roamler',
    es: {
      title: 'BeMyEye vs Roamler: ¿qué app de cliente misterioso conviene más?',
      intro: 'BeMyEye y Roamler son las dos apps de cliente misterioso más usadas para hacer misiones en tiendas de tu zona: comprobar precios, fotografiar estanterías o verificar promociones. BeMyEye destaca por su volumen y por estar muy extendida en España y Latinoamérica; Roamler paga mejor por misión pero tiene menos volumen y está más centrada en Europa. Aquí te contamos en qué se separan.',
      criteria: [
        { label: 'Facilidad para empezar', app1: 'Registro simple, acepta prácticamente cualquier perfil desde el primer día.', app2: 'Registro algo más guiado, con un perfil más detallado que rellenar al inicio.', winner: 'app1' },
        { label: 'Volumen de misiones', app1: 'Mayor volumen y presencia en más ciudades y comercios.', app2: 'Menos volumen, con misiones más puntuales según la zona.', winner: 'app1' },
        { label: 'Pago por misión', app1: 'Tarifas más bajas por misión individual, conviene acumular varias en la misma visita.', app2: 'Tarifas más altas por misión, aunque hay que ser aceptado para cada una.', winner: 'app2' },
        { label: 'Tipo de misiones', app1: 'Fotografiar estanterías, comprobar precios y verificar promociones.', app2: 'Auditorías de retail más estructuradas y verificación de publicidad en punto de venta.', winner: 'tie' },
        { label: 'Valoración pública', app1: '4,4 en App Store (1,9K), aunque hay quejas de pagos retenidos en otras fuentes.', app2: '4,2 en Trustpilot (1,8K), mejor percepción general sobre los pagos.', winner: 'app2' },
        { label: 'Métodos de pago', app1: 'PayPal directo.', app2: 'PayPal y transferencia bancaria según el país.', winner: 'tie' },
        { label: 'Disponibilidad geográfica', app1: 'Fuerte presencia en España y Latinoamérica.', app2: 'Más centrada en Europa; menos presencia en Latinoamérica.', winner: 'app1' },
        { label: 'Curva de entrada', app1: 'Acepta a casi cualquiera desde el primer día.', app2: 'Algunas misiones piden aprobación previa o historial de misiones completadas.', winner: 'app1' },
      ],
      verdict: 'BeMyEye gana por volumen y facilidad de entrada: tiene más misiones disponibles y en más países, sobre todo en Latinoamérica, y acepta a cualquiera desde el primer día. Roamler paga mejor por misión individual y tiene mejor reputación sobre los pagos, pero con menos volumen y más centrada en Europa. Lo más rentable es tener las dos activas: BeMyEye como base por su volumen, y Roamler para las misiones puntuales mejor pagadas que vayan apareciendo en tu zona.',
      bestFor1: 'Quien quiere el mayor volumen de misiones posible y vive en España o Latinoamérica.',
      bestFor2: 'Quien prefiere menos misiones pero mejor pagadas, y no le importa un proceso de aceptación algo más exigente.',
    },
    en: {
      title: 'BeMyEye vs Roamler: which mystery shopper app is better?',
      intro: 'BeMyEye and Roamler are the two most used mystery shopper apps for completing missions at stores near you: checking prices, photographing shelves, or verifying promotions. BeMyEye stands out for its volume and strong presence in Spain and Latin America; Roamler pays better per mission but has less volume and is more focused on Europe. Here is where they differ.',
      criteria: [
        { label: 'Ease of getting started', app1: 'Simple sign-up, accepts practically any profile from day one.', app2: 'A somewhat more guided sign-up, with a more detailed profile to fill in at the start.', winner: 'app1' },
        { label: 'Volume of missions', app1: 'Higher volume and presence in more cities and stores.', app2: 'Less volume, with more occasional missions depending on the area.', winner: 'app1' },
        { label: 'Pay per mission', app1: 'Lower rates per individual mission; it pays to stack several on the same visit.', app2: 'Higher rates per mission, though you need to be accepted for each one.', winner: 'app2' },
        { label: 'Type of missions', app1: 'Photographing shelves, checking prices, and verifying promotions.', app2: 'More structured retail audits and point-of-sale advertising verification.', winner: 'tie' },
        { label: 'Public rating', app1: '4.4 on the App Store (1.9K), though other sources report complaints about withheld payments.', app2: '4.2 on Trustpilot (1.8K), with a better overall perception around payments.', winner: 'app2' },
        { label: 'Payment methods', app1: 'Direct PayPal.', app2: 'PayPal and bank transfer depending on the country.', winner: 'tie' },
        { label: 'Geographic availability', app1: 'Strong presence in Spain and Latin America.', app2: 'More focused on Europe; less presence in Latin America.', winner: 'app1' },
        { label: 'Entry curve', app1: 'Accepts almost anyone from day one.', app2: 'Some missions require prior approval or a track record of completed missions.', winner: 'app1' },
      ],
      verdict: 'BeMyEye wins on volume and ease of entry: it has more missions available, in more countries, especially across Latin America, and accepts anyone from day one. Roamler pays better per individual mission and has a better reputation around payments, but with less volume and a stronger focus on Europe. The most profitable approach is to keep both running: BeMyEye as your base for volume, and Roamler for the better-paid occasional missions that pop up in your area.',
      bestFor1: 'Anyone who wants the highest possible volume of missions and lives in Spain or Latin America.',
      bestFor2: 'Anyone who prefers fewer but better-paid missions and does not mind a slightly more demanding acceptance process.',
    },
  },

];

export function getComparison(slug: string): Comparison | undefined {
  return comparisons.find((c) => c.slug === slug);
}

export function getComparisonByApps(app1Slug: string, app2Slug: string): Comparison | undefined {
  return comparisons.find(
    (c) => (c.app1Slug === app1Slug && c.app2Slug === app2Slug) ||
            (c.app1Slug === app2Slug && c.app2Slug === app1Slug)
  );
}
