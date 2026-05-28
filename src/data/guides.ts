export type GuideStep = { title: string; text: string };
export type GuidePro = string;
export type GuideCon = string;

export type AppGuide = {
  tagline: string;
  intro: string;
  steps: GuideStep[];
  pros: GuidePro[];
  cons: GuideCon[];
  tips: string;
  ctaText: string;
};

export type AppGuides = Record<string, { es: AppGuide; en: AppGuide }>;

export const guides: AppGuides = {
  attapoll: {
    es: {
      tagline: 'La app de encuestas más sencilla para ganar desde el móvil',
      intro:
        'Attapoll es una aplicación de encuestas remuneradas disponible para iOS y Android. Puedes responder encuestas cortas en cualquier momento y cobrar por PayPal sin mínimos elevados. Con la estrategia adecuada, los ingresos crecen con el tiempo a medida que el sistema reconoce tu fiabilidad como encuestado.',
      steps: [
        { title: 'Regístrate gratis', text: 'Descarga la app o entra desde el navegador y crea tu cuenta con correo electrónico. Recibirás $0.50 de bienvenida directamente en tu saldo.' },
        { title: 'Completa tu perfil con detalle', text: 'El perfil es lo más importante: cuantos más datos incluyas, más encuestas relevantes recibirás. Dedica 10 minutos a rellenarlo bien desde el principio y mantenlo actualizado.' },
        { title: 'Sé consistente en tus respuestas', text: 'El sistema registra tu perfil demográfico. Si indicas una ocupación, nivel de ingresos o situación familiar, mantén esa coherencia en todas las encuestas. La inconsistencia es una causa frecuente de descalificaciones.' },
        { title: 'Lee cada pregunta con atención', text: 'Muchas encuestas incluyen preguntas de control para verificar que estás leyendo (por ejemplo, "selecciona la opción X de esta lista"). Ir con prisa aumenta el riesgo de ser descalificado, incluso si ya casi has terminado. Algunas plataformas también registran el tiempo mínimo de respuesta.' },
        { title: 'Escribe respuestas con sentido', text: 'Cuando una encuesta pida texto libre, responde con frases coherentes y relevantes. Las respuestas sin sentido o demasiado cortas pueden activar filtros de calidad y anular tu participación.' },
        { title: 'Retira tus ganancias', text: 'Cuando alcances el mínimo de retiro (generalmente entre $2 y $3), solicita el pago por PayPal o gift cards. Los pagos se procesan en 1 a 3 días hábiles.' },
      ],
      pros: [
        'Interfaz muy sencilla, perfecta para principiantes',
        'Mínimo de retiro bajo (entre $2 y $3)',
        'Pagos rápidos por PayPal',
        'Disponible en iOS y Android',
        'Las encuestas disponibles y su pago mejoran con el tiempo',
      ],
      cons: [
        'Número limitado de encuestas disponibles cada día',
        'Algunas encuestas te descartan tras las preguntas iniciales de filtro',
        'Los ingresos solos no dan para vivir, es un ingreso complementario',
        'Las tareas y juegos anunciados suelen ser difíciles de completar en el tiempo dado',
      ],
      tips: 'Activa las notificaciones push y responde en cuanto lleguen: las plazas son limitadas. Con el tiempo, si el sistema detecta que eres un encuestado fiable y consistente, empezarás a recibir encuestas mejor pagadas (entre $1 y $7). Usa el programa de referidos: el 10% de cada encuesta completada por alguien a quien invites se acumula automáticamente en tu saldo.',
      ctaText: 'Empezar en Attapoll',
    },
    en: {
      tagline: 'The simplest survey app to earn money from your phone',
      intro:
        'Attapoll is a paid survey app available for iOS and Android. You can answer short surveys anytime and get paid via PayPal with no high minimum withdrawal requirements. With the right approach, earnings grow over time as the system recognizes your reliability as a respondent.',
      steps: [
        { title: 'Sign up for free', text: 'Download the app or access it from your browser and create an account with your email. You\'ll receive $0.50 as a welcome bonus directly in your balance.' },
        { title: 'Complete your profile in detail', text: 'Your profile is the most important step: the more data you include, the more relevant surveys you\'ll receive. Spend 10 minutes filling it in thoroughly from the start and keep it up to date.' },
        { title: 'Stay consistent in your answers', text: 'The system records your demographic profile. If you indicate an occupation, income level, or family situation, maintain that consistency across all surveys. Inconsistency is a frequent cause of disqualification.' },
        { title: 'Read each question carefully', text: 'Many surveys include attention-check questions to verify you\'re reading (e.g., "select option X from this list"). Rushing increases the risk of disqualification even near the end. Some platforms also track minimum response times.' },
        { title: 'Write meaningful answers', text: 'When a survey asks for free text, respond with coherent and relevant sentences. Nonsensical or overly short answers can trigger quality filters and void your participation.' },
        { title: 'Withdraw your earnings', text: 'Once you reach the minimum withdrawal (usually between $2 and $3), request payment via PayPal or gift cards. Payments are processed within 1 to 3 business days.' },
      ],
      pros: [
        'Very simple interface, perfect for beginners',
        'Low minimum withdrawal (between $2 and $3)',
        'Fast PayPal payouts',
        'Available on iOS and Android',
        'Survey availability and pay improve over time',
      ],
      cons: [
        'Limited number of surveys available each day',
        'Some surveys screen you out after initial filter questions',
        'Earnings alone are not enough to live on, it is supplemental income',
        'Advertised tasks and games are often hard to complete within the allotted time',
      ],
      tips: 'Enable push notifications and respond as soon as they arrive: spots are limited. Over time, if the system sees you as a reliable and consistent respondent, you\'ll start receiving better-paying surveys (between $1 and $7). Use the referral program: 10% of every survey completed by someone you invite accumulates automatically in your balance.',
      ctaText: 'Get started on Attapoll',
    },
  },

  swagbucks: {
    es: {
      tagline: 'Gana puntos con encuestas, compras y mucho más desde casa',
      intro:
        'Swagbucks es una de las plataformas de recompensas más grandes del mundo, con más de 20 millones de usuarios. Ganas puntos SB completando encuestas, haciendo compras en tiendas asociadas, jugando a juegos, respondiendo trivias y mucho más. Los puntos se convierten en efectivo por PayPal o gift cards de más de 50 tiendas. La clave está en combinar varias fuentes de puntos a diario.',
      steps: [
        { title: 'Crea tu cuenta y rellena tu perfil', text: 'Regístrate en swagbucks.com con tu correo. Antes de hacer nada, completa el perfil de encuestas en su totalidad: cuanto más preciso sea, mejores encuestas recibirás. Obtienes 300 SB de bienvenida al alcanzar los primeros SB ganados.' },
        { title: 'Establece una rutina diaria', text: 'Swagbucks tiene una lista de tareas diarias con objetivos concretos. Cumplirla cada día construye una racha que se convierte en un bono mensual de hasta 300 SB extra. Recuerda reclamarlo a principios de mes.' },
        { title: 'Juega al Swago cada vez que empiece', text: 'Swago es un tablero de bingo que aparece dos veces al mes durante una semana. Completarlo da entre 2.000 y 3.000 SB adicionales. Es una de las formas más rentables si ya tienes actividad regular en la plataforma.' },
        { title: 'Compra gift cards de tiendas que ya usas', text: 'En mygiftcardsplus.com (la misma empresa que Swagbucks) puedes comprar gift cards de tiendas habituales como Amazon, Lowes o supermercados con hasta un 10 o 20% de descuento y ganando SB al mismo tiempo. Es la forma más inteligente de rentabilizar compras que ibas a hacer de todas formas.' },
        { title: 'Instala la extensión SwagButton', text: 'SwagButton es una extensión para el navegador que detecta automáticamente cuando estás en una tienda asociada y te avisa del porcentaje de cashback disponible. Activarla no requiere esfuerzo y puede suponer SB significativos en compras grandes.' },
        { title: 'Explora las ofertas y los juegos', text: 'La sección de ofertas incluye tareas sin juegos (registros, pruebas gratuitas, servicios de delivery) que suelen dar buenos SB en poco tiempo. Las ofertas de juegos pagan más pero requieren completar hitos concretos y tienen periodos de espera de varios días antes de acreditarse.' },
        { title: 'Canjea tus puntos', text: 'Convierte tus SB en PayPal, gift cards de Amazon, Netflix, Starbucks y más de 50 tiendas. El mínimo de canje es de 300 SB (unos $3). Evita las tarjetas Mastercard prepago: varios usuarios reportan problemas de compatibilidad con tiendas online.' },
      ],
      pros: [
        'Muchas formas distintas de acumular puntos cada día',
        'El Swago y las rachas diarias dan bonos mensuales considerables',
        'Comprar gift cards descuentas compras que harías igualmente',
        'Plataforma consolidada con más de 10 años activa y pagos verificados',
        'App móvil y extensión de escritorio disponibles',
      ],
      cons: [
        'La interfaz puede resultar abrumadora al principio',
        'Muchas ofertas de juegos tienen periodos de espera de 10 a 30 días antes de acreditarse',
        'Las encuestas más rentables requieren un perfil específico',
        'Ganar demasiado rápido puede generar una revisión de cuenta temporal',
      ],
      tips: 'Responde los correos "This or That" que envía Swagbucks varias veces por semana: contestarlos activa un bono que aumenta las recompensas de tus siguientes 3 encuestas. Es un minuto de tiempo que puede duplicar lo que ganas en esas encuestas. Instala también la app separada de Swagbucks Live Trivia para participar en el juego nocturno de preguntas y ganar SB extra con los retos diarios.',
      ctaText: 'Empezar en Swagbucks',
    },
    en: {
      tagline: 'Earn points with surveys, shopping and much more from home',
      intro:
        'Swagbucks is one of the largest rewards platforms in the world, with over 20 million users. You earn SB points by completing surveys, shopping at partner stores, playing games, answering trivia, and much more. Points convert into cash via PayPal or gift cards from over 50 stores. The key is combining multiple earning sources on a daily basis.',
      steps: [
        { title: 'Create your account and fill in your profile', text: 'Sign up at swagbucks.com with your email. Before doing anything else, complete the survey profile in full: the more accurate it is, the better surveys you will receive. You get 300 SB as a welcome bonus once you hit your first SB earned.' },
        { title: 'Build a daily routine', text: 'Swagbucks has a daily task list with specific goals. Completing it every day builds a streak that converts into a monthly bonus of up to 300 extra SB. Remember to claim it at the start of each month.' },
        { title: 'Play Swago every time it runs', text: 'Swago is a bingo-style board that appears twice a month for one week. Completing it gives between 2,000 and 3,000 additional SB. It is one of the most profitable mechanics if you already have regular activity on the platform.' },
        { title: 'Buy gift cards for stores you already use', text: 'At mygiftcardsplus.com (the same company as Swagbucks) you can buy gift cards for everyday stores like Amazon, Home Depot, or grocery chains at up to 10 to 20% off while also earning SB. It is the smartest way to get value from purchases you were going to make anyway.' },
        { title: 'Install the SwagButton extension', text: 'SwagButton is a browser extension that automatically detects when you are on a partner store and alerts you to available cashback. Enabling it requires no effort and can mean significant SB on larger purchases.' },
        { title: 'Explore offers and games', text: 'The offers section includes non-game tasks (sign-ups, free trials, delivery services) that tend to give good SB in a short time. Game offers pay more but require completing specific milestones and have pending periods of several days before credits appear.' },
        { title: 'Redeem your points', text: 'Convert your SB into PayPal cash or gift cards for Amazon, Netflix, Starbucks, and 50+ stores. Minimum redemption is 300 SB (around $3). Avoid prepaid Mastercard options: several users report compatibility issues at online stores.' },
      ],
      pros: [
        'Many different ways to accumulate points every day',
        'Swago and daily streaks generate substantial monthly bonuses',
        'Buying gift cards discounts purchases you would make anyway',
        'Established platform with 10 years of operation and verified payments',
        'Mobile app and desktop browser extension available',
      ],
      cons: [
        'Interface can feel overwhelming at first',
        'Many game offers have pending periods of 10 to 30 days before crediting',
        'The most profitable surveys require a specific profile',
        'Earning too fast can trigger a temporary account review',
      ],
      tips: 'Reply to the "This or That" emails Swagbucks sends several times a week: answering them activates a bonus that increases your rewards on the next 3 surveys. It takes one minute and can double what you earn from those surveys. Also install the separate Swagbucks Live Trivia app to join the nightly trivia game and earn extra SB through daily challenges.',
      ctaText: 'Get started on Swagbucks',
    },
  },

  prolific: {
    es: {
      tagline: 'Estudios académicos reales con la mejor paga por hora',
      intro:
        'Prolific es la plataforma preferida por investigadores de universidades de todo el mundo para reclutar participantes. Los estudios son reales, bien explicados y con pago garantizado. La remuneración media ronda los $8 a $12 por hora, muy por encima de cualquier encuesta convencional. A diferencia de otras plataformas, Prolific toma la calidad de las respuestas muy en serio: mantener una buena tasa de aprobación es fundamental para seguir recibiendo estudios.',
      steps: [
        { title: 'Crea tu cuenta y espera la aprobación', text: 'Regístrate en prolific.com con tu correo. Prolific funciona con lista de espera en algunos países. Una vez dentro, el acceso es estable, así que merece la pena esperar.' },
        { title: 'Rellena la sección "About You" al 100%', text: 'Este paso es el más importante. Prolific filtra participantes según los datos del perfil, por lo que un perfil incompleto significa perderse la mayoría de estudios. Dedica 15 a 20 minutos a rellenarlo con honestidad y mantén esa consistencia en tus respuestas dentro de los estudios.' },
        { title: 'Empieza con estudios cortos para construir tu historial', text: 'Al principio, acepta estudios cortos aunque paguen poco. Construir una tasa de aprobación alta es prioritario porque un rechazo temprano puede afectar gravemente tu cuenta. Los estudios de un par de minutos son perfectos para esto.' },
        { title: 'Actúa rápido cuando aparezca un estudio', text: 'Prolific tiene más de 300.000 participantes activos y los estudios se llenan en minutos. Si ves varios disponibles al mismo tiempo, acepta primero el de mayor pago. Los demás probablemente ya no estarán cuando termines.' },
        { title: 'Lee con atención y no vayas con prisa', text: 'La mayoría de estudios incluyen preguntas de control para verificar que estás leyendo. Enviar respuestas demasiado rápido puede generar un rechazo automático. Tómate el tiempo necesario y responde con cuidado.' },
        { title: 'Devuelve los estudios que no funcionan bien', text: 'Si un estudio tiene fallos técnicos, está lleno o simplemente no te parece adecuado, devuélvelo con el botón de retorno. No hagas clic en "He terminado" si no has completado realmente el trabajo, ya que eso puede derivar en un rechazo.' },
        { title: 'Cobra por Circle', text: 'Prolific paga a través de Circle (antes Payoneer). Los pagos suelen procesarse en 1 a 2 días hábiles tras la aprobación del investigador.' },
      ],
      pros: [
        'Pago medio muy superior al de encuestas convencionales ($8 a $12 por hora)',
        'Estudios de calidad de universidades e instituciones reales',
        'Pago garantizado tras completar el estudio',
        'Gran variedad de temáticas (psicología, economía, salud, tecnología)',
        'Los estudios de IA son los mejor pagados y van en aumento',
      ],
      cons: [
        'Lista de espera para acceder a la plataforma en algunos países',
        'Un rechazo puede afectar tu cuenta significativamente, especialmente al principio',
        'La disponibilidad de estudios varía mucho según el país y el perfil',
        'Usar VPN o redes públicas puede provocar el bloqueo de la cuenta',
      ],
      tips: 'Instala la extensión Prolific Assistant para Chrome: envía alertas a Telegram cuando aparecen nuevos estudios, lo que te permite reaccionar desde el móvil sin estar mirando la pantalla constantemente. Si recibes un rechazo pronto, escribe al investigador con educación explicando que eres nuevo y pide que lo conviertan en retorno. Si no responde o crees que el rechazo es incorrecto, abre un ticket de soporte en lugar de insistir directamente.',
      ctaText: 'Empezar en Prolific',
    },
    en: {
      tagline: 'Real academic studies with the best hourly pay',
      intro:
        'Prolific is the preferred platform for researchers at universities worldwide to recruit participants. Studies are real, well-explained, and payment is guaranteed. Average earnings range from $8 to $12 per hour, far above any standard survey platform. Unlike other platforms, Prolific takes response quality very seriously: maintaining a good approval rate is essential to keep receiving studies.',
      steps: [
        { title: 'Create your account and wait for approval', text: 'Sign up at prolific.com with your email. Prolific uses a waitlist in some countries. Once you are in, access is stable, so it is worth the wait.' },
        { title: 'Fill in the "About You" section 100%', text: 'This is the most important step. Prolific filters participants based on profile data, so an incomplete profile means missing the majority of studies. Spend 15 to 20 minutes filling it in honestly and keep that consistency in your answers within studies.' },
        { title: 'Start with short studies to build your track record', text: 'In the beginning, accept short studies even if they pay little. Building a high approval rate is the priority because an early rejection can seriously affect your account. Studies that take a couple of minutes are perfect for this.' },
        { title: 'Act fast when a study appears', text: 'Prolific has over 300,000 active participants and studies fill up within minutes. If you see several available at the same time, accept the highest-paying one first. The others will likely be gone by the time you finish.' },
        { title: 'Read carefully and do not rush', text: 'Most studies include attention check questions to verify you are reading. Submitting answers too quickly can trigger automatic rejection. Take the time needed and respond thoughtfully.' },
        { title: 'Return studies that are not working properly', text: 'If a study has technical issues, is full, or simply does not seem right, return it using the return button. Do not click "I\'ve finished" if you have not actually completed the work, as this can lead to a rejection.' },
        { title: 'Get paid via Circle', text: 'Prolific pays through Circle (formerly Payoneer). Payments are usually processed within 1 to 2 business days after researcher approval.' },
      ],
      pros: [
        'Average pay far above standard surveys ($8 to $12 per hour)',
        'Quality studies from real universities and institutions',
        'Guaranteed payment after completing the study',
        'Wide variety of topics (psychology, economics, health, technology)',
        'AI studies are the highest-paying and growing in availability',
      ],
      cons: [
        'Waitlist to access the platform in some countries',
        'A rejection can significantly affect your account, especially early on',
        'Study availability varies greatly depending on country and profile',
        'Using a VPN or public networks can result in account suspension',
      ],
      tips: 'Install the Prolific Assistant Chrome extension: it sends alerts to Telegram when new studies appear, letting you respond from your phone without constantly watching the screen. If you receive an early rejection, write politely to the researcher explaining you are new and ask if they can convert it to a return instead. If they do not respond or you believe the rejection is wrong, open a support ticket rather than insisting directly.',
      ctaText: 'Get started on Prolific',
    },
  },

  respondent: {
    es: {
      tagline: 'Entrevistas de empresa con pagos de hasta $200 por sesión',
      intro:
        'Respondent conecta a profesionales con empresas y marcas que necesitan feedback cualitativo de alta calidad. Las sesiones son entrevistas, grupos focales o pruebas de producto de 30 a 90 minutos y pueden pagar entre $35 y $200 por hora. La disponibilidad varía bastante según el perfil y el país, pero quienes encajan con los estudios disponibles obtienen uno de los mejores pagos por hora de todo el sector.',
      steps: [
        { title: 'Crea tu perfil con el máximo detalle', text: 'Regístrate con tu correo o LinkedIn. Cuanta más información incluyas sobre tu sector, cargo, años de experiencia y habilidades concretas, más probabilidades tienes de aparecer en las búsquedas de los reclutadores. LinkedIn conectado añade credibilidad.' },
        { title: 'Aplica a hasta 5 proyectos al día', text: 'Respondent permite aplicar a 5 estudios diarios. Distribuye las aplicaciones a lo largo del día para no agotar el límite en un solo momento y no perderte proyectos que aparecen más tarde.' },
        { title: 'Escribe respuestas de aplicación detalladas', text: 'Muchos candidatos envían respuestas de una sola frase. Tomarte 2 o 3 minutos en responder con detalle y relevancia marca una diferencia real frente a la competencia. Los reclutadores leen esas respuestas para decidir a quién contactan.' },
        { title: 'Responde rápido cuando te contacten', text: 'Si un reclutador te escribe para confirmar disponibilidad, responde lo antes posible. Los proyectos tienen plazas limitadas y los participantes más rápidos en confirmar tienen ventaja.' },
        { title: 'Realiza la sesión', text: 'Las sesiones se realizan por videollamada (Zoom, Teams), en formato grabado o presencialmente según el proyecto. Duran entre 30 y 90 minutos. Algunos estudios son entrevistas con una persona real y otros son sesiones con IA.' },
        { title: 'Cobra a través de Tremendous', text: 'Tras la sesión, el pago se procesa en pocos días a través de Tremendous, que permite convertirlo en gift cards de muchas tiendas (Amazon, Sainsbury\'s, etc.). Para importes menores de $20 también puedes retirar directamente por PayPal.' },
      ],
      pros: [
        'Pagos entre los más altos del sector (mínimo $35 por hora)',
        'Proyectos con empresas reales y marcas reconocidas',
        'Variedad de formatos: entrevistas en vivo, sesiones grabadas y pruebas de producto',
        'Más oportunidades que en plataformas similares para perfiles técnicos',
        'Pago rápido, en pocos días tras completar la sesión',
      ],
      cons: [
        'La disponibilidad depende mucho del perfil y el país: algunos usuarios reciben pocas oportunidades',
        'El proceso de aplicación y selección puede tardar días',
        'Tremendous como sistema de pago puede ser menos práctico que PayPal para importes altos',
        'No es un ingreso constante, los proyectos llegan de forma irregular',
      ],
      tips: 'Los perfiles con experiencia en tecnología, marketing, recursos humanos, salud o finanzas acceden a los proyectos con mayor remuneración. Si llevas tiempo sin recibir oportunidades, revisa que tu perfil esté completamente actualizado y añade cualquier experiencia nueva que puedas tener. La constancia en aplicar cada día marca la diferencia a largo plazo.',
      ctaText: 'Empezar en Respondent',
    },
    en: {
      tagline: 'Company interviews paying up to $200 per session',
      intro:
        'Respondent connects professionals with companies and brands that need high-quality qualitative feedback. Sessions are interviews, focus groups, or product tests lasting 30 to 90 minutes and can pay between $35 and $200 per hour. Availability varies considerably depending on profile and country, but those who match available studies get one of the best hourly rates in the sector.',
      steps: [
        { title: 'Create your profile in maximum detail', text: 'Sign up with your email or LinkedIn. The more information you include about your industry, role, years of experience, and specific skills, the more likely you are to appear in recruiter searches. Connecting LinkedIn adds credibility.' },
        { title: 'Apply to up to 5 projects per day', text: 'Respondent allows up to 5 study applications per day. Spread your applications throughout the day rather than using them all at once, so you do not miss projects that appear later.' },
        { title: 'Write detailed application answers', text: 'Many candidates submit single-sentence responses. Taking 2 to 3 minutes to respond with detail and relevance makes a real difference against the competition. Recruiters read those answers to decide who to contact.' },
        { title: 'Respond quickly when contacted', text: 'If a recruiter messages you to confirm availability, reply as soon as possible. Projects have limited spots and participants who confirm faster have an advantage.' },
        { title: 'Attend the session', text: 'Sessions take place via video call (Zoom, Teams), in recorded format, or in person depending on the project. They last between 30 and 90 minutes. Some studies are interviews with a real person and others are sessions with an AI.' },
        { title: 'Get paid through Tremendous', text: 'After the session, payment is processed within a few days through Tremendous, which lets you convert it into gift cards from many stores (Amazon, etc.). For amounts under $20 you can also withdraw directly via PayPal.' },
      ],
      pros: [
        'Among the highest payouts in the sector (minimum $35 per hour)',
        'Projects with real companies and recognized brands',
        'Variety of formats: live interviews, recorded sessions, and product tests',
        'More opportunities than comparable platforms for technical profiles',
        'Fast payment, within a few days of completing the session',
      ],
      cons: [
        'Availability depends heavily on profile and country: some users receive few opportunities',
        'Application and selection process can take several days',
        'Tremendous as a payment system can be less convenient than PayPal for larger amounts',
        'Not a steady income stream: projects arrive irregularly',
      ],
      tips: 'Profiles with experience in technology, marketing, human resources, healthcare, or finance get access to the highest-paying projects. If you have been waiting a while without opportunities, review that your profile is fully up to date and add any new experience you may have. Applying consistently every day makes a difference over time.',
      ctaText: 'Get started on Respondent',
    },
  },

  outlier: {
    es: {
      tagline: 'Entrena modelos de IA para las mayores empresas tech del mundo',
      intro:
        'Outlier contrata colaboradores para evaluar y mejorar respuestas de inteligencia artificial. Trabajas de forma remota y flexible, revisando outputs de modelos de IA, escribiendo ejemplos de código o texto y puntuando respuestas. El pago es por hora y varía entre $15 y $50 según las habilidades requeridas. Es importante entender desde el principio que el trabajo es irregular: puede haber semanas muy activas seguidas de meses sin proyectos disponibles.',
      steps: [
        { title: 'Regístrate e indica todas tus habilidades', text: 'Completa el formulario de registro detallando todas tus habilidades: programación, matemáticas, ciencias, idiomas, redacción, derecho, contabilidad. Cuantas más incluyas, más proyectos podrás ver. Los perfiles con experiencia en dominios técnicos específicos consiguen proyectos mejor pagados.' },
        { title: 'Supera las pruebas de cualificación', text: 'Para cada proyecto deberás demostrar tu nivel con ejercicios de evaluación. Tómatelo con calma y prioriza la calidad sobre la rapidez. Una buena puntuación en el proceso inicial abre la puerta a proyectos con mejor remuneración.' },
        { title: 'Activa el seguimiento de proyectos disponibles', text: 'Los proyectos aparecen y desaparecen rápido del panel. Entra cada día, revisa si hay nuevas oportunidades y completa cualquier prueba de habilidades que aparezca aunque no haya proyectos activos en ese momento. Puede llevar días, semanas o incluso meses recibir el primer proyecto.' },
        { title: 'Trabaja con consistencia cuando haya tareas', text: 'No hay horarios fijos. Cuando un proyecto esté activo, trabaja con regularidad porque los proyectos pueden cerrarse sin previo aviso. El pago es preciso al tiempo trabajado, lo que es una ventaja real frente a otras plataformas.' },
        { title: 'Cobra quincenalmente', text: 'Los pagos se procesan cada dos semanas. La plataforma paga con exactitud por cada minuto de trabajo registrado.' },
      ],
      pros: [
        'Pago por hora muy superior al de encuestas (entre $15 y $50 por hora)',
        '100% remoto y sin horario fijo',
        'Pago exacto al tiempo trabajado, sin redondeos ni descuentos',
        'Los dominios técnicos especializados dan acceso a proyectos mejor pagados',
        'Comunidad activa que puede ayudar cuando empiezas',
      ],
      cons: [
        'El trabajo es irregular: puede haber meses sin proyectos disponibles',
        'Los proyectos pueden cerrarse en cualquier momento sin aviso',
        'Los perfiles generalistas tienen mucha competencia y menos trabajo disponible',
        'El proceso de incorporación puede tardar semanas o meses',
        'No es adecuado como única fuente de ingresos: necesitas otras plataformas como respaldo',
      ],
      tips: 'Trata Outlier como uno de varios ingresos paralelos, nunca como el único. Los contribuidores que más ganan suelen combinar Outlier con otras plataformas similares para no depender de los ciclos de trabajo. Si tienes conocimientos especializados en STEM, programación, derecho o contabilidad, centra tus evaluaciones en esos dominios: los proyectos especializados pagan considerablemente más que el trabajo generalista.',
      ctaText: 'Solicitar acceso a Outlier',
    },
    en: {
      tagline: 'Train AI models for the world\'s biggest tech companies',
      intro:
        'Outlier hires contributors to evaluate and improve artificial intelligence responses. You work remotely and flexibly, reviewing AI model outputs, writing code or text examples, and rating results. Pay ranges from $15 to $50 per hour depending on the required skills. It is important to understand from the start that the work is irregular: there can be very active weeks followed by months with no available projects.',
      steps: [
        { title: 'Register and list all your skills', text: 'Complete the registration form detailing all your skills: coding, math, science, languages, writing, law, accounting. The more you include, the more projects you will be able to see. Profiles with experience in specific technical domains get access to better-paid projects.' },
        { title: 'Pass the qualification tests', text: 'For each project you will need to demonstrate your level with assessment exercises. Take your time and prioritise quality over speed. A strong score in the initial process opens the door to higher-paying projects.' },
        { title: 'Monitor available projects daily', text: 'Projects appear and disappear from the dashboard quickly. Log in every day, check for new opportunities, and complete any skill tests that appear even when there are no active projects at the moment. It can take days, weeks, or even months to receive the first project.' },
        { title: 'Work consistently when tasks are available', text: 'There is no fixed schedule. When a project is active, work regularly because projects can close without notice. Payment is accurate to the time worked, which is a genuine advantage over other platforms.' },
        { title: 'Get paid bi-weekly', text: 'Payments are processed every two weeks. The platform pays with exact precision for every minute of recorded work.' },
      ],
      pros: [
        'Hourly pay far above surveys (between $15 and $50 per hour)',
        '100% remote with no fixed schedule',
        'Exact payment for time worked, with no rounding or deductions',
        'Specialised technical domains give access to higher-paying projects',
        'Active community that can help when you are starting out',
      ],
      cons: [
        'Work is irregular: there can be months with no available projects',
        'Projects can close at any time without notice',
        'Generalist profiles face heavy competition and less available work',
        'The onboarding process can take weeks or months',
        'Not suitable as a sole income source: you need other platforms as backup',
      ],
      tips: 'Treat Outlier as one of several parallel income streams, never as the only one. The highest earners typically combine Outlier with other similar platforms to avoid depending on work cycles. If you have specialist knowledge in STEM, coding, law, or accounting, focus your assessments on those domains: specialised projects pay considerably more than generalist work.',
      ctaText: 'Apply for Outlier access',
    },
  },

  mercor: {
    es: {
      tagline: 'Trabajo remoto real con empresas de todo el mundo',
      intro:
        'Mercor es una plataforma que conecta a profesionales con proyectos de entrenamiento de IA y trabajo remoto especializado. Los proyectos son más complejos que la anotación básica, lo que se traduce en mejor remuneración. El proceso desde la aplicación hasta el primer proyecto puede durar semanas o meses, por lo que es importante tener paciencia y mantener la constancia.',
      steps: [
        { title: 'Crea un perfil sólido y completo', text: 'Sube un CV actualizado con tu historial profesional claro y las habilidades bien descritas. Si tienes LinkedIn, asegúrate de que esté completo: historial laboral con resultados concretos, habilidades con endorsements y cualquier certificación o publicación relevante. Los proyectos con dominio especializado (sanidad, derecho, finanzas, ingeniería) reciben más ofertas que los perfiles generalistas.' },
        { title: 'Aplica a posiciones para las que realmente calificas', text: 'Mercor tiene proyectos complejos que requieren experiencia real. Aplicar a todo sin criterio es menos efectivo que enfocarse en las posiciones donde tu perfil encaja. Lee bien los requisitos antes de aplicar.' },
        { title: 'Completa las evaluaciones de habilidades', text: 'Dentro de tu perfil de Mercor hay evaluaciones disponibles. Completarlas mejora tu visibilidad ante los equipos de proyecto y puede acelerar que te lleguen ofertas.' },
        { title: 'Trata la entrevista como una entrevista real', text: 'Si te llaman a una entrevista, prepárala como lo harías con cualquier empresa. Responde con claridad, sé honesto sobre tu experiencia y muestra interés genuino por el proyecto. No hay fórmulas secretas: la comunidad confirma que las entrevistas exitosas son simplemente las bien preparadas.' },
        { title: 'Trabaja con calidad y mantente activo', text: 'Los buenos resultados en un proyecto abren la puerta a ofertas instantáneas en proyectos posteriores. Algunos profesionales con buenas evaluaciones dejan de tener que aplicar porque los propios equipos de proyecto los contactan directamente.' },
        { title: 'Cobra mensualmente', text: 'Los pagos son mensuales con salarios competitivos a nivel internacional. Mercor gestiona los contratos y la facturación.' },
      ],
      pros: [
        'Proyectos mejor pagados que la anotación básica de IA',
        '100% remoto desde cualquier lugar del mundo',
        'Los buenos resultados generan ofertas instantáneas en proyectos futuros',
        'Mercor gestiona contratos y facturación',
        'Variedad de dominios: tecnología, sanidad, derecho, finanzas y más',
      ],
      cons: [
        'El proceso desde la aplicación hasta el primer proyecto puede tardar meses',
        'Requiere inglés fluido para la mayoría de proyectos',
        'No todos los países tienen la misma disponibilidad de proyectos',
        'Los proyectos son por contrato y no garantizan continuidad',
      ],
      tips: 'La experiencia de la comunidad muestra que Mercor también encuentra a los candidatos: si tu perfil es sólido y has tenido buenos resultados en proyectos anteriores, pueden contactarte directamente con ofertas instantáneas sin que tengas que aplicar. Mientras esperas, aplica también en otras plataformas similares para no depender de un solo canal.',
      ctaText: 'Aplicar en Mercor',
    },
    en: {
      tagline: 'Real remote work with companies around the world',
      intro:
        'Mercor is a platform that connects professionals with AI training projects and specialised remote work. Projects are more complex than basic annotation, which translates into better pay. The process from application to first project can take weeks or months, so patience and consistency are important.',
      steps: [
        { title: 'Build a strong, complete profile', text: 'Upload an up-to-date CV with a clear professional history and well-described skills. If you have LinkedIn, make sure it is complete: work history with concrete results, skills with endorsements, and any relevant certifications or publications. Profiles with a specialised domain (healthcare, law, finance, engineering) receive more offers than generalist profiles.' },
        { title: 'Apply to positions you actually qualify for', text: 'Mercor has complex projects that require real experience. Applying to everything without criteria is less effective than focusing on positions where your profile fits. Read the requirements carefully before applying.' },
        { title: 'Complete the skills assessments', text: 'Within your Mercor profile there are assessments available. Completing them improves your visibility to project teams and can speed up receiving offers.' },
        { title: 'Treat the interview like a real interview', text: 'If you are called for an interview, prepare for it as you would with any company. Answer clearly, be honest about your experience, and show genuine interest in the project. There are no secret formulas: the community confirms that successful interviews are simply well-prepared ones.' },
        { title: 'Work with quality and stay active', text: 'Good results in one project open the door to instant offers on subsequent projects. Some professionals with strong evaluations stop having to apply because project teams contact them directly.' },
        { title: 'Get paid monthly', text: 'Payments are monthly with internationally competitive salaries. Mercor handles contracts and billing.' },
      ],
      pros: [
        'Better-paid projects than basic AI annotation',
        '100% remote from anywhere in the world',
        'Good results generate instant offers on future projects',
        'Mercor handles contracts and billing',
        'Variety of domains: technology, healthcare, law, finance, and more',
      ],
      cons: [
        'The process from application to first project can take months',
        'Fluent English required for most projects',
        'Not all countries have the same project availability',
        'Projects are contract-based and do not guarantee continuity',
      ],
      tips: 'Community experience shows that Mercor also finds candidates: if your profile is strong and you have had good results in previous projects, they may contact you directly with instant offers without you having to apply. While you wait, apply on other similar platforms as well to avoid depending on a single channel.',
      ctaText: 'Apply on Mercor',
    },
  },

  gemsloot: {
    es: {
      tagline: 'Gana dinero jugando a juegos y completando ofertas desde cualquier dispositivo',
      intro:
        'Gemsloot es una plataforma de recompensas (GPT) donde ganas dinero instalando juegos, completando hitos en partidas, haciendo tareas sencillas y respondiendo encuestas. Las empresas pagan a Gemsloot por promocionar sus apps y juegos, y Gemsloot reparte aproximadamente el 80% de ese pago contigo. Compatible con móvil y escritorio, disponible en todo el mundo aunque la disponibilidad de ofertas varía según el país.',
      steps: [
        { title: 'Regístrate y recibe tu caja de bienvenida', text: 'Crea tu cuenta en gemsloot.com. Al registrarte recibes cajas gratuitas con premios que pueden ir desde $0.05 hasta $250. No necesitas tarjeta ni datos bancarios para empezar.' },
        { title: 'Explora el sistema Ascend', text: 'En Recompensas > Ascend encontrarás una lista de juegos para instalar en iOS o Android. Instalar 5 juegos da $5, y hay alrededor de 40 juegos disponibles en cada plataforma. Es una de las formas más directas de acumular dinero al principio.' },
        { title: 'Prioriza las ofertas de mayor pago', text: 'Antes de empezar cualquier oferta, revisa cuántos usuarios la han completado y cómo la valoran. Gemsloot muestra esa información de forma transparente junto a cada tarea. Las ofertas de juegos de escritorio (PC) suelen pagar más que las móviles.' },
        { title: 'Completa hitos de progresión en juegos', text: 'Las ofertas del tipo "llega al nivel X" o "completa X batallas" son las más rentables. Planifícalas antes de instalar el juego para calcular el tiempo necesario frente al pago.' },
        { title: 'Mantén tu racha diaria', text: 'Conectarte cada día activa las cajas de racha de 7 días. El día 7 hay posibilidad de ganar hasta $1.000. Además, las rachas largas desbloquean recompensas progresivas.' },
        { title: 'Retira tus ganancias', text: 'Puedes retirar desde $0.50 en criptomonedas (Litecoin sin comisión) o desde $3 por PayPal (con un 5% de comisión). Las gift cards de Amazon, Steam o Roblox son otra opción. Los pagos se procesan normalmente en pocas horas.' },
      ],
      pros: [
        'Transparencia: puedes ver pruebas de pago de otros usuarios antes de empezar una oferta',
        'Los pagos llegan el mismo día en la mayoría de los casos',
        'Reparte hasta el 80% del pago de las ofertas, por encima de otras plataformas',
        'Múltiples opciones de cobro: PayPal, cripto y gift cards',
        'Disponible en todo el mundo con app nativa para Android',
      ],
      cons: [
        'Las ofertas más rentables requieren horas o días de juego constante',
        'PayPal tiene una comisión del 5%, la cripto o gift cards son mejor opción',
        'Algunas ofertas no se acreditan correctamente (normal en plataformas de offerwalls)',
        'Las encuestas son irregulares y menos rentables que las ofertas de juegos',
        'La disponibilidad de ofertas varía bastante según el país',
      ],
      tips: 'Antes de instalar cualquier juego, busca reseñas de esa oferta concreta en la comunidad de Gemsloot o en Reddit. Saber qué estrategia usan otros para completarla rápido puede ahorrarte mucho tiempo. Si tienes tanto un dispositivo Android como iOS, puedes doblar las ganancias del sistema Ascend instalando los juegos en ambos.',
      ctaText: 'Empezar en Gemsloot',
    },
    en: {
      tagline: 'Earn money playing games and completing offers from any device',
      intro:
        'Gemsloot is a GPT (get-paid-to) platform where you earn money by installing games, completing in-game milestones, doing simple tasks, and answering surveys. Companies pay Gemsloot to promote their apps and games, and Gemsloot passes approximately 80% of that payout to you. Available on mobile and desktop, worldwide, though offer availability varies by country.',
      steps: [
        { title: 'Sign up and get your welcome case', text: 'Create your account at gemsloot.com. When you register you receive free cases with prizes ranging from $0.05 to $250. No card or bank details needed to get started.' },
        { title: 'Explore the Ascend system', text: 'Under Rewards > Ascend you will find a list of games to install on iOS or Android. Installing 5 games pays $5, and there are around 40 games available on each platform. It is one of the most straightforward ways to build up earnings early on.' },
        { title: 'Prioritise higher-paying offers', text: 'Before starting any offer, check how many users have completed it and how they rated it. Gemsloot shows that information transparently alongside each task. Desktop (PC) game offers tend to pay more than mobile ones.' },
        { title: 'Complete game progression milestones', text: '"Reach level X" or "complete X battles" offers are the most profitable. Plan them before installing a game so you can calculate the time needed against the payout.' },
        { title: 'Keep your daily streak going', text: 'Logging in every day activates 7-day streak boxes. On day 7 there is a chance to win up to $1,000. Longer streaks also unlock progressive rewards along the way.' },
        { title: 'Withdraw your earnings', text: 'You can withdraw from $0.50 in cryptocurrency (Litecoin with no fee) or from $3 via PayPal (which charges a 5% fee). Gift cards for Amazon, Steam, or Roblox are another option. Payments are usually processed within a few hours.' },
      ],
      pros: [
        'Transparency: see proof of payment from other users before starting an offer',
        'Payments arrive the same day in most cases',
        'Passes up to 80% of offer payouts to users, above many competing platforms',
        'Multiple payout options: PayPal, crypto, and gift cards',
        'Available worldwide with a native Android app',
      ],
      cons: [
        'The most profitable offers require hours or days of steady gameplay',
        'PayPal charges a 5% fee; crypto or gift cards are better value',
        'Some offers do not track correctly (normal for offerwall platforms)',
        'Surveys are inconsistent and less profitable than game offers',
        'Offer availability varies considerably depending on your country',
      ],
      tips: 'Before installing any game, look up reviews of that specific offer in the Gemsloot community or on Reddit. Knowing what strategy others use to complete it quickly can save you a lot of time. If you have both an Android and an iOS device, you can double your Ascend earnings by installing the games on both.',
      ctaText: 'Get started on Gemsloot',
    },
  },

  freecash: {
    es: {
      tagline: 'La plataforma GPT más grande del mundo con pagos verificados por miles de usuarios',
      intro:
        'Freecash es una de las plataformas de recompensas más grandes del sector, con una comunidad activa que verifica pagos constantemente. Ganas dinero jugando a juegos móviles, completando hitos en partidas, respondiendo encuestas, probando apps y aprovechando el cashback de compras. Puedes retirar por criptomonedas, gift cards o PayPal.',
      steps: [
        { title: 'Crea tu cuenta y completa tu perfil', text: 'Regístrate en freecash.com. Antes de nada, rellena tu perfil y datos demográficos al completo: es lo que determina qué encuestas y ofertas recibes. Un perfil incompleto reduce bastante la cantidad y calidad de oportunidades disponibles.' },
        { title: 'Empieza por las secciones de mayor pago', text: 'Revisa las secciones "Featured" y "High Paying" cada vez que entres. Las mejores ofertas aparecen de forma aleatoria a lo largo del día, por lo que vale la pena conectarse 2 o 3 veces en lugar de revisarlo solo una vez.' },
        { title: 'Completa hitos de progresión en juegos', text: 'Las ofertas del tipo "llega al nivel X" son las más rentables de la plataforma y pagan considerablemente más que las encuestas. Planifica la oferta antes de instalar el juego para calcular el tiempo necesario frente al pago.' },
        { title: 'Mantén tu racha diaria y completa Quests', text: 'Conectarte cada día acumula monedas extra a través de las rachas. Además, la sección Quests ofrece bonos puntuales por completar tareas concretas. Vale la pena revisarla con regularidad porque las oportunidades cambian.' },
        { title: 'Aprovecha los boosts de offerwall y los códigos', text: 'Freecash aumenta periódicamente las recompensas de proveedores concretos (como Torox o RevU) hasta un 10 o 30% por las mismas tareas. Revisa la lista de offerwalls con regularidad para detectar estos momentos. Sigue a Freecash en redes sociales para conseguir códigos de bonificación que puedes añadir en la sección Rewards.' },
        { title: 'Retira sin comisiones', text: 'PayPal tiene una comisión significativa en Freecash (por ejemplo, en un retiro de $5 solo recibes unos $3.75). Las criptomonedas y las gift cards no tienen ese coste, así que son la opción más eficiente para retirar lo que has ganado.' },
      ],
      pros: [
        'Comunidad enorme con pagos verificados públicamente',
        'El tablero de líderes permite ver qué ofertas están creditando bien antes de empezar',
        'Cashback de compras disponible en algunos países (similar a Rakuten)',
        'Múltiples opciones de cobro: cripto, gift cards y PayPal',
        'Los Quests y las rachas añaden ingresos extra con poco esfuerzo',
      ],
      cons: [
        'PayPal tiene comisiones altas: mejor usar cripto o gift cards',
        'Los juegos más rentables requieren días o semanas de dedicación',
        'Las encuestas son irregulares y dependen mucho del perfil y el país',
        'Usar VPN provoca el bloqueo permanente de la cuenta',
      ],
      tips: 'Usa el tablero de líderes a tu favor: muchos perfiles de usuarios top son públicos y puedes ver exactamente qué ofertas están completando. Es la mejor forma de encontrar tareas que estén creditando bien en ese momento sin perder tiempo probando las que no funcionan.',
      ctaText: 'Empezar en Freecash',
    },
    en: {
      tagline: 'The largest GPT platform in the world with payments verified by thousands of users',
      intro:
        'Freecash is one of the largest rewards platforms in the sector, with an active community that constantly verifies payments. You earn money by playing mobile games, completing in-game milestones, answering surveys, testing apps, and using shopping cashback. You can withdraw via cryptocurrency, gift cards, or PayPal.',
      steps: [
        { title: 'Create your account and complete your profile', text: 'Sign up at freecash.com. First thing, fill in your profile and demographics in full: this determines which surveys and offers you receive. An incomplete profile noticeably reduces the quantity and quality of available opportunities.' },
        { title: 'Start with the highest-paying sections', text: 'Check the "Featured" and "High Paying" sections every time you log in. The best offers appear randomly throughout the day, so it is worth checking in 2 or 3 times rather than just once.' },
        { title: 'Complete game progression milestones', text: '"Reach level X" offers are the most profitable on the platform and pay considerably more than surveys. Plan the offer before installing the game so you can calculate the time needed against the payout.' },
        { title: 'Keep your daily streak and complete Quests', text: 'Logging in every day builds extra coins through streaks. The Quests section also offers occasional bonuses for completing specific tasks. It is worth checking regularly because opportunities change.' },
        { title: 'Catch offerwall boosts and bonus codes', text: 'Freecash periodically increases rewards from specific providers (such as Torox or RevU) by up to 10 to 30% for the same tasks. Check the offerwall list regularly to catch these moments. Follow Freecash on social media to get bonus codes you can add in the Rewards section.' },
        { title: 'Withdraw without fees', text: 'PayPal carries a significant fee on Freecash (for example, a $5 withdrawal only nets around $3.75). Cryptocurrency and gift cards do not have that cost, so they are the most efficient option for withdrawing your earnings.' },
      ],
      pros: [
        'Huge community with publicly verified payments',
        'Leaderboard lets you see which offers are crediting well before you start',
        'Shopping cashback available in some countries (similar to Rakuten)',
        'Multiple payout options: crypto, gift cards, and PayPal',
        'Quests and streaks add extra earnings with little effort',
      ],
      cons: [
        'PayPal has high fees: better to use crypto or gift cards',
        'The most profitable games require days or weeks of dedicated play',
        'Surveys are inconsistent and depend heavily on profile and country',
        'Using a VPN results in permanent account suspension',
      ],
      tips: 'Use the leaderboard to your advantage: many top user profiles are public and you can see exactly which offers they are completing. It is the best way to find tasks that are crediting well at that moment without wasting time on ones that are not working.',
      ctaText: 'Get started on Freecash',
    },
  },

  shutterstock: {
    es: {
      tagline: 'Vende tus fotos y vídeos a millones de compradores en todo el mundo',
      intro:
        'Shutterstock es una de las plataformas de contenido stock más grandes del mundo, con millones de compradores activos entre agencias, diseñadores y empresas. Cada vez que alguien descarga tu foto, vector o vídeo, ganas una comisión automática. Los primeros ingresos son modestos y requieren paciencia, pero con volumen y estrategia el ingreso se vuelve consistente con el tiempo.',
      steps: [
        { title: 'Regístrate como colaborador', text: 'Entra en submit.shutterstock.com y crea tu cuenta. El proceso es gratuito y no requiere aprobación previa.' },
        { title: 'Sube contenido cotidiano y específico, no solo paisajes bonitos', text: 'Contra lo que podría parecer, las fotos de objetos del día a día venden mucho mejor que los paisajes espectaculares: una bebida sobre una mesa, alimentos a medias, texturas, productos concretos. Los temas saturados como flores y atardeceres tienen demasiada competencia. Piensa en lo que es único en tu entorno o accesible solo para ti.' },
        { title: 'Trabaja bien los metadatos', text: 'El título y las palabras clave determinan si alguien encuentra tu imagen. Usa entre 15 y 50 palabras clave relevantes y un título descriptivo. Si no te encuentran, no te compran, independientemente de la calidad de la foto.' },
        { title: 'Sube contenido de forma constante', text: 'No hay un número mínimo, pero la regularidad importa. Sube todo lo que tengas, incluso las fotos que consideras mediocres: lo que menos esperas es a veces lo que más vende. Las imágenes rechazadas para el portfolio principal pueden acabar en el Data Marketplace, donde generan pequeñas comisiones periódicas del programa de entrenamiento de IA.' },
        { title: 'Diversifica en otras plataformas', text: 'Muchos contribuidores con experiencia obtienen más ingresos en Adobe Stock y en iStock/Getty que en Shutterstock. Las comisiones de Adobe son considerablemente más altas por descarga. Subir el mismo contenido a varias plataformas multiplica las posibilidades sin esfuerzo adicional.' },
        { title: 'Cobra mensualmente', text: 'Las comisiones se acumulan cada mes y se pagan por PayPal o Payoneer cuando superas el mínimo de $35.' },
      ],
      pros: [
        'Ingresos pasivos una vez subido el contenido',
        'Base de compradores enorme a nivel mundial',
        'Aceptan fotos, ilustraciones, vectores, vídeos e imágenes de IA declaradas',
        'Puedes subir el mismo contenido que en otras plataformas sin exclusividad',
        'El Data Marketplace genera ingresos adicionales por entrenamiento de IA',
      ],
      cons: [
        'Las comisiones por descarga son bajas comparadas con Adobe Stock',
        'Los ingresos han disminuido en los últimos años según contribuidores veteranos',
        'Categorías populares como flores, paisajes y personas genéricas están saturadas',
        'El primer año los ingresos son modestos hasta construir volumen',
      ],
      tips: 'Distribuye tu contenido en varias plataformas desde el principio. Adobe Stock, iStock/Getty y Shutterstock tienen bases de compradores distintas y algunas imágenes venden mucho más en una que en otra. Subir a las tres a la vez maximiza los ingresos sin coste adicional.',
      ctaText: 'Empezar a vender en Shutterstock',
    },
    en: {
      tagline: 'Sell your photos and videos to millions of buyers worldwide',
      intro:
        'Shutterstock is one of the world\'s largest stock content platforms, with millions of active buyers including agencies, designers, and businesses. Every time someone downloads your photo, vector, or video, you earn an automatic commission. First earnings are modest and require patience, but with volume and strategy income becomes consistent over time.',
      steps: [
        { title: 'Register as a contributor', text: 'Go to submit.shutterstock.com and create your account. The process is free and requires no prior approval.' },
        { title: 'Upload everyday and specific content, not just beautiful scenery', text: 'Contrary to what you might expect, photos of everyday objects sell far better than spectacular landscapes: a drink on a table, half-eaten food, textures, specific products. Saturated topics like flowers and sunsets have too much competition. Think about what is unique in your surroundings or only accessible to you.' },
        { title: 'Work on your metadata carefully', text: 'Titles and keywords determine whether anyone finds your image. Use 15 to 50 relevant keywords and a descriptive title. If they cannot find you, they will not buy from you, regardless of photo quality.' },
        { title: 'Upload content consistently', text: 'There is no minimum number, but regularity matters. Upload everything you have, even photos you consider mediocre: what you least expect is sometimes what sells most. Images rejected from the main portfolio may end up in the Data Marketplace, where they generate small periodic commissions through the AI training program.' },
        { title: 'Diversify across other platforms', text: 'Many experienced contributors earn more on Adobe Stock and iStock/Getty than on Shutterstock. Adobe commissions are considerably higher per download. Uploading the same content to multiple platforms multiplies opportunities without additional effort.' },
        { title: 'Get paid monthly', text: 'Commissions accumulate each month and are paid via PayPal or Payoneer when you exceed the $35 minimum.' },
      ],
      pros: [
        'Passive income once content is uploaded',
        'Enormous worldwide buyer base',
        'Accepts photos, illustrations, vectors, videos, and declared AI-generated images',
        'You can upload the same content as on other platforms without exclusivity',
        'Data Marketplace generates additional income from AI training',
      ],
      cons: [
        'Commissions per download are lower compared to Adobe Stock',
        'Earnings have declined in recent years according to veteran contributors',
        'Popular categories like flowers, landscapes, and generic people are oversaturated',
        'First-year earnings are modest until you build volume',
      ],
      tips: 'Distribute your content across multiple platforms from the start. Adobe Stock, iStock/Getty, and Shutterstock have different buyer bases and some images sell far better on one than another. Uploading to all three at once maximises income at no extra cost.',
      ctaText: 'Start selling on Shutterstock',
    },
  },

  'adobe-stock': {
    es: {
      tagline: 'Vende tu contenido al ecosistema creativo más grande del mundo',
      intro:
        'Adobe Stock es la biblioteca de recursos creativos integrada en todo el ecosistema Adobe (Photoshop, Illustrator, Premiere). Millones de creativos compran directamente desde las apps de Adobe, con comisiones de entre el 33% y el 35% por descarga. Los ingresos son lentos al principio y se aceleran con el tiempo a medida que el portfolio crece y las imágenes antiguas siguen generando descargas.',
      steps: [
        { title: 'Regístrate como contribuidor gratis', text: 'Entra en contributor.stock.adobe.com y crea tu cuenta. No necesitas suscripción de Adobe para subir contenido. El registro es gratuito y la aprobación inicial es rápida.' },
        { title: 'Investiga la demanda antes de crear', text: 'Adobe Stock es un negocio de producto, no de arte. Los compradores buscan imágenes concretas para proyectos concretos. Usa Google Trends para identificar temas en auge y comprueba si la plataforma ya tiene mucho contenido de ese tipo. Las mejores oportunidades están donde hay demanda pero poca oferta.' },
        { title: 'Crea contenido útil, no solo bonito', text: 'Las fotos cotidianas y funcionales venden mucho más que los paisajes espectaculares. Una reunión de trabajo, alguien haciendo deporte, texturas, escenas de la vida diaria. Piensa en lo que una agencia de marketing necesitaría para su próxima campaña.' },
        { title: 'Trabaja los metadatos con el mismo cuidado que el contenido', text: 'El título y las palabras clave son tu SEO dentro de la plataforma. Un título efectivo combina lo que se ve en la imagen con el concepto que el comprador busca (por ejemplo: "terapeuta tomando notas durante sesión de consejería, apoyo en salud mental"). Sin buena metadata, la imagen es invisible aunque sea excelente.' },
        { title: 'Sube con regularidad y especialízate en 2 o 3 nichos', text: '100 imágenes bien enfocadas en un nicho específico generan más ingresos que 500 imágenes dispersas sin criterio. La constancia importa: cada imagen nueva se acumula sobre las anteriores. El contenido estacional debe subirse con al menos un mes de antelación.' },
        { title: 'Cobra mensualmente', text: 'Las comisiones se pagan el mes siguiente a la descarga por PayPal o Skrill. El mínimo de pago es de $25.' },
      ],
      pros: [
        'Comisiones entre las más altas del sector (33 a 35% por descarga)',
        'Las imágenes antiguas siguen generando ingresos pasivos indefinidamente',
        'Acceso directo a millones de creativos dentro de las apps de Adobe',
        'Acepta fotos, vídeos, vectores, ilustraciones e imágenes de IA declaradas',
        'Puedes subir el mismo contenido que en otras plataformas sin exclusividad',
      ],
      cons: [
        'Los primeros meses los ingresos son muy bajos (paciencia de 3 a 6 meses)',
        'La metadata lleva tiempo y es indispensable hacerla bien en cada imagen',
        'La competencia ha aumentado con el contenido generado por IA',
        'El mínimo de retiro de $25 es más alto que en Shutterstock',
      ],
      tips: 'Estudia los portfolios de los contribuidores más descargados de tu nicho en el portal de Adobe (contributor.stock.adobe.com/insights/best/contributors). Ver qué keywords y títulos usan los mejores en tu categoría acelera el aprendizaje considerablemente. Los creativos de Adobe buscan assets muy específicos: mockups, texturas, ilustraciones vectoriales y escenas funcionales que encajen en proyectos reales.',
      ctaText: 'Empezar a vender en Adobe Stock',
    },
    en: {
      tagline: 'Sell your content to the world\'s largest creative ecosystem',
      intro:
        'Adobe Stock is the creative asset library integrated across the entire Adobe ecosystem (Photoshop, Illustrator, Premiere). Millions of creatives buy directly within Adobe apps, with commissions of 33 to 35% per download. Income is slow at first and accelerates over time as the portfolio grows and older images keep generating downloads.',
      steps: [
        { title: 'Register as a contributor for free', text: 'Go to contributor.stock.adobe.com and create your account. You do not need an Adobe subscription to upload content. Registration is free and initial approval is quick.' },
        { title: 'Research demand before creating', text: 'Adobe Stock is a product business, not an art business. Buyers search for specific images for specific projects. Use Google Trends to identify rising topics and check whether the platform already has a lot of content on that theme. The best opportunities are where there is demand but low supply.' },
        { title: 'Create useful content, not just beautiful content', text: 'Functional everyday photos sell far more than spectacular landscapes. A work meeting, someone exercising, textures, scenes from daily life. Think about what a marketing agency would need for their next campaign.' },
        { title: 'Work on metadata with the same care as the content', text: 'Your title and keywords are your SEO within the platform. An effective title combines what is visible in the image with the concept the buyer is searching for (for example: "therapist taking notes during counseling session mental health support"). Without good metadata, the image is invisible regardless of its quality.' },
        { title: 'Upload regularly and specialise in 2 or 3 niches', text: '100 well-focused images in a specific niche generate more income than 500 scattered images without a strategy. Consistency matters: each new image builds on the previous ones. Seasonal content should go up at least a month in advance.' },
        { title: 'Get paid monthly', text: 'Commissions are paid the month after the download via PayPal or Skrill. The minimum payment threshold is $25.' },
      ],
      pros: [
        'Among the highest commissions in the industry (33 to 35% per download)',
        'Old images keep generating passive income indefinitely',
        'Direct access to millions of creatives within Adobe apps',
        'Accepts photos, videos, vectors, illustrations, and declared AI-generated images',
        'You can upload the same content as on other platforms without exclusivity',
      ],
      cons: [
        'First months earnings are very low (expect 3 to 6 months before real income)',
        'Metadata takes time and must be done well for every single image',
        'Competition has increased with AI-generated content',
        'Minimum withdrawal of $25 is higher than Shutterstock',
      ],
      tips: 'Study the portfolios of the most-downloaded contributors in your niche in the Adobe contributor portal (contributor.stock.adobe.com/insights/best/contributors). Seeing what keywords and titles the top performers use in your category accelerates learning considerably. Adobe creatives look for very specific assets: mockups, textures, vector illustrations, and functional scenes that fit real projects.',
      ctaText: 'Start selling on Adobe Stock',
    },
  },

  honeygain: {
    es: {
      tagline: 'Ingresos completamente pasivos compartiendo el ancho de banda que no usas',
      intro:
        'Honeygain es una aplicación que convierte tu conexión a internet en una pequeña fuente de ingresos pasivos. Funciona en segundo plano en tu ordenador o móvil y comparte el ancho de banda que no estás utilizando con redes de distribución de contenido e inteligencia empresarial. No hay tareas, no hay encuestas, no hay nada que hacer: instalas, olvidas y cobras. La trampa honesta es que con un solo dispositivo los ingresos son modestos, así que conviene tener claras las expectativas desde el principio.',
      steps: [
        { title: 'Regístrate y obtén tu bonus de $5', text: 'Crea tu cuenta en honeygain.com. Al registrarte desde un enlace de referido recibes $5 directamente en tu saldo, lo que reduce a la mitad el tiempo necesario para llegar al primer pago. Usa un correo que revises habitualmente porque los pagos requieren verificación por email.' },
        { title: 'Descarga e instala la app en los dispositivos que ya tienes encendidos', text: 'Honeygain está disponible para Windows, macOS, Linux y Android. Instálala en todos los equipos que ya dejes encendidos habitualmente: el ordenador de casa, el portátil, el móvil que tienes cargando. No tiene sentido encender un dispositivo extra solo para esto, ya que el gasto de electricidad superaría las ganancias.' },
        { title: 'Déjala activa en segundo plano y no la toques', text: 'Una vez instalada, Honeygain se ejecuta sola. No necesitas interactuar con ella. El único requisito es que el dispositivo esté conectado a internet. Los ingresos se acumulan de forma continua según la demanda de tu zona IP, que varía según el día y la hora.' },
        { title: 'Activa Content Delivery si está disponible en tu país', text: 'Content Delivery es una función adicional que aumenta significativamente la velocidad de ganancia al permitir un uso más intensivo de tu ancho de banda. Está disponible en determinados países y conexiones. Puedes activarla desde el panel de control de la app. Algunos usuarios prefieren no usarla si tienen datos limitados, ya que consume más.' },
        { title: 'Abre el Lucky Pot cada día', text: 'Honeygain incluye un Lucky Pot diario que da entre 10 y 50 créditos extra al abrirlo. Es un gesto de 5 segundos que puede sumar entre $1 y $2 al mes sin esfuerzo adicional. Entra a la app una vez al día y abre el bote.' },
        { title: 'Elige tu método de cobro y retira cuando alcances el mínimo', text: 'El mínimo de retiro por PayPal es de $20. Si no te importa recibir criptomonedas, puedes activar el modo JumpTask (JMPT), que tiene un umbral mínimo de tan solo $0.50 y además ofrece un bonus del 10% sobre tus ganancias. Si no tienes experiencia con cripto, quédate con PayPal.' },
      ],
      pros: [
        '100% pasivo, no requiere ninguna acción diaria tras la instalación',
        'Compatible con Windows, macOS, Linux y Android',
        'Funciona en varios dispositivos a la vez, multiplicando las ganancias',
        '$5 de bienvenida que reducen el tiempo hasta el primer pago',
        'JumpTask permite cobrar desde $0.50 si prefieres cripto',
      ],
      cons: [
        'Con un solo dispositivo se tardan varios meses en llegar al mínimo de $20 por PayPal',
        'Los ingresos dependen de la demanda en tu zona IP, que puede ser baja o irregular',
        'Solo es rentable si el dispositivo ya está encendido de todas formas',
        'Content Delivery consume más datos y no está disponible en todos los países',
      ],
      tips: 'La clave de Honeygain no es la optimización sino la paciencia y el número de dispositivos. Instálala en todo lo que ya tengas activo, olvídate de ella y déjala funcionar. Los usuarios que más ganan son los que tienen varios equipos encendidos continuamente por otros motivos (servidor, NAS, ordenador de trabajo) y simplemente añaden Honeygain encima. El Lucky Pot diario es lo único que merece la pena hacer activamente, ya que tarda menos de 10 segundos y suma de forma constante a lo largo del mes.',
      ctaText: 'Empezar en Honeygain',
    },
    en: {
      tagline: 'Fully passive income by sharing the bandwidth you are not using',
      intro:
        'Honeygain is an app that turns your internet connection into a small source of passive income. It runs in the background on your computer or phone and shares your unused bandwidth with content delivery networks and business intelligence services. There are no tasks, no surveys, nothing to do: you install it, forget about it, and get paid. The honest caveat is that with a single device earnings are modest, so it helps to have realistic expectations from the start.',
      steps: [
        { title: 'Sign up and collect your $5 bonus', text: 'Create your account at honeygain.com. Signing up through a referral link adds $5 directly to your balance, cutting the time to your first payout roughly in half. Use an email you check regularly, as payouts require email verification.' },
        { title: 'Install the app on devices you already leave on', text: 'Honeygain is available for Windows, macOS, Linux, and Android. Install it on any device you already keep running: your home computer, your laptop, your phone on the charger. It does not make sense to power up an extra device just for this, since electricity costs would outweigh the earnings.' },
        { title: 'Leave it running in the background and forget about it', text: 'Once installed, Honeygain runs on its own. You do not need to interact with it. The only requirement is that the device stays connected to the internet. Earnings accumulate continuously based on demand in your IP area, which varies from day to day.' },
        { title: 'Enable Content Delivery if available in your country', text: 'Content Delivery is an optional feature that significantly increases your earning speed by allowing more intensive use of your bandwidth. It is available in certain countries and connection types. You can turn it on from the app control panel. Some users prefer to skip it if they have limited data, as it consumes more.' },
        { title: 'Open the Lucky Pot every day', text: 'Honeygain includes a daily Lucky Pot that awards between 10 and 50 extra credits when opened. It takes five seconds and can add $1 to $2 per month with no extra effort. Open the app once a day and tap the pot.' },
        { title: 'Choose your payout method and withdraw when you hit the minimum', text: 'The minimum withdrawal via PayPal is $20. If you are comfortable with cryptocurrency, you can switch to JumpTask mode (JMPT), which has a minimum threshold of just $0.50 and also gives a 10% bonus on top of your earnings. If you have no experience with crypto, stick with PayPal.' },
      ],
      pros: [
        '100% passive, no daily action required after installation',
        'Works on Windows, macOS, Linux, and Android',
        'Runs on multiple devices simultaneously, multiplying earnings',
        '$5 welcome bonus that reduces the time to your first payout',
        'JumpTask mode lets you cash out from $0.50 if you prefer crypto',
      ],
      cons: [
        'With a single device it can take several months to reach the $20 PayPal minimum',
        'Earnings depend on demand in your IP area, which can be low or unpredictable',
        'Only worthwhile if the device is already running anyway',
        'Content Delivery uses more data and is not available in all countries',
      ],
      tips: 'The key with Honeygain is not optimization but patience and the number of devices. Install it on everything you already have running, forget about it, and let it work. The users who earn the most are those with multiple machines on continuously for other reasons (a server, a NAS, a work computer) who simply add Honeygain on top. The daily Lucky Pot is the only thing worth doing actively, since it takes under 10 seconds and adds up steadily over the course of a month.',
      ctaText: 'Get started on Honeygain',
    },
  },

  'pawns-app': {
    es: {
      tagline: 'Ancho de banda, encuestas y juegos combinados en una sola app',
      intro:
        'Pawns.app combina tres formas de ganar dinero en una sola aplicación: compartir tu ancho de banda de forma pasiva, responder encuestas y completar tareas en juegos móviles. La clave para sacarle partido real es entender desde el principio qué parte aporta más según tu situación. El reparto de ancho de banda funciona bien en algunos países y casi nada en otros, así que las encuestas y los juegos acaban siendo el motor principal para la mayoría de usuarios.',
      steps: [
        { title: 'Regístrate y consigue tu bonus de $3', text: 'Accede a pawns.app desde el enlace de esta página y crea tu cuenta. El bonus de $3 se aplica automáticamente al registrarte, sin necesidad de introducir ningún código. Ese dinero acorta bastante el camino hasta el primer retiro, que empieza desde $5.' },
        { title: 'Rellena el perfil de encuestas con detalle y no lo cambies', text: 'El perfil demográfico es lo más importante de toda la plataforma. Cuanto más completo y preciso sea, más encuestas recibirás y con mayor compatibilidad. Dedica 10 o 15 minutos a rellenarlo bien desde el principio: situación laboral, nivel de ingresos, composición del hogar, nivel educativo. Una vez definido, no lo modifiques: varios usuarios han comprobado que cambiar datos puede derivar en descuentos en el saldo o pérdida de elegibilidad para determinadas encuestas.' },
        { title: 'Activa el reparto de ancho de banda', text: 'Descarga la app para tu sistema operativo (Windows, macOS, Linux, Android o iOS) y deja el reparto de ancho de banda activo en segundo plano. En países con alta demanda puede sumar entre $2 y $5 al mes sin hacer nada. En zonas con baja demanda el aporte será mínimo, pero siempre es dinero extra que se acumula solo.' },
        { title: 'Acepta encuestas con paciencia y sin prisas', text: 'Las descalificaciones en preguntas de filtro son completamente normales, no indican ningún fallo por tu parte. Muchas encuestas buscan perfiles muy específicos. Lo importante es aceptar todas las disponibles y responder con atención: algunas dan pequeños bonos parciales aunque no llegues al final. Cuando sí encajes, algunas encuestas pagan más de $1 y las hay que superan los $2 o $3.' },
        { title: 'Explora los juegos si tienes tiempo libre', text: 'La sección de juegos paga por alcanzar niveles o completar hitos concretos en títulos móviles. Los ingresos son reales pero requieren dedicación. Elige juegos que te resulten entretenidos por sí mismos, ya que algunos necesitan varios días de partidas para completar los objetivos. Evita los que obligan a pagar para avanzar.' },
        { title: 'Retira desde $5 por PayPal o gift cards', text: 'El mínimo de retiro es de $5, uno de los más bajos del sector. Puedes cobrar por PayPal, Revolut, Wise, Bitcoin o gift cards de varias tiendas. Solicita el pago desde la sección de retiros y espera la confirmación por correo antes de cerrar el proceso.' },
      ],
      pros: [
        'Tres fuentes de ingresos combinables: ancho de banda, encuestas y juegos',
        'Mínimo de retiro bajo, desde $5',
        '$3 de bienvenida con código de referido',
        'Compatible con Windows, macOS, Linux, Android e iOS',
        'Las encuestas bien pagadas pueden superar $1 o $2 por sesión',
      ],
      cons: [
        'El reparto de ancho de banda da muy poco en países con baja demanda',
        'Las encuestas descartan con frecuencia antes de completarse',
        'Los juegos requieren tiempo real y algunos son lentos para acumular puntos',
        'Los ingresos totales son modestos si no se combinan las tres funciones',
      ],
      tips: 'Pawns.app funciona mejor como plataforma combinada que como fuente única. El ancho de banda se encarga solo, así que déjalo activo siempre. Para las encuestas, la constancia es más importante que el volumen: responde las disponibles cada día aunque sean pocas, y con el tiempo irás encontrando las que encajan con tu perfil y pagan bien. En los juegos, apuesta por los que están marcados con mayor recompensa y que puedas avanzar a tu ritmo sin necesidad de pagar nada.',
      ctaText: 'Empezar en Pawns.app',
    },
    en: {
      tagline: 'Bandwidth sharing, surveys and games combined in one app',
      intro:
        'Pawns.app combines three ways to earn money in a single application: sharing your bandwidth passively, completing surveys, and finishing tasks in mobile games. Getting real value out of it comes down to understanding from the start which part works best for your situation. Bandwidth sharing performs well in some countries and barely registers in others, so surveys and games tend to be the main earner for most users.',
      steps: [
        { title: 'Sign up and collect your $3 bonus', text: 'Access pawns.app through the link on this page and create your account. The $3 bonus is applied automatically when you sign up, no code needed. That credit meaningfully shortens the path to your first withdrawal, which starts from $5.' },
        { title: 'Fill in your survey profile in detail and never change it', text: 'Your demographic profile is the most important part of the whole platform. The more complete and accurate it is, the more surveys you will receive and the better they will match you. Spend 10 to 15 minutes filling it in carefully from the start: employment status, income level, household composition, education level. Once set, do not change it: several users have found that modifying profile data can lead to balance deductions or loss of eligibility for certain surveys.' },
        { title: 'Enable bandwidth sharing', text: 'Download the app for your operating system (Windows, macOS, Linux, Android, or iOS) and leave bandwidth sharing running in the background. In countries with high demand it can add $2 to $5 per month with no effort. In areas with low demand the contribution will be minimal, but it is always extra money accumulating on its own.' },
        { title: 'Accept surveys patiently and without rushing', text: 'Getting screened out during filter questions is completely normal and does not mean you did anything wrong. Many surveys look for very specific profiles. The key is to accept all available surveys and answer carefully: some give small partial bonuses even if you do not reach the end. When you do match, some surveys pay over $1 and others exceed $2 or $3.' },
        { title: 'Explore games if you have spare time', text: 'The games section pays you for reaching levels or completing specific milestones in mobile titles. Earnings are real but require dedication. Choose games you would actually find enjoyable, since some need several days of play to complete objectives. Avoid any that require spending money to progress.' },
        { title: 'Withdraw from $5 via PayPal or gift cards', text: 'The minimum withdrawal is $5, one of the lowest in the industry. You can get paid via PayPal, Revolut, Wise, Bitcoin, or gift cards from various stores. Request payment from the withdrawals section and wait for the email confirmation before closing the process.' },
      ],
      pros: [
        'Three combinable income streams: bandwidth, surveys, and games',
        'Low minimum withdrawal starting at $5',
        '$3 welcome bonus with referral code',
        'Works on Windows, macOS, Linux, Android, and iOS',
        'Well-matched surveys can pay over $1 or $2 per session',
      ],
      cons: [
        'Bandwidth sharing earns very little in countries with low demand',
        'Surveys frequently screen you out before completion',
        'Games require real time investment and some are slow to accumulate points',
        'Total earnings are modest unless all three features are used together',
      ],
      tips: 'Pawns.app works best as a combined platform rather than a single income source. Bandwidth sharing takes care of itself, so leave it active at all times. For surveys, consistency matters more than volume: answer what is available each day even if it is just a few, and over time you will start landing the ones that match your profile and pay well. For games, focus on those marked with higher rewards that you can progress through at your own pace without spending money.',
      ctaText: 'Get started on Pawns.app',
    },
  },
};

export function getGuide(slug: string, locale: string): AppGuide | undefined {
  const entry = guides[slug];
  if (!entry) return undefined;
  return locale === 'es' ? entry.es : entry.en;
}
