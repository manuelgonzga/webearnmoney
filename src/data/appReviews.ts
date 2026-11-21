/**
 * Apps con página de opiniones de usuarios (`/[locale]/opiniones/[slug]`).
 *
 * La página lleva información NEUTRAL y comprobable (qué es, requisitos, a tener en cuenta,
 * preguntas frecuentes, seguridad y privacidad), las opiniones de los usuarios y alternativas.
 * Aquí no va opinión propia (esa vive en los artículos): solo lo que dice la app y datos con
 * fuente. Para abrir la página de otra app, añade su slug (el mismo de `methods.ts`); entra
 * sola en el sitemap.
 *
 * Los textos se basan en la web y el soporte oficiales de la app: revisa las fuentes y la
 * fecha `checkedAt` cuando cambien sus condiciones.
 */

export interface AppInfo {
  /** Descripción breve y sin juicios: solo qué es la app. */
  description: string;
  /** Requisitos para usarla. */
  needs: string[];
  /** Hechos a tener en cuenta (no pros y contras de opinión). */
  consider: string[];
  faq: { q: string; a: string }[];
  security: {
    /** Lo que afirma la propia empresa. */
    says: string[];
    /** Lo que conviene saber antes de instalarla. */
    know: string[];
  };
}

export interface AppReviewConfig {
  es: AppInfo;
  en: AppInfo;
  /** Páginas oficiales de las que sale la información. */
  sources: { label: string; url: string }[];
  /** Última comprobación de las fuentes (ISO). */
  checkedAt: string;
  /** Sistemas compatibles, para el schema de la app (p. ej. "Windows, macOS, Android"). */
  operatingSystem?: string;
}

export const reviewApps: Record<string, AppReviewConfig> = {
  honeygain: {
    checkedAt: '2026-11-21',
    operatingSystem: 'Windows, macOS, Android, Linux',
    sources: [
      {
        label: 'Requisitos técnicos (soporte de Honeygain)',
        url: 'https://support.honeygain.com/hc/en-us/articles/360011063260-What-are-the-technical-requirements-to-run-Honeygain-',
      },
      { label: 'Pagos de Honeygain', url: 'https://www.honeygain.com/honeygain-payout' },
      { label: 'Seguridad (Honeygain)', url: 'https://www.honeygain.com/security/' },
      { label: 'Términos de uso (Honeygain)', url: 'https://www.honeygain.com/terms-of-use/?lang=en' },
    ],
    es: {
      description:
        'Honeygain es una aplicación que permite compartir el ancho de banda de internet que no se utiliza a cambio de una compensación económica. Funciona en segundo plano y los créditos acumulados se pueden retirar al alcanzar un mínimo.',
      needs: [
        'Windows, macOS, Android o Linux (con Docker), según el soporte de Honeygain. iPhone no figura entre los dispositivos compatibles.',
        'Una conexión a internet estable y una cuenta gratuita.',
        'Un método de cobro: PayPal o JumpTask, según el modo que se elija.',
      ],
      consider: [
        'La aplicación comparte tu conexión de internet con terceros, que usan tu dirección IP.',
        'Si tu tarifa tiene límite de datos, el consumo puede superar lo que se gana.',
        'El mínimo de retiro es de 20 $ en el modo clásico (PayPal); en el modo JumpTask es menor y puede variar.',
        'Según la información pública, solo un dispositivo por red (IP) puede estar activo a la vez.',
        'El tiempo hasta llegar al mínimo depende del país y de la demanda.',
      ],
      faq: [
        {
          q: '¿Qué es Honeygain y cómo funciona?',
          a: 'Es una aplicación que comparte tu ancho de banda sobrante con empresas que lo utilizan, por ejemplo para análisis de datos o redes de distribución de contenido. A cambio, acumulas créditos que se pueden retirar al llegar al mínimo.',
        },
        {
          q: '¿En qué dispositivos funciona?',
          a: 'Según el soporte de Honeygain, en Windows, macOS, Android y Linux (mediante Docker). iPhone no aparece en esa lista. Comprueba siempre la lista actual en su web.',
        },
        {
          q: '¿Cuál es el mínimo para retirar y cómo se cobra?',
          a: 'En el modo clásico, Honeygain indica un mínimo de 20 $, que se puede retirar por PayPal (los pagos pasan por su socio Tipalti). El modo JumpTask paga en la moneda digital JumpToken, con una equivalencia de 1.000 créditos = 1 $ y un mínimo menor. Las fuentes oficiales no coinciden en la cifra exacta de ese mínimo, así que consúltala en la propia app.',
        },
        {
          q: '¿Cuánto tarda en llegarse al mínimo?',
          a: 'Depende del país, de la demanda y de cuántos dispositivos estén conectados. Honeygain ha indicado públicamente que en regiones con poca demanda puede tardar meses en llegar a 20 $.',
        },
        {
          q: '¿Puedo usarla en varios dispositivos?',
          a: 'Sí, pero según la información pública solo un dispositivo por red (IP) puede estar activo al mismo tiempo. Varios dispositivos en la misma red no suman ingresos.',
        },
        {
          q: '¿Es segura?',
          a: 'Honeygain afirma que no accede a tus archivos, mensajes ni historial de navegación, y que no vende tus datos personales. Aun así, el funcionamiento implica que terceros usan tu conexión. Consulta la sección de seguridad y privacidad y lee sus términos antes de instalarla.',
        },
        {
          q: '¿Hay una edad mínima?',
          a: 'Las fuentes consultadas no coinciden. Revisa los términos de uso vigentes de Honeygain, porque pueden variar según el país y cambiar con el tiempo.',
        },
        {
          q: '¿Gasta muchos datos y batería?',
          a: 'Depende del dispositivo y de la demanda. Si tu tarifa móvil tiene límite de datos, conviene comprobar el consumo, porque puede superar lo que se gana.',
        },
      ],
      security: {
        says: [
          'Honeygain afirma que no accede a tus archivos personales, mensajes ni historial de navegación.',
          'Afirma que no rastrea tu actividad ni vende tus datos personales.',
          'Indica en su web que su infraestructura ha sido auditada de forma independiente.',
        ],
        know: [
          'El funcionamiento consiste en que otras empresas usan tu conexión: tu dirección IP es la que ven los sitios a los que acceden.',
          'Lee los términos de uso y la política de privacidad antes de registrarte: pueden cambiar.',
          'Instálala solo en redes y dispositivos que controles, no en redes de trabajo, de estudios o de terceros.',
          'Algunas reseñas independientes recomiendan cautela por el modelo de compartir la conexión.',
        ],
      },
    },
    en: {
      description:
        'Honeygain is an app that lets you share your unused internet bandwidth in exchange for a payment. It runs in the background and the credits you build up can be withdrawn once you reach a minimum.',
      needs: [
        "Windows, macOS, Android or Linux (via Docker), according to Honeygain's support. iPhone isn't listed among the supported devices.",
        'A stable internet connection and a free account.',
        'A payout method: PayPal or JumpTask, depending on the mode you choose.',
      ],
      consider: [
        'The app shares your internet connection with third parties, who use your IP address.',
        'If your data plan has a cap, the data used can outweigh what you earn.',
        'The withdrawal minimum is $20 in classic mode (PayPal); in JumpTask mode it is lower and may vary.',
        'According to public information, only one device per network (IP) can be active at a time.',
        'The time to reach the minimum depends on your country and on demand.',
      ],
      faq: [
        {
          q: 'What is Honeygain and how does it work?',
          a: 'It is an app that shares your spare bandwidth with companies that use it, for example for data analysis or content delivery networks. In return you collect credits that can be withdrawn once you reach the minimum.',
        },
        {
          q: 'Which devices does it work on?',
          a: "According to Honeygain's support, Windows, macOS, Android and Linux (via Docker). iPhone isn't on that list. Always check the current list on their website.",
        },
        {
          q: 'What is the minimum payout and how do you get paid?',
          a: 'In classic mode Honeygain states a $20 minimum, which can be withdrawn via PayPal (payments go through its partner Tipalti). JumpTask mode pays in the JumpToken digital currency, at 1,000 credits = $1 and a lower minimum. The official sources disagree on the exact figure for that minimum, so check it in the app itself.',
        },
        {
          q: 'How long does it take to reach the minimum?',
          a: 'It depends on your country, demand, and how many devices are connected. Honeygain has publicly stated that in low-demand regions it can take months to reach $20.',
        },
        {
          q: 'Can I use it on several devices?',
          a: 'Yes, but according to public information only one device per network (IP) can be active at the same time. Several devices on the same network do not add up earnings.',
        },
        {
          q: 'Is it safe?',
          a: 'Honeygain states that it does not access your files, messages or browsing history, and that it does not sell your personal data. Still, how it works means third parties use your connection. See the security and privacy section and read its terms before installing it.',
        },
        {
          q: 'Is there a minimum age?',
          a: "The sources consulted don't agree. Check Honeygain's current terms of use, as they may vary by country and change over time.",
        },
        {
          q: 'Does it use a lot of data and battery?',
          a: 'It depends on the device and on demand. If your mobile plan has a data cap, check the usage, because it can outweigh what you earn.',
        },
      ],
      security: {
        says: [
          'Honeygain states that it does not access your personal files, messages or browsing history.',
          'It states that it does not track your activity or sell your personal data.',
          'It says on its website that its infrastructure has been independently audited.',
        ],
        know: [
          'How it works: other companies use your connection, so your IP address is the one the sites they visit see.',
          'Read the terms of use and privacy policy before signing up: they can change.',
          'Install it only on networks and devices you control, not on work, school or third-party networks.',
          'Some independent reviews recommend caution because of the connection-sharing model.',
        ],
      },
    },
  },
  attapoll: {
    checkedAt: '2026-11-21',
    operatingSystem: 'iOS, Android',
    sources: [
      { label: 'Ayuda de AttaPoll', url: 'https://attapoll.com/en-us/help/' },
      { label: 'Términos y condiciones (AttaPoll)', url: 'https://attapoll.com/en-us/terms-and-conditions/' },
      { label: 'Política de privacidad (AttaPoll)', url: 'https://attapoll.com/en-us/privacy-policy/' },
    ],
    es: {
      description:
        'AttaPoll es una aplicación que permite completar encuestas y probar juegos y apps a cambio de una recompensa económica que se puede retirar al alcanzar un mínimo.',
      needs: [
        'Un móvil con iOS o Android: la app está disponible en App Store y Google Play.',
        'Verificar un número de teléfono. Según su ayuda, sin verificarlo no se reciben más encuestas.',
        'Para cobrar: una cuenta de PayPal, o elegir tarjetas regalo o donaciones a ONG, que son las opciones que indica su ayuda.',
        'Cumplir la edad mínima de sus términos: 13 años (más si tu país lo exige) y consentimiento de tus padres si eres menor de 18.',
      ],
      consider: [
        'Pueden descalificarte de una encuesta si no encajas en el perfil, si el cupo ya está lleno o si fallas una pregunta de control. En ese caso no se cobra esa encuesta.',
        'Solo se permite una cuenta activa por persona: tener varias se considera comportamiento fraudulento.',
        'Sus términos prohíben usar VPN, emuladores o scripts para manipular el dispositivo.',
        'El mínimo de retiro varía según el país y el método de pago, y se muestra dentro de la app.',
        'Las encuestas aparecen y desaparecen en minutos porque cada estudio tiene un cupo limitado.',
      ],
      faq: [
        {
          q: '¿Qué es AttaPoll y cómo funciona?',
          a: 'Es una plataforma donde empresas de estudios de mercado y desarrolladores de juegos buscan participantes. Eliges encuestas o juegos disponibles, ves antes de empezar cuánto pagan y cuánto tardan, y el dinero acumulado se puede retirar al llegar al mínimo.',
        },
        {
          q: '¿En qué dispositivos funciona?',
          a: 'Tiene aplicación para iOS (App Store) y Android (Google Play), y un registro web en earn.attapoll.app. Comprueba siempre en su web qué opciones tiene tu país.',
        },
        {
          q: '¿Cuál es el mínimo para retirar y cómo se cobra?',
          a: 'Su ayuda indica que el mínimo varía ligeramente según el país y que se muestra en la app. Los métodos que cita son PayPal, tarjetas regalo gratuitas y donaciones a ONG, y dice que no hay otras opciones por ahora.',
        },
        {
          q: '¿Cuánto tarda en llegar el pago?',
          a: 'Según su ayuda, la mayoría de los pagos llegan en minutos, aunque a veces pueden tardar hasta 72 horas en enviarse.',
        },
        {
          q: '¿Por qué me descalifican de una encuesta?',
          a: 'Las causas habituales que da su ayuda son que no encajas con el perfil demográfico que busca el estudio, que el cupo de respuestas ya se ha llenado o que respondes mal una pregunta de control. Sus términos añaden controles de calidad como temporizadores, preguntas repetidas y revisión de respuestas abiertas.',
        },
        {
          q: '¿Puedo tener varias cuentas o usar VPN?',
          a: 'No. Sus términos permiten una sola cuenta activa por persona, tratan las cuentas múltiples como fraude y prohíben usar VPN, emuladores o scripts. Incumplirlo puede suponer perder recompensas o que cierren la cuenta.',
        },
        {
          q: '¿Hay una edad mínima?',
          a: 'Sus términos fijan 13 años como mínimo, o más si la ley de tu país lo exige, y piden consentimiento de los padres a los menores de 18. Para los referidos se exige ser mayor de 18. Consulta siempre los términos vigentes.',
        },
        {
          q: '¿Cómo borro mi cuenta y mis datos?',
          a: 'Desde la app, en Mi perfil > Eliminar cuenta, o desde su portal de cuenta en attapoll.app/account-portal. Su ayuda añade que, si desinstalas la app, la cuenta se elimina automáticamente tras 6 meses de inactividad.',
        },
      ],
      security: {
        says: [
          'AttaPoll Ltd se presenta como responsable del tratamiento de los datos y dice estar registrada ante la autoridad de protección de datos de su país de origen.',
          'Afirma tratar los datos conforme al RGPD y enviar las respuestas al cliente del estudio junto con datos personales solo con consentimiento explícito.',
          'Indica que usa control de acceso a sus sistemas y cifrado de los datos en tránsito.',
        ],
        know: [
          'Recoge tus respuestas, tu ubicación y datos del dispositivo (IP, sistema operativo, identificadores publicitarios), y puede recibir datos demográficos de terceros, como intermediarios de datos o proveedores de muestras.',
          'Puede compartir datos con socios de encuestas y otros terceros para emparejar estudios, controlar la calidad y gestionar las recompensas, y almacenarlos en otros países. Los pagos se entregan a través de Hyperwallet, con sus propios términos.',
          'La política consultada no dice de forma expresa si vende datos personales.',
          'Puedes pedir una copia de tus datos, corregirlos o borrarlos desde la app o por correo.',
          'Lee los términos y la política de privacidad antes de registrarte: pueden cambiar.',
        ],
      },
    },
    en: {
      description:
        'AttaPoll is an app that lets you complete surveys and try games and apps in exchange for a cash reward that can be withdrawn once you reach a minimum.',
      needs: [
        'A phone with iOS or Android: the app is available on the App Store and Google Play.',
        'A verified phone number. According to its help center, without it you stop receiving surveys.',
        "To get paid: a PayPal account, or choose gift cards or charity donations, which are the options its help center lists.",
        "Meeting the minimum age in its terms: 13 (higher if your country requires it) and parental consent if you are under 18.",
      ],
      consider: [
        'You can be screened out of a survey if you do not fit the profile, if the quota is already full, or if you fail a control question. In that case that survey is not paid.',
        'Only one active account per person is allowed: having several is treated as fraudulent behavior.',
        'Its terms prohibit using VPNs, emulators or scripts to manipulate your device.',
        'The withdrawal minimum varies by country and payment method, and is shown inside the app.',
        'Surveys appear and disappear within minutes because each study has a limited quota.',
      ],
      faq: [
        {
          q: 'What is AttaPoll and how does it work?',
          a: 'It is a platform where market research companies and game developers look for participants. You pick the surveys or games available, see before you start how much they pay and how long they take, and the money you accumulate can be withdrawn once you reach the minimum.',
        },
        {
          q: 'Which devices does it work on?',
          a: 'It has an app for iOS (App Store) and Android (Google Play), and a web sign-up at earn.attapoll.app. Always check on its website which options your country has.',
        },
        {
          q: 'What is the minimum payout and how do you get paid?',
          a: 'Its help center says the minimum varies slightly by country and is shown in the app. The methods it lists are PayPal, free e-gift cards and charity donations, and it says there are no other options for now.',
        },
        {
          q: 'How long does a payment take?',
          a: 'According to its help center, most payments arrive within minutes, although sometimes they can take up to 72 hours to be sent.',
        },
        {
          q: 'Why am I screened out of a survey?',
          a: 'The usual causes its help center gives are that you do not fit the demographic profile the study wants, that the response quota is already full, or that you answer a control question incorrectly. Its terms add quality controls such as timers, duplicate questions and open-text screening.',
        },
        {
          q: 'Can I have several accounts or use a VPN?',
          a: 'No. Its terms allow one active account per person, treat multiple accounts as fraud and prohibit VPNs, emulators or scripts. Breaking this can mean losing rewards or having the account closed.',
        },
        {
          q: 'Is there a minimum age?',
          a: 'Its terms set 13 as the minimum, or higher if your country requires it, and ask for parental consent for under-18s. Referred users must be over 18. Always check the current terms.',
        },
        {
          q: 'How do I delete my account and data?',
          a: 'From the app, under My Profile > Delete Account, or from its account portal at attapoll.app/account-portal. Its help center adds that if you uninstall the app, the account is deleted automatically after 6 months of inactivity.',
        },
      ],
      security: {
        says: [
          'AttaPoll Ltd presents itself as the data controller and says it is registered with the data protection authority of its home country.',
          'It states that it processes data in line with the GDPR and passes survey responses to the study client together with personal data only with explicit consent.',
          'It says it uses controlled access to its systems and encrypted data transmission.',
        ],
        know: [
          'It collects your responses, your location and device data (IP, operating system, advertising identifiers), and can receive demographic data from third parties, such as data brokers or sample suppliers.',
          'It can share data with survey partners and other third parties to match studies, control quality and manage rewards, and store it in other countries. Payments are delivered through Hyperwallet, under its own terms.',
          'The policy consulted does not expressly say whether it sells personal data.',
          'You can ask for a copy of your data, correct it or delete it from the app or by email.',
          'Read the terms and privacy policy before signing up: they can change.',
        ],
      },
    },
  },
  'prime-opinion': {
    checkedAt: '2026-11-21',
    sources: [
      { label: 'Centro de ayuda de Prime Opinion', url: 'https://www.primeopinion.com/blog/help/' },
      { label: 'Mínimo de cobro y primer cobro (Prime Opinion)', url: 'https://www.primeopinion.com/blog/help/minimum-cash-out/' },
      { label: 'Países disponibles (Prime Opinion)', url: 'https://www.primeopinion.com/blog/help/countries/' },
      { label: 'Restricciones y verificación de cuentas (Prime Opinion)', url: 'https://www.primeopinion.com/blog/help/account-restrictions/' },
    ],
    es: {
      description:
        'Prime Opinion es una plataforma de encuestas remuneradas y juegos que da puntos por cada actividad completada, que se pueden canjear por dinero o tarjetas regalo.',
      needs: [
        'Ser mayor de 18 años, según su centro de ayuda.',
        'Vivir en uno de los países disponibles: su centro de ayuda publica la lista oficial.',
        'Crear una cuenta gratuita y verificar el correo y, cuando lo pide, el número de móvil.',
        'Un método para cobrar: según su web, PayPal o tarjetas regalo; en algunos casos también Revolut o transferencia bancaria.',
      ],
      consider: [
        'Para el primer cobro hace falta un saldo mínimo de 5 $ (o su equivalente en la moneda de tu país). Después, cada recompensa tiene su propio mínimo.',
        'Solo se permite una cuenta por persona. De vez en cuando revisan las cuentas para comprobar que son personas reales y, durante la revisión, la actividad se pausa.',
        'Puedes quedar fuera de una encuesta: algunas dan unos pocos puntos por ello y otras nada.',
        'Su ayuda desaconseja usar VPN o proxies, porque pueden provocar descalificaciones.',
        'Las recompensas de juegos y ofertas pueden tardar días en acreditarse: la mayoría hasta tres días hábiles y algunas hasta siete.',
      ],
      faq: [
        {
          q: '¿Qué es Prime Opinion y cómo funciona?',
          a: 'Es un producto de Prime Insights AB en el que te registras gratis, eliges encuestas o juegos y recibes puntos por completarlos. Esos puntos se canjean por dinero o por tarjetas regalo.',
        },
        {
          q: '¿Está disponible en mi país?',
          a: 'Depende de dónde vivas. Prime Opinion publica en su centro de ayuda una lista oficial de países y regiones disponibles, cada uno con su idioma. Compruébala antes de registrarte.',
        },
        {
          q: '¿Cuál es el mínimo para cobrar?',
          a: 'Su ayuda indica que el primer cobro exige un saldo de al menos 5 $ y que después cada recompensa tiene su propio mínimo. No publica una cifra única, y la moneda depende del país de tu cuenta. Algunas webs de terceros dan otras cifras, así que comprueba el mínimo en tu cuenta.',
        },
        {
          q: '¿Cómo y cuándo se cobra?',
          a: 'Tras solicitar la recompensa recibes un correo que debes seguir para completar el pago. Según su ayuda, el plazo depende del método: algunos se completan en unos 30 minutos y, en transferencias bancarias o Revolut, depende de tu banco.',
        },
        {
          q: '¿Pagan las encuestas en las que me descalifican?',
          a: 'A veces. Según su ayuda, algunas encuestas dan unos pocos puntos por una descalificación y otras no. No afecta al estado de tu cuenta ni cuenta para la racha.',
        },
        {
          q: '¿Puedo tener varias cuentas o usar VPN?',
          a: 'Solo se permite una cuenta por persona, y las cuentas pueden pasar por una revisión para comprobar que son personas reales. Su ayuda recomienda no usar VPN ni proxies porque pueden marcar tu sesión y provocar descalificaciones.',
        },
        {
          q: '¿Hay una edad mínima?',
          a: 'Sí: según su centro de ayuda, hay que tener 18 años o más para unirse.',
        },
        {
          q: '¿Cómo borro mi cuenta y mis datos?',
          a: 'Puedes eliminar tu cuenta desde los ajustes de la cuenta o escribir a su equipo de privacidad para acceder a tus datos personales, corregirlos, borrarlos o exportarlos.',
        },
      ],
      security: {
        says: [
          'Prime Opinion se presenta en su web como un producto de Prime Insights AB.',
          'Afirma que revisa las cuentas de vez en cuando para asegurarse de que pertenecen a personas reales.',
          'Ofrece una página "No vendas mis datos" y permite pedir acceso, corrección, borrado o exportación de los datos personales.',
        ],
        know: [
          'La política de privacidad completa no se mostraba en las páginas consultadas para esta ficha: léela en su web antes de registrarte.',
          'La verificación del número de móvil supone facilitar un dato personal más a la plataforma.',
          'Las ofertas y los juegos los verifican terceros (los proveedores de cada oferta), y por eso la acreditación puede tardar.',
          'Evita VPN y redes públicas: pueden marcar tu sesión como poco fiable.',
        ],
      },
    },
    en: {
      description:
        'Prime Opinion is a paid survey and games platform that gives points for every completed activity, which can be redeemed for cash or gift cards.',
      needs: [
        'Being over 18, according to its help center.',
        'Living in one of the available countries: its help center publishes the official list.',
        'Creating a free account and verifying your email and, when asked, your mobile number.',
        'A way to get paid: according to its website, PayPal or gift cards; in some cases also Revolut or bank transfer.',
      ],
      consider: [
        'The first cash-out requires a minimum balance of $5 (or the equivalent in your country\'s currency). After that, each reward has its own minimum.',
        'Only one account per person is allowed. Accounts are reviewed from time to time to check they belong to real people and, during a review, activity is paused.',
        'You can be screened out of a survey: some give a few points for it and others nothing.',
        'Its help center advises against using VPNs or proxies, because they can cause screen-outs.',
        'Game and offer rewards can take days to be credited: most up to three business days and some up to seven.',
      ],
      faq: [
        {
          q: 'What is Prime Opinion and how does it work?',
          a: 'It is a Prime Insights AB product where you sign up for free, pick surveys or games and receive points for completing them. Those points are redeemed for cash or gift cards.',
        },
        {
          q: 'Is it available in my country?',
          a: 'It depends on where you live. Prime Opinion publishes an official list of available countries and regions in its help center, each with its language. Check it before signing up.',
        },
        {
          q: 'What is the minimum to cash out?',
          a: "Its help center says the first cash-out requires a balance of at least $5 and that afterwards each reward has its own minimum. It does not publish a single figure, and the currency depends on your account's country. Some third-party sites give other figures, so check the minimum in your account.",
        },
        {
          q: 'How and when do you get paid?',
          a: 'After claiming a reward you receive an email that you must follow to complete the payout. According to its help center, timing depends on the method: some complete in about 30 minutes and, for bank transfers or Revolut, it depends on your bank.',
        },
        {
          q: 'Do surveys that screen me out pay anything?',
          a: 'Sometimes. According to its help center, some surveys give a few points for a screen-out and others do not. It does not affect your account standing or count towards your streak.',
        },
        {
          q: 'Can I have several accounts or use a VPN?',
          a: 'Only one account per person is allowed, and accounts can go through a review to check they belong to real people. Its help center recommends not using VPNs or proxies because they can flag your session and cause screen-outs.',
        },
        {
          q: 'Is there a minimum age?',
          a: 'Yes: according to its help center, you must be 18 or older to join.',
        },
        {
          q: 'How do I delete my account and data?',
          a: 'You can delete your account from the account settings or write to its privacy team to access, correct, delete or export your personal data.',
        },
      ],
      security: {
        says: [
          'Prime Opinion presents itself on its website as a Prime Insights AB product.',
          'It states that it reviews accounts from time to time to make sure they belong to real people.',
          'It offers a "Do not sell my data" page and lets you ask for access, correction, deletion or export of personal data.',
        ],
        know: [
          'The full privacy policy was not shown on the pages consulted for this page: read it on its website before signing up.',
          'Verifying your mobile number means giving the platform one more piece of personal data.',
          'Offers and games are verified by third parties (each offer provider), which is why crediting can take a while.',
          'Avoid VPNs and public networks: they can mark your session as unreliable.',
        ],
      },
    },
  },
  micro1: {
    checkedAt: '2026-11-22',
    sources: [
      { label: 'Página para expertos (micro1)', url: 'https://micro1.ai/experts' },
      { label: 'Guía para expertos (micro1)', url: 'https://library.micro1.ai/getting-started/introduction' },
      { label: 'Política de privacidad del sitio (micro1)', url: 'https://micro1.ai/legal/privacy-policy' },
      { label: 'Centro legal (micro1)', url: 'https://micro1.ai/legal' },
    ],
    es: {
      description:
        'micro1 es una plataforma que conecta a expertos con proyectos remotos de datos y evaluación de inteligencia artificial, y los selecciona mediante una entrevista con una IA.',
      needs: [
        'Aplicar a una oferta de su portal de oportunidades y hacer una entrevista con Zara, su entrevistador de IA, que certifica tus habilidades.',
        'Un perfil con tu experiencia descrita con detalle.',
        'Vivir en un lugar donde contraten: dicen hacerlo en todo el mundo, salvo en una lista de países con restricciones que publican en su página para expertos.',
        'Disponer de entre 20 y 40 minutos para la entrevista, que es en tiempo real.',
      ],
      consider: [
        'La entrevista es en tiempo real, con respuestas habladas, y se graba para que la revisen reclutadores humanos.',
        'La certificación no garantiza una colocación inmediata: depende de que haya ofertas que encajen con tus habilidades.',
        'Las páginas oficiales consultadas no publican tarifas ni plazos de pago.',
        'Las habilidades ya certificadas pueden reutilizarse en nuevas ofertas, así que a veces no hace falta repetir la entrevista.',
        'Si no superas la certificación, puedes pedir comentarios detallados desde tu panel y te llegan por correo.',
      ],
      faq: [
        {
          q: '¿Qué es micro1 y cómo funciona?',
          a: 'Se presenta como un laboratorio de datos que entrena y evalúa modelos de IA. Para los expertos, el proceso es aplicar a una oferta de su portal, hacer una entrevista con Zara y, si certificas tus habilidades, tu perfil pasa a ser elegible para proyectos que encajen con ellas.',
        },
        {
          q: '¿Cómo es la entrevista con Zara?',
          a: 'Es una entrevista estructurada y en tiempo real con su reclutador de IA: respondes en voz alta a preguntas abiertas. Según su guía dura entre 20 y 40 minutos, unos 7 minutos por habilidad evaluada, y se graba para que la revisen reclutadores humanos.',
        },
        {
          q: '¿Certificarse garantiza un puesto?',
          a: 'No. Su página aclara que la certificación no garantiza una colocación inmediata. Tu perfil pasa a ser elegible para proyectos, los reclutadores lo revisan y puedes recibir invitaciones a medida que se abran proyectos.',
        },
        {
          q: '¿Cuánto se cobra y cómo?',
          a: 'Las páginas oficiales consultadas no publican tarifas, métodos ni plazos de pago. Consulta esas condiciones en cada oferta antes de aceptar.',
        },
        {
          q: '¿Puedo trabajar desde mi país?',
          a: 'Dicen contratar en todo el mundo, salvo a residentes de una lista de países con restricciones que publican en su página para expertos. Compruébala antes de aplicar.',
        },
        {
          q: '¿Cuántas horas hay que trabajar?',
          a: 'Presentan las oportunidades como trabajo remoto y flexible, y su página indica que la mayoría se puede compaginar con otros compromisos profesionales o académicos. Las horas concretas no se detallan en las páginas consultadas.',
        },
        {
          q: '¿Qué pasa si no supero la certificación?',
          a: 'Según su guía, en las candidaturas que no cumplen los criterios mínimos puedes pedir comentarios detallados desde tu panel de talento. Te llegan por correo e incluyen puntos fuertes y aspectos a mejorar.',
        },
        {
          q: '¿Cómo sé si un correo suyo es oficial?',
          a: 'Su página indica que las comunicaciones oficiales llegan desde direcciones @micro1.ai, @micro1.io o @micro1.co. Si un mensaje que dice ser de micro1 viene de otro dominio, trátalo con cautela.',
        },
      ],
      security: {
        says: [
          'micro1, Inc. se presenta como propietaria y operadora del sitio web.',
          'Dice aplicar medidas técnicas y organizativas de seguridad, y reconoce que ninguna transmisión por internet es completamente segura.',
          'Permite pedir acceso, copia, corrección, borrado u oposición al tratamiento de datos, y dice respetar las señales de Global Privacy Control. Las solicitudes se envían a privacy@micro1.ai.',
        ],
        know: [
          'La política de privacidad del sitio web no se aplica a quienes hacen la entrevista con Zara: para ellos hay un aviso de privacidad de candidatos aparte, que conviene leer antes de la entrevista.',
          'La entrevista se graba, y la política del sitio no detalla el tratamiento de esas grabaciones.',
          'Su política dice que los datos pueden tratarse en otros países donde operan sus proveedores y socios.',
          'Menciona que la publicidad en línea puede implicar la divulgación de identificadores que, según algunas leyes, cuentan como "venta" o "compartición" de datos.',
          'Lee los avisos legales y de privacidad antes de aplicar: pueden cambiar.',
        ],
      },
    },
    en: {
      description:
        'micro1 is a platform that connects experts with remote AI data and evaluation projects, and screens them through an interview with an AI.',
      needs: [
        'Applying to an offer on its opportunities portal and taking an interview with Zara, its AI interviewer, which certifies your skills.',
        'A profile with your experience described in detail.',
        'Living somewhere they hire: they say they hire worldwide, except in a list of restricted countries they publish on their experts page.',
        'Setting aside 20 to 40 minutes for the interview, which is live.',
      ],
      consider: [
        'The interview is live, with spoken answers, and is recorded for human recruiters to review.',
        'Certification does not guarantee immediate placement: it depends on offers that match your skills being available.',
        'The official pages consulted do not publish rates or payment timing.',
        'Skills that are already certified can be reused for new offers, so you sometimes do not need to repeat the interview.',
        'If you do not pass certification, you can request detailed feedback from your dashboard and it is emailed to you.',
      ],
      faq: [
        {
          q: 'What is micro1 and how does it work?',
          a: 'It presents itself as a data lab that trains and evaluates AI models. For experts, the process is to apply to an offer on its portal, take an interview with Zara and, if you certify your skills, your profile becomes eligible for projects that match them.',
        },
        {
          q: 'What is the interview with Zara like?',
          a: 'It is a structured, live interview with its AI recruiter: you answer open-ended questions out loud. According to its guide it lasts between 20 and 40 minutes, about 7 minutes per skill evaluated, and it is recorded for human recruiters to review.',
        },
        {
          q: 'Does getting certified guarantee a position?',
          a: 'No. Its page makes clear that certification does not guarantee immediate placement. Your profile becomes eligible for projects, recruiters review it and you may receive invitations as projects open.',
        },
        {
          q: 'How much do you get paid and how?',
          a: 'The official pages consulted do not publish rates, methods or payment timing. Check those terms on each offer before accepting.',
        },
        {
          q: 'Can I work from my country?',
          a: 'They say they hire worldwide, except residents of a list of restricted countries they publish on their experts page. Check it before applying.',
        },
        {
          q: 'How many hours do you have to work?',
          a: 'They present the opportunities as flexible remote work, and their page says most can be combined with other professional or academic commitments. The specific hours are not detailed on the pages consulted.',
        },
        {
          q: 'What if I do not pass certification?',
          a: 'According to its guide, for applications that do not meet the minimum criteria you can request detailed feedback from your talent dashboard. It is emailed to you and covers strengths and areas to improve.',
        },
        {
          q: 'How do I know if an email from them is official?',
          a: 'Its page says official communications come from @micro1.ai, @micro1.io or @micro1.co addresses. If a message claiming to be from micro1 comes from another domain, treat it with caution.',
        },
      ],
      security: {
        says: [
          'micro1, Inc. presents itself as the owner and operator of the website.',
          'It says it applies technical and organizational security measures, and acknowledges that no internet transmission is completely secure.',
          'It lets you ask for access, a copy, correction, deletion or objection to processing, and says it honors Global Privacy Control signals. Requests go to privacy@micro1.ai.',
        ],
        know: [
          "The website privacy policy does not apply to people taking the interview with Zara: they have a separate candidate privacy notice, worth reading before the interview.",
          'The interview is recorded, and the website policy does not detail how those recordings are handled.',
          'Its policy says data may be processed in other countries where its vendors and partners operate.',
          'It mentions that online advertising may involve disclosing identifiers that, under some laws, count as a "sale" or "sharing" of data.',
          'Read the legal and privacy notices before applying: they can change.',
        ],
      },
    },
  },
  alignerr: {
    checkedAt: '2026-11-22',
    sources: [
      { label: 'Proceso (Alignerr)', url: 'https://www.alignerr.com/process' },
      { label: 'Preguntas frecuentes (Alignerr)', url: 'https://www.alignerr.com/faqs' },
      { label: 'Reglas de la comunidad (Alignerr)', url: 'https://www.alignerr.com/rules' },
      { label: 'Términos y privacidad (Alignerr)', url: 'https://www.alignerr.com/privacy' },
    ],
    es: {
      description:
        'Alignerr es una plataforma de trabajo remoto en la que expertos y profesionales entrenan y evalúan modelos de inteligencia artificial, con una tarifa por hora que depende del proyecto.',
      needs: [
        'Una cuenta creada con Google y tu currículum: según su página de proceso, el perfil se rellena solo.',
        'Verificar tu teléfono por SMS y tu identidad con Persona (un documento oficial) y, según el proyecto, una entrevista con IA o una evaluación de tu especialidad.',
        'Ser mayor de 18 años y firmar su contrato de consultoría antes de trabajar.',
        'Una forma de cobro: Stripe Connect o PayPal, según tu ubicación.',
      ],
      consider: [
        'Se trabaja como consultor, no como empleado. Alignerr no tiene obligación de asignar proyectos ni de pagar hasta que se firma el contrato.',
        'Las tarifas por hora que publica son de ofertas de ejemplo y varían mucho según el puesto: no son ingresos garantizados.',
        'Sus reglas prohíben las cuentas duplicadas y manipular evaluaciones o el sistema de temporizador; el castigo puede ser la expulsión inmediata.',
        'Hay que respetar acuerdos de confidencialidad: no se pueden compartir detalles de los proyectos, ni en redes ni en foros.',
        'La mayoría de proyectos usa la plataforma Labelbox, y la comunidad se organiza en Discord para los avisos de proyectos.',
      ],
      faq: [
        {
          q: '¿Qué es Alignerr y cómo funciona?',
          a: 'Es una red de expertos donde personas con conocimientos en distintas áreas entrenan y evalúan modelos de IA de forma remota. Te registras, aplicas a ofertas, superas la verificación y las evaluaciones que pida cada proyecto, firmas el contrato y empiezas con las tareas.',
        },
        {
          q: '¿Cómo es el proceso paso a paso?',
          a: 'Según su página: te registras con Google y subes el currículum; aplicas a ofertas; verificas el teléfono por SMS y la identidad con Persona, y quizá haces una entrevista con IA o una evaluación; firmas el contrato y configuras el cobro; recibes el material de incorporación y entras en su comunidad de Discord; y empiezas los proyectos.',
        },
        {
          q: '¿Cuánto se paga y cómo se cobra?',
          a: 'Las ofertas de ejemplo de su web indican tarifas por hora muy distintas según el puesto, desde unos 30 $ hasta 150 $ en perfiles especializados. No son ingresos garantizados. El cobro se configura con Stripe Connect o PayPal, según tu ubicación.',
        },
        {
          q: '¿Qué tipo de relación laboral es?',
          a: 'Quienes forman parte de la comunidad firman un contrato de consultoría. Según sus términos, quien solicita trabajo no es empleado, agente ni socio de Alignerr.',
        },
        {
          q: '¿Hay una edad mínima?',
          a: 'Sí: sus términos indican que hay que tener al menos 18 años.',
        },
        {
          q: '¿Puedo tener varias cuentas?',
          a: 'No. Sus reglas prohíben las cuentas duplicadas, que equiparan a hacer trampa, y las sancionan con la expulsión inmediata.',
        },
        {
          q: '¿Qué pasa con la confidencialidad?',
          a: 'Hay que respetar los acuerdos de confidencialidad: no se pueden compartir detalles de los proyectos de forma pública ni con personas no autorizadas. Incumplirlos puede suponer la expulsión inmediata y consecuencias legales.',
        },
        {
          q: '¿Qué datos pide y qué hace con ellos?',
          a: 'Para quienes solicitan trabajo, su aviso lista identificadores, datos de empleo y estudios, geolocalización y entrevistas grabadas en vídeo, entre otros. Sus términos dicen que el material de las entrevistas puede usarse para entrenar o mejorar tecnología de IA. Lee su aviso de privacidad antes de aplicar.',
        },
      ],
      security: {
        says: [
          'Alignerr LLC es la empresa que figura como responsable en sus términos y avisos de privacidad.',
          'Dice usar medidas de seguridad físicas, técnicas, organizativas y administrativas adecuadas, y reconoce que ningún método de transmisión o almacenamiento es completamente seguro.',
          'Afirma que no vende ni comparte los datos personales de quienes solicitan trabajo o participan en entrevistas.',
          'Reconoce derechos de acceso, corrección y borrado de datos, con solicitudes a support@alignerr.com o privacy@alignerr.com.',
        ],
        know: [
          'Sus términos permiten usar el material de las entrevistas, que se graban en vídeo, para entrenar o mejorar tecnología de IA.',
          'Su aviso para solicitantes lista, entre otros datos, números de documento, información biométrica, geolocalización y fotos o vídeos.',
          'Para quienes ya forman parte de la comunidad, el contrato de consultoría puede permitir que Alignerr o sus afiliadas vendan o compartan sus datos personales: léelo antes de firmar.',
          'Comparte datos con afiliadas y proveedores de servicios, como alojamiento, verificación de antecedentes y herramientas de contratación.',
          'Lee los términos y el aviso de privacidad antes de aplicar: pueden cambiar.',
        ],
      },
    },
    en: {
      description:
        'Alignerr is a remote work platform where experts and professionals train and evaluate AI models, with an hourly rate that depends on the project.',
      needs: [
        'An account created with Google and your resume: according to its process page, the profile fills itself in.',
        'Verifying your phone by text and your identity with Persona (an official document) and, depending on the project, an AI interview or an assessment in your specialty.',
        'Being over 18 and signing its consulting agreement before working.',
        'A way to get paid: Stripe Connect or PayPal, depending on your location.',
      ],
      consider: [
        'You work as a consultant, not as an employee. Alignerr has no obligation to assign projects or pay until the contract is signed.',
        'The hourly rates it publishes come from example listings and vary widely by role: they are not guaranteed income.',
        'Its rules prohibit duplicate accounts and gaming assessments or the timer system; the penalty can be an immediate ban.',
        'You must respect confidentiality agreements: project details cannot be shared, on social media or in forums.',
        'Most projects use the Labelbox platform, and the community is organized on Discord for project notifications.',
      ],
      faq: [
        {
          q: 'What is Alignerr and how does it work?',
          a: 'It is an expert network where people with knowledge in different areas train and evaluate AI models remotely. You sign up, apply to offers, pass the verification and the assessments each project asks for, sign the contract and start on the tasks.',
        },
        {
          q: 'What is the process step by step?',
          a: 'According to its page: you sign up with Google and upload your resume; apply to offers; verify your phone by text and your identity with Persona, and maybe take an AI interview or an assessment; sign the contract and set up payment; receive onboarding materials and join its Discord community; and start projects.',
        },
        {
          q: 'How much does it pay and how do you get paid?',
          a: 'The example listings on its website show hourly rates that vary widely by role, from about $30 to $150 for specialized profiles. They are not guaranteed income. Payment is set up through Stripe Connect or PayPal, depending on your location.',
        },
        {
          q: 'What type of working relationship is it?',
          a: 'Community members sign a consulting agreement. According to its terms, applicants are not employees, agents or partners of Alignerr.',
        },
        {
          q: 'Is there a minimum age?',
          a: 'Yes: its terms state you must be at least 18 years old.',
        },
        {
          q: 'Can I have several accounts?',
          a: 'No. Its rules prohibit duplicate accounts, which they treat the same as cheating, and punish them with an immediate ban.',
        },
        {
          q: 'What about confidentiality?',
          a: 'You must respect confidentiality agreements: project details cannot be shared publicly or with unauthorized people. Breaking them can mean immediate removal and legal consequences.',
        },
        {
          q: 'What data does it ask for and what does it do with it?',
          a: 'For people applying for work, its notice lists identifiers, employment and education data, geolocation and video-recorded interviews, among others. Its terms say interview material can be used to train or improve AI technology. Read its privacy notice before applying.',
        },
      ],
      security: {
        says: [
          'Alignerr LLC is the company named as responsible in its terms and privacy notices.',
          'It says it uses appropriate physical, technical, organizational and administrative security measures, and acknowledges that no method of transmission or storage is completely secure.',
          'It states that it does not sell or share the personal data of people applying for work or taking part in interviews.',
          'It recognizes rights to access, correct and delete data, with requests to support@alignerr.com or privacy@alignerr.com.',
        ],
        know: [
          'Its terms allow interview material, which is video-recorded, to be used to train or improve AI technology.',
          'Its notice for applicants lists, among other data, ID document numbers, biometric information, geolocation and photos or videos.',
          'For people who are already part of the community, the consulting agreement may allow Alignerr or its affiliates to sell or share their personal data: read it before signing.',
          'It shares data with affiliates and service providers, such as hosting, background checks and hiring tools.',
          'Read the terms and privacy notice before applying: they can change.',
        ],
      },
    },
  },
  mercor: {
    checkedAt: '2026-11-22',
    sources: [
      { label: 'Página para expertos (Mercor)', url: 'https://mercor.com/experts/' },
      { label: 'Términos de servicio (Mercor)', url: 'https://mercor.com/terms-of-service/' },
      { label: 'Aviso de privacidad (Mercor)', url: 'https://mercor.com/privacy-notice/' },
      { label: 'Centro de ayuda (Mercor)', url: 'https://talent.docs.mercor.com/' },
    ],
    es: {
      description:
        'Mercor es una plataforma que conecta a expertos con proyectos remotos de trabajo con inteligencia artificial, como evaluación de modelos y datos, con una tarifa por hora que depende del proyecto.',
      needs: [
        'Crear un perfil y completar una evaluación con IA. Según su página, no se exige experiencia previa en IA.',
        'Conocimientos de nivel universitario como mínimo: muchos proyectos piden años de experiencia profesional o un título avanzado en el área.',
        'Poder firmar un contrato vinculante, según sus términos, y ser mayor de 18 años, según su aviso de privacidad.',
        'Aceptar las condiciones de pago de cada proyecto, que se definen al principio.',
      ],
      consider: [
        'Los proyectos son por encargo y de alcance definido: duran de semanas a meses y pueden ampliarse, acortarse o terminar antes de tiempo.',
        'Las tarifas dependen de la especialidad, la complejidad del proyecto y la demanda. Las cifras de su web son ejemplos y una media de la propia plataforma, no ingresos garantizados.',
        'Solo se permite una cuenta por persona, y Mercor puede suspender o cerrar cuentas con o sin aviso.',
        'Sus términos conceden a Mercor una licencia perpetua e irrevocable sobre el contenido que subes, incluso para entrenar modelos.',
        'Quien se incorpora lo hace por un acuerdo de contratista independiente, no como empleado.',
      ],
      faq: [
        {
          q: '¿Qué es Mercor y cómo funciona?',
          a: 'Es una plataforma que conecta a expertos con trabajo de IA. Según su página, creas un perfil, completas una evaluación con IA, Mercor revisa tu encaje y, si coincides con un proyecto, te contacta. Solicitas una vez y recibes ofertas acordes a tu perfil.',
        },
        {
          q: '¿Cómo es la entrevista con IA?',
          a: 'La describen como una entrevista adaptativa con preguntas adaptadas a tu área para evaluar tus conocimientos. Mercor dice que tus respuestas no se venden ni se usan para entrenar los modelos de sus clientes.',
        },
        {
          q: '¿Cuánto se paga y cada cuánto?',
          a: 'Su web cita una tarifa media contratada de 93 $/hora y ejemplos que van desde unos 60 $ hasta 350 $ por hora en perfiles muy especializados. No son ingresos garantizados: dependen de la experiencia, el proyecto y la demanda. Dicen que los pagos son semanales y que las condiciones se definen por adelantado en cada proyecto.',
        },
        {
          q: '¿Qué requisitos hay?',
          a: 'Según su página, lo normal es contar con conocimientos de nivel universitario, y muchos proyectos piden años de experiencia profesional o un título avanzado. No se necesita experiencia previa en IA.',
        },
        {
          q: '¿Se trabaja como empleado o como contratista?',
          a: 'Sus términos dicen que quien usa la plataforma no es empleado ni socio de Mercor. Los expertos trabajan bajo un acuerdo de contratista independiente, que prevalece sobre los términos generales si hay conflicto.',
        },
        {
          q: '¿Puedo tener varias cuentas?',
          a: 'No. Sus términos permiten como máximo una cuenta de usuario por persona y no admiten cuentas creadas por bots o métodos automáticos.',
        },
        {
          q: '¿Qué pasa con lo que subo y con mis entrevistas?',
          a: 'Sus términos otorgan a Mercor una licencia perpetua e irrevocable para usar, copiar, modificar y distribuir el contenido que subes, incluso para entrenar modelos, y permiten compartir con terceros información compilada de entrevistas de práctica. La titularidad puede regirse por tu acuerdo de contratista.',
        },
        {
          q: '¿Hay programa de referidos?',
          a: 'Sí. Puedes compartir un enlace de referido y, según su página, se puede pagar una bonificación si la persona referida es aprobada y empieza a trabajar en un proyecto. No indican el importe.',
        },
      ],
      security: {
        says: [
          'Mercor.io Corporation se presenta como responsable de los datos que trata en su web.',
          'Dice que las respuestas de la entrevista con IA no se venden ni se usan para entrenar los modelos de sus clientes.',
          'Reconoce derechos de acceso, portabilidad, corrección y borrado de datos, y la posibilidad de oponerse a la publicidad dirigida.',
          'Dispone de un portal de seguridad propio y de un aviso de privacidad de expertos aparte para su plataforma de trabajo.',
        ],
        know: [
          'El aviso de privacidad consultado cubre solo su sitio web, no la plataforma de trabajo, que se rige por otro aviso. Léelo antes de registrarte.',
          'En su web puede usar software de repetición de sesiones, que graba movimientos del ratón, clics y pulsaciones de teclas, y compartir datos con socios publicitarios, algo que según algunas leyes cuenta como "venta" de datos.',
          'Los datos pueden tratarse en otros países, con garantías como cláusulas contractuales tipo.',
          'Sus términos le permiten suspender o cerrar una cuenta en cualquier momento, con o sin causa.',
          'Lee los términos y el aviso de privacidad antes de registrarte: pueden cambiar.',
        ],
      },
    },
    en: {
      description:
        'Mercor is a platform that connects experts with remote AI work, such as model and data evaluation, with an hourly rate that depends on the project.',
      needs: [
        'Creating a profile and completing an AI assessment. According to its page, no prior AI experience is required.',
        'At least undergraduate-level expertise: many projects ask for years of professional experience or an advanced degree in the field.',
        'Being able to enter a binding contract, according to its terms, and being over 18, according to its privacy notice.',
        'Accepting the payment terms of each project, which are defined upfront.',
      ],
      consider: [
        'Projects are scoped engagements: they run from weeks to months and can be extended, shortened or ended early.',
        "Rates depend on expertise, project complexity and demand. The figures on its website are examples and the platform's own average, not guaranteed income.",
        'Only one account per person is allowed, and Mercor can suspend or close accounts with or without notice.',
        'Its terms give Mercor a perpetual, irrevocable license over the content you upload, including for training models.',
        'People join under an independent contractor agreement, not as employees.',
      ],
      faq: [
        {
          q: 'What is Mercor and how does it work?',
          a: 'It is a platform that connects experts with AI work. According to its page, you create a profile, complete an AI assessment, Mercor reviews your fit and, if you match a project, it follows up. You apply once and receive offers matched to your profile.',
        },
        {
          q: 'What is the AI interview like?',
          a: 'They describe it as an adaptive interview with questions tailored to your field to assess your knowledge. Mercor says your responses are not sold and are not used to train its customers\' AI models.',
        },
        {
          q: 'How much does it pay and how often?',
          a: 'Its website cites an average contracted rate of $93/hour and examples ranging from about $60 to $350 per hour for highly specialized profiles. They are not guaranteed income: they depend on expertise, the project and demand. They say payments are weekly and that terms are defined upfront for each project.',
        },
        {
          q: 'What are the requirements?',
          a: 'According to its page, the norm is undergraduate-level expertise, and many projects ask for years of professional experience or an advanced degree. No prior AI experience is needed.',
        },
        {
          q: 'Do you work as an employee or a contractor?',
          a: 'Its terms say that platform users are not employees or partners of Mercor. Experts work under an independent contractor agreement, which prevails over the general terms in case of conflict.',
        },
        {
          q: 'Can I have several accounts?',
          a: 'No. Its terms allow at most one user account per person and do not permit accounts created by bots or automated methods.',
        },
        {
          q: 'What happens to what I upload and to my interviews?',
          a: 'Its terms grant Mercor a perpetual, irrevocable license to use, copy, modify and distribute the content you upload, including for training models, and allow sharing information compiled from mock interviews with third parties. Ownership may be governed by your contractor agreement.',
        },
        {
          q: 'Is there a referral program?',
          a: 'Yes. You can share a referral link and, according to its page, a bonus may be paid if the referred person is approved and starts working on a project. The amount is not stated.',
        },
      ],
      security: {
        says: [
          'Mercor.io Corporation presents itself as the controller of the data it processes on its website.',
          'It says AI interview responses are not sold and are not used to train its customers\' AI models.',
          'It recognizes rights to access, portability, correction and deletion of data, and the option to object to targeted advertising.',
          'It has its own security portal and a separate expert privacy notice for its work platform.',
        ],
        know: [
          'The privacy notice consulted covers only its website, not the work platform, which is governed by another notice. Read it before signing up.',
          'On its website it may use session replay software, which records mouse movements, clicks and keystrokes, and share data with advertising partners, which under some laws counts as a "sale" of data.',
          'Data may be processed in other countries, with safeguards such as standard contractual clauses.',
          'Its terms let it suspend or close an account at any time, with or without cause.',
          'Read the terms and privacy notice before signing up: they can change.',
        ],
      },
    },
  },
  bairesdev: {
    checkedAt: '2026-11-22',
    sources: [
      { label: 'Únete a BairesDev', url: 'https://www.bairesdev.com/join-us/' },
      { label: 'Preguntas frecuentes (BairesDev)', url: 'https://www.bairesdev.com/faq/' },
      { label: 'Política de privacidad (BairesDev)', url: 'https://www.bairesdev.com/privacy-policy/' },
    ],
    es: {
      description:
        'BairesDev es una empresa de desarrollo de software que contrata a profesionales tecnológicos para trabajar en remoto en proyectos de sus clientes, tras un proceso de selección.',
      needs: [
        'Aplicar desde su portal de oportunidades o con su formulario de candidatura abierta; también tiene un programa de asociados.',
        'Un perfil tecnológico con profundidad técnica y experiencia sénior demostrada, según su FAQ.',
        'Buena comunicación en inglés: es uno de los criterios de selección, aunque no indican un nivel mínimo.',
        'Superar un proceso con varias evaluaciones y entrevistas, que según su FAQ dura varios meses.',
      ],
      consider: [
        'Es un proceso de contratación para perfiles tecnológicos, no una plataforma de tareas sueltas.',
        'Dicen que solo contratan al 1 % de los candidatos y que el proceso dura varios meses.',
        'Las páginas consultadas no publican salarios ni el tipo de contrato.',
        'Su negocio es ofrecer ingenieros a clientes mediante aumento de plantilla, equipos dedicados y externalización de software.',
        'Su política de privacidad es general y no menciona a candidatos.',
      ],
      faq: [
        {
          q: '¿Qué es BairesDev y cómo funciona?',
          a: 'Es una empresa de desarrollo de software que ofrece a sus clientes aumento de plantilla, equipos dedicados y externalización de software. Los profesionales que contrata trabajan en proyectos de esos clientes.',
        },
        {
          q: '¿Cómo es el proceso de selección?',
          a: 'Su FAQ habla de un proceso de varios meses con múltiples evaluaciones y entrevistas, y dice que solo contratan al 1 % de los candidatos. Evalúan profundidad técnica, experiencia sénior, resolución de problemas, pensamiento crítico, encaje cultural, comunicación en inglés y manejo de herramientas de programación con IA.',
        },
        {
          q: '¿Se trabaja en remoto?',
          a: 'Se presentan como una empresa remote-first que conecta con oportunidades globales, con trabajo desde cualquier lugar y horarios flexibles.',
        },
        {
          q: '¿Cuánto pagan y qué beneficios ofrecen?',
          a: 'Las páginas consultadas no publican salarios. Entre los beneficios que anuncian están 2 semanas de vacaciones pagadas más los festivos locales, días libres por hechos de la vida (mudanza, matrimonio, permisos por maternidad o paternidad y bajas por enfermedad), formación y mentoría, y las herramientas necesarias.',
        },
        {
          q: '¿Qué tipo de contrato tienen?',
          a: 'Las páginas consultadas no lo indican. Confírmalo con su equipo de selección durante el proceso.',
        },
        {
          q: '¿Qué nivel de inglés hace falta?',
          a: 'Su FAQ incluye la comunicación en inglés entre los criterios de selección, pero no indica un nivel mínimo ni una prueba concreta.',
        },
        {
          q: '¿Hay una edad mínima?',
          a: 'Las páginas de selección consultadas no la indican. Su política de privacidad dice que sus servicios no están dirigidos a menores de 18 años.',
        },
        {
          q: '¿Cómo contacto con su equipo de selección?',
          a: 'Su página para candidatos indica el correo recruiting.process@bairesdev.com y un chat en directo en su sitio de candidaturas.',
        },
      ],
      security: {
        says: [
          'BairesDev LLC se presenta como responsable del tratamiento de los datos personales.',
          'Cita medidas como el cifrado y la seudonimización, y reconoce que ningún sistema es completamente seguro.',
          'Afirma que no ha vendido datos personales a terceros, aunque comparte datos con terceros para ciertos fines y ofrece una opción para oponerse a esa venta o compartición.',
          'Reconoce derechos de acceso, corrección y borrado de datos, y dice responder a las solicitudes por lo general en 45 días.',
        ],
        know: [
          'Su política de privacidad es general y no menciona a candidatos ni talento, así que no aclara cómo trata los datos de quienes se postulan.',
          'Entre las categorías de datos que enumera figuran identificadores, geolocalización, edad y género y, según el caso, documentos de identificación y datos bancarios.',
          'Puede compartir datos con filiales, proveedores, socios publicitarios y autoridades, y tratarlos en otros países.',
          'Lee su política de privacidad antes de enviar tu candidatura: puede cambiar.',
        ],
      },
    },
    en: {
      description:
        'BairesDev is a software development company that hires tech professionals to work remotely on its clients\' projects, after a selection process.',
      needs: [
        'Applying from its opportunities portal or its open application form; it also has an associate program.',
        'A tech profile with technical depth and proven senior experience, according to its FAQ.',
        'Good English communication: it is one of the selection criteria, although they do not state a minimum level.',
        'Passing a process with several assessments and interviews, which according to its FAQ takes several months.',
      ],
      consider: [
        'It is a hiring process for tech profiles, not a platform for one-off tasks.',
        'They say they only hire the top 1% of applicants and that the process takes several months.',
        'The pages consulted do not publish salaries or the type of contract.',
        'Its business is offering engineers to clients through staff augmentation, dedicated teams and software outsourcing.',
        'Its privacy policy is general and does not mention job applicants.',
      ],
      faq: [
        {
          q: 'What is BairesDev and how does it work?',
          a: 'It is a software development company that offers its clients staff augmentation, dedicated teams and software outsourcing. The professionals it hires work on those clients\' projects.',
        },
        {
          q: 'What is the selection process like?',
          a: 'Its FAQ describes a multi-month process with multiple assessments and interviews, and says they only hire the top 1% of applicants. They assess technical depth, senior experience, problem-solving, critical thinking, cultural fit, English communication and use of AI coding tools.',
        },
        {
          q: 'Is the work remote?',
          a: 'They present themselves as a remote-first company that connects you with global opportunities, with work from anywhere and flexible schedules.',
        },
        {
          q: 'How much do they pay and what benefits do they offer?',
          a: 'The pages consulted do not publish salaries. Benefits they advertise include 2 weeks of paid vacation plus local holidays, days off for life events (moving, marriage, maternity or paternity leave and sick days), training and mentorship, and the tools you need.',
        },
        {
          q: 'What type of contract do they offer?',
          a: 'The pages consulted do not say. Confirm it with their recruiting team during the process.',
        },
        {
          q: 'What level of English is required?',
          a: 'Its FAQ lists English communication among the selection criteria, but does not state a minimum level or a specific test.',
        },
        {
          q: 'Is there a minimum age?',
          a: 'The hiring pages consulted do not state one. Its privacy policy says its services are not directed to individuals under 18.',
        },
        {
          q: 'How do I contact the recruiting team?',
          a: 'Its page for applicants lists the email recruiting.process@bairesdev.com and a live chat on its applications site.',
        },
      ],
      security: {
        says: [
          'BairesDev LLC presents itself as the controller of personal data.',
          'It cites measures such as encryption and pseudonymization, and acknowledges that no system is completely secure.',
          'It states that it has not sold personal data to third parties, although it shares data with third parties for certain purposes and offers an option to opt out of that sale or sharing.',
          'It recognizes rights to access, correct and delete data, and says it generally answers requests within 45 days.',
        ],
        know: [
          'Its privacy policy is general and does not mention job applicants or talent, so it does not clarify how it handles the data of people who apply.',
          'Among the data categories it lists are identifiers, geolocation, age and gender and, depending on the case, identification documents and banking details.',
          'It may share data with affiliates, service providers, advertising partners and authorities, and process it in other countries.',
          'Read its privacy policy before sending your application: it can change.',
        ],
      },
    },
  },
  bemyeye: {
    checkedAt: '2026-11-22',
    sources: [
      { label: 'Términos de usuario y aviso de privacidad (BeMyEye)', url: 'https://bemyeye.com/eye-terms' },
    ],
    es: {
      description:
        'BeMyEye es una aplicación que permite realizar misiones remuneradas en puntos de venta, enviando las fotos y los datos que piden marcas y empresas, a cambio de una retribución por misión.',
      needs: [
        'Un móvil con la aplicación: tiene ficha en la App Store.',
        'Registrarte con un nombre de usuario, una contraseña y un correo válido.',
        'Ser mayor de edad según la ley que te sea aplicable. Sus términos excluyen a quien actúe como consumidor.',
        'Una cuenta de PayPal o datos bancarios para cobrar.',
      ],
      consider: [
        'Las misiones no se asignan: la reserva la primera persona disponible cerca del encargo, y desaparece para las demás.',
        'El contenido debe enviarse dentro del plazo y según las especificaciones. Si está mal ejecutado, pueden rechazarlo hasta 30 días después de subirlo y no se cobra.',
        'El importe mínimo de cobro varía según el país, y hay que esperar al menos 15 días desde el último pago recibido.',
        'Las comisiones que cobren PayPal o el banco por la transferencia las asume quien cobra.',
        'Los términos consultados llevan fecha de 2018: confirma las condiciones vigentes dentro de la app.',
      ],
      faq: [
        {
          q: '¿Qué es BeMyEye y cómo funciona?',
          a: 'Es una aplicación en la que personas llamadas "Eyes" realizan misiones en puntos de venta para marcas y empresas, y envían el contenido que se pide: fotos, vídeos y datos. Cada misión tiene sus especificaciones y una retribución, y el dinero se acumula para cobrarlo después.',
        },
        {
          q: '¿Cómo se reserva y se hace una misión?',
          a: 'Según sus términos, las misiones no se asignan: la reserva la primera persona disponible cerca del encargo, y desaparece para las demás. Se acepta con un botón y el contenido debe enviarse dentro del plazo. La app recoge la ubicación al abrirla, al reservar y al hacer el check-in en el lugar de la misión.',
        },
        {
          q: '¿Qué pasa si rechazan mi misión?',
          a: 'BeMyEye o el cliente final pueden revisar la ejecución a su criterio y rechazar el contenido que no cumpla las especificaciones, hasta 30 días después de subirlo. El contenido rechazado no genera retribución. Las misiones aceptadas y rechazadas aparecen en tus estadísticas.',
        },
        {
          q: '¿Cuándo y cómo se cobra?',
          a: 'Hay que haber introducido los datos de pago, que el saldo alcance el mínimo (que varía según el país) y que hayan pasado al menos 15 días desde el último pago. El cobro se hace por PayPal o transferencia bancaria, y según sus términos BeMyEye transfiere el dinero en un máximo de diez días hábiles desde tu solicitud.',
        },
        {
          q: '¿Hay comisiones por cobrar?',
          a: 'Sus términos indican que las comisiones que cobren PayPal o el banco por la transferencia corren a cargo de quien cobra.',
        },
        {
          q: '¿Se pierde el saldo si no llego al mínimo?',
          a: 'Según sus términos, si el saldo se queda por debajo del mínimo durante 12 meses desde la última operación con retribución, se pierde. Comprueba las condiciones vigentes en la app.',
        },
        {
          q: '¿Es un empleo?',
          a: 'No. Sus términos describen las misiones como un servicio ocasional realizado personalmente y de forma voluntaria, y dicen que no crea una relación laboral, de autónomo ni de agencia. Si procede, se aplican retenciones fiscales. Qué obligaciones fiscales tienes tú no lo detallan.',
        },
        {
          q: '¿Cómo ejerzo mis derechos sobre mis datos?',
          a: 'Su aviso reconoce derechos de acceso, rectificación, supresión, limitación, portabilidad y oposición, y la posibilidad de reclamar ante la autoridad de protección de datos. Indica un delegado de protección de datos, al que se escribe a DPO@bemyeye.com.',
        },
      ],
      security: {
        says: [
          'BeMyEye Holdings Ltd figura como responsable del tratamiento de los datos y las empresas de su grupo como encargadas.',
          'Dice recoger la ubicación solo al abrir la app, al reservar una misión y al hacer el check-in en el lugar, y no mientras la app está inactiva.',
          'Afirma que los datos se almacenan en servidores de un proveedor de nube y que, pasado el plazo de conservación, se anonimizan para análisis.',
          'Reconoce derechos de acceso, rectificación, supresión, limitación, portabilidad y oposición.',
        ],
        know: [
          'Facilitar tus datos es opcional, pero sin ellos no se pueden hacer misiones.',
          'El contenido que subes puede ser revisado por BeMyEye o por el cliente final de la misión.',
          'El aviso de privacidad forma parte del mismo documento de términos y lleva fecha de 2018: puede haber cambiado.',
          'Lee los términos y el aviso de privacidad vigentes antes de registrarte.',
        ],
      },
    },
    en: {
      description:
        'BeMyEye is an app that lets you carry out paid missions at points of sale, sending the photos and data that brands and companies ask for, in exchange for a fee per mission.',
      needs: [
        'A phone with the app: it is listed on the App Store.',
        'Signing up with a username, a password and a valid email.',
        'Being of legal age under the law that applies to you. Its terms exclude anyone acting as a consumer.',
        'A PayPal account or bank details to get paid.',
      ],
      consider: [
        'Missions are not assigned: the first available person near the request reserves it, and it disappears for everyone else.',
        'Content must be sent within the deadline and to specification. If it is badly executed, it can be rejected up to 30 days after upload and is not paid.',
        'The minimum payout amount varies by country, and you must wait at least 15 days since the last payment received.',
        'Any fees charged by PayPal or the bank for the transfer are borne by the person getting paid.',
        'The terms consulted are dated 2018: confirm the current conditions inside the app.',
      ],
      faq: [
        {
          q: 'What is BeMyEye and how does it work?',
          a: 'It is an app where people called "Eyes" carry out missions at points of sale for brands and companies, and send the requested content: photos, videos and data. Each mission has its specifications and a fee, and the money builds up to be cashed out later.',
        },
        {
          q: 'How do you reserve and do a mission?',
          a: 'According to its terms, missions are not assigned: the first available person near the request reserves it, and it disappears for everyone else. You accept with a button and the content must be sent within the deadline. The app collects location when you open it, when you book and at check-in at the mission address.',
        },
        {
          q: 'What if my mission is rejected?',
          a: 'BeMyEye or the end client may review the execution at their discretion and reject content that does not meet the specifications, up to 30 days after upload. Rejected content earns nothing. Accepted and rejected missions appear in your stats.',
        },
        {
          q: 'When and how do you get paid?',
          a: 'You must have entered your payment details, your balance must reach the minimum (which varies by country) and at least 15 days must have passed since the last payment. Payment is by PayPal or bank transfer, and according to its terms BeMyEye transfers the money within ten working days of your request.',
        },
        {
          q: 'Are there fees for cashing out?',
          a: 'Its terms say that any fees charged by PayPal or the bank for the transfer are borne by the person getting paid.',
        },
        {
          q: 'Do I lose my balance if I do not reach the minimum?',
          a: 'According to its terms, if the balance stays below the minimum for 12 months after the last fee-earning transaction, it is forfeited. Check the current conditions in the app.',
        },
        {
          q: 'Is it a job?',
          a: 'No. Its terms describe missions as an occasional service carried out personally and voluntarily, and say it does not create an employment, self-employment or agency relationship. Withholding taxes apply where applicable. They do not detail what tax obligations you have.',
        },
        {
          q: 'How do I exercise my data rights?',
          a: 'Its notice recognizes rights of access, rectification, erasure, restriction, portability and objection, and the option to complain to the data protection authority. It names a data protection officer, reachable at DPO@bemyeye.com.',
        },
      ],
      security: {
        says: [
          'BeMyEye Holdings Ltd is named as the data controller and its group companies as processors.',
          'It says it collects location only when you open the app, book a mission and check in at the place, and not while the app is inactive.',
          'It states that data is stored on a cloud provider\'s servers and that, after the retention period, it is anonymized for analysis.',
          'It recognizes rights of access, rectification, erasure, restriction, portability and objection.',
        ],
        know: [
          'Providing your data is optional, but without it you cannot do missions.',
          'The content you upload can be reviewed by BeMyEye or by the mission\'s end client.',
          'The privacy notice is part of the same terms document and is dated 2018: it may have changed.',
          'Read the current terms and privacy notice before signing up.',
        ],
      },
    },
  },
  roamler: {
    checkedAt: '2026-11-22',
    operatingSystem: 'iOS, Android',
    sources: [
      { label: 'Cómo funciona la app (Roamler)', url: 'https://www.roamler.com/roamlers/how-it-works/' },
      { label: 'Pagos (Roamler)', url: 'https://www.roamler.com/getting-your-money-straight-away/' },
      { label: 'Política de privacidad (Roamler)', url: 'https://www.roamler.com/clients/footer/privacy-statement/' },
      { label: 'Centro de ayuda (Roamler)', url: 'https://roamler.notion.site/Help-center-Roamler-ec54130aa5054f56ab39a4b918d90724' },
    ],
    es: {
      description:
        'Roamler es una aplicación que permite completar tareas remuneradas en tiendas y otros lugares, como revisar productos, precios y exposiciones, y retirar el dinero cuando se desee.',
      needs: [
        'Un smartphone con la aplicación, disponible en App Store y Google Play, y registrarte en ella.',
        'Para algunas tareas, como merchandising y ventas, estatus de autónomo en algunos países: se registra añadiendo tus datos en la app.',
        'Una cuenta bancaria o de PayPal para retirar el dinero.',
        'Facilitar datos personales como nombre, correo, teléfono y, según el caso, datos fiscales o financieros.',
      ],
      consider: [
        'Algunas tareas desaparecen de la lista cuando ya hay suficientes ubicaciones reservadas, y reaparecen si se cancelan o se rechaza un envío.',
        'Una revisión con ayuda de IA puede aprobar o rechazar un envío de forma automática, y eso afecta al pago. Puedes pedir intervención humana.',
        'Retirar el dinero tiene una comisión (3 % en PayPal), que se muestra antes de confirmar.',
        'Las páginas consultadas no publican cuánto paga cada tarea: el importe se ve dentro de la app.',
        'La edad mínima y otros requisitos no figuran en las páginas consultadas.',
      ],
      faq: [
        {
          q: '¿Qué es Roamler y cómo funciona?',
          a: 'Según su página, descargas la app y te registras, eliges, completas y envías una tarea, y retiras el dinero cuando quieras.',
        },
        {
          q: '¿Qué tipo de tareas hay?',
          a: 'Comprobaciones en tienda (fotos y datos de productos, precios y exposiciones), valoraciones y reseñas (probar un producto y opinar), merchandising (montar expositores o reponer estantes) y ventas (vender productos y material promocional por cuenta de clientes). Merchandising y ventas piden estatus de autónomo en algunos países.',
        },
        {
          q: '¿Cómo se revisa lo que envío?',
          a: 'Un equipo de revisión comprueba tus respuestas y fotos, y dicen que buscan procesar las tareas en un día laborable. Recibes un mensaje en la app cuando se aprueban, y la recompensa, en dinero y puntos de experiencia, se abona a tu saldo. Su política añade que una revisión con ayuda de IA puede aprobar o rechazar un envío de forma automática.',
        },
        {
          q: '¿Cómo se cobra?',
          a: 'Desde tu perfil en la app eliges "retirar" y optas por cuenta bancaria o PayPal. En PayPal se aplica una comisión del 3 %. En banco hay una tarifa fija en importes pequeños y es gratis por encima de cierto importe. Hasta cierta cantidad el dinero llega casi al instante, y las cantidades mayores las comprueba el equipo y suelen transferirse en un día. La pantalla de retirada muestra la tarifa antes de confirmar.',
        },
        {
          q: '¿Hay un mínimo para retirar?',
          a: 'Las páginas consultadas no indican un mínimo. La pantalla de retirada de la app muestra el importe y la tarifa antes de que confirmes.',
        },
        {
          q: '¿Necesito ser autónomo?',
          a: 'Depende de la tarea y del país. Su página dice que merchandising y ventas requieren estatus de autónomo en algunos países. Se registra añadiendo tus datos en la app.',
        },
        {
          q: '¿Qué datos de ubicación y qué fotos usa?',
          a: 'Su política dice que trata datos de ubicación para mostrarte encargos en tu zona, y que las fotos y respuestas de las tareas pasan por un control de calidad con ayuda de IA. Los detalles de conservación de las fotos no se especifican.',
        },
        {
          q: '¿Cómo borro mi cuenta?',
          a: 'En la app: pestaña Perfil, icono de ajustes arriba a la derecha, Seguridad y "Eliminar mi cuenta". La cuenta se desactiva al instante y los datos se borran en un mes, salvo los financieros, que se conservan según las leyes fiscales y financieras.',
        },
      ],
      security: {
        says: [
          'Roamler BV figura como contacto de privacidad y dice tener un certificado ISO 27001 y un sistema de medición de seguridad.',
          'Indica que las conexiones van cifradas con SSL, que el acceso exige correo y contraseña o un token de inicio de sesión, y que sus empleados solo acceden a los datos que necesitan.',
          'Dice anonimizar los datos al desactivar la cuenta o tras 13 meses de inactividad.',
          'Reconoce derechos de consulta, corrección, portabilidad, limitación y supresión, con respuesta en un mes (ampliable).',
        ],
        know: [
          'Comparte datos con los clientes para los que haces encargos, con las autoridades fiscales y aduaneras, con servicios de correo y con proveedores de servicios.',
          'Los datos pueden tratarse en otros países, con garantías como cláusulas contractuales tipo.',
          'Los datos financieros se conservan durante el tiempo que exija la ley, aunque borres la cuenta.',
          'Su política no indica de forma expresa si vende datos personales.',
          'Lee los términos y la política de privacidad antes de registrarte: pueden cambiar.',
        ],
      },
    },
    en: {
      description:
        'Roamler is an app that lets you complete paid tasks in stores and other places, such as checking products, prices and displays, and withdraw the money when you want.',
      needs: [
        'A smartphone with the app, available on the App Store and Google Play, and signing up in it.',
        'For some tasks, such as merchandising and sales, self-employed status in some countries: you register it by adding your details in the app.',
        'A bank account or a PayPal account to withdraw the money.',
        'Providing personal data such as name, email, phone and, depending on the case, tax or financial details.',
      ],
      consider: [
        'Some tasks disappear from the list once enough locations have been reserved, and reappear if they are cancelled or a submission is rejected.',
        'An AI-assisted review can approve or reject a submission automatically, and that affects payment. You can request human intervention.',
        'Withdrawing money has a fee (3% on PayPal), shown before you confirm.',
        'The pages consulted do not publish how much each task pays: the amount is shown inside the app.',
        'The minimum age and other requirements are not stated on the pages consulted.',
      ],
      faq: [
        {
          q: 'What is Roamler and how does it work?',
          a: 'According to its page, you download the app and register, select, complete and send a task, and cash out whenever you like.',
        },
        {
          q: 'What kinds of tasks are there?',
          a: 'Store checks (photos and data about products, prices and displays), ratings and reviews (testing a product and reviewing it), merchandising (setting up displays or replenishing shelves) and sales (selling products and promotional materials on behalf of clients). Merchandising and sales require self-employed status in some countries.',
        },
        {
          q: 'How is what I send reviewed?',
          a: 'A review team checks your answers and photos, and they say they aim to process tasks within one working day. You get an in-app message when they are approved, and the reward, in money and experience points, is credited to your balance. Its policy adds that an AI-assisted review can approve or reject a submission automatically.',
        },
        {
          q: 'How do you get paid?',
          a: 'From your profile in the app you choose "payout" and pick a bank account or PayPal. PayPal carries a 3% fee. For bank payments there is a flat fee on small amounts and it is free above a certain amount. Up to a certain amount the money arrives almost instantly, and larger amounts are checked by the team and usually transferred within a day. The payout screen shows the fee before you confirm.',
        },
        {
          q: 'Is there a minimum to withdraw?',
          a: 'The pages consulted do not state a minimum. The app\'s payout screen shows the amount and the fee before you confirm.',
        },
        {
          q: 'Do I need to be self-employed?',
          a: 'It depends on the task and the country. Its page says merchandising and sales require self-employed status in some countries. You register it by adding your details in the app.',
        },
        {
          q: 'What location data and photos does it use?',
          a: 'Its policy says it processes location data to show you assignments in your area, and that task photos and answers go through AI-assisted quality control. Retention details for the photos are not specified.',
        },
        {
          q: 'How do I delete my account?',
          a: 'In the app: Profile tab, settings icon at the top right, Security and "Delete my account". The account is deactivated immediately and data is deleted within a month, except financial data, which is kept under tax and financial laws.',
        },
      ],
      security: {
        says: [
          'Roamler BV is named as the privacy contact and says it holds an ISO 27001 certificate and a security measurement system.',
          'It states that connections are encrypted with SSL, that access requires an email and password or a login token, and that employees only access the data they need.',
          'It says it anonymizes data when you deactivate your account or after 13 months of inactivity.',
          'It recognizes rights to inspect, correct, port, restrict and delete data, with a reply within a month (extendable).',
        ],
        know: [
          'It shares data with the clients you do assignments for, with tax and customs authorities, with mailing services and with service providers.',
          'Data may be processed in other countries, with safeguards such as standard contractual clauses.',
          'Financial data is kept for as long as the law requires, even if you delete your account.',
          'Its policy does not expressly say whether it sells personal data.',
          'Read the terms and privacy policy before signing up: they can change.',
        ],
      },
    },
  },
  bytelixir: {
    checkedAt: '2026-11-22',
    operatingSystem: 'Windows, Android',
    sources: [
      { label: 'Preguntas frecuentes (Bytelixir)', url: 'https://bytelixir.com/en/faq' },
      { label: 'Términos de uso (Bytelixir)', url: 'https://bytelixir.com/en/terms-of-use' },
      { label: 'Política de privacidad (Bytelixir)', url: 'https://bytelixir.com/en/privacy-policy' },
      { label: 'Acuerdo de licencia (Bytelixir)', url: 'https://bytelixir.com/en/license-agreement' },
    ],
    es: {
      description:
        'Bytelixir es una aplicación que permite compartir el ancho de banda de internet que no se utiliza a cambio de pagos que se retiran desde el panel de la app.',
      needs: [
        'Un ordenador con Windows o un móvil con Android: su FAQ indica que no funciona en iOS.',
        'Una conexión de internet que tengas autorización para compartir: sus términos exigen estar autorizado por tu proveedor de internet.',
        'Una forma de cobro: su FAQ habla de criptomonedas, y otras páginas suyas mencionan también PayPal, transferencia o Wise.',
        'Instalarla en dispositivos personales: su acuerdo de licencia no permite servidores de alojamiento ni otros dispositivos de uso no personal.',
      ],
      consider: [
        'Las páginas de Bytelixir no coinciden entre sí en el mínimo de cobro (5 $ en la FAQ y en la mayoría, 2 $ en alguna) ni en los métodos de pago.',
        'Sin verificación de identidad (KYC), un pago puntual está limitado a 50 $.',
        'Según su FAQ, no hay límite de dispositivos ni de ancho de banda que se pueda vender.',
        'Sus términos le permiten bloquear y desactivar las cuentas que incumplan sus condiciones.',
        'Los plazos de pago se describen como instantáneos en unas páginas y de unos minutos a tres días en otras.',
      ],
      faq: [
        {
          q: '¿Qué es Bytelixir y cómo funciona?',
          a: 'Es una aplicación que permite compartir el ancho de banda de internet que no se utiliza a cambio de pagos. El cobro se solicita desde el panel o desde el botón de la app.',
        },
        {
          q: '¿En qué dispositivos funciona?',
          a: 'Su FAQ indica que funciona en Windows y Android, que no funciona en iOS y que se añadirán otros sistemas más adelante. Alguna página comparativa suya menciona también Mac y Linux, así que comprueba siempre la lista actual en su web.',
        },
        {
          q: '¿Cuál es el mínimo para retirar?',
          a: 'La FAQ y la mayoría de sus páginas dicen 5 $, mientras que una entrada antigua de su blog y alguna página comparativa mencionan 2 $. Además, el pago debe cumplir el mínimo del sistema de pago que elijas.',
        },
        {
          q: '¿Cómo se cobra?',
          a: 'Su FAQ describe pagos en criptomonedas a la cuenta que elijas, con las opciones visibles en el panel. Otras páginas suyas mencionan además PayPal, transferencia bancaria y Wise. En las transferencias en cripto hay que indicar el tipo de red correcto.',
        },
        {
          q: '¿Cuánto tarda el pago?',
          a: 'Unas páginas lo describen como instantáneo y otras como de unos minutos a tres días. Compruébalo en el panel antes de solicitar el cobro.',
        },
        {
          q: '¿Qué es la verificación KYC y el límite de 50 $?',
          a: 'Según una de sus páginas, sin verificar tu identidad (KYC) un pago puntual está limitado a 50 $. Su documentación habla de políticas de KYC y AML.',
        },
        {
          q: '¿Hay límite de dispositivos?',
          a: 'Su FAQ dice que no hay un máximo de dispositivos ni de ancho de banda que se pueda vender. Su acuerdo de licencia, eso sí, limita la instalación a dispositivos personales.',
        },
        {
          q: '¿Qué datos recoge y durante cuánto tiempo?',
          a: 'Su política de privacidad enumera las direcciones IP entre los datos que recoge de forma automática, y las conserva mientras exista tu cuenta y durante dos años después de cerrarla. Una de sus páginas añade que registran el tráfico conforme a sus políticas de KYC y AML.',
        },
      ],
      security: {
        says: [
          'Sus términos exigen que quien comparte conexión esté autorizado por su proveedor de internet y que el uso sea lícito.',
          'Su acuerdo de licencia limita la aplicación a dispositivos personales y excluye los servidores de alojamiento.',
          'Se reserva el derecho de bloquear y desactivar las cuentas que incumplan sus condiciones.',
        ],
        know: [
          'El servicio consiste en compartir tu conexión (una de sus páginas lo describe en términos de proxies), de modo que tu dirección IP es la que ven los sitios a los que se accede a través de ella.',
          'Su política de privacidad conserva las direcciones IP mientras exista la cuenta y dos años después de cerrarla.',
          'Una de sus páginas indica que registran el tráfico conforme a políticas de KYC y AML.',
          'Las páginas consultadas no indican una edad mínima.',
          'Lee los términos de uso, la política de privacidad y el acuerdo de licencia antes de registrarte: pueden cambiar.',
        ],
      },
    },
    en: {
      description:
        'Bytelixir is an app that lets you share your unused internet bandwidth in exchange for payments that you withdraw from the app dashboard.',
      needs: [
        'A computer running Windows or a phone running Android: its FAQ says it does not work on iOS.',
        'An internet connection you are authorized to share: its terms require authorization from your internet provider.',
        'A way to get paid: its FAQ mentions cryptocurrency, and other pages of its site also mention PayPal, bank transfer or Wise.',
        'Installing it on personal devices: its license agreement does not allow hosting servers or other non-personal devices.',
      ],
      consider: [
        'Bytelixir\'s own pages do not agree on the payout minimum ($5 in the FAQ and in most pages, $2 in some) or on the payment methods.',
        'Without identity verification (KYC), a one-time payout is capped at $50.',
        'According to its FAQ, there is no limit on the number of devices or on the bandwidth you can sell.',
        'Its terms let it block and deactivate accounts that break its conditions.',
        'Payment times are described as instant on some pages and as a few minutes to three days on others.',
      ],
      faq: [
        {
          q: 'What is Bytelixir and how does it work?',
          a: 'It is an app that lets you share your unused internet bandwidth in exchange for payments. You request the payout from the dashboard or from the app button.',
        },
        {
          q: 'Which devices does it work on?',
          a: 'Its FAQ says it works on Windows and Android, that it does not work on iOS and that other systems will be added later. A comparison page on its site also mentions Mac and Linux, so always check the current list on its website.',
        },
        {
          q: 'What is the minimum to withdraw?',
          a: 'The FAQ and most of its pages say $5, while an older blog post and a comparison page mention $2. In addition, the payout must meet the minimum of the payment system you choose.',
        },
        {
          q: 'How do you get paid?',
          a: 'Its FAQ describes cryptocurrency payouts to the account of your choice, with the options shown on the dashboard. Other pages on its site also mention PayPal, bank transfer and Wise. For crypto transfers you must set the correct network type.',
        },
        {
          q: 'How long does a payment take?',
          a: 'Some pages describe it as instant and others as a few minutes to three days. Check it on the dashboard before requesting the payout.',
        },
        {
          q: 'What is KYC verification and the $50 limit?',
          a: 'According to one of its pages, without verifying your identity (KYC) a one-time payout is capped at $50. Its documentation mentions KYC and AML policies.',
        },
        {
          q: 'Is there a device limit?',
          a: 'Its FAQ says there is no maximum on devices or on the bandwidth you can sell. Its license agreement, however, limits installation to personal devices.',
        },
        {
          q: 'What data does it collect and for how long?',
          a: 'Its privacy policy lists IP addresses among the data it collects automatically, and keeps them while your account exists and for two years after you close it. One of its pages adds that it logs traffic in line with its KYC and AML policies.',
        },
      ],
      security: {
        says: [
          'Its terms require that people sharing a connection be authorized by their internet provider and that use be lawful.',
          'Its license agreement limits the app to personal devices and excludes hosting servers.',
          'It reserves the right to block and deactivate accounts that break its conditions.',
        ],
        know: [
          'The service consists of sharing your connection (one of its pages describes it in terms of proxies), so your IP address is the one seen by the sites accessed through it.',
          'Its privacy policy keeps IP addresses while the account exists and for two years after you close it.',
          'One of its pages says it logs traffic in line with KYC and AML policies.',
          'The pages consulted do not state a minimum age.',
          'Read the terms of use, privacy policy and license agreement before signing up: they can change.',
        ],
      },
    },
  },
  topcashback: {
    checkedAt: '2026-11-22',
    operatingSystem: 'iOS, Android',
    sources: [
      { label: 'Portada y funcionamiento (TopCashback)', url: 'https://www.topcashback.es' },
      { label: 'Términos y condiciones (TopCashback)', url: 'https://www.topcashback.es/terminos/' },
      { label: 'Política de privacidad (TopCashback)', url: 'https://www.topcashback.es/privacidad/' },
      { label: 'Centro de ayuda (TopCashback)', url: 'https://www.topcashback.es/ayuda/' },
    ],
    es: {
      description:
        'TopCashback es un portal de cashback: al comprar en tiendas asociadas a través de su web o su app, la tienda paga una comisión y TopCashback comparte parte de ella con el miembro.',
      needs: [
        'Registrarte gratis y ser mayor de 18 años: sus términos lo exigen.',
        'Iniciar sesión y entrar a la tienda desde su botón "Continuar", completando la compra en la misma sesión.',
        'Una cuenta bancaria o de PayPal para retirar el cashback.',
        'Una sola cuenta por persona: el titular del correo registrado se considera el titular de la cuenta.',
      ],
      consider: [
        'El cashback pasa de "pendiente" a "confirmada" y a "a pagar" solo cuando la tienda confirma la compra y TopCashback recibe la comisión, así que hay que esperar al plazo de devoluciones.',
        'Si el pedido se devuelve, se modifica o se cancela, no hay cashback.',
        'Los códigos de descuento que no hayas obtenido en su web suelen anular el cashback.',
        'El cashback depende de que la tienda lo confirme y no está garantizado: las fechas estimadas de pago son orientativas.',
        'Hay que iniciar sesión al menos cada 2 años para que la cuenta no se considere inactiva.',
      ],
      faq: [
        {
          q: '¿Qué es TopCashback y cómo funciona?',
          a: 'Compras en una tienda asociada entrando a través de TopCashback. La tienda paga una comisión por esa venta y TopCashback comparte parte de ella contigo como cashback. Según su web, el registro es gratis y la plataforma se financia con anuncios patrocinados, promociones y, a veces, bonos de las tiendas.',
        },
        {
          q: '¿Cuándo puedo retirar el cashback?',
          a: 'Según su web, el cashback aparece en tu página de ganancias en un plazo de 7 días desde la compra, pero no se puede retirar enseguida: TopCashback espera a que termine el plazo de devoluciones de la tienda y a recibir la comisión. Entonces pasa de "pendiente" a "confirmada" y a "a pagar".',
        },
        {
          q: '¿Qué hay que hacer para que se registre una compra?',
          a: 'Según sus términos, las compras se rastrean con cookies y tecnologías similares. Hay que iniciar sesión, entrar a la tienda desde su botón "Continuar" (otros enlaces o anuncios patrocinados no rastrean) y completar la compra en la misma sesión. Además, la tienda debe confirmar que la compra es válida.',
        },
        {
          q: '¿Cómo se cobra y hay un importe mínimo?',
          a: 'Se retira por transferencia bancaria o PayPal. Sus términos fijan un mínimo simbólico (0,01 en la moneda de tu cuenta) y dicen que algunos métodos pueden tener un umbral superior, que se indica en cada página de retirada. Retirar es gratis, hay una espera de 72 horas si cambias los datos de pago y las solicitudes deben separarse al menos 24 horas.',
        },
        {
          q: '¿Qué pasa si no se registra mi compra?',
          a: 'Puedes presentar una reclamación. Según sus términos, harán esfuerzos razonables para investigarlo con la tienda o la red de seguimiento, aunque pueden dejarlo en cualquier momento. No indican un plazo límite para presentarla.',
        },
        {
          q: '¿Puedo tener varias cuentas?',
          a: 'No: sus términos permiten una sola cuenta por persona y no permiten usarla para hacer compras de varias personas. El titular legal del correo registrado se considera el titular de la cuenta.',
        },
        {
          q: '¿Caduca el cashback o la cuenta?',
          a: 'Sus términos no indican que los saldos caduquen, pero las cuentas que se consideran inactivas pueden desactivarse automáticamente: hay que iniciar sesión al menos cada 2 años.',
        },
        {
          q: '¿Cómo cierro mi cuenta?',
          a: 'Desde los ajustes de la cuenta o escribiendo a contacto@topcashback.es. Antes de cerrarla puedes pedir que te paguen el cashback "a pagar". El cashback pendiente o sin confirmar no se paga tras el cierre.',
        },
      ],
      security: {
        says: [
          'TopCashback Limited figura como responsable del tratamiento de los datos.',
          'Dice aplicar medidas para evitar accesos no autorizados, pérdidas, alteraciones o divulgación, limitar el acceso del personal y notificar las brechas cuando la ley lo exige.',
          'Afirma que nunca compartirá tus datos personales con fines comerciales de terceros, aunque reconoce que puede compartirlos con redes de afiliados, comerciantes y socios publicitarios.',
          'Reconoce derechos de acceso, corrección, supresión, oposición, limitación, portabilidad y retirada del consentimiento. Las consultas de privacidad van a privacidad@topcashback.es.',
        ],
        know: [
          'Recoge datos de identidad, contacto, financieros (banco y tarjeta), de compras, técnicos (IP, dispositivo, ubicación) y de uso, y puede obtener datos de redes de afiliados, comerciantes, analíticas y servicios de perfilado.',
          'Puede compartir datos con grandes empresas de redes sociales y socios publicitarios para campañas de marketing, y con proveedores de correo según tus preferencias.',
          'Entre los usos de los datos figura mejorar el sitio, incluido el desarrollo de modelos de inteligencia artificial.',
          'Algunos de sus proveedores externos están en otros países, con garantías como cláusulas contractuales tipo.',
          'Puede suspender los pagos sin aviso si sospecha fraude, y el cashback se pierde si cierras la cuenta o te la desactivan.',
          'Lee los términos y la política de privacidad antes de registrarte: pueden cambiar.',
        ],
      },
    },
    en: {
      description:
        'TopCashback is a cashback portal: when you shop at partner stores through its website or app, the store pays a commission and TopCashback shares part of it with the member.',
      needs: [
        'Signing up for free and being over 18: its terms require it.',
        'Logging in and going to the store from its "Continue" button, completing the purchase in the same session.',
        'A bank account or a PayPal account to withdraw the cashback.',
        'One account per person: the owner of the registered email is treated as the account holder.',
      ],
      consider: [
        'Cashback moves from "pending" to "confirmed" and to "payable" only when the store confirms the purchase and TopCashback receives the commission, so you have to wait for the return period.',
        'If the order is returned, modified or cancelled, there is no cashback.',
        'Discount codes you did not get from its website generally cancel the cashback.',
        'Cashback depends on the store confirming it and is not guaranteed: estimated payment dates are only indicative.',
        'You must log in at least every 2 years so the account is not considered inactive.',
      ],
      faq: [
        {
          q: 'What is TopCashback and how does it work?',
          a: 'You shop at a partner store by going through TopCashback. The store pays a commission for that sale and TopCashback shares part of it with you as cashback. According to its website, signing up is free and the platform earns money from sponsored ads, promotions and, sometimes, store bonuses.',
        },
        {
          q: 'When can I withdraw the cashback?',
          a: 'According to its website, cashback shows on your earnings page within 7 days of the purchase, but it cannot be withdrawn right away: TopCashback waits for the store\'s return period to end and for the commission to arrive. Then it moves from "pending" to "confirmed" and to "payable".',
        },
        {
          q: 'What do I need to do for a purchase to be tracked?',
          a: 'According to its terms, purchases are tracked with cookies and similar technologies. You must be logged in, go to the store from its "Continue" button (other links or sponsored ads do not track) and complete the purchase in the same session. The store must also confirm the purchase is valid.',
        },
        {
          q: 'How do you get paid and is there a minimum?',
          a: 'You withdraw by bank transfer or PayPal. Its terms set a symbolic minimum (0.01 in the account currency) and say some methods may have a higher threshold, shown on each withdrawal page. Withdrawing is free, there is a 72-hour wait if you change your payment details and requests must be at least 24 hours apart.',
        },
        {
          q: 'What if my purchase is not tracked?',
          a: 'You can file a claim. According to its terms, they will make reasonable efforts to investigate with the store or tracking network, although they may stop at any time. They do not state a deadline for filing.',
        },
        {
          q: 'Can I have several accounts?',
          a: 'No: its terms allow one account per person and do not allow using it to make purchases for several people. The legal owner of the registered email is treated as the account holder.',
        },
        {
          q: 'Does cashback or the account expire?',
          a: 'Its terms do not say balances expire, but accounts considered inactive may be disabled automatically: you must log in at least every 2 years.',
        },
        {
          q: 'How do I close my account?',
          a: 'From the account settings or by writing to contacto@topcashback.es. Before closing, you can ask to be paid the "payable" cashback. Pending or unconfirmed cashback is not paid after closure.',
        },
      ],
      security: {
        says: [
          'TopCashback Limited is named as the data controller.',
          'It says it applies measures to prevent unauthorized access, loss, alteration or disclosure, limit staff access and notify breaches where the law requires.',
          'It states that it will never share your personal data for third parties\' commercial purposes, although it acknowledges it may share it with affiliate networks, merchants and advertising partners.',
          'It recognizes rights of access, correction, deletion, objection, restriction, portability and withdrawal of consent. Privacy queries go to privacidad@topcashback.es.',
        ],
        know: [
          'It collects identity, contact, financial (bank and card), purchase, technical (IP, device, location) and usage data, and may obtain data from affiliate networks, merchants, analytics providers and profiling services.',
          'It may share data with large social media companies and advertising partners for marketing campaigns, and with email providers depending on your preferences.',
          'Among the uses of data it lists improving the site, including developing artificial intelligence models.',
          'Some of its external providers are in other countries, with safeguards such as standard contractual clauses.',
          'It can suspend payouts without notice if it suspects fraud, and cashback is lost if you close the account or it is deactivated.',
          'Read the terms and privacy policy before signing up: they can change.',
        ],
      },
    },
  },
  igraal: {
    checkedAt: '2026-11-22',
    sources: [
      { label: 'Condiciones generales (iGraal)', url: 'https://es.igraal.com/condiciones' },
      { label: 'Política de privacidad (iGraal)', url: 'https://es.igraal.com/confidencialidad' },
      { label: 'Extensión de navegador (iGraal)', url: 'https://es.igraal.com/extension' },
    ],
    es: {
      description:
        'iGraal es un portal de cashback: recibe una comisión de las tiendas asociadas por cada venta que genera y comparte parte de ella con el comprador.',
      needs: [
        'Registrarte con un correo electrónico y una contraseña.',
        'Entrar a la tienda desde iGraal para que la compra cuente. Tiene también una extensión de navegador que avisa cuando hay cashback disponible.',
        'Verificar tu identidad con autenticación de dos factores por SMS para poder cobrar.',
        'Una cuenta bancaria o de PayPal: el primer pago se hace por transferencia bancaria y los siguientes, por transferencia o PayPal.',
      ],
      consider: [
        'El cashback aparece primero como pendiente (según su ayuda, en un plazo de 48 a 72 horas) y solo se puede retirar cuando pasa a validado.',
        'El cashback tiene un plazo de validez: según sus condiciones, dos años desde el final del año natural en que se abonó como pendiente.',
        'El primer pago exige un importe mínimo de 10 € según sus condiciones, aunque su portada indica 10 € o 20 € según el bono de bienvenida. Sus importes están en euros, así que su equivalente en dólares depende del cambio.',
        'En varias tiendas, pagar con tarjeta regalo o con saldo de la tienda no genera cashback, y en algunas tampoco el pago contra reembolso ni las compras desde la app de la tienda.',
        'Los porcentajes de cashback varían según el día y la marca.',
      ],
      faq: [
        {
          q: '¿Qué es iGraal y cómo funciona?',
          a: 'Recibe una comisión de las marcas asociadas por cada venta que genera y comparte parte de ese ingreso con quien compra. El cashback puede mostrarse en importe o en porcentaje, que varía según el día y la marca.',
        },
        {
          q: '¿Qué significa "pendiente" y "validado"?',
          a: 'El cashback aparece primero como pendiente. Solo se puede retirar cuando pasa a validado, es decir, cuando alcanzas la cantidad requerida de cashback validado.',
        },
        {
          q: '¿Cuál es el mínimo para retirar y cómo se cobra?',
          a: 'Sus páginas dan dos cifras: la portada habla de 10 € o 20 € según el bono de bienvenida, y sus condiciones fijan que el primer pago sea por transferencia bancaria y de al menos 10 €. Los pagos posteriores pueden hacerse por transferencia o PayPal, y según el método puede fijarse un mínimo antes del abono. También hay opción de recibir el cashback en forma de vale. Comprueba la cifra que aplica a tu cuenta.',
        },
        {
          q: '¿Cuánto tarda el pago?',
          a: 'Según sus condiciones, los pagos por transferencia o PayPal se realizan en un plazo máximo de cinco días hábiles.',
        },
        {
          q: '¿Caduca el cashback?',
          a: 'Sí. Según sus condiciones, el cashback es válido durante dos años desde el final del año natural en que se abonó como pendiente, y después caduca.',
        },
        {
          q: '¿Qué formas de pago en la tienda generan cashback?',
          a: 'Depende de la tienda. En general, las tarjetas bancarias y PayPal son las opciones más seguras. En varias tiendas, pagar con tarjeta regalo o con saldo de la tienda no genera cashback, y en algunas tampoco el pago contra reembolso ni las compras hechas desde la app de la tienda. Revisa las condiciones de cada tienda antes de pagar.',
        },
        {
          q: '¿Hay que verificar la identidad para cobrar?',
          a: 'Sí. Según sus condiciones, para cobrar se exige verificar la identidad mediante autenticación de dos factores por SMS.',
        },
        {
          q: '¿Qué datos guarda y durante cuánto tiempo?',
          a: 'Al registrarte trata tu correo y tu contraseña, que dice almacenar solo de forma cifrada. Según el formulario de registro, borra los datos a los 3 años desde el último uso del cashback o la última conexión a la cuenta. Sobre su extensión, afirma que nunca recopila el historial de navegación.',
        },
      ],
      security: {
        says: [
          'iGraal SAS, del Grupo Atolls, publica la política de privacidad, y las empresas del grupo que cita figuran como corresponsables del tratamiento.',
          'Dice almacenar la contraseña únicamente de forma cifrada.',
          'Afirma que su extensión de navegador nunca recopila el historial de navegación.',
          'Reconoce derechos de acceso, rectificación, portabilidad, supresión, limitación y oposición, y la posibilidad de reclamar ante la autoridad de control.',
        ],
        know: [
          'Según el formulario de registro, borra los datos a los 3 años desde el último uso del cashback o la última conexión.',
          'Para cobrar exige verificación de identidad por SMS con autenticación de dos factores.',
          'Las páginas consultadas no indican la edad mínima ni el procedimiento para eliminar la cuenta: consúltalo en sus condiciones o escribiendo a su responsable de protección de datos.',
          'Lee las condiciones y la política de privacidad antes de registrarte: pueden cambiar.',
        ],
      },
    },
    en: {
      description:
        'iGraal is a cashback portal: it receives a commission from partner stores for every sale it generates and shares part of it with the shopper.',
      needs: [
        'Signing up with an email address and a password.',
        'Going to the store from iGraal for the purchase to count. It also has a browser extension that tells you when cashback is available.',
        'Verifying your identity with two-factor authentication by text message to be able to get paid.',
        'A bank account or a PayPal account: the first payment is made by bank transfer and later ones by bank transfer or PayPal.',
      ],
      consider: [
        'Cashback first shows as pending (according to its help, within 48 to 72 hours) and can only be withdrawn once it becomes validated.',
        'Cashback has a validity period: according to its terms, two years from the end of the calendar year in which it was credited as pending.',
        'The first payout requires a minimum amount of €10 according to its terms, although its homepage says €10 or €20 depending on the welcome bonus. Its amounts are in euros, so the dollar equivalent depends on the exchange rate.',
        'At several stores, paying with a gift card or store credit does not generate cashback, and at some neither does cash on delivery or purchases made from the store\'s app.',
        'Cashback percentages vary by day and brand.',
      ],
      faq: [
        {
          q: 'What is iGraal and how does it work?',
          a: 'It receives a commission from partner brands for every sale it generates and shares part of that income with the shopper. Cashback can be shown as an amount or a percentage, which varies by day and brand.',
        },
        {
          q: 'What do "pending" and "validated" mean?',
          a: 'Cashback first shows as pending. It can only be withdrawn once it becomes validated, that is, when you reach the required amount of validated cashback.',
        },
        {
          q: 'What is the minimum to withdraw and how do you get paid?',
          a: 'Its pages give two figures: the homepage mentions €10 or €20 depending on the welcome bonus, and its terms set the first payment to be a bank transfer of at least €10. Later payments can be made by bank transfer or PayPal, and depending on the method a minimum may be set before payout. There is also an option to receive the cashback as a voucher. Check the figure that applies to your account.',
        },
        {
          q: 'How long does a payment take?',
          a: 'According to its terms, payments by bank transfer or PayPal are made within a maximum of five business days.',
        },
        {
          q: 'Does cashback expire?',
          a: 'Yes. According to its terms, cashback is valid for two years from the end of the calendar year in which it was credited as pending, and then expires.',
        },
        {
          q: 'Which payment methods at the store generate cashback?',
          a: 'It depends on the store. In general, bank cards and PayPal are the safest options. At several stores, paying with a gift card or store credit does not generate cashback, and at some neither does cash on delivery or purchases made from the store\'s app. Check each store\'s conditions before paying.',
        },
        {
          q: 'Do I need to verify my identity to get paid?',
          a: 'Yes. According to its terms, getting paid requires verifying your identity through two-factor authentication by text message.',
        },
        {
          q: 'What data does it keep and for how long?',
          a: 'When you sign up it processes your email and password, which it says it stores only in encrypted form. According to the sign-up form, it deletes data 3 years after the last use of cashback or the last login. About its extension, it states that it never collects browsing history.',
        },
      ],
      security: {
        says: [
          'iGraal SAS, part of the Atolls Group, publishes the privacy policy, and the group companies it names are listed as joint controllers.',
          'It says it stores the password only in encrypted form.',
          'It states that its browser extension never collects browsing history.',
          'It recognizes rights of access, rectification, portability, deletion, restriction and objection, and the option to complain to the supervisory authority.',
        ],
        know: [
          'According to the sign-up form, it deletes data 3 years after the last use of cashback or the last login.',
          'To get paid it requires identity verification by text message with two-factor authentication.',
          'The pages consulted do not state the minimum age or the procedure for deleting the account: check its terms or write to its data protection officer.',
          'Read the terms and privacy policy before signing up: they can change.',
        ],
      },
    },
  },
};

export const reviewEnabledApps: string[] = Object.keys(reviewApps);

export function hasReviewPage(slug: string): boolean {
  return slug in reviewApps;
}

export function getAppConfig(slug: string): AppReviewConfig | undefined {
  return reviewApps[slug];
}

export function getNeutralDescription(slug: string, locale: 'es' | 'en'): string | undefined {
  return reviewApps[slug]?.[locale].description;
}
