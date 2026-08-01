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

  clickworker: {
    es: {
      tagline: 'Microtareas reales de empresas grandes: tedioso al principio, rentable con paciencia',
      intro: 'Clickworker lleva más de 15 años en el mercado y es una plataforma legítima que sí paga. Los encargos van desde comparaciones de voz e IA hasta búsquedas web, clasificación de datos y redacción corta. La experiencia real de quienes la usan es bastante clara: las primeras una o dos semanas son frustrantes porque solo aparecen encuestas de las que te descartan constantemente. Eso es normal y no significa que algo vaya mal. Una vez que el sistema te conoce, empiezan a llegar las tareas de verdad, que son las que valen la pena.',
      steps: [
        { title: 'Crea tu cuenta y completa las evaluaciones', text: 'Regístrate en clickworker.com y pasa los tests de cualificación para las categorías que te interesen. Tómatelos con calma: determinan a qué tipo de tareas tendrás acceso. No te preocupes si el perfil no llega al 100%, es un problema conocido de la plataforma que muchos usuarios experimentan y no afecta a la disponibilidad de trabajo.' },
        { title: 'Aguanta el período inicial de encuestas', text: 'Durante la primera o segunda semana es probable que solo veas encuestas de las que te descarten a mitad con una compensación de un céntimo. Es la fase de entrada de todos los usuarios nuevos. No abandones: cuando el sistema te identifica como trabajador activo, las tareas reales empiezan a aparecer.' },
        { title: 'Céntrate en las tareas de comparación de voz cuando aparezcan', text: 'Las tareas de escucha y evaluación de voces de IA son las más rentables para la mayoría de usuarios. Son repetitivas pero constantes, y con algo de ritmo se pueden sacar entre $15 y $20 en un día productivo. Cuando aparezcan, priorízalas sobre cualquier otra cosa.' },
        { title: 'Cuida tu puntuación de calidad', text: 'Clickworker evalúa cada entrega. Una puntuación alta desbloquea mejores tareas; una baja las corta. Lee bien las instrucciones de cada trabajo antes de empezar, aunque te parezcan repetitivas. Los plazos pueden ser ajustados, así que si no vas a terminar una tarea a tiempo, es mejor no aceptarla.' },
        { title: 'Configura el idioma correctamente en tu perfil', text: 'La disponibilidad de tareas depende mucho de tu país y de los idiomas que hayas declarado. Si tienes buen nivel de inglés, márcalo: las tareas en inglés son más abundantes y generalmente mejor pagadas. Revisar esta sección puede marcar una diferencia notable en lo que ves cada día.' },
        { title: 'Cobra automáticamente cada semana', text: 'El pago es automático, normalmente los miércoles o jueves. Necesitas al menos $10 acumulados para que se genere una factura y se procese el pago. No hay que hacer nada: cuando alcanzas el mínimo, el dinero llega solo. Si cambias de email o datos bancarios, puede haber una pausa temporal en los pagos.' },
      ],
      pros: [
        'Plataforma legítima con más de 15 años pagando sin problemas',
        'Pagos automáticos semanales sin tener que solicitarlos',
        'Las tareas de evaluación de voz pueden dar $15–$20 en un día productivo',
        'Disponible en ordenador y móvil sin restricción de dispositivo',
        'Las tareas disponibles mejoran con el tiempo a medida que el sistema te conoce',
      ],
      cons: [
        'Las primeras semanas son casi solo encuestas de las que te descartan constantemente',
        'La disponibilidad de tareas varía mucho según el país y el idioma',
        'El perfil nunca llega al 100% aunque lo rellenes todo (bug conocido)',
        'Los $10 mínimos pueden tardar en acumularse si hay pocas tareas disponibles',
        'UHRS (plataforma adicional de Microsoft) es muy irregular: a veces no hay nada durante semanas',
      ],
      tips: 'Las tareas de comparación y evaluación de voz son el núcleo de Clickworker para la mayoría de usuarios. Cuando aparecen, son constantes y se puede trabajar a buen ritmo. El truco está en ser sistemático: avanza rápido por las partes que no son relevantes para la evaluación y mantén el foco en los criterios que realmente piden. No fuerces UHRS si no hay nada disponible; es un complemento irregular, no la base del trabajo.',
      ctaText: 'Registrarse en Clickworker',
    },
    en: {
      tagline: 'Real tasks from big companies: slow start, worth it with patience',
      intro: 'Clickworker has been running for over 15 years and is a legitimate platform that actually pays. Work ranges from AI voice comparisons and web research to data categorisation and short writing tasks. The honest experience from real users is straightforward: the first week or two are frustrating because you mostly see surveys that screen you out with a one-cent consolation prize. That is completely normal and does not mean something is wrong. Once the system gets to know you, the real tasks start appearing — and those are the ones that actually make it worth your time.',
      steps: [
        { title: 'Sign up and complete the assessments', text: 'Register at clickworker.com and pass the qualification tests for the categories you are interested in. Take your time: they determine what kind of tasks you get access to. Do not worry if your profile never reaches 100% — it is a known platform bug that many users experience and it does not affect task availability.' },
        { title: 'Get through the initial survey phase', text: 'For the first week or two you will likely see mostly surveys that screen you out halfway through with a one-cent reward. This is the entry phase for all new users. Do not quit: once the system identifies you as an active worker, real tasks start coming through.' },
        { title: 'Prioritise voice comparison tasks when they appear', text: 'Listen-and-judge AI voice tasks are the most reliable earner for most users. They are repetitive but consistent, and at a good pace you can pull in $15 to $20 on a productive day. When they show up, prioritise them over anything else.' },
        { title: 'Protect your quality score', text: 'Clickworker scores every submission. A high score unlocks better tasks; a low one cuts them off. Read the instructions for each job carefully before starting, even if they seem familiar. Deadlines can be tight, so if you cannot finish a task on time, it is better not to accept it.' },
        { title: 'Set your languages correctly in your profile', text: 'Task availability depends heavily on your country and the languages you have listed. If your English is solid, make sure it is marked: English tasks are more plentiful and generally better paid. Revisiting this section can make a noticeable difference in what you see each day.' },
        { title: 'Get paid automatically every week', text: 'Payment is automatic, usually on Wednesdays or Thursdays. You need at least $10 accumulated for an invoice to be generated and the payment to process. There is nothing to do — once you hit the minimum, the money arrives on its own. Changing your email or bank details can cause a temporary payment freeze.' },
      ],
      pros: [
        'Legitimate platform with over 15 years of consistent payouts',
        'Automatic weekly payments with no action required',
        'Voice evaluation tasks can bring in $15–$20 on a productive day',
        'Works on both desktop and mobile with no device restrictions',
        'Task quality and availability improve over time as the system gets to know you',
      ],
      cons: [
        'First week or two are mostly surveys that screen you out constantly',
        'Task availability varies a lot by country and language',
        'Profile never reaches 100% even when fully filled in (known bug)',
        'The $10 minimum can take a while to reach when tasks are scarce',
        'UHRS (the additional Microsoft platform) is very unpredictable — sometimes nothing for weeks',
      ],
      tips: 'Voice comparison and evaluation tasks are the backbone of Clickworker for most users. When they are available, they are steady and you can work at a solid pace. The trick is being systematic: move quickly through parts that are not relevant to the evaluation criteria and stay focused on what is actually being asked. Do not force UHRS if nothing is available — it is an unreliable extra, not the foundation of the work.',
      ctaText: 'Sign up on Clickworker',
    },
  },

  upwork: {
    es: {
      tagline: 'La plataforma de freelance más grande del mundo para proyectos profesionales bien pagados',
      intro: 'Upwork conecta freelancers con empresas y clientes particulares de todo el mundo que buscan talento para proyectos reales. Puedes trabajar por hora o por proyecto en prácticamente cualquier disciplina digital: programación, diseño, redacción, marketing, traducción, contabilidad, soporte técnico y mucho más. Es una de las plataformas con mayor potencial de ingresos del sector, aunque construir reputación desde cero requiere tiempo y estrategia.',
      steps: [
        { title: 'Crea tu perfil con detalle y honestidad', text: 'El perfil de Upwork es tu CV online. Completa todas las secciones: resumen profesional, habilidades, experiencia, portfolio y tarifas. Un perfil bien trabajado con foto profesional y descripción clara multiplica las posibilidades de ser contratado. Sé específico sobre lo que ofreces en lugar de intentar cubrirlo todo.' },
        { title: 'Define bien tu especialidad y tarifa', text: 'Los perfiles generalistas tienen más competencia y menos conversión. Cuanto más específica sea tu especialidad, más fácil es destacar. Empieza con una tarifa conservadora para ganar los primeros contratos y valoraciones, y súbela progresivamente.' },
        { title: 'Escribe propuestas personalizadas', text: 'Cada oferta de trabajo que recibe un cliente llega con decenas de propuestas genéricas. Las que destacan son las que demuestran que has leído el proyecto, entiendes el problema y puedes resolverlo. Dedica cinco minutos a cada propuesta en lugar de enviar la misma para todos.' },
        { title: 'Consigue las primeras valoraciones de cinco estrellas', text: 'El sistema de Upwork da mucho peso a las valoraciones. Los primeros contratos son los más difíciles de conseguir y los más importantes: si entregas un trabajo excelente y consigues una valoración de cinco estrellas, el siguiente contrato es notablemente más fácil.' },
        { title: 'Cobra por horas o por proyecto según el trabajo', text: 'Upwork descuenta una comisión que disminuye a medida que acumulas facturación con cada cliente. Los pagos se gestionan a través de la plataforma por PayPal, Payoneer o transferencia bancaria.' },
      ],
      pros: [
        'La mayor base de clientes del mundo en una sola plataforma',
        'Proyectos de todo tipo y presupuesto, desde pequeñas tareas hasta contratos largos',
        'Sistema de protección de pagos integrado en la plataforma',
        'La comisión baja cuanto más factura con cada cliente',
        'Posibilidad de trabajar por horas o por proyecto según convenga',
      ],
      cons: [
        'Mucha competencia al principio, especialmente en categorías muy populares',
        'La comisión inicial de Upwork es del 20% sobre los primeros $500 con cada cliente',
        'Conseguir los primeros contratos sin valoraciones previas es el mayor obstáculo',
        'Los conectores (créditos para enviar propuestas) tienen un coste',
      ],
      tips: 'Al empezar en Upwork el objetivo no es ganar dinero inmediatamente sino conseguir las primeras valoraciones de cinco estrellas. Con tres o cuatro contratos completados con éxito el perfil toma una dinámica completamente distinta. Céntrate en una categoría específica, escribe propuestas personalizadas y no bajes el precio hasta el límite: los clientes que buscan el precio más bajo raramente son los mejores con los que trabajar.',
      ctaText: 'Crear perfil en Upwork',
    },
    en: {
      tagline: 'The world\'s largest freelance platform for well-paid professional projects',
      intro: 'Upwork connects freelancers with businesses and individual clients around the world looking for talent on real projects. You can work by the hour or per project in virtually any digital discipline: coding, design, writing, marketing, translation, accounting, technical support, and much more. It is one of the highest-earning platforms in the industry, though building a reputation from scratch takes time and strategy.',
      steps: [
        { title: 'Build your profile in detail and honestly', text: 'Your Upwork profile is your online CV. Fill in every section: professional summary, skills, experience, portfolio, and rates. A well-crafted profile with a professional photo and a clear description multiplies your chances of being hired. Be specific about what you offer rather than trying to cover everything.' },
        { title: 'Define your speciality and rate clearly', text: 'Generalist profiles face more competition and convert less. The more specific your speciality, the easier it is to stand out. Start with a conservative rate to land the first contracts and reviews, then raise it gradually.' },
        { title: 'Write personalised proposals', text: 'Every job posting a client receives comes with dozens of generic proposals. The ones that stand out are those that show you read the project, understand the problem, and can solve it. Spend five minutes on each proposal instead of sending the same one to everyone.' },
        { title: 'Get your first five-star reviews', text: 'Upwork\'s system places a lot of weight on reviews. The first contracts are the hardest to get and the most important: if you deliver excellent work and earn a five-star review, the next contract becomes noticeably easier to land.' },
        { title: 'Get paid by the hour or per project', text: 'Upwork deducts a commission that decreases as you accumulate billing with each client. Payments are handled through the platform via PayPal, Payoneer, or bank transfer.' },
      ],
      pros: [
        'The largest client base in the world on a single platform',
        'Projects of every type and budget, from small tasks to long-term contracts',
        'Integrated payment protection system built into the platform',
        'Commission decreases the more you bill each client',
        'Flexibility to work by the hour or per project as suits each job',
      ],
      cons: [
        'High competition when starting out, especially in popular categories',
        'Upwork\'s initial commission is 20% on the first $500 with each client',
        'Landing the first contracts without prior reviews is the biggest hurdle',
        'Connects (credits to submit proposals) have a cost',
      ],
      tips: 'When starting on Upwork the goal is not to earn money immediately but to get your first five-star reviews. With three or four successfully completed contracts your profile takes on a completely different dynamic. Focus on one specific category, write personalised proposals, and do not race to the bottom on price — clients looking for the cheapest option are rarely the best ones to work with.',
      ctaText: 'Create a profile on Upwork',
    },
  },

  fiverr: {
    es: {
      tagline: 'Publica tus servicios como gigs y empieza a recibir pedidos de clientes de todo el mundo',
      intro: 'Fiverr es un marketplace donde los freelancers publican sus servicios en forma de "gigs" con precio fijo y los clientes los compran directamente. Es uno de los mejores puntos de entrada al mundo freelance porque no tienes que buscar clientes ni enviar propuestas: tú creas el servicio, lo publicas y esperas a que lleguen los pedidos. Las categorías más activas incluyen diseño gráfico, redacción, programación, marketing digital, edición de vídeo, voz en off y traducción.',
      steps: [
        { title: 'Crea tu cuenta y completa tu perfil', text: 'Regístrate en fiverr.com, añade una foto profesional y escribe una descripción clara de quién eres y qué ofreces. El perfil es lo primero que ven los clientes antes de comprar un gig.' },
        { title: 'Diseña tus gigs con criterio', text: 'Cada gig es un servicio concreto que ofreces: un logo, una traducción de 500 palabras, la configuración de un plugin de WordPress, etc. Ponle un título claro con palabras clave, una descripción detallada de lo que incluye y lo que no, y una imagen de portada que llame la atención.' },
        { title: 'Define bien los paquetes y extras', text: 'Fiverr permite crear tres paquetes por gig (básico, estándar, premium) con diferentes precios y alcances. Los extras (revisiones adicionales, entrega urgente, archivos fuente) aumentan significativamente el ticket medio por pedido.' },
        { title: 'Trabaja los primeros pedidos con esmero', text: 'Las valoraciones son el motor de Fiverr. Los primeros pedidos son los que construyen tu reputación: entrega a tiempo, supera las expectativas y pide valoración al cliente. Con diez valoraciones de cinco estrellas el algoritmo empieza a mostrar tu gig de forma orgánica.' },
        { title: 'Cobra automáticamente tras cada pedido completado', text: 'Fiverr retiene el pago durante 14 días (7 días si eres vendedor de nivel 2 o superior) como garantía. Después puedes retirar por PayPal, Payoneer o transferencia bancaria. La comisión de Fiverr es del 20% sobre cada venta.' },
      ],
      pros: [
        'No hay que buscar clientes: los pedidos llegan solos si el gig está bien optimizado',
        'Ideal para servicios repetibles y estandarizados con precio fijo',
        'Enorme base de compradores activos en todas las categorías',
        'Puedes tener varios gigs activos en paralelo',
        'Buen punto de entrada al mundo freelance sin experiencia previa',
      ],
      cons: [
        'Fiverr se queda con el 20% de cada venta',
        'Mucha competencia en las categorías más populares',
        'Las primeras semanas sin valoraciones son las más difíciles',
        'El posicionamiento del gig depende del algoritmo de Fiverr',
      ],
      tips: 'La imagen de portada del gig es lo que más influye en el ratio de clics. Invierte tiempo en crear una portada limpia, profesional y que comunique claramente qué ofreces. Muchos vendedores nuevos consiguen sus primeros pedidos ofreciendo un precio inicial bajo para acumular valoraciones rápido y luego suben el precio una vez que tienen una base sólida de reseñas.',
      ctaText: 'Crear cuenta en Fiverr',
    },
    en: {
      tagline: 'Publish your services as gigs and start receiving orders from clients around the world',
      intro: 'Fiverr is a marketplace where freelancers publish their services as fixed-price "gigs" and clients buy them directly. It is one of the best entry points into freelancing because you do not have to search for clients or send proposals — you create the service, publish it, and wait for orders to come in. The most active categories include graphic design, writing, coding, digital marketing, video editing, voiceover, and translation.',
      steps: [
        { title: 'Create your account and complete your profile', text: 'Sign up at fiverr.com, add a professional photo, and write a clear description of who you are and what you offer. Your profile is the first thing clients see before buying a gig.' },
        { title: 'Design your gigs thoughtfully', text: 'Each gig is a specific service you offer: a logo, a 500-word translation, a WordPress plugin setup, and so on. Give it a clear title with keywords, a detailed description of what is and is not included, and an eye-catching cover image.' },
        { title: 'Set up your packages and extras well', text: 'Fiverr lets you create three packages per gig (basic, standard, premium) with different prices and scopes. Extras (additional revisions, fast delivery, source files) significantly increase the average order value.' },
        { title: 'Put real effort into your first orders', text: 'Reviews are the engine of Fiverr. Your first orders are what build your reputation: deliver on time, exceed expectations, and ask the client for a review. With ten five-star reviews the algorithm starts showing your gig organically.' },
        { title: 'Get paid automatically after each completed order', text: 'Fiverr holds the payment for 14 days (7 days if you are a Level 2 seller or above) as a guarantee. You can then withdraw via PayPal, Payoneer, or bank transfer. Fiverr\'s commission is 20% on each sale.' },
      ],
      pros: [
        'No need to search for clients — orders come to you if your gig is well optimised',
        'Ideal for repeatable and standardised services at a fixed price',
        'Huge base of active buyers across all categories',
        'You can have multiple gigs running in parallel',
        'A great entry point into freelancing without prior experience',
      ],
      cons: [
        'Fiverr takes 20% of every sale',
        'High competition in the most popular categories',
        'The first weeks without reviews are the hardest',
        'Gig ranking depends on Fiverr\'s algorithm',
      ],
      tips: 'The gig cover image is what influences click-through rate the most. Invest time in creating a clean, professional cover that clearly communicates what you offer. Many new sellers land their first orders by setting a lower starting price to accumulate reviews quickly, then raise the price once they have a solid base of five-star ratings.',
      ctaText: 'Create an account on Fiverr',
    },
  },

  binance: {
    es: {
      tagline: 'El mayor exchange de criptomonedas del mundo con staking de rendimiento variable según el activo',
      intro: 'Binance es el exchange de criptomonedas más grande del planeta por volumen de operaciones. Permite comprar, vender e intercambiar más de 350 criptomonedas con unas de las comisiones más bajas del mercado. Además de operar, puedes poner tu cripto a trabajar a través de Binance Earn: staking flexible, ahorro y otros productos con rendimiento variable según el activo y las condiciones del mercado. La plataforma tiene una curva de aprendizaje, pero una vez que la conoces ofrece más posibilidades que cualquier competidor.',
      steps: [
        { title: 'Crea tu cuenta y verifica tu identidad', text: 'Regístrate en binance.com con tu correo y completa la verificación KYC con una foto del DNI o pasaporte. El proceso tarda entre cinco y quince minutos y es obligatorio para operar con plenas funciones.' },
        { title: 'Ingresa fondos por transferencia bancaria o tarjeta', text: 'Binance acepta transferencias SEPA (sin coste), tarjeta de débito/crédito y otras opciones según tu país. Las transferencias bancarias suelen tardar 1 a 2 días hábiles; la tarjeta es inmediata pero lleva comisión.' },
        { title: 'Compra tu primera criptomoneda', text: 'Usa la sección "Comprar/Vender" para una experiencia sencilla o el mercado Spot si quieres más control sobre el precio. Para empezar, las opciones más populares son Bitcoin (BTC) y Ethereum (ETH). No hay mínimo elevado.' },
        { title: 'Activa Binance Earn para poner tu cripto a trabajar', text: 'En la sección Earn encontrarás opciones de staking flexible (puedes retirar cuando quieras) y staking bloqueado (mayor rentabilidad a cambio de un plazo fijo). Elige el que se adapte a tu perfil. Las rentabilidades varían y pueden cambiar con el tiempo.' },
        { title: 'Gestiona tu portfolio y retira cuando quieras', text: 'Puedes retirar a tu banco o a otro wallet cuando quieras. Las retiradas en cripto tienen comisiones de red variables; las retiradas en euros por SEPA suelen ser gratuitas o con coste mínimo.' },
      ],
      pros: [
        'Mayor volumen de operaciones del mundo, con alta liquidez en todos los activos',
        'Comisiones entre las más bajas del mercado (0.1%, menos con BNB)',
        'Binance Earn permite generar rendimiento variable en staking, según el activo',
        'Más de 350 criptomonedas disponibles',
        'App móvil muy completa con todas las funciones principales',
      ],
      cons: [
        'La plataforma puede resultar abrumadora para quienes empiezan con cripto',
        'Ha tenido fricciones regulatorias en algunos países europeos',
        'El staking bloqueado implica no poder acceder al dinero durante el plazo acordado',
        'Las rentabilidades del staking pueden variar o reducirse sin previo aviso',
      ],
      tips: 'Si estás empezando, usa solo la sección de compra simple y el staking flexible. Evita los productos avanzados (futuros, margin, apalancamiento) hasta que tengas experiencia suficiente. El staking flexible en stablecoins como USDT o USDC puede ser una forma de generar rendimiento sin exposición a la volatilidad del mercado. Esta guía es solo informativa: no ofrecemos asesoramiento de inversión y las criptomonedas conllevan riesgo de pérdida.',
      ctaText: 'Empezar en Binance',
    },
    en: {
      tagline: 'The world\'s largest crypto exchange with staking rewards that vary by asset and market conditions',
      intro: 'Binance is the largest cryptocurrency exchange on the planet by trading volume. It lets you buy, sell, and trade over 350 cryptocurrencies with some of the lowest fees on the market. Beyond trading, you can put your crypto to work through Binance Earn: flexible staking, savings, and other products that generate variable returns depending on the asset and market conditions. The platform has a learning curve, but once you know it it offers more possibilities than any competitor.',
      steps: [
        { title: 'Create your account and verify your identity', text: 'Sign up at binance.com with your email and complete KYC verification with a photo of your ID or passport. The process takes five to fifteen minutes and is required to use full features.' },
        { title: 'Add funds via bank transfer or card', text: 'Binance accepts SEPA transfers (free), debit/credit card, and other options depending on your country. Bank transfers typically take 1 to 2 business days; card deposits are instant but carry a fee.' },
        { title: 'Buy your first cryptocurrency', text: 'Use the "Buy/Sell" section for a simple experience or the Spot market if you want more price control. To start, the most popular choices are Bitcoin (BTC) and Ethereum (ETH). There is no high minimum.' },
        { title: 'Activate Binance Earn to put your crypto to work', text: 'In the Earn section you will find flexible staking (withdraw whenever you want) and locked staking (higher returns in exchange for a fixed term). Choose the one that fits your profile. Returns vary and can change over time.' },
        { title: 'Manage your portfolio and withdraw whenever you want', text: 'You can withdraw to your bank or another wallet at any time. Crypto withdrawals have variable network fees; euro withdrawals via SEPA are usually free or very low cost.' },
      ],
      pros: [
        'Highest trading volume in the world, with high liquidity across all assets',
        'Among the lowest fees on the market (0.1%, less when using BNB)',
        'Binance Earn allows generating variable returns through staking, depending on the asset',
        'Over 350 cryptocurrencies available',
        'Very complete mobile app with all main features',
      ],
      cons: [
        'The platform can be overwhelming for those new to crypto',
        'Has faced regulatory friction in some European countries',
        'Locked staking means you cannot access your funds during the agreed term',
        'Staking returns can change or decrease without prior notice',
      ],
      tips: 'If you are just starting out, only use the simple buy section and flexible staking. Avoid advanced products (futures, margin, leverage) until you have enough experience. Flexible staking in stablecoins like USDT or USDC can be a way to generate yield without exposure to market volatility. This guide is informational only: we do not provide investment advice and cryptocurrencies carry a risk of loss.',
      ctaText: 'Get started on Binance',
    },
  },

  coinbase: {
    es: {
      tagline: 'El exchange de cripto más regulado y sencillo para empezar a invertir con confianza',
      intro: 'Coinbase es la plataforma de criptomonedas más conocida y regulada del mundo occidental. Es la única empresa de cripto cotizada en el Nasdaq y opera con las licencias más estrictas del sector en Estados Unidos y Europa. La app es notablemente más sencilla que la de sus competidores, lo que la convierte en la opción preferida para quien compra cripto por primera vez. Ofrece staking de Ethereum y otras criptomonedas seleccionadas con rendimientos variables según el activo y el momento.',
      steps: [
        { title: 'Crea tu cuenta y verifica tu identidad', text: 'Regístrate en coinbase.com con tu correo y completa la verificación de identidad con DNI o pasaporte. El proceso es completamente guiado y tarda entre cinco y diez minutos.' },
        { title: 'Vincula tu banco o tarjeta', text: 'Coinbase acepta transferencia bancaria (SEPA gratis), tarjeta de débito y PayPal según el país. La transferencia bancaria es la opción más económica para ingresar fondos.' },
        { title: 'Compra tu primera criptomoneda', text: 'La interfaz de Coinbase es especialmente sencilla: elige la criptomoneda, indica el importe y confirma. Puedes empezar con tan solo unos euros. Bitcoin y Ethereum son los activos más habituales para empezar.' },
        { title: 'Activa el staking para generar rendimiento', text: 'Coinbase permite hacer staking de ETH, SOL y otras criptomonedas seleccionadas directamente desde la app, sin necesidad de conocimientos técnicos. El rendimiento varía según el activo y las condiciones del mercado. Puedes activarlo con un solo tap.' },
        { title: 'Gestiona y retira cuando quieras', text: 'Puedes vender tus criptomonedas y retirar el dinero a tu banco en cualquier momento. Las retiradas en euros por transferencia bancaria suelen ser gratuitas o con coste mínimo.' },
      ],
      pros: [
        'La plataforma de cripto más regulada del mundo occidental, cotizada en Nasdaq',
        'Interfaz muy sencilla e intuitiva, perfecta para principiantes',
        'Staking con rendimiento variable según el activo, sin complicaciones técnicas',
        'Más de 240 criptomonedas disponibles con respaldo regulatorio sólido',
        'App móvil muy bien valorada y fácil de usar',
      ],
      cons: [
        'Comisiones más altas que Binance u otros exchanges de bajo coste',
        'Menor variedad de criptomonedas disponibles que la competencia',
        'Las rentabilidades del staking pueden variar con el tiempo',
        'Algunas funciones avanzadas solo están disponibles en Coinbase Advanced Trade',
      ],
      tips: 'Coinbase es la mejor primera opción si valoras la seguridad y la simplicidad por encima del coste. Una vez que tengas experiencia y quieras acceder a más activos o pagar menos comisiones, puedes complementarla con Binance. El staking de ETH en Coinbase es una de las formas más sencillas de generar rendimiento cripto sin ningún conocimiento técnico previo. Esta guía es solo informativa: no ofrecemos asesoramiento de inversión y las criptomonedas conllevan riesgo de pérdida.',
      ctaText: 'Empezar en Coinbase',
    },
    en: {
      tagline: 'The most regulated and beginner-friendly crypto exchange to invest with confidence',
      intro: 'Coinbase is the most well-known and regulated cryptocurrency platform in the western world. It is the only crypto company listed on Nasdaq and operates with the strictest sector licences in the United States and Europe. The app is noticeably simpler than those of its competitors, making it the preferred option for first-time crypto buyers. It offers staking of Ethereum and other selected cryptocurrencies with variable returns depending on the asset and market conditions.',
      steps: [
        { title: 'Create your account and verify your identity', text: 'Sign up at coinbase.com with your email and complete identity verification with your ID or passport. The process is fully guided and takes five to ten minutes.' },
        { title: 'Link your bank or card', text: 'Coinbase accepts bank transfer (free SEPA), debit card, and PayPal depending on your country. Bank transfer is the most cost-effective option for adding funds.' },
        { title: 'Buy your first cryptocurrency', text: 'The Coinbase interface is particularly straightforward: choose a cryptocurrency, enter the amount, and confirm. You can start with just a few euros. Bitcoin and Ethereum are the most common starting assets.' },
        { title: 'Enable staking to generate yield', text: 'Coinbase lets you stake ETH, SOL, and other selected cryptocurrencies directly from the app, with no technical knowledge required. Returns vary by asset and market conditions. You can activate it with a single tap.' },
        { title: 'Manage your portfolio and withdraw whenever you want', text: 'You can sell your crypto and withdraw funds to your bank at any time. Euro withdrawals via bank transfer are usually free or very low cost.' },
      ],
      pros: [
        'The most regulated crypto platform in the western world, Nasdaq-listed',
        'Very simple and intuitive interface, perfect for beginners',
        'Staking with variable returns by asset, with no technical complexity',
        'Over 240 cryptocurrencies available with strong regulatory backing',
        'Highly rated and easy-to-use mobile app',
      ],
      cons: [
        'Higher fees than Binance or other low-cost exchanges',
        'Less variety of available cryptocurrencies than competitors',
        'Staking returns can change over time',
        'Some advanced features are only available on Coinbase Advanced Trade',
      ],
      tips: 'Coinbase is the best first choice if you value security and simplicity over cost. Once you have experience and want access to more assets or lower fees, you can complement it with Binance. ETH staking on Coinbase is one of the simplest ways to generate crypto yield with no prior technical knowledge. This guide is informational only: we do not provide investment advice and cryptocurrencies carry a risk of loss.',
      ctaText: 'Get started on Coinbase',
    },
  },

  preply: {
    es: {
      tagline: 'Da clases del idioma que dominas y cobra por hora desde casa',
      intro: 'Preply es una de las plataformas de tutoría de idiomas más grandes del mundo, con millones de alumnos activos buscando profesores en decenas de idiomas. Tú defines tu tarifa, tu disponibilidad y tu metodología. La plataforma se encarga de conectarte con alumnos, gestionar los pagos y proporcionarte el aula virtual. No hay titulación obligatoria para empezar como tutor, aunque tener certificaciones o experiencia demostrable mejora tu posición en los resultados de búsqueda.',
      steps: [
        { title: 'Crea tu perfil de tutor', text: 'Regístrate en preply.com como tutor, indica el idioma o idiomas que enseñas y rellena tu perfil con detalle: tu experiencia, tu metodología y el tipo de alumnos con los que prefieres trabajar. El perfil es tu carta de presentación y lo que decide si un alumno te elige a ti o a otro.' },
        { title: 'Graba un vídeo de presentación', text: 'Preply da mucha importancia al vídeo de introducción. Un vídeo claro, natural y que transmita confianza puede marcar una diferencia enorme en el número de alumnos que te contactan. No hace falta que sea profesional, pero sí que se te escuche bien y que muestres tu forma de comunicarte.' },
        { title: 'Fija tu tarifa con criterio', text: 'Al empezar, poner una tarifa ligeramente por debajo de la media de tu idioma te ayuda a conseguir los primeros alumnos y valoraciones. Con cinco o diez valoraciones positivas ya puedes subir el precio progresivamente. Consulta lo que cobran otros tutores del mismo idioma para orientarte.' },
        { title: 'Prepara las primeras clases con cuidado', text: 'La primera clase con cada alumno es la más importante. Preply premia la retención: cuantos más alumnos repitan contigo, mayor es tu visibilidad en la plataforma. Dedica tiempo a entender qué necesita cada alumno y adapta la clase a sus objetivos concretos.' },
        { title: 'Cobra cada semana o cada dos semanas', text: 'Preply retiene una comisión de tus primeras horas con cada alumno (que disminuye a medida que acumulas horas con él). Los pagos se procesan semanalmente por PayPal o Payoneer una vez superado el mínimo de retiro.' },
      ],
      pros: [
        'Millones de alumnos activos buscando tutores en todo momento',
        'Tú fijas tu tarifa y tu horario con total libertad',
        'Sin titulación obligatoria para empezar',
        'La plataforma gestiona pagos, recordatorios y el aula virtual',
        'Ingresos que crecen con la reputación: más valoraciones, más alumnos',
      ],
      cons: [
        'Preply cobra una comisión alta en las primeras horas con cada alumno nuevo',
        'Conseguir los primeros alumnos requiere paciencia y un perfil muy trabajado',
        'La competencia es alta en idiomas muy demandados como el inglés',
        'Los ingresos dependen de la retención: sin alumnos recurrentes es difícil estabilizarlos',
      ],
      tips: 'El vídeo de presentación y las primeras valoraciones son los dos factores que más impacto tienen al empezar. Graba un vídeo auténtico donde se vea tu energía como profesor y trabaja con esmero los primeros alumnos aunque la tarifa sea baja. Con diez valoraciones positivas ya estás en una posición completamente diferente para subir precios y atraer alumnos de forma orgánica.',
      ctaText: 'Registrarse como tutor en Preply',
    },
    en: {
      tagline: 'Teach the language you speak and get paid by the hour from home',
      intro: 'Preply is one of the largest language tutoring platforms in the world, with millions of active students looking for teachers across dozens of languages. You set your rate, your availability, and your teaching style. The platform handles student matching, payments, and the virtual classroom. No mandatory qualification is required to start as a tutor, though having certifications or demonstrable experience improves your position in search results.',
      steps: [
        { title: 'Create your tutor profile', text: 'Sign up at preply.com as a tutor, indicate the language or languages you teach, and fill in your profile in detail: your experience, your approach, and the type of students you prefer to work with. Your profile is your pitch and what decides whether a student picks you or someone else.' },
        { title: 'Record an introduction video', text: 'Preply places a lot of weight on the intro video. A clear, natural video that projects confidence can make a huge difference in how many students contact you. It does not need to be professionally produced, but the audio should be clean and it should show how you communicate.' },
        { title: 'Set your rate strategically', text: 'When starting out, setting your rate slightly below the average for your language helps you land the first students and reviews. With five or ten positive reviews you can start raising your price gradually. Check what other tutors in your language charge to find your benchmark.' },
        { title: 'Prepare your first lessons carefully', text: 'The first lesson with each student is the most important. Preply rewards retention: the more students rebook with you, the more visibility you get on the platform. Spend time understanding what each student needs and tailor the lesson to their specific goals.' },
        { title: 'Get paid weekly or biweekly', text: 'Preply takes a commission from your first hours with each new student, which decreases as you accumulate more hours with them. Payments are processed weekly via PayPal or Payoneer once you reach the minimum withdrawal threshold.' },
      ],
      pros: [
        'Millions of active students looking for tutors at any given time',
        'You set your own rate and schedule with complete freedom',
        'No mandatory qualification required to start',
        'The platform handles payments, reminders, and the virtual classroom',
        'Earnings grow with reputation: more reviews mean more students',
      ],
      cons: [
        'Preply takes a high commission on the first hours with each new student',
        'Getting the first students takes patience and a well-crafted profile',
        'Competition is high for in-demand languages like English',
        'Earnings depend on retention: without recurring students they are hard to stabilise',
      ],
      tips: 'Your intro video and your first reviews are the two factors with the most impact when starting out. Record an authentic video that shows your energy as a teacher and put real effort into your first students even at a lower rate. With ten positive reviews you are in a completely different position to raise prices and attract students organically.',
      ctaText: 'Sign up as a tutor on Preply',
    },
  },

  italki: {
    es: {
      tagline: 'Fija tu propio precio y da clases al ritmo que quieras en el mayor marketplace de idiomas',
      intro: 'iTalki es el marketplace de idiomas más grande del mundo, con más de 5 millones de alumnos activos y profesores en más de 150 idiomas. A diferencia de Preply, aquí tienes control total: tú pones el precio, decides cuándo estás disponible y aceptas solo las reservas que quieras. Puedes registrarte como Tutor Comunitario (sin titulación) o como Profesor Profesional (con certificación o título). Los tutores comunitarios suelen cobrar tarifas más bajas y atraen a alumnos que buscan conversación y práctica informal.',
      steps: [
        { title: 'Elige tu tipo de perfil: Tutor Comunitario o Profesor Profesional', text: 'Si no tienes titulación docente oficial, regístrate como Tutor Comunitario: es la vía de entrada más accesible y la que usa la mayoría. Si tienes certificado TEFL, DELE, DALF o similar, el perfil de Profesor Profesional te da más credibilidad y permite tarifas más altas.' },
        { title: 'Trabaja el perfil y el vídeo de presentación', text: 'En iTalki el perfil es tu escaparate. Un vídeo de presentación de uno o dos minutos donde se vea tu personalidad y cómo explicas las cosas tiene un impacto enorme en la tasa de conversión. Muestra tu nivel de energía y deja claro qué tipo de clases puedes ofrecer.' },
        { title: 'Fija una tarifa competitiva al principio', text: 'Con cero valoraciones es difícil competir contra tutores con cientos de reseñas. Empieza con una tarifa baja para conseguir las primeras clases y valoraciones rápido. Puedes ofrecer una clase de prueba a precio reducido: es la forma más eficaz de convertir visitantes en alumnos recurrentes.' },
        { title: 'Ofrece clases de prueba a precio reducido', text: 'iTalki permite configurar una "Trial Lesson" a precio especial. Es tu mejor herramienta de captación: muchos alumnos buscan específicamente tutores que las ofrezcan antes de comprometerse a clases regulares. Una buena primera clase casi siempre lleva a una reserva recurrente.' },
        { title: 'Cobra directamente a través de la plataforma', text: 'Los pagos se procesan mediante el sistema de créditos de iTalki. Puedes retirar tus ganancias por PayPal, Payoneer o transferencia bancaria una vez superado el mínimo. La comisión de la plataforma es del 15%.' },
      ],
      pros: [
        'Control total sobre precio, horario y número de clases',
        'El mayor marketplace de idiomas del mundo, con millones de alumnos activos',
        'Accesible sin titulación como Tutor Comunitario',
        'Las clases de prueba son una herramienta muy eficaz para conseguir alumnos recurrentes',
        'Comisión del 15%, más baja que muchas plataformas similares',
      ],
      cons: [
        'Mucha competencia, especialmente en inglés y español',
        'Sin las primeras valoraciones es difícil destacar en los resultados',
        'Los ingresos son irregulares al principio hasta consolidar una base de alumnos fijos',
        'La plataforma no te asigna alumnos: tienes que atraerlos tú con el perfil',
      ],
      tips: 'La clase de prueba a precio reducido es la palanca más potente que tienes en iTalki al empezar. Ponla a un precio simbólico ($5 o $8) y prepárala bien: el objetivo no es ganar dinero en esa clase sino convertir al alumno en recurrente. Un alumno que hace una clase semanal contigo durante seis meses vale mucho más que veinte alumnos de una sola sesión.',
      ctaText: 'Registrarse como tutor en iTalki',
    },
    en: {
      tagline: 'Set your own price and teach at your own pace on the world\'s largest language marketplace',
      intro: 'iTalki is the largest language learning marketplace in the world, with over 5 million active students and teachers across more than 150 languages. Unlike Preply, you have full control here: you set the price, decide when you are available, and only accept the bookings you want. You can sign up as a Community Tutor (no qualification required) or as a Professional Teacher (with a certificate or degree). Community tutors typically charge lower rates and attract students looking for conversation practice and informal learning.',
      steps: [
        { title: 'Choose your profile type: Community Tutor or Professional Teacher', text: 'If you do not have an official teaching qualification, sign up as a Community Tutor: it is the most accessible entry point and what most tutors use. If you hold a TEFL, CELTA, or similar certificate, the Professional Teacher profile gives you more credibility and lets you charge higher rates.' },
        { title: 'Build your profile and record an intro video', text: 'On iTalki your profile is your storefront. A one or two minute intro video that shows your personality and how you explain things has a huge impact on how many students book you. Show your energy and make it clear what kind of lessons you offer.' },
        { title: 'Set a competitive rate to start', text: 'With zero reviews it is hard to compete against tutors with hundreds of them. Start with a lower rate to get your first bookings and reviews quickly. You can offer a trial lesson at a reduced price: it is the most effective way to convert visitors into recurring students.' },
        { title: 'Offer trial lessons at a reduced price', text: 'iTalki lets you set up a "Trial Lesson" at a special price. It is your best acquisition tool: many students specifically look for tutors who offer them before committing to regular classes. A good first lesson almost always leads to a recurring booking.' },
        { title: 'Get paid directly through the platform', text: 'Payments are processed through iTalki\'s credit system. You can withdraw your earnings via PayPal, Payoneer, or bank transfer once you reach the minimum threshold. The platform takes a 15% commission.' },
      ],
      pros: [
        'Full control over price, schedule, and number of lessons',
        'The largest language marketplace in the world with millions of active students',
        'Accessible without qualifications as a Community Tutor',
        'Trial lessons are a highly effective tool for converting one-time students into regulars',
        '15% commission, lower than many similar platforms',
      ],
      cons: [
        'High competition, especially in English and Spanish',
        'Without initial reviews it is hard to stand out in search results',
        'Earnings are irregular at first until you build a stable student base',
        'The platform does not assign students to you — you have to attract them with your profile',
      ],
      tips: 'The reduced-price trial lesson is the most powerful lever you have on iTalki when starting out. Set it at a symbolic price ($5 or $8) and prepare it well: the goal is not to earn money from that lesson but to convert the student into a recurring one. A student who takes a weekly lesson with you for six months is worth far more than twenty one-off sessions.',
      ctaText: 'Sign up as a tutor on iTalki',
    },
  },

  topcashback: {
    es: {
      tagline: 'Las comisiones de cashback más altas del mercado en más de 4.000 tiendas',
      intro: 'TopCashback es una de las plataformas de cashback con las tasas de devolución más altas disponibles. El funcionamiento es simple: en lugar de entrar directamente a una tienda online, accedes a través de TopCashback y la tienda te devuelve un porcentaje de tu compra de forma automática. No hay que hacer nada distinto, no hay cupones que buscar y no cuesta nada registrarse. Cuanto más compras online, más recuperas.',
      steps: [
        { title: 'Crea tu cuenta gratis', text: 'Regístrate en topcashback.es con tu correo electrónico. El registro es gratuito y no requiere ningún dato de pago.' },
        { title: 'Instala la extensión del navegador', text: 'La extensión de TopCashback detecta automáticamente cuándo estás visitando una tienda asociada y te avisa para que actives el cashback antes de comprar. Es el paso más importante para no perder ninguna devolución por despiste.' },
        { title: 'Busca la tienda en la plataforma antes de comprar', text: 'Cuando vayas a hacer una compra online, entra primero a topcashback.es, busca la tienda y haz clic en el botón para activar el cashback. A continuación accede a la tienda desde ese enlace y completa tu compra con normalidad.' },
        { title: 'Espera la confirmación del cashback', text: 'Después de comprar, el cashback aparece primero como "pendiente" mientras la tienda lo verifica. Según la tienda esto puede tardar entre unos días y algunas semanas. Una vez confirmado pasa a estar disponible para retirar.' },
        { title: 'Retira por PayPal, transferencia o gift cards', text: 'Cuando acumules suficiente saldo puedes retirarlo por PayPal, transferencia bancaria o canjear por gift cards de distintas tiendas. Algunas opciones de retiro ofrecen un pequeño extra sobre el saldo acumulado.' },
      ],
      pros: [
        'Tasas de cashback entre las más altas del mercado en miles de tiendas',
        'Extensión de navegador que avisa automáticamente en tiendas compatibles',
        'Más de 4.000 tiendas asociadas incluyendo las más populares',
        'Completamente gratis, sin suscripciones ni costes ocultos',
        'Varias opciones de retiro: PayPal, transferencia bancaria y gift cards',
      ],
      cons: [
        'El cashback puede tardar semanas en confirmarse según la tienda',
        'Hay que recordar activar el cashback antes de cada compra',
        'Algunas categorías de productos están excluidas según la tienda',
        'Los ingresos dependen directamente de cuánto compras online',
      ],
      tips: 'Instala la extensión del navegador desde el primer día: es lo que marca la diferencia entre aprovechar el cashback sistemáticamente o perderlo por olvidarte. Antes de comprar algo online, comprueba siempre si esa tienda está en TopCashback — muchas veces la tasa de devolución supera lo que ahorrarías buscando un cupón de descuento.',
      ctaText: 'Registrarse en TopCashback',
    },
    en: {
      tagline: 'The highest cashback rates on the market across more than 4,000 stores',
      intro: 'TopCashback is one of the cashback platforms with the highest payout rates available. The idea is simple: instead of going directly to an online store, you access it through TopCashback and the store automatically returns a percentage of your purchase. You do not need to do anything differently, there are no coupons to hunt for, and signing up is free. The more you shop online, the more you get back.',
      steps: [
        { title: 'Create your free account', text: 'Sign up at topcashback.es with your email address. Registration is free and no payment details are required.' },
        { title: 'Install the browser extension', text: 'The TopCashback extension automatically detects when you are visiting a partner store and reminds you to activate cashback before you buy. This is the most important step to avoid missing any payout by accident.' },
        { title: 'Find the store on the platform before you shop', text: 'When you are about to make an online purchase, go to topcashback.es first, search for the store, and click the button to activate cashback. Then access the store through that link and complete your purchase as normal.' },
        { title: 'Wait for the cashback to be confirmed', text: 'After your purchase, the cashback appears as "pending" while the store verifies it. Depending on the retailer this can take anywhere from a few days to several weeks. Once confirmed it becomes available to withdraw.' },
        { title: 'Withdraw via PayPal, bank transfer, or gift cards', text: 'When you have enough balance you can withdraw via PayPal, bank transfer, or exchange for gift cards from various stores. Some withdrawal options offer a small bonus on top of your accumulated balance.' },
      ],
      pros: [
        'Among the highest cashback rates on the market across thousands of stores',
        'Browser extension that automatically alerts you on partner stores',
        'Over 4,000 partner stores including the most popular ones',
        'Completely free with no subscriptions or hidden costs',
        'Multiple withdrawal options: PayPal, bank transfer, and gift cards',
      ],
      cons: [
        'Cashback can take weeks to be confirmed depending on the store',
        'You need to remember to activate cashback before each purchase',
        'Some product categories are excluded depending on the retailer',
        'Earnings depend directly on how much you spend online',
      ],
      tips: 'Install the browser extension from day one — it is what makes the difference between using cashback consistently and missing it out of habit. Before buying anything online, always check whether the store is on TopCashback. The return rate is often higher than what you would save searching for a discount code.',
      ctaText: 'Sign up on TopCashback',
    },
  },

  igraal: {
    es: {
      tagline: 'Cashback en moda, viajes y supermercados online con aviso automático en el navegador',
      intro: 'iGraal es una plataforma de cashback muy popular en España y Francia con más de 1.800 tiendas asociadas. Su punto fuerte está en la moda, los viajes y los supermercados online, sectores donde ofrece algunas de las mejores tasas del mercado. El funcionamiento es el mismo que cualquier plataforma de cashback: accedes a las tiendas a través de iGraal, compras con normalidad y recuperas un porcentaje automáticamente. La extensión de navegador hace que no tengas que acordarte de activarlo cada vez.',
      steps: [
        { title: 'Crea tu cuenta gratis', text: 'Regístrate en es.igraal.com con tu correo electrónico. El proceso es rápido y gratuito.' },
        { title: 'Instala la extensión del navegador', text: 'La extensión de iGraal detecta automáticamente las tiendas compatibles mientras navegas y te muestra la tasa de cashback disponible antes de que compres. Sin ella es fácil olvidarse de activarlo.' },
        { title: 'Activa el cashback antes de cada compra', text: 'Cuando vayas a comprar en una tienda asociada, haz clic en el aviso de la extensión o búscala directamente en iGraal y accede desde ahí. A partir de ese momento tu compra queda registrada para la devolución.' },
        { title: 'Espera la validación y acumula saldo', text: 'El cashback se valida una vez que la tienda confirma que no ha habido devoluciones. El plazo varía según el comercio. Una vez validado, el saldo está disponible en tu cuenta.' },
        { title: 'Retira desde el mínimo establecido', text: 'Cuando alcances el mínimo de retiro puedes cobrar por PayPal u otras opciones disponibles según tu país. iGraal también ofrece la posibilidad de donar el cashback a causas sociales si lo prefieres.' },
      ],
      pros: [
        'Especialmente fuerte en moda, viajes y supermercados online',
        'Extensión de navegador con aviso automático en tiendas compatibles',
        'Más de 1.800 tiendas asociadas en España y Europa',
        'Completamente gratuito sin costes ni suscripciones',
        'Popular y consolidada en el mercado español y francés',
      ],
      cons: [
        'Menor catálogo de tiendas que TopCashback en algunas categorías',
        'El cashback puede tardar semanas en validarse',
        'Hay que acceder siempre desde iGraal para que la compra quede registrada',
        'Los ingresos dependen de los hábitos de compra online',
      ],
      tips: 'iGraal destaca especialmente en tiendas de moda y viajes, donde las tasas de cashback suelen ser más altas que en otras plataformas. Combinarla con TopCashback te permite cubrir un catálogo de tiendas mucho más amplio: antes de cada compra, comprueba en cuál de las dos ofrece mejor tasa para esa tienda concreta.',
      ctaText: 'Registrarse en iGraal',
    },
    en: {
      tagline: 'Cashback on fashion, travel, and online supermarkets with automatic browser alerts',
      intro: 'iGraal is a very popular cashback platform in Spain and France with over 1,800 partner stores. Its strongest areas are fashion, travel, and online supermarkets, where it offers some of the best rates on the market. The model is the same as any cashback platform: you access stores through iGraal, shop as normal, and automatically get a percentage back. The browser extension means you never have to remember to activate it manually.',
      steps: [
        { title: 'Create your free account', text: 'Sign up at es.igraal.com with your email address. The process is quick and completely free.' },
        { title: 'Install the browser extension', text: 'The iGraal extension automatically detects compatible stores as you browse and shows you the available cashback rate before you buy. Without it, it is easy to forget to activate it.' },
        { title: 'Activate cashback before each purchase', text: 'When you are about to buy from a partner store, click the extension alert or find the store directly on iGraal and access it from there. From that point your purchase is registered for the cashback.' },
        { title: 'Wait for validation and accumulate balance', text: 'Cashback is validated once the store confirms there have been no returns. The timeframe varies by retailer. Once validated, the balance is available in your account.' },
        { title: 'Withdraw once you reach the minimum', text: 'When you reach the minimum withdrawal threshold you can get paid via PayPal or other options available in your country. iGraal also lets you donate your cashback to social causes if you prefer.' },
      ],
      pros: [
        'Particularly strong in fashion, travel, and online supermarkets',
        'Browser extension with automatic alerts on partner stores',
        'Over 1,800 partner stores across Spain and Europe',
        'Completely free with no costs or subscriptions',
        'Well-established and popular in the Spanish and French markets',
      ],
      cons: [
        'Smaller store catalogue than TopCashback in some categories',
        'Cashback can take weeks to be validated',
        'You must always access stores through iGraal for the purchase to be tracked',
        'Earnings depend on online shopping habits',
      ],
      tips: 'iGraal is particularly strong for fashion and travel stores, where cashback rates tend to be higher than on other platforms. Combining it with TopCashback lets you cover a much wider range of stores: before each purchase, check which of the two offers a better rate for that specific retailer.',
      ctaText: 'Sign up on iGraal',
    },
  },

  sproutgigs: {
    es: {
      tagline: 'Tareas simples sin experiencia previa: ideal para empezar, no para enriquecerse',
      intro: 'SproutGigs es un marketplace de microtareas donde siempre hay algo disponible: seguir cuentas, registrarte en webs, instalar apps, escribir reseñas, ver vídeos de YouTube o responder encuestas. No necesitas experiencia, no hay evaluación previa y funciona desde cualquier país. La honestidad obliga a decir que los ingresos son modestos — entre $1 y $2 por hora, unos $30 o $40 al mes siendo constante — pero es dinero real, el proceso es sencillo y el catálogo de tareas disponibles es prácticamente inagotable.',
      steps: [
        { title: 'Crea tu cuenta y verifica el email', text: 'Regístrate en sproutgigs.com con tu correo electrónico. Solo necesitas una cuenta de PayPal para cobrar, sin necesidad de vincularla a un banco. El proceso de registro tarda menos de dos minutos.' },
        { title: 'Explora todas las secciones, no solo MicroJobs', text: 'SproutGigs tiene cuatro áreas: MicroJobs, Gigs, Surveys y Offers. Limitarte a una sola reduce mucho lo que puedes ganar. Los Gigs son una sección en crecimiento con tareas algo mejor remuneradas; las Surveys y Offers añaden variedad cuando los MicroJobs escasean.' },
        { title: 'Elige tareas de compradores con buena valoración', text: 'Antes de aceptar una tarea, fíjate en la puntuación del comprador y en su historial de aprobaciones. Los compradores con alta valoración aprueban más rápido y generan menos disputas. Evita los que tienen muchas valoraciones negativas o instrucciones confusas.' },
        { title: 'Lee las instrucciones al completo antes de empezar', text: 'Cada tarea tiene requisitos muy concretos. Hacerla mal o entregar pruebas incorrectas baja tu tasa de éxito, que es lo que determina tu reputación en la plataforma. Una cuenta suspendida por envíos incorrectos repetidos es difícil de recuperar.' },
        { title: 'Entrega la prueba correcta: captura, enlace o código', text: 'La mayoría de tareas piden una captura de pantalla, una URL o un código de confirmación. Para algunas tareas el código solo aparece después de visitar un enlace y esperar unos segundos antes de volver a la página de SproutGigs. No marques la tarea como completada hasta tener la prueba lista.' },
        { title: 'Retira desde $5 por PayPal u otras opciones', text: 'El mínimo de retiro es de $5. Puedes cobrar por PayPal, Payoneer, Bitcoin u otras criptomonedas. Muchos usuarios alternan SproutGigs con otras plataformas similares para tener un retiro disponible cada semana.' },
      ],
      pros: [
        'Sin experiencia previa ni evaluación: se empieza el mismo día',
        'Catálogo enorme de tareas, prácticamente siempre hay algo disponible',
        'Funciona en todos los países y no requiere banco, solo PayPal',
        'Mínimo de retiro bajo ($5) y varias opciones de cobro',
        'Buena opción para complementar ingresos de otras plataformas',
      ],
      cons: [
        'Ingresos bajos: unos $1–$2 por hora y $30–$40 al mes siendo constante',
        'Algunas tareas requieren crear cuentas en otras plataformas',
        'Una tasa de éxito baja puede llevar a la suspensión de la cuenta',
        'Las tareas individuales pagan muy poco (entre $0.05 y $1)',
        'El soporte puede ser lento ante disputas o problemas de cuenta',
      ],
      tips: 'SproutGigs funciona mejor como complemento de otras plataformas que como fuente principal. La clave para no frustrarse es tener las expectativas claras desde el principio: no es para ganar mucho, es para ganar algo de forma constante con tareas simples. Empezando por tareas sencillas, construyes reputación rápido y accedes a trabajos ligeramente mejor pagados. Alterna entre las secciones de MicroJobs, Surveys y Offers para tener siempre algo en lo que avanzar.',
      ctaText: 'Empezar en SproutGigs',
    },
    en: {
      tagline: 'Simple tasks with no prior experience: great to start, not to get rich',
      intro: 'SproutGigs is a microtask marketplace where there is always something to do: following accounts, signing up on websites, installing apps, writing reviews, watching YouTube videos, or filling out surveys. No experience needed, no prior assessment, and it works from any country. To be honest, earnings are modest — between $1 and $2 per hour, around $30 to $40 a month if you are consistent — but it is real money, the process is straightforward, and the catalogue of available tasks is practically endless.',
      steps: [
        { title: 'Create your account and verify your email', text: 'Sign up at sproutgigs.com with your email address. You only need a PayPal account to get paid — no bank account required. Registration takes under two minutes.' },
        { title: 'Explore all sections, not just MicroJobs', text: 'SproutGigs has four areas: MicroJobs, Gigs, Surveys, and Offers. Sticking to just one limits your earning potential significantly. Gigs is a growing section with slightly better-paying work; Surveys and Offers add variety when MicroJobs are slow.' },
        { title: 'Choose tasks from buyers with high ratings', text: 'Before accepting a task, check the buyer\'s rating and approval history. Highly-rated buyers approve faster and cause fewer disputes. Avoid those with many negative ratings or confusing instructions.' },
        { title: 'Read the full instructions before you start', text: 'Each task has very specific requirements. Doing it wrong or submitting incorrect proof lowers your success rate, which is what builds your reputation on the platform. An account suspended for repeated incorrect submissions is hard to recover.' },
        { title: 'Submit the right proof: screenshot, link, or code', text: 'Most tasks ask for a screenshot, a URL, or a confirmation code. For some tasks the code only appears after visiting a link and waiting a few seconds before returning to the SproutGigs page. Do not mark a task as complete until you have the proof ready.' },
        { title: 'Withdraw from $5 via PayPal or other options', text: 'The minimum withdrawal is $5. You can get paid via PayPal, Payoneer, Bitcoin, or other cryptocurrencies. Many users alternate SproutGigs with similar platforms to have a withdrawal ready each week.' },
      ],
      pros: [
        'No experience or assessment needed — start the same day',
        'Huge task catalogue, practically always something available',
        'Works in every country and only requires PayPal, no bank needed',
        'Low minimum withdrawal ($5) with multiple payout options',
        'Good option to combine with earnings from other platforms',
      ],
      cons: [
        'Low earnings: around $1–$2 per hour and $30–$40 a month if consistent',
        'Some tasks require creating accounts on other platforms',
        'A low success rate can lead to account suspension',
        'Individual tasks pay very little (between $0.05 and $1)',
        'Support can be slow when dealing with disputes or account issues',
      ],
      tips: 'SproutGigs works best as a complement to other platforms rather than a standalone income source. The key to not getting frustrated is setting realistic expectations from the start: it is not designed to earn a lot, it is designed to earn something steadily with simple tasks. Starting with easy jobs builds your reputation quickly and opens up slightly better-paid work over time. Rotate between MicroJobs, Surveys, and Offers sections to always have something to work through.',
      ctaText: 'Get started on SproutGigs',
    },
  },

  usertesting: {
    es: {
      tagline: 'Cobra por navegar webs y apps como usuario real y decir lo que piensas',
      intro: 'UserTesting es la plataforma líder mundial de pruebas de usabilidad. Las empresas más grandes del planeta pagan para ver cómo usuarios reales interactúan con sus webs, apps y prototipos antes de lanzarlos al público. Tu trabajo es navegar, completar tareas concretas y narrar en voz alta lo que vas pensando y sintiendo. Sin conocimientos técnicos: solo necesitas expresarte con claridad. Cada test dura entre 15 y 20 minutos y paga $10 de media.',
      steps: [
        { title: 'Regístrate y completa el test de práctica', text: 'Accede a usertesting.com y crea tu cuenta gratuita. Antes de recibir tests reales tendrás que hacer un test de práctica que evalúa tu capacidad de hablar mientras navegas. Es el único requisito de entrada: si superas esta prueba ya puedes empezar a recibir oportunidades reales.' },
        { title: 'Rellena tu perfil demográfico con exactitud', text: 'UserTesting asigna tests en función de tu perfil: edad, género, país, nivel de ingresos, ocupación, dispositivos que usas y hábitos de compra. Cuanto más detallado y preciso sea tu perfil, mejor encajarás en los filtros de las empresas. No inventes datos: las empresas buscan perfiles reales y concretos.' },
        { title: 'Prepara el equipo necesario', text: 'Para tests en escritorio necesitas un ordenador con micrófono y una conexión estable. Para tests móviles necesitas instalar la app de UserTesting en tu teléfono. Algunos tests también requieren cámara web para grabar tu cara mientras navegas, así que tener una mejora las oportunidades que recibirás.' },
        { title: 'Acepta los tests rápido cuando lleguen', text: 'Las notificaciones de tests llegan a muchos usuarios a la vez. Los primeros en aceptar son los que consiguen el test. Activa las notificaciones por email y por la app para no perder ninguna oportunidad. La rapidez importa más de lo que parece.' },
        { title: 'Habla durante todo el test sin parar', text: 'El principal error de los nuevos testers es quedarse en silencio mientras navegan. Las empresas pagan por escuchar tus pensamientos: di lo que ves, lo que esperas, lo que te confunde y lo que harías distinto. Un tester que verbaliza bien recibe más invitaciones a tests exclusivos con mayor pago.' },
        { title: 'Cobra por PayPal a los 7 días', text: 'Cada test completado y aprobado se paga a los 7 días directamente a tu cuenta de PayPal. El pago estándar es de $10 por test de 20 minutos. Las entrevistas en vivo o los tests de mayor duración pueden pagar entre $30 y $120.' },
      ],
      pros: [
        'Sin conocimientos técnicos: solo hay que navegar y hablar',
        '$10 por cada test de 20 minutos, con tests de mayor pago disponibles',
        'Pagos seguros por PayPal a los 7 días de completar',
        'Plataforma consolidada usada por las mayores empresas del mundo',
        'Acceso a entrevistas en vivo con pagos de entre $30 y $120',
      ],
      cons: [
        'El número de tests disponibles es irregular y depende de tu perfil demográfico',
        'La competencia para aceptar tests es alta: hay que reaccionar rápido',
        'Los tests rechazados o de baja calidad no se pagan',
        'Los ingresos no son estables: pueden variar mucho de un mes a otro',
      ],
      tips: 'La clave para recibir más tests es hablar mucho y con detalle durante cada sesión. UserTesting valora a los testers que verbalizan bien: si tu primera tanda de tests recibe buenas valoraciones internas, el sistema te enviará más oportunidades. Evita los silencios, la monotonía y las respuestas genéricas. Actúa como si le estuvieras explicando la web a alguien que no puede verla: ese es el nivel de detalle que más valoran las empresas.',
      ctaText: 'Registrarse en UserTesting',
    },
    en: {
      tagline: 'Get paid to browse websites and apps as a real user and share what you think',
      intro: 'UserTesting is the world\'s leading usability testing platform. The biggest companies on the planet pay to watch real users interact with their websites, apps, and prototypes before launching them publicly. Your job is to navigate, complete specific tasks, and narrate out loud what you are thinking and feeling as you go. No technical knowledge needed — you just need to express yourself clearly. Each test lasts 15 to 20 minutes and pays $10 on average.',
      steps: [
        { title: 'Sign up and complete the practice test', text: 'Go to usertesting.com and create your free account. Before receiving real tests you will need to complete a practice test that evaluates your ability to speak while navigating. This is the only entry requirement: if you pass this test you can start receiving real opportunities.' },
        { title: 'Fill in your demographic profile accurately', text: 'UserTesting assigns tests based on your profile: age, gender, country, income level, occupation, devices you use, and shopping habits. The more detailed and accurate your profile, the better you will match the filters companies set. Do not fabricate data — companies are looking for real, specific profiles.' },
        { title: 'Set up the required equipment', text: 'For desktop tests you need a computer with a microphone and a stable connection. For mobile tests you need to install the UserTesting app on your phone. Some tests also require a webcam to record your face while navigating, so having one increases the opportunities you will receive.' },
        { title: 'Accept tests quickly when they arrive', text: 'Test notifications go out to many users at once. The first to accept get the test. Enable email and in-app notifications so you do not miss any opportunity. Speed matters more than most people expect.' },
        { title: 'Talk throughout the entire test without stopping', text: 'The main mistake new testers make is going silent while navigating. Companies pay to hear your thoughts: say what you see, what you expect, what confuses you, and what you would do differently. A tester who verbalises well receives more invitations to exclusive tests with higher pay.' },
        { title: 'Get paid via PayPal after 7 days', text: 'Each completed and approved test is paid 7 days later directly to your PayPal account. The standard rate is $10 for a 20-minute test. Live interviews or longer tests can pay between $30 and $120.' },
      ],
      pros: [
        'No technical knowledge needed: just browse and talk',
        '$10 per 20-minute test, with higher-paying tests available',
        'Secure PayPal payments 7 days after completing',
        'Established platform used by the world\'s largest companies',
        'Access to live interviews paying between $30 and $120',
      ],
      cons: [
        'Test availability is irregular and depends on your demographic profile',
        'Competition to accept tests is high: you need to react quickly',
        'Rejected or low-quality tests are not paid',
        'Income is not stable: it can vary significantly month to month',
      ],
      tips: 'The key to receiving more tests is talking a lot and in detail during each session. UserTesting values testers who verbalise well — if your first batch of tests gets good internal ratings, the system will send you more opportunities. Avoid silences, monotone delivery, and generic answers. Act as if you are explaining the website to someone who cannot see it: that is the level of detail companies value most.',
      ctaText: 'Sign up on UserTesting',
    },
  },

  testio: {
    es: {
      tagline: 'Encuentra bugs en software real y cobra como tester freelance profesional',
      intro: 'Test IO es una plataforma de testing profesional que conecta a empresas de software con testers freelance de todo el mundo. Las empresas publican misiones de testing para probar webs, apps móviles y software antes de cada lanzamiento o actualización. Tu trabajo es ejecutar casos de prueba definidos o realizar testing exploratorio libre para detectar errores reales. Cuantos más bugs válidos encuentres y mejor los documentes, mayores serán tus ingresos y más misiones de alta prioridad recibirás.',
      steps: [
        { title: 'Regístrate y completa el proceso de incorporación', text: 'Accede a test.io y crea tu cuenta como tester freelance. El proceso incluye una formación inicial sobre cómo documentar bugs correctamente y cómo evaluar la severidad de los errores. Dedica tiempo a este módulo: la calidad de tus reportes desde el principio determina la velocidad a la que asciendes en la plataforma.' },
        { title: 'Configura tus dispositivos de prueba', text: 'Test IO paga más a quienes tienen más dispositivos disponibles: navegadores distintos, sistemas operativos diferentes, móviles Android e iOS, tablets. Indica en tu perfil todos los dispositivos y sistemas operativos que tienes acceso a: cada uno amplía el tipo de misiones que puedes recibir.' },
        { title: 'Acepta misiones y lee el brief con atención', text: 'Cada misión incluye un brief con el alcance del test, las funciones a probar y los criterios de aceptación. Léelo completo antes de empezar. Muchos testers nuevos fallan porque reportan bugs fuera del alcance o ya conocidos, lo que reduce su puntuación interna.' },
        { title: 'Documenta cada bug con precisión y detalle', text: 'Un bug mal documentado es un bug no pagado. Cada reporte debe incluir: pasos exactos para reproducirlo, resultado esperado, resultado real, capturas de pantalla o vídeo y nivel de severidad. Cuanto más claro y reproducible sea el reporte, más probabilidades tiene de ser aceptado y pagado.' },
        { title: 'Realiza también el testing exploratorio', text: 'Además de los casos de prueba definidos, Test IO valora el testing exploratorio: probar el producto de forma libre buscando errores inesperados. Este tipo de testing es el que mejor paga porque requiere experiencia y criterio. Con el tiempo aprendes qué áreas de un producto suelen tener más fallos.' },
        { title: 'Cobra por bugs aceptados y por tiempo de testing', text: 'Test IO paga de dos formas: por cada bug válido aceptado (entre $5 y $30 según la severidad) y a veces por el tiempo dedicado al test en ciclos de testing más extensos. Los pagos se realizan mensualmente por PayPal o transferencia bancaria.' },
      ],
      pros: [
        'Ingresos potenciales mucho más altos que otras plataformas de testing',
        'Trabajo real con software de empresas que pagan bien por calidad',
        'Desarrollas habilidades de QA profesionales que tienen valor en el mercado laboral',
        'Flexibilidad total: decides cuándo y cuánto trabajas',
        'Sistema de reputación que da acceso a misiones mejor pagadas con el tiempo',
      ],
      cons: [
        'Requiere un enfoque más metódico y técnico que otras plataformas',
        'Los reportes mal documentados no se pagan y afectan a tu puntuación',
        'Las misiones no son constantes: hay ciclos de alta y baja demanda',
        'La curva de aprendizaje inicial es más pronunciada que en otras plataformas',
      ],
      tips: 'La calidad siempre supera a la cantidad en Test IO. Es mejor enviar cinco reportes perfectamente documentados que veinte reportes mediocres. Los testers que ascienden más rápido son los que consiguen una tasa de aceptación alta desde el principio: estudia bien las guías de documentación de bugs, practica con los ciclos de prueba de menor exigencia y especialízate en el tipo de plataforma (web, iOS, Android) donde más cómodo te sientas. Con el tiempo, los testers con buena reputación reciben invitaciones directas a misiones exclusivas.',
      ctaText: 'Unirse como tester en Test IO',
    },
    en: {
      tagline: 'Find bugs in real software and get paid as a professional freelance tester',
      intro: 'Test IO is a professional testing platform that connects software companies with freelance testers worldwide. Companies publish testing missions to check websites, mobile apps, and software before each release or update. Your job is to execute defined test cases or conduct free exploratory testing to detect real errors. The more valid bugs you find and the better you document them, the higher your earnings and the more high-priority missions you will receive.',
      steps: [
        { title: 'Sign up and complete the onboarding process', text: 'Go to test.io and create your freelance tester account. The process includes initial training on how to document bugs correctly and how to assess error severity. Take your time with this module: the quality of your reports from the start determines how quickly you advance on the platform.' },
        { title: 'Set up your test devices', text: 'Test IO pays more to testers who have more devices available: different browsers, different operating systems, Android and iOS phones, tablets. List all the devices and operating systems you have access to in your profile — each one expands the types of missions you can receive.' },
        { title: 'Accept missions and read the brief carefully', text: 'Each mission includes a brief with the test scope, functions to test, and acceptance criteria. Read it in full before starting. Many new testers fail because they report bugs that are out of scope or already known, which lowers their internal score.' },
        { title: 'Document every bug with precision and detail', text: 'A poorly documented bug is an unpaid bug. Every report must include: exact steps to reproduce it, expected result, actual result, screenshots or video, and severity level. The clearer and more reproducible the report, the more likely it is to be accepted and paid.' },
        { title: 'Also carry out exploratory testing', text: 'In addition to defined test cases, Test IO values exploratory testing: freely testing the product to find unexpected errors. This type of testing pays the best because it requires experience and judgment. Over time you learn which areas of a product tend to have the most issues.' },
        { title: 'Get paid for accepted bugs and testing time', text: 'Test IO pays in two ways: for each valid accepted bug (between $5 and $30 depending on severity) and sometimes for time spent testing in more extensive testing cycles. Payments are made monthly via PayPal or bank transfer.' },
      ],
      pros: [
        'Much higher earning potential than other testing platforms',
        'Real work with software from companies that pay well for quality',
        'You develop professional QA skills that have real market value',
        'Complete flexibility: you decide when and how much you work',
        'Reputation system that gives access to better-paying missions over time',
      ],
      cons: [
        'Requires a more methodical and technical approach than other platforms',
        'Poorly documented reports are not paid and affect your score',
        'Missions are not constant: there are cycles of high and low demand',
        'The initial learning curve is steeper than on other platforms',
      ],
      tips: 'Quality always beats quantity on Test IO. Five perfectly documented reports are worth more than twenty mediocre ones. The testers who advance fastest are those who achieve a high acceptance rate from the start: study the bug documentation guides carefully, practise with lower-demand test cycles, and specialise in the type of platform (web, iOS, Android) where you feel most comfortable. Over time, testers with a strong reputation receive direct invitations to exclusive missions.',
      ctaText: 'Join as a tester on Test IO',
    },
  },

  ember: {
    es: {
      tagline: 'Gana satoshis de Bitcoin cada día con solo pulsar un botón desde tu móvil',
      intro:
        'Ember es una app móvil de recompensas en Bitcoin disponible para iOS y Android. Su mecánica principal es sencilla: entras una vez al día, pulsas el botón de "minería" y la app te acumula satoshis (fracciones de Bitcoin) de forma automática. No se trata de minería real con hardware: Ember genera sus ingresos a través de publicidad y engagement de usuarios, y reparte una parte de esos ingresos en forma de satoshis. Además de la acumulación pasiva, la plataforma incluye torneos, juegos y predicciones deportivas donde puedes ganar satoshis adicionales.',
      steps: [
        { title: 'Descarga la app y crea tu cuenta', text: 'Busca Ember en la App Store o Google Play y regístrate. El proceso es muy rápido: solo necesitas un correo electrónico. Usa un código de referido si tienes uno para conseguir satoshis de bienvenida extra.' },
        { title: 'Pulsa "Start Mining" cada día', text: 'Una vez dentro de la app, pulsa el botón de inicio de minería. Esto activa un temporizador de 24 horas durante el cual la app va acumulando satoshis en tu cuenta. Solo tienes que hacerlo una vez al día para no perder ganancias.' },
        { title: 'Explora los torneos y juegos', text: 'Ember ofrece torneos y competiciones donde puedes ganar satoshis adicionales. Participar en estos eventos es la mejor forma de acelerar tus ganancias más allá de la acumulación diaria pasiva.' },
        { title: 'Haz predicciones deportivas', text: 'La app incluye una sección de predicciones sobre eventos deportivos con la que puedes ganar más satoshis. Es una función de entretenimiento dentro del ecosistema de la plataforma.' },
        { title: 'Acumula y retira en Bitcoin', text: 'Cuando acumulas suficientes satoshis, puedes retirarlos a tu wallet de Bitcoin. Ten en cuenta que algunos satoshis pueden ser del tipo "play-through" y necesitan usarse primero en los juegos o torneos de la plataforma antes de ser elegibles para retiro directo.' },
      ],
      pros: [
        'Totalmente pasivo: solo un toque al día para seguir ganando',
        'No requiere hardware ni conocimientos técnicos',
        'Disponible en iOS y Android',
        'Ganancias adicionales a través de torneos, juegos y predicciones',
        'Buena forma de introducirse al mundo de Bitcoin sin invertir dinero',
      ],
      cons: [
        'Las ganancias son muy pequeñas: no es una fuente de ingresos significativa',
        'Algunos satoshis son "play-through" y no se pueden retirar directamente',
        'Requiere abrir la app al menos una vez al día para no perder tiempo de acumulación',
        'Los ingresos no dependen de tu hardware sino de la actividad en la plataforma',
      ],
      tips: 'La clave con Ember es la constancia: entra cada día a pulsar el botón para no perder ciclos de acumulación. Participa también en los torneos y eventos especiales cuando estén disponibles, ya que es donde se pueden ganar cantidades más interesantes. No esperes ingresos significativos: Ember es una buena forma de acumular pequeñas cantidades de Bitcoin de forma gratuita con mínimo esfuerzo, ideal si te interesa el mundo cripto y quieres empezar sin arriesgar nada.',
      ctaText: 'Empezar a ganar satoshis con Ember',
    },
    en: {
      tagline: 'Earn Bitcoin satoshis every day with just one tap on your phone',
      intro:
        'Ember is a mobile Bitcoin rewards app available for iOS and Android. Its core mechanic is simple: open it once a day, tap the "mining" button, and the app automatically accumulates satoshis (tiny fractions of Bitcoin) in your account. This is not real hardware mining: Ember generates revenue through advertising and user engagement, then distributes a share of those earnings as satoshis. Beyond the passive accumulation, the platform also includes tournaments, games, and sports predictions where you can earn additional satoshis.',
      steps: [
        { title: 'Download the app and create your account', text: 'Search for Ember on the App Store or Google Play and sign up. The process is very fast: you only need an email address. Use a referral code if you have one to get extra welcome satoshis.' },
        { title: 'Tap "Start Mining" every day', text: 'Once inside the app, tap the mining start button. This activates a 24-hour timer during which the app accumulates satoshis in your account. You only need to do this once a day to keep earning without missing out.' },
        { title: 'Explore tournaments and games', text: 'Ember offers tournaments and competitions where you can earn additional satoshis. Participating in these events is the best way to accelerate your earnings beyond the passive daily accumulation.' },
        { title: 'Make sports predictions', text: 'The app includes a sports prediction section where you can win more satoshis. It is an entertainment feature within the platform ecosystem.' },
        { title: 'Accumulate and withdraw in Bitcoin', text: 'Once you have accumulated enough satoshis, you can withdraw them to your Bitcoin wallet. Note that some satoshis may be of the "play-through" type and need to be used first in the platform games or tournaments before they become eligible for direct withdrawal.' },
      ],
      pros: [
        'Fully passive: just one tap a day to keep earning',
        'No hardware or technical knowledge required',
        'Available on both iOS and Android',
        'Additional earnings through tournaments, games, and predictions',
        'A great way to get started with Bitcoin without investing money',
      ],
      cons: [
        'Earnings are very small: not a significant income source',
        'Some satoshis are "play-through" and cannot be withdrawn directly',
        'Requires opening the app at least once a day to avoid missing accumulation time',
        'Income does not depend on your hardware but on platform activity',
      ],
      tips: 'The key with Ember is consistency: open the app every day to tap the button so you do not miss accumulation cycles. Also take part in tournaments and special events when available, as that is where more interesting amounts can be won. Do not expect significant earnings: Ember is a great way to accumulate small amounts of Bitcoin for free with minimal effort, ideal if you are interested in crypto and want to get started without risking anything.',
      ctaText: 'Start earning satoshis with Ember',
    },
  },

  kryptex: {
    es: {
      tagline: 'Minería automática que siempre elige la cripto más rentable para tu hardware',
      intro:
        'Kryptex es una de las aplicaciones de minería de criptomonedas más veteranas y reconocidas del mercado. Funciona instalando un software en tu ordenador que mina automáticamente la criptomoneda más rentable en cada momento según tu hardware específico. La gran ventaja respecto a otras plataformas es la flexibilidad de retiro: puedes cobrar en Bitcoin, en dólares directamente o por PayPal, lo que la hace especialmente práctica para quien no quiere gestionar criptomonedas.',
      steps: [
        { title: 'Regístrate y descarga Kryptex', text: 'Crea tu cuenta en kryptex.com y descarga la aplicación para Windows. El instalador te guía paso a paso. No necesitas ningún conocimiento técnico para completar la instalación.' },
        { title: 'Completa el benchmark inicial', text: 'Al arrancar por primera vez, Kryptex ejecuta un test de rendimiento de tu hardware para determinar qué algoritmos y criptomonedas son más rentables para tu equipo específico. Este proceso tarda unos minutos y es completamente automático.' },
        { title: 'Activa la minería automática', text: 'Una vez completado el benchmark, activa la minería. Kryptex selecciona en tiempo real la criptomoneda más rentable para tu GPU o CPU y cambia automáticamente si otra se vuelve más lucrativa. Sin intervención manual.' },
        { title: 'Ajusta la intensidad', text: 'Desde el panel de control puedes ajustar el porcentaje de recursos que Kryptex usa. Si quieres seguir usando el ordenador con normalidad, baja la intensidad. Si el equipo va a estar inactivo, ponlo al máximo para maximizar ganancias.' },
        { title: 'Elige cómo cobrar', text: 'Kryptex te permite retirar en Bitcoin, en dólares transferidos a tu cuenta bancaria o directamente por PayPal. Esta flexibilidad es una de sus mayores ventajas frente a la competencia.' },
      ],
      pros: [
        'Selecciona automáticamente la criptomoneda más rentable para tu hardware',
        'Retiro en Bitcoin, dólares o PayPal directamente',
        'Compatible con GPU y CPU, incluso en equipos sin tarjeta gráfica dedicada',
        'Panel de estadísticas detallado con historial y proyecciones',
        'Plataforma consolidada con años de actividad y comunidad activa',
      ],
      cons: [
        'Los ingresos dependen del precio de las criptomonedas: puede variar mes a mes',
        'El consumo eléctrico reduce el beneficio neto, especialmente con CPU',
        'La interfaz tiene más opciones que pueden abrumar a usuarios muy principiantes',
        'Solo disponible para Windows',
      ],
      tips: 'Kryptex paga en función del hashrate de tu equipo multiplicado por el precio de la cripto en cada momento, así que los ingresos son más variables que en otras plataformas de ingresos online. La forma más inteligente de usarlo es en equipos que ya tienes encendidos habitualmente como el PC de escritorio, el portátil de trabajo o un NAS. Activa la opción de arranque automático con Windows para no tener que pensar en ello. Si tienes dudas sobre si es rentable con tu consumo eléctrico, Kryptex incluye una calculadora de rentabilidad que lo calcula automáticamente.',
      ctaText: 'Empezar a minar con Kryptex',
    },
    en: {
      tagline: 'Automatic mining that always picks the most profitable crypto for your hardware',
      intro:
        'Kryptex is one of the most established and well-known crypto mining apps on the market. It works by installing software on your computer that automatically mines the most profitable cryptocurrency at any given moment based on your specific hardware. The big advantage over other platforms is withdrawal flexibility: you can get paid in Bitcoin, in dollars directly, or via PayPal — making it especially practical for those who do not want to manage cryptocurrencies.',
      steps: [
        { title: 'Sign up and download Kryptex', text: 'Create your account at kryptex.com and download the Windows app. The installer walks you through step by step. No technical knowledge required to complete the installation.' },
        { title: 'Complete the initial benchmark', text: 'On first launch, Kryptex runs a performance test on your hardware to determine which algorithms and cryptocurrencies are most profitable for your specific machine. This takes a few minutes and is completely automatic.' },
        { title: 'Activate automatic mining', text: 'Once the benchmark is done, activate mining. Kryptex selects in real time the most profitable cryptocurrency for your GPU or CPU, and switches automatically if another becomes more lucrative. No manual intervention needed.' },
        { title: 'Adjust the intensity', text: 'From the control panel you can adjust the percentage of resources Kryptex uses. If you want to keep using your computer normally, lower the intensity. If the machine will be idle, set it to maximum to maximise earnings.' },
        { title: 'Choose how to get paid', text: 'Kryptex lets you withdraw in Bitcoin, in dollars transferred to your bank account, or directly via PayPal. This flexibility is one of its biggest advantages over competitors.' },
      ],
      pros: [
        'Automatically selects the most profitable cryptocurrency for your hardware',
        'Withdraw in Bitcoin, dollars, or PayPal directly',
        'Compatible with both GPU and CPU, even on machines without a dedicated graphics card',
        'Detailed stats panel with history and projections',
        'Established platform with years of activity and an active community',
      ],
      cons: [
        'Earnings depend on crypto prices: can vary month to month',
        'Power consumption reduces net profit, especially with CPU mining',
        'The interface has more options that can overwhelm very new users',
        'Windows only',
      ],
      tips: 'Kryptex pays based on your machine hashrate multiplied by the crypto price at any given moment, so earnings are more variable than on other online income platforms. The smartest way to use it is on machines you already have running regularly — your desktop PC, work laptop, or a NAS. Enable the auto-start with Windows option so you never have to think about it. If you are unsure whether it is profitable given your electricity costs, Kryptex includes a built-in profitability calculator that works it out automatically.',
      ctaText: 'Start mining with Kryptex',
    },
  },

  serpclix: {
    es: {
      tagline: 'Gana dinero haciendo clics en Google sin ningún conocimiento técnico',
      intro:
        'SerpClix es una plataforma donde empresas de SEO pagan a usuarios reales para que busquen palabras clave en Google y hagan clic en resultados específicos. Sin formación técnica ni horarios: recibes una tarea, buscas la palabra clave en Google, haces clic en el enlace señalado y esperas a que el temporizador finalice. Los pagos van por PayPal el día 1 de cada mes. La mayoría de usuarios gana entre $20 y $60 al mes; los que están conectados varias horas al día pueden superar los $100. Los ingresos varían bastante según el país y el proveedor de internet.',
      steps: [
        { title: 'Regístrate y descarga la extensión', text: 'Crea tu cuenta en serpclix.com y descarga la extensión del navegador. La extensión es la forma más cómoda de recibir notificaciones cuando llega una nueva tarea. Instálala en un navegador dedicado exclusivamente a SerpClix, sin sesión activa de Google.' },
        { title: 'Usa un navegador separado', text: 'El consejo más importante de la comunidad: usa Firefox u otro navegador secundario solo para SerpClix, sin iniciar sesión en ninguna cuenta de Google. De esta forma proteges tu cuenta de Gmail y separas completamente tu actividad normal de la de la plataforma.' },
        { title: 'Entiende cómo funciona una tarea', text: 'Cuando llega una orden, ves la palabra clave que debes buscar en Google. Buscas esa frase, localizas el enlace resaltado en los resultados y haces clic. El sitio se abre y debes mantenerlo activo hasta que el temporizador termine. Cada clic vale entre $0.05 y $0.10 según el país de origen del tráfico.' },
        { title: 'Aprende a encontrar enlaces difíciles', text: 'Algunos enlaces no aparecen en la primera página de resultados. Si el enlace está en la página pero no está resaltado, haz clic en "Imágenes" y vuelve a "Todos": normalmente fuerza el resaltado. Para búsquedas exactas que no aparecen, usa Herramientas → Verbatim en Google. Para ver más resultados en una sola página, la extensión InfyScroll ayuda a cargar la página 2 y 3 automáticamente.' },
        { title: 'Gestiona las tareas de mapas', text: 'Las tareas de mapas son las más difíciles porque el enlace a veces no se resalta al hacer scroll. Haz clic en cada resultado del mapa para ver el panel lateral: cuando carga el panel, el enlace correcto suele resaltarse si es el objetivo. Con práctica, las tareas repetidas se hacen en segundos.' },
        { title: 'Cobra por PayPal', text: 'SerpClix paga el día 1 de cada mes por PayPal con un mínimo de $20. También hay opción de Bitcoin. Los pagos son automáticos al alcanzar el umbral: no hay que solicitar el retiro manualmente.' },
      ],
      pros: [
        'Sin conocimientos técnicos ni formación previa',
        'Funciona en segundo plano mientras haces otras cosas',
        'Las tareas repetidas se aprenden y se hacen en segundos',
        'Ingresos constantes y predecibles mes a mes',
        'Pago automático el día 1 por PayPal',
      ],
      cons: [
        'Los ingresos varían mucho según el país y el proveedor de internet',
        'El pago por clic es bajo: entre $0.05 y $0.10',
        'No hay soporte si te banean: el baneo es por IP y sin aviso',
        'Prohibido usar VPN o multi-cuentas bajo riesgo de baneo permanente',
        'Las tareas no son constantes: puede haber momentos sin órdenes disponibles',
        'Hay que mantener el navegador abierto mientras dura el temporizador de cada tarea',
      ],
      tips: 'Los usuarios más experimentados apuntan dos claves para maximizar ingresos: estar conectado en las horas de mayor volumen de tareas (alrededor de la 1:00 UTC suele haber más órdenes) y aprender a resolver las tareas difíciles la primera vez, porque la misma búsqueda se repite con frecuencia. Una vez que sabes cómo encontrar un enlace difícil, lo resolverás en segundos cada vez que vuelva a aparecer. Nunca uses autoclickers para recargar la página: varios usuarios han reportado que eso activa sistemas de detección y puede resultar en la suspensión de la cuenta.',
      ctaText: 'Empezar en SerpClix',
    },
    en: {
      tagline: 'Earn money clicking on Google with zero technical knowledge',
      intro:
        'SerpClix is a platform where SEO companies pay real users to search keywords on Google and click on specific results. No training or fixed hours required: you receive a task, search the keyword on Google, click the highlighted link, and wait for the timer to finish. Payments go out via PayPal on the 1st of each month. Most users earn between $20 and $60 a month; those who are online for several hours a day can exceed $100. Earnings vary considerably depending on your country and internet provider.',
      steps: [
        { title: 'Sign up and install the extension', text: 'Create your account at serpclix.com and download the browser extension. The extension is the easiest way to get notified when a new task arrives. Install it in a browser dedicated exclusively to SerpClix, with no active Google session.' },
        { title: 'Use a separate browser', text: 'The most important tip from the community: use Firefox or another secondary browser only for SerpClix, without logging into any Google account. This protects your Gmail account and completely separates your normal activity from the platform.' },
        { title: 'Understand how a task works', text: 'When an order arrives, you see the keyword to search on Google. You search that phrase, locate the highlighted link in the results, and click it. The site opens and you must keep it active until the timer ends. Each click is worth between $0.05 and $0.10 depending on the country of origin of the traffic.' },
        { title: 'Learn how to find difficult links', text: 'Some links do not appear on the first page of results. If the link is on the page but not highlighted, click "Images" and go back to "All": this usually forces the highlight. For exact phrases that do not show up, use Tools → Verbatim on Google. To load more results in a single view, the InfyScroll extension helps load pages 2 and 3 automatically.' },
        { title: 'Handle map tasks', text: 'Map tasks are the trickiest because the link sometimes does not highlight on scroll. Click each map result to open the side panel: once the panel loads, the correct URL will usually highlight if it is the target. With practice, repeat tasks take just seconds.' },
        { title: 'Get paid via PayPal', text: 'SerpClix pays on the 1st of each month via PayPal with a $20 minimum. Bitcoin is also available. Payments are automatic once you reach the threshold: no manual withdrawal request needed.' },
      ],
      pros: [
        'No technical skills or prior training needed',
        'Works in the background while you do other things',
        'Repeat tasks are learned once and done in seconds after that',
        'Consistent and predictable income month to month',
        'Automatic payment on the 1st via PayPal',
      ],
      cons: [
        'Earnings vary significantly by country and internet provider',
        'Pay per click is low: between $0.05 and $0.10',
        'No support if you get banned: bans are by IP with no warning or appeal',
        'VPN and multi-accounting are prohibited under risk of permanent ban',
        'Tasks are not constant: there can be periods with no orders available',
        'You must keep the browser open while each task timer runs',
      ],
      tips: 'The most experienced users point to two keys for maximising earnings: being online during peak task hours (around 1:00 UTC tends to have more orders) and learning how to solve difficult tasks the first time, since the same search appears repeatedly. Once you know how to find a tricky link, you will resolve it in seconds every time it comes back. Never use autoclickers to reload the page: several users have reported this triggers detection systems and can result in account suspension.',
      ctaText: 'Get started on SerpClix',
    },
  },

  micro1: {
    es: {
      tagline: 'Entrevista con su IA, contrato y las tarifas por hora más altas del sector',
      intro:
        'micro1 es una empresa con sede en Palo Alto que selecciona expertos y convierte su conocimiento en datos de entrenamiento para los principales laboratorios de inteligencia artificial. Lo que la distingue de cualquier plataforma de microtareas es el proceso de entrada: la primera criba es una entrevista en vídeo con Zara, su reclutadora de IA, y solo si la superas pasa tu candidatura a revisión humana. No entras y empiezas a producir: aplicas a proyectos concretos, firmas un contrato y trabajas con un equipo en Slack. Eso alarga bastante la espera inicial, pero también explica por qué el trabajo está mucho mejor pagado y mejor organizado.',
      steps: [
        { title: 'Crea el perfil y afina las habilidades que declaras', text: 'Sube un CV actualizado y marca solo las habilidades que puedas defender en una entrevista. micro1.ai asigna los proyectos por dominio (programación, matemáticas, derecho, medicina, contabilidad, redacción, locución, oficios especializados), así que un perfil enfocado rinde más que uno genérico. Es lo que determina qué ofertas llegas a ver, de modo que merece la pena dedicarle tiempo antes de aplicar a nada.' },
        { title: 'Aplica solo a los puestos que encajan de verdad', text: 'Es el consejo que más repiten los expertos veteranos: no hagas decenas de entrevistas fuera de tu campo. Cada oferta admite una sola entrevista y queda registrada, así que quemar intentos en roles que no dominas no suma nada. Fíjate además en el modelo de pago que indica el anuncio, porque viene predefinido por rol y no se puede elegir.' },
        { title: 'Prepara la entrevista con Zara antes de lanzarla', text: 'Zara es una entrevistadora de IA en vídeo. Háblale como hablarías a una persona, pero estructura las respuestas: concretas, orientadas a resultados y apoyadas en tu propio CV. Usa la terminología real de tu sector, porque el sistema la reconoce. En lugar de responder largo, responde con ejemplos: qué hiciste, cómo lo hiciste y qué resultado tuvo. Y no la abras hasta estar preparado, porque para esa misma oferta no hay segundo intento.' },
        { title: 'Espera la revisión humana sin bloquearte', text: 'Si superas la entrevista, tu candidatura pasa al estado "Hiring Manager Reviewing" y la revisa una persona. La respuesta tarda unos 30 días de media, aunque hay quien ha firmado en dos semanas. Un "Did not qualify" no significa necesariamente que lo hicieras mal: influyen la tarifa que pediste, tu país o requisitos concretos del cliente. Puedes pedir un desglose de dónde te quedaste corto, y conviene hacerlo.' },
        { title: 'Comprueba si el proyecto es por hora o por tarea antes de firmar', text: 'Aquí es donde más gente se lleva un disgusto. Hay proyectos por hora y proyectos pagados por tarea completada, y la diferencia aparece en el contrato. Varios expertos cuentan haber aceptado anuncios de 20 dólares la hora que en realidad pagaban por tarea: con tareas que les llevaban de 45 a 60 minutos, la tarifa real se les quedó en torno a 3 dólares la hora. Antes de aceptar, calcula cuánto tardas de verdad en una tarea y haz la división.' },
        { title: 'Trabaja con el equipo y cobra dos veces al mes', text: 'Al entrar te añaden a un canal de Slack con tu HDM y el responsable del proyecto: pregunta ahí todo lo que necesites, es la vía normal. La nómina es quincenal y con fechas fijas: lo trabajado del 1 al 15 se paga alrededor del día 20, y del 16 a fin de mes alrededor del día 5 del mes siguiente. Puedes compaginar varios proyectos a la vez si tus responsables lo aprueban.' },
      ],
      pros: [
        'Tarifa por hora muy por encima de cualquier plataforma de encuestas o microtareas',
        'Proceso serio: contrato firmado, canal de Slack y un responsable asignado',
        'Nómina quincenal con fechas fijas y previsibles',
        'Contrata en más de 150 países; India, Nigeria y Kenia están entre los más representados',
        'Ruta de crecimiento real: de Experto a Revisor y de ahí a puestos de gestión',
        'Una vez dentro del ecosistema es bastante más fácil encadenar proyectos nuevos',
      ],
      cons: [
        'La espera hasta el primer proyecto puede ser de semanas o de meses',
        'Cada oferta admite una única entrevista: si no la superas, ese puesto se cierra definitivamente',
        'Hay proyectos pagados por tarea donde la tarifa real por hora cae muy por debajo de lo anunciado',
        'El tiempo de aprendizaje y las tareas rehechas por cambios del cliente no siempre se pagan',
        'Los proyectos pueden pausarse sin aviso, y algunos usuarios reportan haber perdido trabajo ya entregado y pendiente de revisión',
        'Recibir un "Did not qualify" sin explicación detallada es habitual',
      ],
      tips: 'La estrategia que funciona es tratarlo como una candidatura de trabajo, no como una app de ingresos: pocas solicitudes, muy bien elegidas y con la entrevista preparada. Si te quedas fuera de un puesto, aplica a otro anuncio distinto en lugar de insistir en el mismo, porque ese ya está cerrado para ti. Mientras esperas, mantén el perfil y tu disponibilidad al día. Y no dependas solo de esta plataforma: los proyectos van por rachas, así que lo sensato es tener también Alignerr u otra activa para cubrir los huecos. Si acabas cogiendo ritmo, su programa de referidos reparte recompensas de hasta 3.000 dólares, de las más altas del sector.',
      ctaText: 'Empezar en micro1',
    },
    en: {
      tagline: 'An AI interview, a real contract, and the highest hourly rates in the field',
      intro:
        'micro1 is a Palo Alto company that recruits experts and turns their knowledge into training data for the leading AI labs. What sets it apart from any microtask site is the way you get in: the first filter is a video interview with Zara, their AI recruiter, and only if you pass does a human review your application. You do not simply sign up and start producing. You apply to specific projects, sign a contract, and work with a team on Slack. That makes the initial wait considerably longer, but it also explains why the work is far better paid and better organised.',
      steps: [
        { title: 'Build your profile and be selective about the skills you claim', text: 'Upload an up-to-date CV and tick only the skills you could defend in an interview. micro1.ai assigns projects by domain (coding, maths, law, medicine, accounting, writing, voice work, specialised trades), so a focused profile does better than a broad one. It decides which listings you even get to see, so it is worth the time before you apply to anything.' },
        { title: 'Only apply to roles that genuinely fit', text: 'This is the advice experienced contributors repeat most: do not run dozens of interviews outside your field. Each listing allows a single interview and it is recorded, so burning attempts on roles you do not know well gains you nothing. Check the payment model stated in the listing too, because it is fixed per role and you cannot choose it.' },
        { title: 'Prepare for the Zara interview before you open it', text: 'Zara is an AI video interviewer. Talk to it the way you would talk to a person, but structure your answers: specific, outcome-oriented, and grounded in your own CV. Use the real terminology of your field, because the system picks up on it. Rather than answering at length, answer with examples: what you did, how you did it, and what came of it. And do not open it until you are ready, because there is no second attempt for that same listing.' },
        { title: 'Sit out the human review without spiralling', text: 'If you pass the interview your application moves to "Hiring Manager Reviewing" and a person looks at it. A decision takes around 30 days on average, though some people have signed within two weeks. A "Did not qualify" does not necessarily mean you did badly: your rate expectations, your location, or specific client requirements all play a part. You can request a breakdown of where you fell short, and you should.' },
        { title: 'Check whether the project pays hourly or per task before signing', text: 'This is where most people get caught out. Some projects pay hourly and some pay per completed task, and the difference shows up in the contract. Several contributors describe accepting listings advertised at 20 dollars an hour that actually paid per task: with tasks taking them 45 to 60 minutes, their real rate landed around 3 dollars an hour. Before accepting, work out how long a task genuinely takes you and do the division.' },
        { title: 'Work with the team and get paid twice a month', text: 'Once you are on, you are added to a Slack channel with your HDM and the project lead. Ask them whatever you need; that is the normal route. Payroll is semi-monthly on fixed dates: work done from the 1st to the 15th is paid around the 20th, and from the 16th to month end around the 5th of the following month. You can run several projects at once if your leads approve it.' },
      ],
      pros: [
        'Hourly rate far above any survey or microtask platform',
        'A proper process: signed contract, Slack channel, and an assigned lead',
        'Semi-monthly payroll on fixed, predictable dates',
        'Hires across more than 150 countries; India, Nigeria, and Kenya are among the best represented',
        'A real ladder: Expert to Reviewer, and from there into management roles',
        'Once you are inside the ecosystem, lining up new projects gets noticeably easier',
      ],
      cons: [
        'The wait for a first project can run to weeks or months',
        'Each listing allows one interview only: fail it and that role is closed to you for good',
        'Some projects pay per task, where the real hourly rate lands far below the advertised one',
        'Ramp-up time and rework caused by client changes are not always paid',
        'Projects can pause without warning, and some users report losing submitted work that was still in review',
        'Getting a "Did not qualify" with no detailed explanation is common',
      ],
      tips: 'The approach that works is to treat this like a job application, not an earnings app: few applications, carefully chosen, with the interview prepared. If you miss out on a role, apply to a different listing rather than pushing at the same one, because that one is closed to you. While you wait, keep your profile and availability current. And do not lean on this platform alone: projects come in waves, so it is sensible to keep Alignerr or another one running to cover the gaps. If you do build momentum, their referral programme pays out up to 3,000 dollars, among the highest in the industry.',
      ctaText: 'Get started on micro1',
    },
  },

  alignerr: {
    es: {
      tagline: 'La plataforma de entrenamiento de IA del equipo de Labelbox',
      intro:
        'Alignerr es la marca con la que Labelbox recluta colaboradores para evaluar y alinear las respuestas de modelos de inteligencia artificial. Funciona como un tablón de ofertas: te registras, aplicas a los proyectos que encajan contigo y, según el rol, completas una evaluación técnica o subes una muestra de voz. Admite perfiles muy distintos, desde redacción y traducción hasta especialidades científicas y técnicas, y las tarifas por hora son altas cuando hay trabajo. El matiz importante, y conviene saberlo antes de entrar, está justo en ese "cuando hay trabajo": la disponibilidad va por rachas y los proyectos se pausan con frecuencia.',
      steps: [
        { title: 'Regístrate y completa el perfil con tu experiencia real', text: 'Crea la cuenta en alignerr.com y rellena el perfil con tu formación y trayectoria. Verás dos marcas conviviendo: Alignerr es la cara de reclutamiento y Labelbox la plataforma donde después se trabaja, así que el panel de proyectos vive en el dashboard de Labelbox. Ten a mano la documentación de identidad, porque la verificación incluye una grabación facial.' },
        { title: 'Completa las evaluaciones de lo que domines', text: 'Ya no existe una pestaña general de evaluaciones: ahora solo se piden cuando el rol concreto lo exige. Aun así, el propio equipo de Alignerr recomienda completar todas las que aparezcan en tu panel y para las que tengas experiencia previa, porque son las que te hacen elegible para proyectos futuros.' },
        { title: 'Apunta a proyectos especializados, no a los generalistas', text: 'Los proyectos generalistas acumulan muchísimos candidatos y por eso la espera se eterniza. Los que exigen dominio específico (derecho, medicina, finanzas, ingeniería, idiomas concretos) piden más requisitos pero se cubren con equipos pequeños, así que tienes bastantes más opciones reales si tu perfil encaja. Deja varias solicitudes abiertas a la vez, porque la mayoría no llegan a resolverse.' },
        { title: 'Prepárate para una entrevista que va al fondo', text: 'La evaluación no se queda en la superficie: preguntan el porqué de tus decisiones. Espera que te pidan recorrer el flujo de datos de un proyecto de tu CV justificando cada elección técnica, o explicar un concepto como si se lo enseñaras a alguien que acaba de entrar. Importa más el razonamiento que acertar: si no sabes algo, decirlo y explicar cómo lo averiguarías puntúa mejor que improvisar.' },
        { title: 'Verifica cómo se factura antes de ponerte a trabajar', text: 'Mira si el proyecto paga por hora trabajada o por "hora terminada" (per finished hour), un modelo en el que solo cuenta el tiempo que el sistema considera productivo. Es en los proyectos de voz donde más distancia se ha reportado entre la tarifa anunciada y la que se acaba cobrando. Comprueba también si la fase de formación o evaluación inicial está pagada, porque no siempre lo está.' },
        { title: 'Trátalo como complemento y vigila el panel', text: 'La recomendación unánime de quienes llevan tiempo es no depender de Alignerr como ingreso principal. Hay usuarios que encadenaron un año de trabajo continuo y después pasaron meses en seco. Las plazas se anuncian por el panel y por correo, así que revísalos a menudo, y ten alguna plataforma más activa en paralelo.' },
      ],
      pros: [
        'Tarifas por hora altas, muy por encima de encuestas y microtareas',
        'Respaldo de Labelbox, una empresa consolidada en etiquetado de datos',
        'Acepta perfiles muy variados, no solo técnicos: también redacción, traducción y voz',
        'Puedes tener varias solicitudes abiertas a la vez',
        'Los proyectos especializados tienen mucha menos competencia',
        'Trabajo totalmente remoto y sin horario fijo',
      ],
      cons: [
        'La disponibilidad es muy irregular: pausas frecuentes y rachas secas de meses',
        'Desde el registro hasta el primer proyecto suelen pasar semanas',
        'Los proyectos generalistas están saturados de candidatos',
        'Con el modelo de "hora terminada" la tarifa real puede quedar muy por debajo de la anunciada',
        'Las fases de evaluación inicial no siempre están pagadas',
        'Hay usuarios que reportan cierres de cuenta sin aviso, en algún caso por el estado o país desde el que trabajaban',
        'La verificación de identidad exige una grabación facial',
      ],
      tips: 'La diferencia entre esperar meses y trabajar con cierta regularidad está casi siempre en el grado de especialización. Si tienes una titulación o una experiencia concreta, completa las evaluaciones de ese dominio y aplica solo a esos proyectos, porque los generalistas están desbordados. Y asume el modelo antes de entrar, que es lo que evita frustraciones: esto es trabajo por encargo, no un empleo. Compaginarlo con micro1 es lo más razonable, porque cuando una de las dos entra en pausa la otra suele tener algo abierto.',
      ctaText: 'Empezar en Alignerr',
    },
    en: {
      tagline: 'The AI training platform from the Labelbox team',
      intro:
        'Alignerr is the brand Labelbox uses to recruit contributors who evaluate and align the responses of AI models. It works like a job board: you sign up, apply to the projects that suit you, and depending on the role you either complete a technical assessment or upload a voice sample. It takes a wide range of profiles, from writing and translation through to scientific and technical specialities, and the hourly rates are high when there is work. The important caveat, worth knowing before you join, sits in exactly that "when there is work": availability comes in waves and projects are paused often.',
      steps: [
        { title: 'Sign up and fill in your profile with real experience', text: 'Create your account at alignerr.com and complete your profile with your background and track record. You will see two brands side by side: Alignerr is the recruiting front and Labelbox is where the work actually happens, so the project dashboard lives in the Labelbox app. Have your ID ready, because verification includes a face recording.' },
        { title: 'Complete the assessments for what you actually know', text: 'There is no longer a general assessments tab: they are now only requested when a specific role requires one. Even so, the Alignerr team itself recommends completing every assessment that shows up on your dashboard in areas where you have prior experience, because those are what make you eligible for future projects.' },
        { title: 'Aim at specialist projects, not generalist ones', text: 'Generalist projects pile up enormous numbers of candidates, which is why the wait drags on. The ones demanding specific expertise (law, medicine, finance, engineering, particular languages) ask for more but are staffed by small teams, so your real odds are far better if your profile fits. Keep several applications open at once, because most never get resolved.' },
        { title: 'Expect an interview that digs into the why', text: 'The assessment does not stay on the surface: they ask why you made the decisions you made. Expect to walk through the data flow of a project on your CV justifying each technical choice, or to explain a concept as though teaching someone who just joined. Your reasoning matters more than being right: saying you do not know something and explaining how you would find out scores better than bluffing.' },
        { title: 'Check how the project bills before you start working', text: 'Look at whether the project pays per hour worked or per "finished hour", a model where only the time the system counts as productive is paid. Voice projects are where the widest gap between the advertised rate and the one actually received has been reported. Check too whether the initial training or evaluation phase is paid, because it is not always.' },
        { title: 'Treat it as a supplement and watch the dashboard', text: 'The unanimous advice from long-timers is not to rely on Alignerr as your main income. Some users strung together a year of steady work and then went months with nothing. Openings are announced through the dashboard and by email, so check both often, and keep another platform running alongside.' },
      ],
      pros: [
        'High hourly rates, far above surveys and microtasks',
        'Backed by Labelbox, an established data-labelling company',
        'Accepts a wide range of profiles, not only technical ones: writing, translation, and voice too',
        'You can keep several applications open at once',
        'Specialist projects face far less competition',
        'Fully remote with no fixed schedule',
      ],
      cons: [
        'Availability is very uneven: frequent pauses and dry spells lasting months',
        'It usually takes weeks from signing up to a first project',
        'Generalist projects are swamped with candidates',
        'Under the "finished hour" model the real rate can land far below the advertised one',
        'Initial evaluation phases are not always paid',
        'Some users report accounts being closed without warning, in at least one case over the state or country they worked from',
        'Identity verification requires a face recording',
      ],
      tips: 'The difference between waiting months and working with some regularity is almost always how specialised you are. If you hold a degree or specific experience, complete the assessments in that domain and apply only to those projects, because the generalist ones are overwhelmed. And accept the model before you join, which is what saves the frustration: this is contract work, not a job. Running it alongside micro1 is the sensible play, since when one of the two goes quiet the other usually has something open.',
      ctaText: 'Get started on Alignerr',
    },
  },
};

export function getGuide(slug: string, locale: string): AppGuide | undefined {
  const entry = guides[slug];
  if (!entry) return undefined;
  return locale === 'es' ? entry.es : entry.en;
}
