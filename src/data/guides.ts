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
        'Attapoll es una aplicación de encuestas remuneradas disponible para iOS y Android. Puedes responder encuestas cortas en cualquier momento y cobrar por PayPal sin mínimos elevados. Es ideal para principiantes gracias a su interfaz limpia y pagos rápidos.',
      steps: [
        { title: 'Regístrate gratis', text: 'Descarga la app o entra desde el navegador y crea tu cuenta con correo electrónico. Recibirás $0.50 de bienvenida directamente en tu saldo.' },
        { title: 'Completa tu perfil', text: 'Cuantos más datos tengas en tu perfil, más encuestas te llegarán. Dedica 5 minutos a rellenarlo bien desde el principio.' },
        { title: 'Responde encuestas', text: 'Recibirás notificaciones cuando haya nuevas encuestas disponibles. Cada una dura entre 2 y 15 minutos y paga entre $0.10 y $1.50.' },
        { title: 'Retira tus ganancias', text: 'Cuando alcances el mínimo de retiro (generalmente $2–$3), solicita el pago por PayPal o gift cards. Los pagos se procesan en 1–3 días hábiles.' },
      ],
      pros: [
        'Interfaz muy sencilla, perfecta para principiantes',
        'Mínimo de retiro bajo ($2–$3)',
        'Pagos rápidos por PayPal',
        'Disponible en iOS y Android',
        'Sin publicidad agresiva dentro de la app',
      ],
      cons: [
        'Número limitado de encuestas disponibles cada día',
        'Algunas encuestas te descartan al principio tras contestar preguntas de filtro',
        'Los ingresos solos no dan para vivir — es un ingreso complementario',
      ],
      tips: 'Responde las encuestas en cuanto te llegue la notificación: las plazas son limitadas y los primeros en contestar tienen más probabilidad de completarla. Activa las notificaciones push para no perderte ninguna.',
      ctaText: 'Empezar en Attapoll',
    },
    en: {
      tagline: 'The simplest survey app to earn money from your phone',
      intro:
        'Attapoll is a paid survey app available for iOS and Android. You can answer short surveys anytime and get paid via PayPal with no high minimum withdrawal requirements. It\'s ideal for beginners thanks to its clean interface and fast payouts.',
      steps: [
        { title: 'Sign up for free', text: 'Download the app or access it from your browser and create an account with your email. You\'ll receive $0.50 as a welcome bonus directly in your balance.' },
        { title: 'Complete your profile', text: 'The more profile data you fill in, the more surveys you\'ll receive. Spend 5 minutes completing it thoroughly from the start.' },
        { title: 'Answer surveys', text: 'You\'ll get notifications when new surveys are available. Each one takes 2 to 15 minutes and pays between $0.10 and $1.50.' },
        { title: 'Withdraw your earnings', text: 'Once you reach the minimum withdrawal (usually $2–$3), request payment via PayPal or gift cards. Payments are processed within 1–3 business days.' },
      ],
      pros: [
        'Very simple interface, perfect for beginners',
        'Low minimum withdrawal ($2–$3)',
        'Fast PayPal payouts',
        'Available on iOS and Android',
        'No aggressive ads inside the app',
      ],
      cons: [
        'Limited number of surveys available each day',
        'Some surveys screen you out after answering filter questions',
        'Earnings alone are not enough to live on — it\'s supplemental income',
      ],
      tips: 'Answer surveys as soon as you get the notification: spots are limited and the first to respond have a better chance of completing them. Enable push notifications so you don\'t miss any.',
      ctaText: 'Get started on Attapoll',
    },
  },

  swagbucks: {
    es: {
      tagline: 'Gana puntos con encuestas, vídeos y compras online',
      intro:
        'Swagbucks es una de las plataformas de recompensas más grandes del mundo, con más de 20 millones de usuarios. Ganas puntos SB completando encuestas, viendo vídeos, haciendo compras en tiendas asociadas o navegando por internet. Los puntos se convierten en dinero real o gift cards.',
      steps: [
        { title: 'Crea tu cuenta', text: 'Regístrate en swagbucks.com con tu correo. Obtienes 300 SB ($3) de bienvenida cuando completas tu primera tarea y alcanzas 300 SB ganados.' },
        { title: 'Elige cómo ganar', text: 'Puedes ganar por encuestas, ver vídeos cortos, usar el buscador Swagbucks, hacer compras online o completar ofertas especiales. Diversifica para maximizar.' },
        { title: 'Acumula puntos SB', text: 'Cada actividad suma puntos. 100 SB equivalen aproximadamente a $1. La media de usuarios activos gana entre $40 y $80 al mes.' },
        { title: 'Canjea tus puntos', text: 'Convierte tus SB en PayPal, gift cards de Amazon, Netflix, Walmart, Starbucks y más de 50 tiendas. El mínimo de canje es de 300 SB ($3).' },
      ],
      pros: [
        'Muchas formas diferentes de ganar puntos',
        'Gran variedad de opciones de canje (PayPal + 50 tiendas)',
        'Plataforma consolidada con más de 10 años activa',
        'Bono de bienvenida generoso',
        'App móvil disponible',
      ],
      cons: [
        'La interfaz puede resultar abrumadora al principio',
        'Algunos vídeos pagan muy poco por el tiempo invertido',
        'Las encuestas más rentables requieren perfil específico',
      ],
      tips: 'Activa el buscador Swagbucks como tu motor de búsqueda predeterminado — ganas puntos simplemente buscando en internet. Es la forma más pasiva de acumular SB sin esfuerzo extra.',
      ctaText: 'Empezar en Swagbucks',
    },
    en: {
      tagline: 'Earn points with surveys, videos and online shopping',
      intro:
        'Swagbucks is one of the largest rewards platforms in the world, with over 20 million users. You earn SB points by completing surveys, watching videos, shopping at partner stores, or browsing the internet. Points convert into real cash or gift cards.',
      steps: [
        { title: 'Create your account', text: 'Sign up at swagbucks.com with your email. You get a 300 SB ($3) welcome bonus when you complete your first task and reach 300 SB earned.' },
        { title: 'Choose how to earn', text: 'You can earn through surveys, watching short videos, using the Swagbucks search engine, online shopping, or completing special offers. Diversify to maximize.' },
        { title: 'Accumulate SB points', text: 'Every activity adds points. 100 SB equals approximately $1. Active users average between $40 and $80 per month.' },
        { title: 'Redeem your points', text: 'Convert your SB into PayPal cash or gift cards for Amazon, Netflix, Walmart, Starbucks, and 50+ stores. Minimum redemption is 300 SB ($3).' },
      ],
      pros: [
        'Many different ways to earn points',
        'Wide variety of redemption options (PayPal + 50 stores)',
        'Established platform with 10+ years of operation',
        'Generous welcome bonus',
        'Mobile app available',
      ],
      cons: [
        'Interface can feel overwhelming at first',
        'Some videos pay very little for the time invested',
        'The most profitable surveys require a specific profile',
      ],
      tips: 'Set the Swagbucks search engine as your default browser search — you earn points simply by searching the internet. It\'s the most passive way to accumulate SB without extra effort.',
      ctaText: 'Get started on Swagbucks',
    },
  },

  prolific: {
    es: {
      tagline: 'Estudios académicos reales con la mejor paga por hora',
      intro:
        'Prolific es la plataforma preferida por investigadores de universidades de todo el mundo para reclutar participantes. Los estudios son reales, bien explicados y con pago garantizado. La remuneración media ronda los $8–$12 por hora, muy por encima de cualquier encuesta convencional.',
      steps: [
        { title: 'Crea tu cuenta', text: 'Regístrate en prolific.com con tu correo. El proceso es rápido y no requiere datos bancarios iniciales.' },
        { title: 'Completa tu perfil detalladamente', text: 'Prolific usa tu perfil para matchearte con estudios relevantes. Cuanto más completo, más estudios te llegarán. Dedica 15 minutos a rellenarlo bien.' },
        { title: 'Acepta estudios disponibles', text: 'Cuando haya estudios disponibles para tu perfil recibirás una notificación. Tienes un tiempo limitado para aceptarlos antes de que se llenen las plazas.' },
        { title: 'Completa el estudio', text: 'Los estudios duran entre 5 y 60 minutos. Al terminar, el investigador revisa tu envío y aprueba el pago.' },
        { title: 'Cobra por Circle', text: 'Prolific paga a través de Circle (antes Payoneer). Los pagos suelen procesarse en 1–2 días hábiles tras la aprobación del investigador.' },
      ],
      pros: [
        'Pago medio muy superior al de encuestas convencionales ($8–$12/h)',
        'Estudios de calidad de universidades reales',
        'Pago garantizado tras completar el estudio',
        'Gran variedad de temáticas (psicología, economía, salud, tecnología)',
        'Comunidad activa y soporte eficaz',
      ],
      cons: [
        'No siempre hay estudios disponibles — depende de tu perfil',
        'Requiere ordenador para la mayoría de estudios',
        'El sistema de pago (Circle) puede ser menos familiar que PayPal',
      ],
      tips: 'Activa las notificaciones del navegador o de la app. Los estudios mejor pagados se llenan en minutos. Mantén el perfil actualizado regularmente para aparecer en más búsquedas de investigadores.',
      ctaText: 'Empezar en Prolific',
    },
    en: {
      tagline: 'Real academic studies with the best hourly pay',
      intro:
        'Prolific is the preferred platform for researchers at universities worldwide to recruit participants. Studies are real, well-explained, and payment is guaranteed. Average earnings range from $8–$12 per hour, far above any standard survey platform.',
      steps: [
        { title: 'Create your account', text: 'Sign up at prolific.com with your email. The process is quick and requires no banking details upfront.' },
        { title: 'Fill in your profile thoroughly', text: 'Prolific uses your profile to match you with relevant studies. The more complete it is, the more studies you\'ll receive. Spend 15 minutes filling it in well.' },
        { title: 'Accept available studies', text: 'When studies are available for your profile you\'ll get a notification. You have limited time to accept them before spots fill up.' },
        { title: 'Complete the study', text: 'Studies last between 5 and 60 minutes. Once done, the researcher reviews your submission and approves payment.' },
        { title: 'Get paid via Circle', text: 'Prolific pays through Circle (formerly Payoneer). Payments are usually processed within 1–2 business days after researcher approval.' },
      ],
      pros: [
        'Average pay far above standard surveys ($8–$12/h)',
        'Quality studies from real universities',
        'Guaranteed payment after completing the study',
        'Wide variety of topics (psychology, economics, health, tech)',
        'Active community and responsive support',
      ],
      cons: [
        'Studies are not always available — depends on your profile',
        'Most studies require a computer',
        'Payment system (Circle) may be less familiar than PayPal',
      ],
      tips: 'Enable browser or app notifications. The best-paying studies fill up in minutes. Keep your profile updated regularly to appear in more researcher searches.',
      ctaText: 'Get started on Prolific',
    },
  },

  respondent: {
    es: {
      tagline: 'Entrevistas de empresa con pagos de hasta $200 por sesión',
      intro:
        'Respondent conecta a profesionales con empresas y marcas que necesitan feedback cualitativo de alta calidad. Las sesiones son entrevistas o grupos focales de 30 a 90 minutos y pueden pagar entre $50 y $200. Requiere un perfil profesional completo para acceder a los proyectos mejor remunerados.',
      steps: [
        { title: 'Crea tu perfil profesional', text: 'Regístrate con tu correo o LinkedIn. Un perfil profesional detallado (sector, cargo, experiencia) es clave para acceder a los proyectos mejor pagados.' },
        { title: 'Aplica a proyectos', text: 'Navega por los proyectos disponibles y aplica a los que encajan con tu perfil. Cada proyecto indica el pago, duración y tipo de sesión.' },
        { title: 'Pasa el screening', text: 'Si tu perfil encaja, el investigador te enviará preguntas de selección. Respóndelas con detalle para aumentar tus posibilidades de ser seleccionado.' },
        { title: 'Realiza la sesión', text: 'Las sesiones se realizan por videollamada (Zoom, Teams) o presencialmente según el proyecto. Duran entre 30 y 90 minutos.' },
        { title: 'Cobra en 5–10 días', text: 'Tras la sesión, el pago se acredita en tu cuenta de Respondent en 5 a 10 días hábiles. Puedes retirar por PayPal o transferencia bancaria.' },
      ],
      pros: [
        'Los pagos más altos del sector ($50–$200 por sesión)',
        'Proyectos con empresas reales y marcas reconocidas',
        'Flexible: puedes elegir cuándo y cuánto participar',
        'Pago garantizado tras la sesión aprobada',
      ],
      cons: [
        'Necesitas un perfil profesional relevante para los proyectos mejor pagados',
        'Menos proyectos disponibles que en plataformas de encuestas masivas',
        'El proceso de selección puede llevar tiempo',
        'Pago más lento que en otras plataformas (5–10 días)',
      ],
      tips: 'Conecta tu perfil de LinkedIn para aumentar tu credibilidad. Los perfiles con experiencia en tecnología, marketing, recursos humanos o finanzas acceden a proyectos con mejor remuneración.',
      ctaText: 'Empezar en Respondent',
    },
    en: {
      tagline: 'Company interviews paying up to $200 per session',
      intro:
        'Respondent connects professionals with companies and brands that need high-quality qualitative feedback. Sessions are interviews or focus groups lasting 30 to 90 minutes and can pay between $50 and $200. A complete professional profile is required to access the highest-paying projects.',
      steps: [
        { title: 'Create your professional profile', text: 'Sign up with your email or LinkedIn. A detailed professional profile (industry, role, experience) is key to accessing the best-paid projects.' },
        { title: 'Apply to projects', text: 'Browse available projects and apply to those that match your profile. Each project shows the payout, duration, and session type.' },
        { title: 'Pass the screening', text: 'If your profile fits, the researcher will send you screening questions. Answer them in detail to increase your chances of being selected.' },
        { title: 'Attend the session', text: 'Sessions take place via video call (Zoom, Teams) or in person depending on the project. They last between 30 and 90 minutes.' },
        { title: 'Get paid in 5–10 days', text: 'After the session, payment is credited to your Respondent account within 5 to 10 business days. You can withdraw via PayPal or bank transfer.' },
      ],
      pros: [
        'Highest payouts in the sector ($50–$200 per session)',
        'Projects with real companies and recognized brands',
        'Flexible: choose when and how much to participate',
        'Guaranteed payment after approved session',
      ],
      cons: [
        'Requires a relevant professional profile for the best-paid projects',
        'Fewer projects available than on mass survey platforms',
        'Selection process can take time',
        'Slower payment than other platforms (5–10 days)',
      ],
      tips: 'Connect your LinkedIn profile to boost your credibility. Profiles with experience in technology, marketing, HR, or finance get access to higher-paying projects.',
      ctaText: 'Get started on Respondent',
    },
  },

  outlier: {
    es: {
      tagline: 'Entrena modelos de IA para las mayores empresas tech del mundo',
      intro:
        'Outlier (antes Scale AI) contrata colaboradores para evaluar y mejorar respuestas de inteligencia artificial. Trabajas de forma remota y flexible, revisando respuestas de modelos de IA, escribiendo ejemplos de código o texto, y puntuando outputs. Paga entre $15 y $50 por hora según las habilidades requeridas.',
      steps: [
        { title: 'Solicita acceso', text: 'Completa el formulario de registro indicando tus habilidades principales (programación, matemáticas, escritura, idiomas). El proceso de selección incluye pruebas de calificación.' },
        { title: 'Supera las pruebas de cualificación', text: 'Depending on the project, completarás ejercicios para demostrar tu nivel. Son pagadas si las superas correctamente.' },
        { title: 'Accede a proyectos disponibles', text: 'Una vez cualificado, verás proyectos activos en tu panel. Cada proyecto indica el tipo de tarea, el pago por hora y la duración estimada.' },
        { title: 'Trabaja cuando quieras', text: 'No hay horarios fijos. Completas tareas cuando tienes tiempo libre. El mínimo y máximo de horas por semana varía por proyecto.' },
        { title: 'Cobra quincenalmente', text: 'Los pagos se procesan cada dos semanas por transferencia bancaria o PayPal según el país.' },
      ],
      pros: [
        'Pago por hora muy superior al de encuestas ($15–$50/h)',
        '100% remoto y sin horario fijo',
        'Trabajo real con impacto en productos de grandes empresas',
        'Ideal para perfiles técnicos (programadores, matemáticos, redactores)',
        'Proyectos variados y continuos',
      ],
      cons: [
        'Requiere habilidades concretas para acceder a los proyectos mejor pagados',
        'El proceso de cualificación puede ser exigente',
        'No siempre hay proyectos disponibles para todos los perfiles',
        'La disponibilidad de trabajo puede fluctuar',
      ],
      tips: 'Si sabes programar en Python, JavaScript o tienes conocimientos de matemáticas avanzadas, accederás a los proyectos con mayor remuneración. Indica todas tus habilidades al registrarte — cuantas más, más proyectos verás.',
      ctaText: 'Solicitar acceso a Outlier',
    },
    en: {
      tagline: 'Train AI models for the world\'s biggest tech companies',
      intro:
        'Outlier (formerly Scale AI) hires contributors to evaluate and improve artificial intelligence responses. You work remotely and flexibly, reviewing AI model outputs, writing code or text examples, and rating results. Pay ranges from $15 to $50 per hour depending on the required skills.',
      steps: [
        { title: 'Apply for access', text: 'Complete the registration form indicating your main skills (coding, math, writing, languages). The selection process includes qualification tests.' },
        { title: 'Pass the qualification tests', text: 'Depending on the project, you\'ll complete exercises to demonstrate your level. They are paid if you pass them correctly.' },
        { title: 'Access available projects', text: 'Once qualified, you\'ll see active projects in your dashboard. Each project shows the task type, hourly rate, and estimated duration.' },
        { title: 'Work whenever you want', text: 'No fixed schedule. You complete tasks whenever you have free time. Minimum and maximum hours per week vary by project.' },
        { title: 'Get paid bi-weekly', text: 'Payments are processed every two weeks via bank transfer or PayPal depending on your country.' },
      ],
      pros: [
        'Hourly pay far above surveys ($15–$50/h)',
        '100% remote with no fixed schedule',
        'Real work with impact on major company products',
        'Ideal for technical profiles (developers, mathematicians, writers)',
        'Varied and ongoing projects',
      ],
      cons: [
        'Requires specific skills to access the best-paid projects',
        'Qualification process can be demanding',
        'Projects not always available for all profiles',
        'Work availability can fluctuate',
      ],
      tips: 'If you know Python, JavaScript, or have advanced math skills, you\'ll access the highest-paying projects. List all your skills when registering — the more you have, the more projects you\'ll see.',
      ctaText: 'Apply for Outlier access',
    },
  },

  mercor: {
    es: {
      tagline: 'Trabajo remoto real con empresas de todo el mundo',
      intro:
        'Mercor es una plataforma de trabajo remoto premium que conecta a desarrolladores, diseñadores y otros perfiles tecnológicos con empresas globales. El proceso de selección es riguroso, pero los contratos son con empresas reales y los salarios son competitivos con el mercado internacional.',
      steps: [
        { title: 'Crea tu perfil técnico', text: 'Regístrate con tu correo y completa tu perfil: experiencia, stack tecnológico, portfolio y disponibilidad. Un buen perfil aumenta significativamente tus posibilidades.' },
        { title: 'Supera el proceso de selección', text: 'Mercor realiza entrevistas técnicas y pruebas de habilidades. Son exigentes pero garantizan que accedes a proyectos con buena remuneración.' },
        { title: 'Recibe ofertas de trabajo', text: 'Una vez aprobado, recibirás ofertas de trabajo de empresas que buscan tu perfil. Puedes aceptar o rechazar según tus intereses y disponibilidad.' },
        { title: 'Trabaja en el proyecto', text: 'Los contratos son remotos, generalmente a tiempo parcial o completo. La comunicación con el equipo es principalmente en inglés.' },
        { title: 'Cobra mensualmente', text: 'Los pagos son mensuales, con salarios competitivos a nivel internacional. Mercor gestiona la facturación y los contratos.' },
      ],
      pros: [
        'Salarios competitivos con el mercado internacional',
        'Contratos con empresas reales y estables',
        '100% remoto desde cualquier lugar del mundo',
        'Mercor gestiona contratos y facturación',
        'Ideal para desarrolladores que buscan trabajo estable',
      ],
      cons: [
        'Proceso de selección riguroso — no apto para perfiles sin experiencia',
        'Requiere inglés fluido para la mayoría de proyectos',
        'No es un ingreso inmediato — el proceso puede durar semanas',
      ],
      tips: 'Prepara bien tu portfolio antes de aplicar. Los proyectos con código en GitHub bien documentados y experiencia demostrable en frameworks populares (React, Node, Python) tienen muchas más posibilidades de ser seleccionados.',
      ctaText: 'Aplicar en Mercor',
    },
    en: {
      tagline: 'Real remote work with companies around the world',
      intro:
        'Mercor is a premium remote work platform connecting developers, designers, and other tech profiles with global companies. The selection process is rigorous, but contracts are with real companies and salaries are competitive with international market rates.',
      steps: [
        { title: 'Create your technical profile', text: 'Sign up with your email and complete your profile: experience, tech stack, portfolio, and availability. A strong profile significantly increases your chances.' },
        { title: 'Pass the selection process', text: 'Mercor conducts technical interviews and skills tests. They are demanding but ensure you access well-compensated projects.' },
        { title: 'Receive job offers', text: 'Once approved, you\'ll receive job offers from companies looking for your profile. You can accept or decline based on your interests and availability.' },
        { title: 'Work on the project', text: 'Contracts are remote, generally part-time or full-time. Communication with the team is mainly in English.' },
        { title: 'Get paid monthly', text: 'Payments are monthly with internationally competitive salaries. Mercor handles billing and contracts.' },
      ],
      pros: [
        'Internationally competitive salaries',
        'Contracts with real, stable companies',
        '100% remote from anywhere in the world',
        'Mercor handles contracts and billing',
        'Ideal for developers seeking stable work',
      ],
      cons: [
        'Rigorous selection process — not suitable for profiles without experience',
        'Fluent English required for most projects',
        'Not immediate income — the process can take weeks',
      ],
      tips: 'Prepare your portfolio thoroughly before applying. Projects with well-documented GitHub code and demonstrable experience in popular frameworks (React, Node, Python) have much better chances of being selected.',
      ctaText: 'Apply on Mercor',
    },
  },

  gemsloot: {
    es: {
      tagline: 'Gana dinero jugando a juegos móviles y completando misiones',
      intro:
        'Gemsloot es una plataforma de gaming rewards donde ganas puntos jugando a juegos móviles, completando ofertas y realizando tareas sencillas. Los puntos se canjenan por dinero real vía PayPal, criptomonedas o gift cards. Sin inversión previa y compatible con iOS y Android.',
      steps: [
        { title: 'Regístrate gratis', text: 'Crea tu cuenta en gemsloot.com. Al registrarte recibes una caja gratis con premios que van desde $0.05 hasta $250.' },
        { title: 'Explora las misiones disponibles', text: 'Verás una lista de juegos y apps. Cada misión indica cuánto pagas (instalar el juego, llegar al nivel X, completar el tutorial, etc.).' },
        { title: 'Completa las misiones', text: 'Descarga los juegos y cumple los objetivos marcados. Las misiones más rentables suelen pedir alcanzar niveles específicos — planifícalas bien.' },
        { title: 'Acumula puntos y retira', text: 'Los puntos se acreditan en tu cuenta cuando verificas la misión completada. Puedes retirar por PayPal, Bitcoin, Ethereum o gift cards desde cantidades bajas.' },
      ],
      pros: [
        'Bono de bienvenida con caja gratuita',
        'Compatible con iOS y Android',
        'Opciones de pago en criptomonedas',
        'Mínimo de retiro bajo',
        'Interfaz moderna y fácil de usar',
      ],
      cons: [
        'Las misiones más rentables requieren tiempo de juego considerable',
        'Algunos juegos consumen batería y datos móviles',
        'La disponibilidad de misiones varía según el país',
      ],
      tips: 'Centra tus esfuerzos en los juegos con mayor pago por misión. Antes de instalar un juego, calcula el tiempo estimado versus la recompensa para asegurarte de que merece la pena.',
      ctaText: 'Empezar en Gemsloot',
    },
    en: {
      tagline: 'Earn money playing mobile games and completing missions',
      intro:
        'Gemsloot is a gaming rewards platform where you earn points by playing mobile games, completing offers, and doing simple tasks. Points are redeemed for real money via PayPal, cryptocurrency, or gift cards. No upfront investment required, compatible with iOS and Android.',
      steps: [
        { title: 'Sign up for free', text: 'Create your account at gemsloot.com. When you register you receive a free case with prizes ranging from $0.05 to $250.' },
        { title: 'Explore available missions', text: 'You\'ll see a list of games and apps. Each mission shows how much it pays (install the game, reach level X, complete the tutorial, etc.).' },
        { title: 'Complete the missions', text: 'Download the games and meet the stated objectives. The most profitable missions usually require reaching specific levels — plan them carefully.' },
        { title: 'Accumulate points and withdraw', text: 'Points are credited to your account when you verify the completed mission. You can withdraw via PayPal, Bitcoin, Ethereum, or gift cards from low amounts.' },
      ],
      pros: [
        'Welcome bonus with free case',
        'Compatible with iOS and Android',
        'Cryptocurrency payment options',
        'Low minimum withdrawal',
        'Modern and easy-to-use interface',
      ],
      cons: [
        'The most profitable missions require considerable gaming time',
        'Some games consume significant battery and mobile data',
        'Mission availability varies by country',
      ],
      tips: 'Focus your efforts on games with the highest payout per mission. Before installing a game, calculate the estimated time versus the reward to make sure it\'s worth it.',
      ctaText: 'Get started on Gemsloot',
    },
  },

  freecash: {
    es: {
      tagline: 'Una de las mejores plataformas de gaming rewards que pagan de verdad',
      intro:
        'Freecash es una plataforma consolidada que paga por jugar a juegos, probar apps y completar ofertas en Android e iOS. Tiene una comunidad muy activa que verifica pagos constantemente. Puedes retirar por PayPal, criptomonedas o gift cards desde importes bajos.',
      steps: [
        { title: 'Crea tu cuenta', text: 'Regístrate en freecash.com. Con el enlace de referido de esta página tendrás acceso a abrir cajas gratis con premios de hasta $50.' },
        { title: 'Explora las ofertas', text: 'La sección principal muestra juegos y apps con sus recompensas. Filtra por tipo (juegos iOS, Android, ofertas) y elige los que más te interesen.' },
        { title: 'Completa misiones de juegos', text: 'Instala el juego asignado y cumple el objetivo: alcanzar un nivel, completar X batallas, construir X edificios, etc. Las misiones con mayor nivel pagan más.' },
        { title: 'Verifica y cobra', text: 'Cuando completes la misión, la verificación es automática en la mayoría de casos. Los puntos se acreditan en pocas horas y puedes retirar por PayPal, Bitcoin o gift cards.' },
      ],
      pros: [
        'Comunidad enorme con pagos verificados públicamente',
        'Gran variedad de juegos y ofertas disponibles',
        'Pagos rápidos y confiables',
        'Opciones de retiro en criptomonedas',
        'Misiones bien explicadas con objetivos claros',
      ],
      cons: [
        'Algunas misiones requieren mucho tiempo para completarse',
        'Los juegos más rentables suelen necesitar días o semanas de partidas',
        'Puede resultar adictivo si no gestionas bien el tiempo',
      ],
      tips: 'Busca las misiones con la etiqueta "High Value" o mayor pago en la lista. Las ofertas de apps no relacionadas con juegos (registros, pruebas gratuitas) suelen dar buena recompensa en poco tiempo.',
      ctaText: 'Empezar en Freecash',
    },
    en: {
      tagline: 'One of the best gaming rewards platforms that actually pays',
      intro:
        'Freecash is an established platform that pays you to play games, try apps, and complete offers on Android and iOS. It has a very active community that constantly verifies payments. You can withdraw via PayPal, cryptocurrency, or gift cards from low amounts.',
      steps: [
        { title: 'Create your account', text: 'Sign up at freecash.com. With the referral link from this page you\'ll have access to open free cases with prizes up to $50.' },
        { title: 'Explore the offers', text: 'The main section shows games and apps with their rewards. Filter by type (iOS games, Android, offers) and choose what interests you most.' },
        { title: 'Complete game missions', text: 'Install the assigned game and meet the objective: reach a level, complete X battles, build X buildings, etc. Higher-level missions pay more.' },
        { title: 'Verify and get paid', text: 'When you complete the mission, verification is automatic in most cases. Points are credited within hours and you can withdraw via PayPal, Bitcoin, or gift cards.' },
      ],
      pros: [
        'Huge community with publicly verified payments',
        'Wide variety of games and offers available',
        'Fast and reliable payments',
        'Cryptocurrency withdrawal options',
        'Well-explained missions with clear objectives',
      ],
      cons: [
        'Some missions take a lot of time to complete',
        'The most profitable games usually require days or weeks of play',
        'Can become time-consuming if you don\'t manage your schedule well',
      ],
      tips: 'Look for missions tagged "High Value" or with the highest payout in the list. Non-gaming app offers (registrations, free trials) often give good rewards in a short time.',
      ctaText: 'Get started on Freecash',
    },
  },

  shutterstock: {
    es: {
      tagline: 'Vende tus fotos y vídeos a millones de compradores en todo el mundo',
      intro:
        'Shutterstock es una de las plataformas de contenido stock más grandes del mundo, con millones de compradores activos entre agencias, diseñadores y empresas. Cada vez que alguien descarga tu foto, vector o vídeo, ganas una comisión automática. Cuantos más archivos subas, mayor es tu ingreso pasivo mensual.',
      steps: [
        { title: 'Regístrate como Colaborador', text: 'Entra en submit.shutterstock.com y crea tu cuenta de colaborador. El proceso es gratuito y no requiere aprobación previa.' },
        { title: 'Sube tu primer lote', text: 'Sube al menos 10 imágenes de alta calidad (mínimo 4 megapíxeles). Shutterstock las revisará en 1–3 días para verificar que cumplen los estándares técnicos y de contenido.' },
        { title: 'Añade títulos y palabras clave', text: 'Los metadatos son clave para que te encuentren. Usa títulos descriptivos y entre 15 y 50 palabras clave relevantes por imagen. Esto determina directamente cuántas descargas recibes.' },
        { title: 'Sube contenido regularmente', text: 'La constancia es la clave del éxito en stock. Cuantas más imágenes tengas, más oportunidades de descarga. Los colaboradores activos con 1.000+ archivos generan ingresos pasivos consistentes.' },
        { title: 'Cobra mensualmente', text: 'Las comisiones se acumulan cada mes y se pagan por PayPal o Payoneer cuando superas el mínimo de $35.' },
      ],
      pros: [
        'Ingresos verdaderamente pasivos una vez subido el contenido',
        'Base de compradores enorme a nivel mundial',
        'Aceptan fotos, ilustraciones, vectores y vídeos',
        'También admiten imágenes generadas por IA (con declaración)',
        'Sin límite de archivos que puedes subir',
      ],
      cons: [
        'Las comisiones por descarga son bajas ($0.10–$1.88 según nivel)',
        'Necesitas volumen de contenido para ingresos significativos',
        'La revisión inicial puede rechazar imágenes por calidad técnica',
        'Alta competencia en temas genéricos',
      ],
      tips: 'Enfócate en nichos específicos con menos competencia: fotos de ciudades pequeñas, culturas locales, conceptos de negocios actuales o imágenes con personas diversas. Usa herramientas de búsqueda de Shutterstock para encontrar qué se busca pero hay poco contenido.',
      ctaText: 'Empezar a vender en Shutterstock',
    },
    en: {
      tagline: 'Sell your photos and videos to millions of buyers worldwide',
      intro:
        'Shutterstock is one of the world\'s largest stock content platforms, with millions of active buyers including agencies, designers, and businesses. Every time someone downloads your photo, vector, or video, you earn an automatic commission. The more files you upload, the higher your monthly passive income.',
      steps: [
        { title: 'Register as a Contributor', text: 'Go to submit.shutterstock.com and create your contributor account. The process is free and requires no prior approval.' },
        { title: 'Upload your first batch', text: 'Upload at least 10 high-quality images (minimum 4 megapixels). Shutterstock will review them within 1–3 days to verify they meet technical and content standards.' },
        { title: 'Add titles and keywords', text: 'Metadata is key to being found. Use descriptive titles and 15–50 relevant keywords per image. This directly determines how many downloads you receive.' },
        { title: 'Upload content regularly', text: 'Consistency is key to success in stock. The more images you have, the more download opportunities. Active contributors with 1,000+ files generate consistent passive income.' },
        { title: 'Get paid monthly', text: 'Commissions accumulate each month and are paid via PayPal or Payoneer when you exceed the $35 minimum.' },
      ],
      pros: [
        'Truly passive income once content is uploaded',
        'Enormous worldwide buyer base',
        'Accepts photos, illustrations, vectors, and videos',
        'AI-generated images accepted (with declaration)',
        'No limit on how many files you can upload',
      ],
      cons: [
        'Low commission per download ($0.10–$1.88 depending on level)',
        'Need volume of content for significant income',
        'Initial review may reject images for technical quality',
        'High competition in generic topics',
      ],
      tips: 'Focus on specific niches with less competition: photos of small cities, local cultures, current business concepts, or images with diverse people. Use Shutterstock\'s search tools to find what people search for but has little content.',
      ctaText: 'Start selling on Shutterstock',
    },
  },

  'adobe-stock': {
    es: {
      tagline: 'Vende tu contenido al ecosistema creativo más grande del mundo',
      intro:
        'Adobe Stock es la biblioteca de recursos creativos integrada en todo el ecosistema Adobe (Photoshop, Illustrator, Premiere, etc.). Millones de creativos compran directamente desde las apps de Adobe, lo que te da acceso a una base de compradores con muy alta intención de compra. Las comisiones son del 33% por foto y hasta el 35% por vídeo.',
      steps: [
        { title: 'Regístrate como contribuidor', text: 'Entra en contributor.stock.adobe.com y crea tu cuenta gratuita. No necesitas suscripción de Adobe para subir contenido.' },
        { title: 'Prepara tu contenido', text: 'Las imágenes deben ser de alta calidad (mínimo 4MP para fotos). Adobe acepta fotos, ilustraciones, vectores, vídeos y ahora también contenido generado por IA correctamente declarado.' },
        { title: 'Sube y añade metadatos', text: 'Sube tus archivos y añade títulos, categorías y palabras clave descriptivas. Los metadatos bien trabajados son fundamentales para aparecer en búsquedas.' },
        { title: 'Espera la revisión', text: 'El equipo de Adobe revisa cada envío en 1–7 días. Una vez aprobado, tu contenido está disponible para compra en todo el ecosistema Adobe.' },
        { title: 'Cobra mensualmente', text: 'Las comisiones se pagan el mes siguiente a la descarga por PayPal o Skrill. El mínimo de pago es de $25.' },
      ],
      pros: [
        'Acceso directo a creativos dentro de las apps de Adobe',
        'Comisiones del 33–35%, entre las más altas del sector',
        'Gran visibilidad gracias al ecosistema Adobe',
        'Acepta una gran variedad de formatos (foto, vídeo, vector, 3D)',
        'Puedes subir el mismo contenido que en otras plataformas (no exclusivo)',
      ],
      cons: [
        'Proceso de revisión más estricto que en algunas plataformas',
        'El mínimo de retiro ($25) es más alto que en Shutterstock',
        'Los pagos pueden tardar un mes desde la descarga',
      ],
      tips: 'Al ser parte de Adobe, los creativos que usan Photoshop o Illustrator buscan assets muy específicos: mockups, texturas, ilustraciones vectoriales y elementos de diseño. Este tipo de contenido suele convertir mejor que las fotografías genéricas.',
      ctaText: 'Empezar a vender en Adobe Stock',
    },
    en: {
      tagline: 'Sell your content to the world\'s largest creative ecosystem',
      intro:
        'Adobe Stock is the creative asset library integrated across the entire Adobe ecosystem (Photoshop, Illustrator, Premiere, etc.). Millions of creatives buy directly within Adobe apps, giving you access to a buyer base with very high purchase intent. Commissions are 33% per photo and up to 35% per video.',
      steps: [
        { title: 'Register as a contributor', text: 'Go to contributor.stock.adobe.com and create your free account. You don\'t need an Adobe subscription to upload content.' },
        { title: 'Prepare your content', text: 'Images must be high quality (minimum 4MP for photos). Adobe accepts photos, illustrations, vectors, videos, and now also properly declared AI-generated content.' },
        { title: 'Upload and add metadata', text: 'Upload your files and add descriptive titles, categories, and keywords. Well-crafted metadata is essential for appearing in searches.' },
        { title: 'Wait for review', text: 'The Adobe team reviews each submission within 1–7 days. Once approved, your content is available for purchase across the entire Adobe ecosystem.' },
        { title: 'Get paid monthly', text: 'Commissions are paid the month after the download via PayPal or Skrill. The minimum payment threshold is $25.' },
      ],
      pros: [
        'Direct access to creatives within Adobe apps',
        'Commissions of 33–35%, among the highest in the industry',
        'High visibility thanks to the Adobe ecosystem',
        'Accepts a wide variety of formats (photo, video, vector, 3D)',
        'You can upload the same content as on other platforms (non-exclusive)',
      ],
      cons: [
        'More strict review process than some platforms',
        'Minimum withdrawal ($25) higher than Shutterstock',
        'Payments can take a month from the time of download',
      ],
      tips: 'Being part of Adobe, creatives using Photoshop or Illustrator look for very specific assets: mockups, textures, vector illustrations, and design elements. This type of content typically converts better than generic photography.',
      ctaText: 'Start selling on Adobe Stock',
    },
  },
};

export function getGuide(slug: string, locale: string): AppGuide | undefined {
  const entry = guides[slug];
  if (!entry) return undefined;
  return locale === 'es' ? entry.es : entry.en;
}
