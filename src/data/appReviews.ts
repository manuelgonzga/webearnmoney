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
  gemsloot: {
    checkedAt: '2026-11-22',
    sources: [
      { label: 'Portada (Gemsloot)', url: 'https://gemsloot.com/' },
      { label: 'Ofertas (Gemsloot)', url: 'https://gemsloot.com/earn' },
      { label: 'Página de retiradas (Gemsloot)', url: 'https://gemsloot.com/cashout?modal=cashout_paypal&tab=usd' },
    ],
    es: {
      description:
        'Gemsloot es una plataforma de recompensas en la que se completan ofertas y se acumula un saldo en dólares que se puede canjear por dinero, criptomonedas o tarjetas regalo.',
      needs: [
        'Registrarte en su web y completar ofertas desde su página de ofertas.',
        'Un método para canjear el saldo: PayPal, tarjeta de débito instantánea, Visa prepaid, tarjetas regalo o criptomonedas, según lo que muestre su página de retiradas.',
        'Consultar sus términos de uso antes de registrarte: las páginas consultadas no detallan la edad mínima ni las reglas de cuenta.',
      ],
      consider: [
        'Sus propias páginas no coinciden en el mínimo de retirada: 0,50 $ en un apartado y 6 $ en la entrada de PayPal.',
        'Las transferencias instantáneas tienen una comisión (0,55 $ más 1,5 %, según su página de retiradas).',
        'El saldo está en dólares y se puede retirar por cualquier método disponible.',
        'Dicen que la mayoría de los pagos llega en minutos.',
        'Las condiciones concretas de cada oferta pueden variar: léelas antes de empezar.',
      ],
      faq: [
        {
          q: '¿Qué es Gemsloot y cómo funciona?',
          a: 'Es una plataforma de recompensas en la que completas ofertas y acumulas saldo. Su portada indica que el saldo se mantiene en dólares, en proporción 1:1 con dinero real, y que se puede retirar por cualquiera de sus métodos.',
        },
        {
          q: '¿Qué métodos de retirada hay?',
          a: 'Su portada cita PayPal, tarjeta de débito instantánea, Visa prepaid, tarjetas regalo y criptomonedas como Bitcoin y Solana. También figura una opción de Robux.',
        },
        {
          q: '¿Cuál es el mínimo para retirar?',
          a: 'Sus páginas dan dos cifras: un apartado de la portada habla de retirar desde 0,50 $, mientras que la entrada de pago por PayPal indica un mínimo de 6 $. Comprueba el importe en su página de retiradas antes de solicitar el pago.',
        },
        {
          q: '¿Hay comisiones?',
          a: 'Según su página de retiradas, las transferencias instantáneas tienen una comisión de 0,55 $ más el 1,5 %. Comprueba la comisión de cada método antes de confirmar.',
        },
        {
          q: '¿Cuánto tarda el pago?',
          a: 'Su web dice que la mayoría de los pagos llega en cuestión de minutos.',
        },
        {
          q: '¿Quién está detrás de Gemsloot?',
          a: 'Según el pie de su sección de preguntas, el sitio es propiedad de Vulcan Group Ltd y está operado por ella. Tiene páginas separadas de servicios, términos y política de privacidad.',
        },
        {
          q: '¿Hay edad mínima o reglas de cuenta?',
          a: 'Las páginas consultadas no lo indican. Consulta sus términos de uso antes de registrarte para saber la edad mínima y las normas sobre cuentas múltiples y VPN.',
        },
      ],
      security: {
        says: [
          'Gemsloot figura como propiedad y operada por Vulcan Group Ltd.',
          'Dispone de páginas separadas de servicios, términos y política de privacidad.',
          'Indica que el saldo se mantiene en dólares y que los pagos suelen llegar en minutos.',
        ],
        know: [
          'Los textos de sus términos y de su política de privacidad no estaban disponibles en las páginas consultadas para esta ficha: léelos en su web antes de registrarte.',
          'Comprueba el mínimo y la comisión en su página de retiradas antes de solicitar un pago.',
          'Lee los términos y la política de privacidad antes de registrarte: pueden cambiar.',
        ],
      },
    },
    en: {
      description:
        'Gemsloot is a rewards platform where you complete offers and build up a balance in dollars that can be redeemed for cash, cryptocurrency or gift cards.',
      needs: [
        'Signing up on its website and completing offers from its offers page.',
        'A way to redeem your balance: PayPal, instant debit card, Visa prepaid, gift cards or cryptocurrency, depending on what its payout page shows.',
        'Checking its terms of use before signing up: the pages consulted do not detail the minimum age or the account rules.',
      ],
      consider: [
        'Its own pages do not agree on the withdrawal minimum: $0.50 in one section and $6 in the PayPal entry.',
        'Instant transfers carry a fee ($0.55 plus 1.5%, according to its payout page).',
        'The balance is in dollars and can be withdrawn through any available method.',
        'They say most payments arrive within minutes.',
        'The specific terms of each offer can vary: read them before you start.',
      ],
      faq: [
        {
          q: 'What is Gemsloot and how does it work?',
          a: 'It is a rewards platform where you complete offers and build up a balance. Its homepage says the balance is kept in dollars, 1:1 with real money, and can be withdrawn through any of its methods.',
        },
        {
          q: 'Which payout methods are available?',
          a: 'Its homepage lists PayPal, instant debit card, Visa prepaid, gift cards and cryptocurrency such as Bitcoin and Solana. A Robux option is also listed.',
        },
        {
          q: 'What is the minimum to withdraw?',
          a: 'Its pages give two figures: one section of the homepage talks about withdrawing from $0.50, while the PayPal payout entry shows a $6 minimum. Check the amount on its payout page before requesting a payment.',
        },
        {
          q: 'Are there fees?',
          a: 'According to its payout page, instant transfers carry a fee of $0.55 plus 1.5%. Check each method\'s fee before confirming.',
        },
        {
          q: 'How long does a payment take?',
          a: 'Its website says most payments arrive within minutes.',
        },
        {
          q: 'Who is behind Gemsloot?',
          a: 'According to the footer of its FAQ section, the site is owned and operated by Vulcan Group Ltd. It has separate services, terms and privacy pages.',
        },
        {
          q: 'Is there a minimum age or account rules?',
          a: 'The pages consulted do not say. Check its terms of use before signing up to learn the minimum age and the rules on multiple accounts and VPNs.',
        },
      ],
      security: {
        says: [
          'Gemsloot is named as owned and operated by Vulcan Group Ltd.',
          'It has separate services, terms and privacy pages.',
          'It states that the balance is kept in dollars and that payments usually arrive within minutes.',
        ],
        know: [
          'The texts of its terms and privacy policy were not available on the pages consulted for this page: read them on its website before signing up.',
          'Check the minimum and the fee on its payout page before requesting a payment.',
          'Read the terms and privacy policy before signing up: they can change.',
        ],
      },
    },
  },
  freecash: {
    checkedAt: '2026-11-22',
    operatingSystem: 'iOS, Android',
    sources: [
      { label: 'Términos de servicio (Freecash)', url: 'https://freecash.com/terms' },
      { label: 'Política de privacidad (Freecash)', url: 'https://freecash.com/privacy' },
      { label: 'Retiradas (Freecash)', url: 'https://freecash.com/es/cashout' },
      { label: 'Portada (Freecash)', url: 'https://freecash.com' },
    ],
    es: {
      description:
        'Freecash es una plataforma de recompensas en la que se completan ofertas, juegos y encuestas a cambio de monedas que se canjean por dinero, criptomonedas o tarjetas regalo.',
      needs: [
        'Ser mayor de 16 años, según sus términos.',
        'Una sola cuenta por persona y por hogar.',
        'Poder verificar tu identidad antes del primer pago: documento oficial y, a veces, una comprobación en directo y verificación de teléfono.',
        'Una forma de cobro: PayPal, criptomonedas, tarjetas regalo u otras, según la región.',
      ],
      consider: [
        'Una oferta solo cuenta si cumples sus requisitos y la plataforma o sus socios pueden validarla y rastrearla. Si no, no se cobra, y los socios tienen la última palabra.',
        'Pueden retener el crédito de una oferta hasta 90 días después de completarla.',
        'Los canjes son definitivos: no se pueden revertir y las tarjetas regalo no se devuelven ni se reembolsan.',
        'Sus términos dicen que las recompensas no tienen valor en efectivo ni son transferibles, y que pueden cambiarse, limitarse o caducar.',
        'Tras 1 año de inactividad pueden cerrar la cuenta, avisando por correo con al menos 30 días de antelación, y el saldo restante caduca al cerrarla.',
      ],
      faq: [
        {
          q: '¿Qué es Freecash y cómo funciona?',
          a: 'Es una web y una app gratuitas en las que completas ofertas: juegos con pagos por hitos, encuestas, descargas de apps, pruebas gratuitas y vídeos, y en algunos casos cashback. Acumulas "monedas Freecash" y las canjeas. Los términos no indican la equivalencia de las monedas en dinero.',
        },
        {
          q: '¿Qué métodos de cobro hay y cuál es el mínimo?',
          a: 'Su página de retiradas cita PayPal, tarjeta Visa prepaid, criptomonedas (Bitcoin, Ethereum, Litecoin y Dogecoin), muchas tarjetas regalo, Venmo, Revolut y transferencia bancaria en algunas regiones. La disponibilidad depende de la región. Las páginas consultadas hablan de un umbral de retirada, pero no dan la cifra: consúltala en cada método.',
        },
        {
          q: '¿Cuánto tarda en llegar el pago?',
          a: 'Su portada dice que los pagos por PayPal suelen procesarse el mismo día y que los códigos de tarjetas regalo llegan por correo normalmente en minutos, y reconoce que algunos pagos se retienen más por comprobaciones de seguridad. Sus términos permiten retener temporalmente el crédito de una oferta hasta 90 días.',
        },
        {
          q: '¿Hace falta verificar la identidad?',
          a: 'Según sus términos, puede exigirse antes del primer pago o canje: copia de pasaporte, carnet de conducir o documento de identidad, una comprobación en directo y verificación de teléfono, y a veces comprobante de domicilio o de compra. Si no se aportan, pueden denegar el acceso o las recompensas.',
        },
        {
          q: '¿Cuánto se puede conseguir?',
          a: 'Su portada afirma que la mayoría de los usuarios obtiene entre unos pocos dólares y unos 50 $ en un mes normal. Es una afirmación de su web que no figura en sus términos, y no es una garantía: sus términos dicen que las recompensas pueden cambiarse y que no tienen valor en efectivo.',
        },
        {
          q: '¿Qué reglas de cuenta hay?',
          a: 'Una cuenta por persona y por hogar, y edad mínima de 16 años. Prohíben el fraude, dar información falsa al registrarte, los canjes falsos, manipular encuestas u ofertas y usar bots, macros o scripts, y mencionan el uso indebido de VPN o proxy. Pueden desactivar una cuenta a su exclusivo criterio.',
        },
        {
          q: '¿Qué datos recoge y qué hace con ellos?',
          a: 'Recoge datos del dispositivo y de navegación, de registro, de pago y, para verificar la identidad, documentos oficiales y comprobaciones con selfi o en directo. Dice que no vende datos personales a terceros. Las funciones de leer la lista de apps instaladas y el acceso al uso en Android son opcionales.',
        },
        {
          q: '¿Qué pasa si dejo de usarla?',
          a: 'Según sus términos, tras 1 año de inactividad pueden cerrar la cuenta avisando por correo con al menos 30 días de antelación. Las recompensas, reclamaciones de cashback y saldos restantes caducan al cerrarla.',
        },
      ],
      security: {
        says: [
          'Almedia GmbH figura como operadora de Freecash y responsable del tratamiento de los datos.',
          'Afirma que no vende datos personales a terceros.',
          'Reconoce derechos de acceso, rectificación, supresión, limitación, oposición y portabilidad, y de reclamar ante la autoridad de control.',
          'Dice que las transferencias de datos a otras regiones se hacen con garantías como cláusulas contractuales tipo.',
        ],
        know: [
          'Para verificar la identidad recoge documentos oficiales y comprobaciones con selfi o en directo, además de datos del dispositivo, de navegación, de registro y de pago.',
          'Comparte datos con proveedores de analítica y atribución, procesadores de pago y proveedores de verificación de identidad y prevención del fraude.',
          'Las funciones de leer la lista de apps instaladas y el acceso al uso (en Android) son opcionales, pero hacen falta para las ofertas basadas en uso.',
          'Su política no da periodos de conservación concretos ni los pasos para borrar la cuenta: para cerrarla hay que escribir a su contacto.',
          'Su web habla de "dinero real", mientras que sus términos dicen que las recompensas no tienen valor en efectivo: léelos antes de registrarte.',
        ],
      },
    },
    en: {
      description:
        'Freecash is a rewards platform where you complete offers, games and surveys in exchange for coins that can be redeemed for cash, cryptocurrency or gift cards.',
      needs: [
        'Being over 16, according to its terms.',
        'One account per person and per household.',
        'Being able to verify your identity before the first payout: an official document and, sometimes, a live check and phone verification.',
        'A way to get paid: PayPal, cryptocurrency, gift cards or others, depending on the region.',
      ],
      consider: [
        'An offer only counts if you meet its requirements and the platform or its partners can validate and track it. If not, it is not paid, and the partners have the final say.',
        'They can hold the credit of an offer for up to 90 days after you complete it.',
        'Redemptions are final: they cannot be reversed and gift cards are not returned or refunded.',
        'Its terms say rewards have no cash value and are not transferable, and that they can be changed, limited or expire.',
        'After 1 year of inactivity they can close the account, giving at least 30 days\' notice by email, and the remaining balance expires on closure.',
      ],
      faq: [
        {
          q: 'What is Freecash and how does it work?',
          a: 'It is a free website and app where you complete offers: games with milestone-based payouts, surveys, app downloads, free trials and videos, and in some cases cashback. You collect "Freecash coins" and redeem them. The terms do not state what the coins are worth in money.',
        },
        {
          q: 'Which payout methods are there and what is the minimum?',
          a: 'Its payout page lists PayPal, Visa prepaid card, cryptocurrency (Bitcoin, Ethereum, Litecoin and Dogecoin), many gift cards, Venmo, Revolut and bank transfer in some regions. Availability depends on the region. The pages consulted mention a withdrawal threshold but do not give the figure: check it for each method.',
        },
        {
          q: 'How long does a payment take?',
          a: 'Its homepage says PayPal payments are usually processed the same day and gift card codes normally arrive by email within minutes, and acknowledges that some payments are held longer for security checks. Its terms allow the credit of an offer to be held temporarily for up to 90 days.',
        },
        {
          q: 'Do I need to verify my identity?',
          a: 'According to its terms, it may be required before the first payout or redemption: a copy of a passport, driver\'s licence or ID, a live check and phone verification, and sometimes proof of address or purchase. If they are not provided, access or rewards can be denied.',
        },
        {
          q: 'How much can you get?',
          a: 'Its homepage claims most users get between a few dollars and about $50 in a normal month. It is a claim from its website that does not appear in its terms, and it is not a guarantee: its terms say rewards can change and have no cash value.',
        },
        {
          q: 'What account rules are there?',
          a: 'One account per person and per household, and a minimum age of 16. They prohibit fraud, giving false information when signing up, fake redemptions, manipulating surveys or offers and using bots, macros or scripts, and they mention misuse of VPNs or proxies. They can disable an account at their sole discretion.',
        },
        {
          q: 'What data does it collect and what does it do with it?',
          a: 'It collects device and browsing data, sign-up data, payment data and, to verify identity, official documents and selfie or live checks. It says it does not sell personal data to third parties. The features that read the list of installed apps and Android usage access are optional.',
        },
        {
          q: 'What if I stop using it?',
          a: 'According to its terms, after 1 year of inactivity they can close the account, giving at least 30 days\' notice by email. Rewards, cashback claims and remaining balances expire on closure.',
        },
      ],
      security: {
        says: [
          'Almedia GmbH is named as the operator of Freecash and the data controller.',
          'It states that it does not sell personal data to third parties.',
          'It recognizes rights to access, rectification, erasure, restriction, objection and portability, and to complain to the supervisory authority.',
          'It says data transfers to other regions are made with safeguards such as standard contractual clauses.',
        ],
        know: [
          'To verify identity it collects official documents and selfie or live checks, in addition to device, browsing, sign-up and payment data.',
          'It shares data with analytics and attribution providers, payment processors and identity verification and fraud prevention providers.',
          'The features that read the list of installed apps and usage access (on Android) are optional, but needed for usage-based offers.',
          'Its policy does not give specific retention periods or the steps to delete the account: to close it you must write to its contact.',
          'Its website talks about "real money", while its terms say rewards have no cash value: read them before signing up.',
        ],
      },
    },
  },
  prolific: {
    checkedAt: '2026-11-22',
    sources: [
      { label: 'Centro de ayuda para participantes (Prolific)', url: 'https://participant-help.prolific.com' },
      { label: 'Qué es Prolific y cómo funciona', url: 'https://participant-help.prolific.com/en/articles/445003-what-is-prolific-and-how-does-it-work' },
      { label: 'Cómo retirar el dinero (Prolific)', url: 'https://participant-help.prolific.com/en/articles/445062-how-do-i-cash-out-on-prolific' },
      { label: 'Protección de datos y privacidad (Prolific)', url: 'https://participant-help.prolific.com/en/articles/449612-data-protection-and-privacy-gdpr' },
      { label: 'Cerrar la cuenta (Prolific)', url: 'https://participant-help.prolific.com/en/articles/445080-how-do-i-close-my-account' },
    ],
    es: {
      description:
        'Prolific es una plataforma en la que investigadores publican estudios y las personas que participan reciben una recompensa por completarlos.',
      needs: [
        'Ser mayor de 18 años y tener una cuenta creada y verificada.',
        'Pasar el alta: lista de espera, invitación y verificación del correo, del teléfono móvil y de un documento de identidad.',
        'Una cuenta de PayPal para cobrar, que solo puede vincularse a una cuenta de Prolific.',
        'No usar VPN, iCloud Private Relay ni proxies mientras usas Prolific, y que tu ubicación coincida con tu país de residencia.',
      ],
      consider: [
        'El alta es por lista de espera e invitación, y hasta completar la verificación el acceso es limitado: solo ves algunos estudios.',
        'Cada envío lo aprueba el investigador, que puede rechazarlo. Si no lo revisa, se aprueba solo a los 22 días.',
        'El mínimo para cobrar es de 6 $ (o su equivalente en la moneda de tu cuenta) en saldo aprobado, y solo se puede retirar una vez cada 24 horas.',
        'Los controles de autenticidad pueden marcar envíos, y varias marcas pueden provocar una restricción temporal.',
        'Cerrar la cuenta es definitivo: no se puede volver a unirse.',
      ],
      faq: [
        {
          q: '¿Qué es Prolific y cómo funciona?',
          a: 'Los investigadores publican estudios, fijan una recompensa por hora y añaden criterios de selección. Quienes encajan ven el estudio en su página, lo hacen en la web del investigador y lo envían. El investigador lo revisa y lo aprueba o lo rechaza. Unirse es gratis.',
        },
        {
          q: '¿Cuánto pagan como mínimo?',
          a: 'Según su política, exigen a los investigadores pagar al menos 8 $ por hora. Su web dice que se publica una tarea nueva cada 2 minutos, pero el número de estudios que ves depende de la demanda de los investigadores y de tu perfil, así que no hay ingresos garantizados.',
        },
        {
          q: '¿Cómo y cuándo se cobra?',
          a: 'Por PayPal. Según su ayuda, el dinero llega en un plazo de 24 horas, normalmente mucho antes. Hace falta un saldo aprobado de al menos 6 $ (o su equivalente), solo se puede retirar una vez cada 24 horas y hay una espera de 72 horas si has añadido o cambiado hace poco la cuenta de PayPal. Esas esperas no se pueden acortar.',
        },
        {
          q: '¿Por qué pueden rechazar mi envío?',
          a: 'Su ayuda cita, entre otros motivos, terminar demasiado rápido, fallar las preguntas de atención, dar respuestas de poco esfuerzo o texto libre generado con IA. Aclara que no pueden rechazar solo por no dar un código ni por una pregunta que no estaba marcada como obligatoria. Para disputarlo, primero se escribe al investigador y después se contacta con su soporte.',
        },
        {
          q: '¿Qué son los controles de autenticidad?',
          a: 'Sirven para detectar envíos que no ha completado una persona real, y miran cómo se completa el estudio, no lo que escribes. Dicen que marcan por error el 0,6 % de los envíos genuinos. Son opcionales para cada investigador, y varias marcas pueden provocar una restricción temporal. Aseguran que no ponen una cuenta en espera sin una revisión manual.',
        },
        {
          q: '¿Puedo usar VPN o tener varias cuentas?',
          a: 'Su ayuda indica que no se debe usar VPN, iCloud Private Relay ni proxies: pueden aparecer errores, ocultarse estudios o bloquearse el cobro. Las páginas consultadas no enuncian una regla de cuenta única, pero dicen que sus verificaciones detectan y evitan cuentas duplicadas, y que una misma cuenta de PayPal vinculada a dos cuentas deja a ambas en espera.',
        },
        {
          q: '¿Qué ven los investigadores de mí?',
          a: 'Según su política, no se comparten con los investigadores datos que te identifiquen directamente, salvo en casos de fraude, mala conducta o incumplimiento de confidencialidad. Reciben datos demográficos seudonimizados a través de tu ID de Prolific. Algunos investigadores aprobados por Prolific sí pueden recoger datos personales.',
        },
        {
          q: '¿Cómo cierro la cuenta y borro mis datos?',
          a: 'Primero hay que retirar el saldo. Luego, en tu perfil, Cuenta y "Cerrar". Según su ayuda, la mayor parte de los datos personales se borra 14 meses después del cierre, y se puede pedir antes por su soporte. Tras 14 meses sin iniciar sesión, la cuenta se cierra y los datos se borran. No se puede volver a unirse después de cerrarla.',
        },
      ],
      security: {
        says: [
          'Dice estar registrada como responsable del tratamiento ante una autoridad de protección de datos.',
          'Afirma que no comparte datos que te identifiquen directamente con los investigadores, salvo en casos de fraude, mala conducta o incumplimiento de confidencialidad.',
          'Describe cifrado HTTPS/TLS, contraseñas con hash, un identificador de participante único de 24 caracteres y autenticación multifactor opcional.',
          'Dice que no guarda los datos que se aportan dentro de los estudios y que nunca comparte los datos con anunciantes de terceros.',
        ],
        know: [
          'Si respondes a preguntas de selección sobre salud, origen o creencias, esos datos sensibles se recogen. Puedes retirar el consentimiento borrando esas respuestas.',
          'Los investigadores que recogen sus propios datos personales en un estudio actúan como responsables distintos, con su propia política de privacidad.',
          'Sus páginas de ayuda no coinciden en cuándo se borran los datos: 14 meses después del cierre o tras 14 meses de inactividad.',
          'Los términos de participante y el aviso de privacidad completos no se pudieron leer al preparar esta ficha, porque se cargan con JavaScript: léelos en su web antes de registrarte.',
        ],
      },
    },
    en: {
      description:
        'Prolific is a platform where researchers publish studies and the people who take part receive a reward for completing them.',
      needs: [
        'Being over 18 and having a created and verified account.',
        'Going through sign-up: a waitlist, an invitation and verification of your email, mobile phone and an identity document.',
        'A PayPal account to get paid, which can only be linked to one Prolific account.',
        'Not using a VPN, iCloud Private Relay or proxies while using Prolific, and your location matching your country of residence.',
      ],
      consider: [
        'Sign-up is by waitlist and invitation, and until you complete verification access is limited: you only see some studies.',
        'Each submission is approved by the researcher, who can reject it. If they do not review it, it is approved automatically after 22 days.',
        'The minimum to cash out is $6 (or the equivalent in your account currency) in approved balance, and you can only withdraw once every 24 hours.',
        'Authenticity checks can flag submissions, and repeated flags can cause a temporary restriction.',
        'Closing the account is final: you cannot rejoin.',
      ],
      faq: [
        {
          q: 'What is Prolific and how does it work?',
          a: 'Researchers publish studies, set a reward per hour and add screening criteria. People who match see the study on their page, complete it on the researcher\'s site and submit it. The researcher reviews it and approves or rejects it. Joining is free.',
        },
        {
          q: 'What is the minimum pay?',
          a: 'According to its policy, it requires researchers to pay at least $8 per hour. Its website says a new task is published every 2 minutes, but the number of studies you see depends on researcher demand and your profile, so there is no guaranteed income.',
        },
        {
          q: 'How and when do you get paid?',
          a: 'By PayPal. According to its help center, the money arrives within 24 hours, typically much sooner. You need an approved balance of at least $6 (or the equivalent), you can only withdraw once every 24 hours and there is a 72-hour wait if you recently added or changed the PayPal account. Those waits cannot be shortened.',
        },
        {
          q: 'Why can my submission be rejected?',
          a: 'Its help center cites, among other reasons, finishing too quickly, failing attention checks, low-effort answers or free text generated with AI. It makes clear they cannot reject only for not giving a code or for a question that was not marked as required. To dispute it, you first write to the researcher and then contact its support.',
        },
        {
          q: 'What are authenticity checks?',
          a: 'They are used to detect submissions that were not completed by a real person, and they look at how the study is completed, not what you write. They say they wrongly flag 0.6% of genuine submissions. They are optional for each researcher, and repeated flags can cause a temporary restriction. They assure that an account is not put on hold without a manual review.',
        },
        {
          q: 'Can I use a VPN or have several accounts?',
          a: 'Its help center says not to use a VPN, iCloud Private Relay or proxies: errors can appear, studies can be hidden or payouts blocked. The pages consulted do not state a single-account rule, but they say its verification checks detect and prevent duplicate accounts, and that one PayPal account linked to two accounts puts both on hold.',
        },
        {
          q: 'What do researchers see about me?',
          a: 'According to its policy, directly identifying data is not shared with researchers, except in cases of fraud, misconduct or a breach of confidentiality. They receive pseudonymised demographic data through your Prolific ID. Some researchers approved by Prolific can collect personal data.',
        },
        {
          q: 'How do I close my account and delete my data?',
          a: 'First withdraw your balance. Then, in your profile, Account and "Close". According to its help center, most personal data is deleted 14 months after closure, and you can ask for it earlier through support. After 14 months without logging in, the account is closed and the data deleted. You cannot rejoin after closing it.',
        },
      ],
      security: {
        says: [
          'It says it is registered as a data controller with a data protection authority.',
          'It states that it does not share directly identifying data with researchers, except in cases of fraud, misconduct or a breach of confidentiality.',
          'It describes HTTPS/TLS encryption, hashed passwords, a unique 24-character participant ID and optional multi-factor authentication.',
          'It says it does not store the data provided within studies and that it never shares data with third-party advertisers.',
        ],
        know: [
          'If you answer screening questions about health, origin or beliefs, that sensitive data is collected. You can withdraw consent by deleting those answers.',
          'Researchers who collect their own personal data in a study act as separate controllers, with their own privacy policy.',
          'Its help pages do not agree on when data is deleted: 14 months after closure or after 14 months of inactivity.',
          'The full participant terms and privacy notice could not be read when preparing this page, because they load with JavaScript: read them on its website before signing up.',
        ],
      },
    },
  },
  respondent: {
    checkedAt: '2026-11-22',
    sources: [
      { label: 'Cómo ser participante (Respondent)', url: 'https://www.respondent.io/become-a-participant' },
      { label: 'Términos para participantes (Respondent)', url: 'https://www.respondent.io/participant-terms-conditions' },
      { label: 'Política de privacidad (Respondent)', url: 'https://www.respondent.io/privacy-policy' },
      { label: 'Seguridad (Respondent)', url: 'https://www.respondent.io/security' },
      { label: 'Cómo se cobra (Respondent)', url: 'https://help.respondent.io/en/articles/12552519-getting-paid-on-respondent-timeline-currencies-how-to-redeem' },
    ],
    es: {
      description:
        'Respondent es una plataforma en la que investigadores contratan a participantes para entrevistas, grupos de discusión y estudios, y quienes participan reciben una recompensa por sesión.',
      needs: [
        'Ser mayor de 18 años y tener una cuenta propia: solo se permite una por persona.',
        'Verificar tu correo y un número de teléfono móvil de operador (no se aceptan números VoIP).',
        'Para los estudios dirigidos a profesionales, un correo de trabajo con dominio empresarial (no se aceptan correos personales como Gmail), que se vuelve a verificar cada 90 días.',
        'Cobrar mediante tarjetas regalo virtuales a través de Tremendous o, en algunos casos, PayPal.',
      ],
      consider: [
        'La recompensa la fija y confirma cada investigador: Respondent no está obligada a pagarla y se abona cuando el investigador confirma que completaste la sesión.',
        'Hay una comisión de tramitación: su ayuda habla de un 5 % con mínimo de 1 $, y sus términos de hasta el 5 % o 1 $, lo que sea mayor.',
        'Las páginas de Respondent no coinciden en el plazo de pago: entre 5 y 10 días hábiles según la página.',
        'Un incentivo se puede perder si tus respuestas se juzgan inexactas, duplicadas, automatizadas o generadas por IA, y los incentivos no entregados se pierden a los 6 meses.',
        'Algunas sesiones las modera una IA y se graban en audio o vídeo, con consentimiento previo en pantalla.',
      ],
      faq: [
        {
          q: '¿Qué es Respondent y cómo funciona?',
          a: 'Los investigadores publican proyectos y las personas aplican o reciben invitaciones. Cada estudio tiene sus preguntas de selección, y un algoritmo empareja tu perfil con los estudios adecuados. Los formatos incluyen entrevistas, grupos de discusión, encuestas, diarios y pruebas de usabilidad, a distancia o presenciales.',
        },
        {
          q: '¿Cuánto se paga?',
          a: 'Su página dice que la mayoría de las sesiones pagan entre 50 $ y 250 $ según la duración y la seniority, y que los perfiles sénior de empresa suelen superar los 400 $. Sus propias cifras varían: en otra parte hablan de 50 $ a 400 $ o más, y de 75 $ a 200 $ o a 400 $ o más en grupos de discusión. No son ingresos garantizados, y la recompensa depende de cada investigador.',
        },
        {
          q: '¿Cómo y cuándo se cobra?',
          a: 'Se cobra con tarjetas regalo virtuales a través de Tremendous, sin necesidad de crear una cuenta, y en algunos casos por PayPal. Recibes un correo de Tremendous para canjear. El plazo es de unos 7 a 10 días hábiles desde que el investigador confirma la sesión, según su ayuda, aunque otra página habla de 5 a 7. Todo se paga en dólares y las opciones de canje dependen de tu país o región.',
        },
        {
          q: '¿Hay comisiones?',
          a: 'Su ayuda indica una comisión del 5 % con mínimo de 1 $ (por ejemplo, 60 $ se quedan en 57 $). Sus términos hablan de un máximo del 5 % o 1 $, el mayor de los dos, y dicen que el importe neto se muestra antes de aceptar el proyecto. En su página de captación dice "sin comisiones", así que conviene comprobar el importe neto de cada proyecto.',
        },
        {
          q: '¿Qué pasa si el investigador cancela o no aparece?',
          a: 'Según su ayuda, si el investigador cancela con menos de 4 horas de antelación, debe pagar el incentivo completo, y si no se presenta sigue obligado a pagarlo. Hay que escribirle, intentar reprogramar y, si no se resuelve, contactar con su soporte. No se indica compensación cuando cancela el participante.',
        },
        {
          q: '¿Qué verificaciones piden?',
          a: 'Verificación del teléfono por SMS (con un operador tradicional, no VoIP), del correo principal y, para estudios de empresa, de un correo de trabajo con dominio propio cada 90 días. Su página de seguridad habla además de comprobaciones de identidad con documento solo en casos de riesgo, bloqueo del perfil, monitorización de IP y VPN al emparejar y revisión humana de lo que se marca.',
        },
        {
          q: '¿Qué reglas de cuenta hay?',
          a: 'Hay que tener 18 años o más y una cuenta por persona. Sus términos prohíben hacerse pasar por otra persona o dar información falsa, y permiten suspender o cerrar la cuenta, retirar incentivos y reclamar los ya pagados. No se pueden enviar por la plataforma números de documentos, contraseñas ni datos de cuentas financieras. No enuncian una regla expresa sobre VPN, aunque su página de seguridad habla de monitorizar IP y VPN.',
        },
        {
          q: '¿Cómo borro mi cuenta y mis datos?',
          a: 'Según su política, se escribe a security@respondent.io indicando tu nombre, el correo de la cuenta y tu petición, y responden en un máximo de 45 días. Si eliminas la cuenta antes de que se distribuya un incentivo, lo pierdes. Dicen que no conservan tus datos personales más de tres años.',
        },
      ],
      security: {
        says: [
          'Respondent, Inc. figura como responsable del tratamiento de los datos.',
          'Su página de seguridad dice cumplir SOC 2 Tipo II mediante un auditor independiente, y ajustarse al RGPD y a la CCPA, con cifrado y herramientas de autenticación.',
          'Afirma que los datos de perfil se usan exclusivamente para el emparejamiento y que los investigadores ven la información de perfil solo durante el estudio.',
          'Dice conservar los datos personales como máximo tres años y permitir pedir su borrado.',
        ],
        know: [
          'Comparte tu información personal con los investigadores a los que aplicas y con sus clientes para el emparejamiento.',
          'Las sesiones moderadas por IA se graban y se transcriben. Según su aviso, el texto y una referencia no identificativa se envían a proveedores de IA de terceros, mientras que tu nombre, contacto, datos demográficos y el audio o vídeo en bruto no. Se conservan hasta tres años.',
          'Su política dice que no vende información personal, pero también permite vender datos agregados y anónimos a terceros.',
          'La política de privacidad consultada es de 2023, y las funciones de IA se rigen por un aviso aparte de 2026.',
          'Sus términos incluyen una cláusula de arbitraje y de renuncia a demandas colectivas.',
        ],
      },
    },
    en: {
      description:
        'Respondent is a platform where researchers hire participants for interviews, focus groups and studies, and the people who take part receive a reward per session.',
      needs: [
        'Being over 18 and having your own account: only one per person is allowed.',
        'Verifying your email and a mobile phone number from a carrier (VoIP numbers are not accepted).',
        'For studies aimed at professionals, a work email with a business domain (personal emails such as Gmail are not accepted), re-verified every 90 days.',
        'Getting paid through virtual gift cards via Tremendous or, in some cases, PayPal.',
      ],
      consider: [
        'The reward is set and confirmed by each researcher: Respondent is not obliged to pay it and it is paid once the researcher confirms you completed the session.',
        'There is a processing fee: its help center talks about 5% with a $1 minimum, and its terms about up to 5% or $1, whichever is higher.',
        'Respondent\'s pages do not agree on the payment time: between 5 and 10 business days depending on the page.',
        'An incentive can be lost if your answers are judged inaccurate, duplicated, automated or AI-generated, and undelivered incentives are forfeited after 6 months.',
        'Some sessions are moderated by an AI and recorded in audio or video, with consent asked on screen first.',
      ],
      faq: [
        {
          q: 'What is Respondent and how does it work?',
          a: 'Researchers post projects and people apply or receive invitations. Each study has its own screening questions, and an algorithm matches your profile with suitable studies. Formats include interviews, focus groups, surveys, diary studies and usability tests, remote or in person.',
        },
        {
          q: 'How much does it pay?',
          a: 'Its page says most sessions pay between $50 and $250 depending on length and seniority, and that senior business profiles regularly exceed $400. Its own figures vary: elsewhere it talks about $50 to $400 or more, and $75 to $200 or to $400 or more for focus groups. They are not guaranteed income, and the reward depends on each researcher.',
        },
        {
          q: 'How and when do you get paid?',
          a: 'You are paid with virtual gift cards through Tremendous, with no need to create an account, and in some cases by PayPal. You get an email from Tremendous to redeem. According to its help center, the time is about 7 to 10 business days after the researcher confirms the session, although another page says 5 to 7. Everything is paid in dollars and redemption options depend on your country or region.',
        },
        {
          q: 'Are there fees?',
          a: 'Its help center states a 5% fee with a $1 minimum (for example, $60 becomes $57). Its terms talk about a cap of 5% or $1, whichever is higher, and say the net amount is shown before you accept the project. Its sign-up page says "no fees", so check the net amount of each project.',
        },
        {
          q: 'What if the researcher cancels or does not show up?',
          a: 'According to its help center, if the researcher cancels less than 4 hours before, they must pay the full incentive, and if they do not show up they are still obliged to pay it. You have to write to them, try to reschedule and, if it is not resolved, contact its support. No compensation is stated when the participant cancels.',
        },
        {
          q: 'What verifications do they ask for?',
          a: 'Phone verification by text message (with a traditional carrier, not VoIP), of your primary email and, for business studies, of a work email with its own domain every 90 days. Its security page also mentions ID document checks only in high-risk cases, profile locking, IP and VPN monitoring at matching and human review of what gets flagged.',
        },
        {
          q: 'What account rules are there?',
          a: 'You must be 18 or older and have one account per person. Its terms prohibit impersonating someone else or giving false information, and allow suspending or closing the account, withdrawing incentives and clawing back those already paid. You cannot submit ID numbers, passwords or financial account numbers through the platform. They do not state an express rule on VPNs, although their security page mentions IP and VPN monitoring.',
        },
        {
          q: 'How do I delete my account and data?',
          a: 'According to its policy, you write to security@respondent.io stating your name, the account email and your request, and they reply within a maximum of 45 days. If you delete the account before an incentive is distributed, you lose it. They say they do not keep your personal data for more than three years.',
        },
      ],
      security: {
        says: [
          'Respondent, Inc. is named as the data controller.',
          'Its security page says it complies with SOC 2 Type II through an independent auditor, and aligns with the GDPR and CCPA, with encryption and authentication tools.',
          'It states that profile data is used exclusively for matching and that researchers see profile information only during the study.',
          'It says it keeps personal data for three years at most and lets you ask for deletion.',
        ],
        know: [
          'It shares your personal information with the researchers you apply to and with their clients for matching.',
          'AI-moderated sessions are recorded and transcribed. According to its notice, the text and a non-identifying reference are sent to third-party AI providers, while your name, contact details, demographics and the raw audio or video are not. They are kept for up to three years.',
          'Its policy says it does not sell personal information, but also allows selling aggregated, anonymous data to third parties.',
          'The privacy policy consulted is from 2023, and the AI features are covered by a separate 2026 notice.',
          'Its terms include an arbitration clause and a class action waiver.',
        ],
      },
    },
  },
  'atlas-capture': {
    checkedAt: '2026-11-22',
    operatingSystem: 'iOS',
    sources: [
      { label: 'Web oficial (Atlas Capture)', url: 'https://atlascapture.io/' },
      { label: 'Términos (Atlas Capture)', url: 'https://atlascapture.io/terms' },
      { label: 'Política de privacidad (Atlas Capture)', url: 'https://atlascapture.io/privacy' },
      { label: 'Aviso y consentimiento de participantes (Atlas Capture)', url: 'https://atlascapture.io/consent' },
      { label: 'Seguridad (Atlas Capture)', url: 'https://atlascapture.io/safety' },
      { label: 'Ficha en la App Store', url: 'https://apps.apple.com/app/id6755671397' },
    ],
    es: {
      description:
        'Atlas Capture es una app para iPhone en la que grabas en vídeo tareas cotidianas (doblar ropa, fregar, regar plantas…) con el móvil sujeto a la cabeza, y recibes un pago por hora aprobada. Esas grabaciones se usan para entrenar sistemas de IA y robótica.',
      needs: [
        'Ser mayor de 18 años y tener una sola cuenta.',
        'Un iPhone 11 o más reciente con iOS 16.4 o superior, y una cinta para sujetar el móvil a la cabeza.',
        'Completar la verificación de identidad, edad, país, impuestos y pago que pidan los términos.',
        'Que cualquier otro adulto que aparezca en tus grabaciones complete personalmente sus propios consentimientos.',
      ],
      consider: [
        'No hay garantía de un mínimo de tareas, horas ni ingresos, y solo se paga el trabajo aprobado tras una revisión humana o automática (incluida IA).',
        'El importe por hora no figura en las páginas oficiales: depende de la tarea y del país. Las cifras de su web son un ejemplo.',
        'Cedes los derechos de propiedad intelectual de tus grabaciones, sin regalías, y autorizas el uso de tu imagen y voz.',
        'Las grabaciones pueden mostrar tu cara y tu casa, y pueden llegar a clientes de la empresa con tu persona aún identificable.',
        'No se indican los métodos de pago ni los plazos en las páginas oficiales, y los costes bancarios o de conversión los asumes tú.',
      ],
      faq: [
        {
          q: '¿Qué es Atlas Capture y cómo funciona?',
          a: 'Eliges una tarea, la grabas siguiendo las instrucciones en pantalla con el iPhone en la cabeza y envías el vídeo. Se comprueba que se vean las manos, el movimiento y la calidad. Las horas aprobadas se pagan. Eres tú quien decide qué tareas aceptas.',
        },
        {
          q: '¿Cuánto se paga?',
          a: 'El pago es por hora aprobada y, según su página de seguridad, varía según el país y la tarea. No publican una tarifa concreta. Su web muestra ejemplos como 68,40 $ en una semana, pero son ilustrativos y no un ingreso garantizado.',
        },
        {
          q: '¿Cuál es el mínimo para cobrar y cómo se cobra?',
          a: 'Su web dice "retira desde 10 $" y que las retiradas se desbloquean con 5 horas aprobadas. Los métodos de pago y los plazos no se indican en sus páginas oficiales: los términos hablan de un proveedor de pagos externo. Las notas de versión de la App Store mencionan "pagos el mismo día", pero no son una condición oficial.',
        },
        {
          q: '¿Hay comisiones o costes?',
          a: 'Según sus términos, quien contribuye asume los gastos bancarios, de monedero, de cambio de divisa, de datos móviles y similares, salvo que la tarea diga otra cosa. Las disputas sobre un pago deben plantearse en un plazo de 30 días.',
        },
        {
          q: '¿Qué dispositivo necesito?',
          a: 'Un iPhone 11 o más reciente con iOS 16.4 o superior, una cinta para la cabeza (la app lo indica) y conexión estable. Según las notas de versión, la grabación en casa se limita a 30 minutos por sesión. Se necesita una cuenta propia y no se permiten emuladores ni dispositivos con jailbreak o root.',
        },
        {
          q: '¿Qué puedo y qué no puedo grabar?',
          a: 'No se pueden grabar menores, baños, conversaciones privadas, contraseñas, datos financieros o de salud, ni información confidencial de terceros. Si entra un menor o un adulto que no ha dado su consentimiento, hay que parar, borrar y no enviar. Están prohibidos los vídeos falsos, escenificados, generados con IA o reciclados.',
        },
        {
          q: '¿Qué reglas de cuenta hay?',
          a: 'Una cuenta por persona salvo autorización escrita, sin compartir cuentas, sin VPN ni emuladores, y sin abusar de los códigos de invitación. Pueden suspender o restringir la cuenta y rechazar envíos. No se indican umbrales de bloqueo, y los motivos se comunican "cuando sea razonablemente posible".',
        },
        {
          q: '¿Cómo borro mi cuenta y mis datos?',
          a: 'No se indica un borrado dentro de la app: según sus términos se puede solicitar el cierre de la cuenta, y la política de privacidad remite a un correo de contacto para ejercer tus derechos. Si retiras el consentimiento, dicen que dejarán de usar las grabaciones identificables y, cuando la ley lo exija, las borrarán o anonimizarán.',
        },
      ],
      security: {
        says: [
          'Atlas Capture LLC figura como responsable del tratamiento de los datos en su política de privacidad.',
          'Afirma aplicar medidas razonables de seguridad administrativas, técnicas y físicas, y reconoce que ningún sistema es completamente seguro.',
          'Dice que no vende información personal, y reconoce derechos de acceso, corrección, borrado, portabilidad y oposición, además de poder retirar el consentimiento.',
          'Su página de seguridad dice que el vídeo identificable se comparte con socios solo con tu consentimiento.',
        ],
        know: [
          'El vídeo puede incluir información sensible, como datos biométricos (rasgos faciales), tu voz si activas el audio, y el lugar donde grabas.',
          'En el consentimiento aceptas que las grabaciones se usen para crear conjuntos de datos comerciales y entrenar sistemas de IA, y que se compartan con clientes y sus proveedores, que pueden recibirlas con tu persona identificable.',
          'Sus términos dicen que cedes de forma irrevocable la propiedad intelectual de lo que grabes, aunque Atlas no lo acepte, y que no cobras regalías.',
          'La política de privacidad dice que el vídeo puede conservarse indefinidamente para investigación.',
          'La ficha de la App Store clasifica fotos, vídeos y audio como "no vinculados a ti", lo que no encaja con lo que dicen su política y su consentimiento. Son datos autodeclarados por el desarrollador.',
          'Las páginas muestran valoraciones distintas (4,8 en su web, 4,7 en la App Store) y los términos y el consentimiento son de noviembre de 2026, por lo que pueden cambiar.',
        ],
      },
    },
    en: {
      description:
        'Atlas Capture is an iPhone app where you record everyday tasks on video (folding laundry, washing dishes, watering plants…) with the phone mounted on your head, and get paid per approved hour. Those recordings are used to train AI and robotics systems.',
      needs: [
        'Being over 18 and having a single account.',
        'An iPhone 11 or newer running iOS 16.4 or later, and a head strap to hold the phone.',
        'Completing the identity, age, country, tax and payment verification the terms require.',
        'Any other adult appearing in your recordings must personally complete their own consents.',
      ],
      consider: [
        'There is no guaranteed minimum of tasks, hours or earnings, and only approved work is paid after a human or automated review (including AI).',
        'The hourly rate is not stated on the official pages: it depends on the task and the country. The figures on its site are examples.',
        'You assign the intellectual property rights of your recordings, with no royalties, and allow the use of your likeness and voice.',
        'Recordings can show your face and your home, and may reach the company\'s customers with you still identifiable.',
        'Payment methods and timing are not stated on the official pages, and bank or conversion costs are yours.',
      ],
      faq: [
        {
          q: 'What is Atlas Capture and how does it work?',
          a: 'You pick a task, record it following the on-screen steps with the iPhone on your head, and submit the video. They check that your hands are in view, the movement and the quality. Approved hours are paid. You decide which tasks to accept.',
        },
        {
          q: 'How much does it pay?',
          a: 'Pay is per approved hour and, according to its safety page, varies by country and task. It does not publish a specific rate. Its site shows examples such as $68.40 in one week, but they are illustrative and not guaranteed income.',
        },
        {
          q: 'What is the minimum to cash out and how do you get paid?',
          a: 'Its site says "withdraw from $10" and that withdrawals unlock at 5 approved hours. Payment methods and timing are not stated on its official pages: the terms refer to a third-party payment provider. App Store release notes mention "same day payouts", but that is not an official condition.',
        },
        {
          q: 'Are there fees or costs?',
          a: 'According to its terms, the contributor bears bank, wallet, foreign-exchange, mobile-data and similar charges unless the task says otherwise. Disputes about a payment must be raised within 30 days.',
        },
        {
          q: 'What device do I need?',
          a: 'An iPhone 11 or newer running iOS 16.4 or later, a head strap (the app says so) and a steady connection. According to the release notes, home recording is limited to 30 minutes per session. You need your own account and emulators or jailbroken or rooted devices are not allowed.',
        },
        {
          q: 'What can and cannot I record?',
          a: 'You cannot record minors, bathrooms, private conversations, passwords, financial or health details, or other people\'s confidential information. If a minor or a non-consenting adult enters the frame, you must stop, delete and not submit. Fabricated, staged, AI-generated or recycled footage is prohibited.',
        },
        {
          q: 'What account rules are there?',
          a: 'One account per person unless approved in writing, no account sharing, no VPNs or emulators, and no abuse of invite codes. They may suspend or restrict the account and reject submissions. Ban thresholds are not stated, and reasons are given "where reasonably practicable".',
        },
        {
          q: 'How do I delete my account and data?',
          a: 'No in-app deletion is stated: according to its terms you can request account closure, and the privacy policy points to a contact email to exercise your rights. If you withdraw consent, they say they will stop using identifiable recordings and, where the law requires, delete or anonymise them.',
        },
      ],
      security: {
        says: [
          'Atlas Capture LLC is named as the data controller in its privacy policy.',
          'It states it applies reasonable administrative, technical and physical safeguards, and acknowledges that no system is completely secure.',
          'It says it does not sell personal information, and recognises rights of access, correction, deletion, portability and objection, plus withdrawing consent.',
          'Its safety page says identifiable video is shared with partners only with your consent.',
        ],
        know: [
          'The video can include sensitive information, such as biometric data (facial features), your voice if you enable audio, and the place where you record.',
          'In the consent you agree that recordings may be used to create commercial datasets and train AI systems, and shared with customers and their service providers, who may receive them with you identifiable.',
          'Its terms say you irrevocably assign the intellectual property of what you record, even if Atlas does not accept it, and that you receive no royalties.',
          'The privacy policy says video may be retained indefinitely for research.',
          'The App Store listing files photos, videos and audio as "not linked to you", which does not match what its policy and consent say. It is self-declared by the developer.',
          'The pages show different ratings (4.8 on its site, 4.7 on the App Store) and the terms and consent date from November 2026, so they may change.',
        ],
      },
    },
  },
  clickworker: {
    checkedAt: '2026-11-22',
    sources: [
      { label: 'Página para clickworkers (Clickworker)', url: 'https://www.clickworker.com/clickworker/' },
      { label: 'Opciones de pago (centro de ayuda)', url: 'https://support-workplace.clickworker.com/support/solutions/articles/80000672350-what-payment-options-do-i-have-' },
      { label: 'Cuánto se cobra (centro de ayuda)', url: 'https://support-workplace.clickworker.com/support/solutions/articles/80000672347-how-much-will-i-be-paid-' },
      { label: 'Condiciones generales para clickworkers', url: 'https://workplace.clickworker.com/en/agreements/10123' },
      { label: 'Protección de datos para clickworkers', url: 'https://workplace.clickworker.com/en/agreements/10124' },
    ],
    es: {
      description:
        'Clickworker es una plataforma de microtareas en la que personas registradas como autónomas completan tareas como encuestas, redacción de textos, investigación, pruebas de apps, fotos o grabaciones de audio y vídeo, desde la web o su app, y cobran por tarea.',
      needs: [
        'Ser mayor de 18 años y tener una sola cuenta: se prohíben las cuentas múltiples.',
        'Un ordenador con navegador, conexión a internet y antimalware, por tu cuenta (la plataforma no aporta equipo).',
        'Que tu cuenta sea activada por la plataforma: no hay derecho a la activación, y los proyectos que ves dependen de tu perfil de cualificación y de las evaluaciones.',
        'Un método de cobro compatible: PayPal, Payoneer o una transferencia, según tu país.',
      ],
      consider: [
        'El pago por tarea puede ir desde céntimos hasta decenas de euros, y su propia ayuda dice que los ingresos varían mucho cada mes y que no deben considerarse un sustituto de un empleo.',
        'Cada cliente puede rechazar el trabajo: el pago es provisional hasta la aceptación, que suele llegar en unos siete días.',
        'Eres responsable de tus impuestos y tasas: te tratan como autónomo registrado.',
        'Los saldos por debajo del mínimo se acumulan, pero se pierden si borras la cuenta, y los importes no cobrados por falta de datos de pago se pierden a los tres años.',
        'Las condiciones generales son de 2021 y no coinciden del todo con el centro de ayuda: métodos, frecuencia y mínimos de pago.',
      ],
      faq: [
        {
          q: '¿Qué es Clickworker y cómo funciona?',
          a: 'Te registras, la plataforma activa tu cuenta y haces evaluaciones que determinan a qué proyectos accedes. Las tareas son microtareas y se hacen en su plataforma web o en la app de iOS y Android. Se pagan por tarea directamente por la empresa.',
        },
        {
          q: '¿Cuánto se paga?',
          a: 'Según su ayuda, el pago puede ir de unos céntimos a cantidades de dos cifras en euros, según el tiempo, la dificultad, la extensión del texto y las habilidades. Dicen que cuanto más rápido hagas el trabajo, mayor es el "salario por hora" objetivo. No hay un ingreso garantizado.',
        },
        {
          q: '¿Cómo y cuándo se cobra?',
          a: 'Su ayuda indica cinco métodos con pagos semanales (de miércoles a viernes): PayPal, Payoneer, SEPA, ACH y transferencia bancaria directa. Los plazos son de 3 a 5 días hábiles para SEPA y ACH y de 5 a 7 para la transferencia directa. Si no puedes usar ninguno, dicen que no pueden pagarte.',
        },
        {
          q: '¿Cuál es el mínimo para cobrar?',
          a: 'Depende del método: 10 € en PayPal y SEPA, 10 $ en ACH, y 20 € o 20 $ en Payoneer y en la transferencia directa. Las condiciones de 2021 hablan de 10 € para todos, así que conviene comprobar el mínimo de tu método.',
        },
        {
          q: '¿Hay comisiones?',
          a: 'No se indican comisiones ni retenciones en las páginas leídas. Como persona autónoma, eres tú quien declara y paga tus impuestos.',
        },
        {
          q: '¿Qué reglas de cuenta hay?',
          a: 'Una cuenta por persona, sin registrar cuentas para terceros ni usar bots o scripts. Pueden bloquear la cuenta por incumplir las condiciones, por intentar que se acepte un trabajo claramente deficiente o por dar información falsa. Te avisan como muy tarde en el momento del bloqueo y puedes objetar, con acceso a un servicio de mediación. Si se vuelve a registrar tras un bloqueo, no se permite.',
        },
        {
          q: '¿Qué verificaciones piden?',
          a: 'Pueden pedir pruebas de que tus datos son correctos y retener los pagos hasta recibirlas. Su ayuda menciona la verificación del teléfono, y el cobro por PayPal exige una cuenta verificada. No se detallan más requisitos en las páginas leídas, ni hay una regla expresa sobre VPN.',
        },
        {
          q: '¿Cómo borro mi cuenta y mis datos?',
          a: 'Según las condiciones, puedes desactivar la cuenta en cualquier momento y los datos personales se borran automáticamente, salvo los que la ley obliga a conservar, como facturas. Pierdes el saldo que no alcance el mínimo. Su política reconoce derechos de acceso, rectificación, supresión, limitación, portabilidad y oposición.',
        },
      ],
      security: {
        says: [
          'La política de protección de datos para clickworkers identifica a la empresa responsable del tratamiento.',
          'Su web habla de "estándares altos de seguridad" y de certificación ISO, y su página para clientes cita ISO 27001, pero no detalla medidas técnicas en la política para clickworkers.',
          'Dice conservar tus datos mientras la cuenta esté activa o mientras haga falta por motivos legales o de fraude.',
          'Reconoce el derecho a reclamar ante la autoridad de protección de datos competente.',
        ],
        know: [
          'Recoge nombre, dirección, correo, género, datos de pago, número de identificación fiscal, historial y calidad del trabajo (duración y tasa de rechazo), IP, horas de acceso, geolocalización aproximada y dispositivo.',
          'Usa proveedores externos como un servicio de soporte, un CRM, analítica de Google (con consentimiento; la app usa Firebase con identificador publicitario) y reCAPTCHA. Algunos pueden tratar datos fuera de la Unión Europea mediante cláusulas contractuales tipo.',
          'La sección para clickworkers no dice si se comparten datos con los clientes, ni si se venden.',
          'Existen condiciones y políticas separadas según la región, con distinta entidad contratante; lo anterior es la versión del resto del mundo.',
          'Las páginas dan cifras distintas sobre el tamaño de la comunidad (de 7 a más de 10 millones) y sobre su antigüedad (más de 15 o de 20 años).',
        ],
      },
    },
    en: {
      description:
        'Clickworker is a micro-task platform where people registered as freelancers complete tasks such as surveys, text creation, research, app testing, photos or audio and video recordings, from the web or its app, and are paid per task.',
      needs: [
        'Being over 18 and having a single account: multiple accounts are prohibited.',
        'A computer with a browser, an internet connection and anti-malware software, at your own expense (the platform provides no equipment).',
        'Having your account activated by the platform: there is no right to activation, and the projects you see depend on your qualification profile and assessments.',
        'A compatible payout method: PayPal, Payoneer or a bank transfer, depending on your country.',
      ],
      consider: [
        'Pay per task can range from cents to two-digit euro sums, and its own help center says income varies greatly each month and should not be considered a substitute for a job.',
        'Each client can reject the work: payment is provisional until acceptance, which usually comes within about seven days.',
        'You are responsible for your own taxes and duties: you are treated as a registered freelancer.',
        'Balances below the minimum carry over, but are forfeited if you delete the account, and amounts unpaid for lack of payment details are forfeited after three years.',
        'The general terms date from 2021 and do not fully match the help center: payment methods, frequency and minimums.',
      ],
      faq: [
        {
          q: 'What is Clickworker and how does it work?',
          a: 'You register, the platform activates your account and you take assessments that determine which projects you can access. Tasks are micro-tasks done on its web platform or in its iOS and Android app. You are paid per task directly by the company.',
        },
        {
          q: 'How much does it pay?',
          a: 'According to its help center, pay can range from a few cents to two-digit euro amounts, depending on time, difficulty, text length and skills. They say the faster you finish the work, the higher the targeted "hourly wage". There is no guaranteed income.',
        },
        {
          q: 'How and when do you get paid?',
          a: 'Its help center lists five methods with weekly payments (Wednesday to Friday): PayPal, Payoneer, SEPA, ACH and direct bank transfer. Times are 3 to 5 business days for SEPA and ACH and 5 to 7 for direct transfer. If you cannot use any of them, they say they cannot pay you.',
        },
        {
          q: 'What is the minimum to cash out?',
          a: 'It depends on the method: €10 for PayPal and SEPA, $10 for ACH, and €20 or $20 for Payoneer and direct transfer. The 2021 terms say €10 for all, so check the minimum for your method.',
        },
        {
          q: 'Are there fees?',
          a: 'No fees or withholdings are stated on the pages read. As a freelancer, you declare and pay your own taxes.',
        },
        {
          q: 'What account rules are there?',
          a: 'One account per person, no registering accounts for third parties and no bots or scripts. They may block the account for breaking the terms, for trying to get clearly poor work accepted or for giving false information. You are notified no later than the block and can object, with access to a mediation service. Re-registering after a block is not allowed.',
        },
        {
          q: 'What verifications do they ask for?',
          a: 'They may ask for evidence that your details are correct and withhold payouts until they receive it. Its help center mentions phone verification, and PayPal payouts require a verified account. No further requirements are detailed on the pages read, nor is there an express rule on VPNs.',
        },
        {
          q: 'How do I delete my account and data?',
          a: 'According to the terms, you can deactivate the account at any time and personal data is then deleted automatically, except what the law requires them to keep, such as invoices. You lose any balance below the minimum. Its policy recognises rights of access, rectification, erasure, restriction, portability and objection.',
        },
      ],
      security: {
        says: [
          'The data protection policy for clickworkers identifies the company responsible for processing.',
          'Its site talks about "high safety standards" and ISO certification, and its customer page cites ISO 27001, but the clickworker policy does not detail technical measures.',
          'It says it keeps your data while the account is active or as long as needed for legal or fraud-prevention reasons.',
          'It recognises the right to complain to the competent data protection authority.',
        ],
        know: [
          'It collects name, address, email, gender, payment details, tax identification number, work history and quality (duration and rejection rate), IP, login times, approximate geolocation and device.',
          'It uses third-party providers such as a support desk, a CRM, Google analytics (with consent; the app uses Firebase with an advertising ID) and reCAPTCHA. Some may process data outside the European Union under standard contractual clauses.',
          'The clickworker section does not say whether data is shared with customers, or whether it is sold.',
          'Separate terms and policies exist by region, with a different contracting entity; the above is the rest-of-world version.',
          'The pages give different figures for the size of the community (from 7 to over 10 million) and for its age (over 15 or over 20 years).',
        ],
      },
    },
  },
  fiverr: {
    checkedAt: '2026-11-22',
    sources: [
      { label: 'Cómo funciona Fiverr para freelancers (ayuda)', url: 'https://help.fiverr.com/hc/en-us/articles/34069565843985-How-Fiverr-works-for-freelancers' },
      { label: 'Cobrar y gestionar métodos de pago (ayuda)', url: 'https://help.fiverr.com/hc/en-us/articles/360010530058-Withdrawing-your-earnings-managing-payout-methods' },
      { label: 'Condiciones de pago (Fiverr)', url: 'https://www.fiverr.com/legal-portal/legal-terms/payment-terms-of-service' },
      { label: 'Política de pagos fuera de la plataforma (ayuda)', url: 'https://help.fiverr.com/hc/en-us/articles/12792122691601-Stay-protected-Fiverr-s-off-platform-policy' },
      { label: 'Cómo se aplican las políticas (ayuda)', url: 'https://help.fiverr.com/hc/en-us/articles/37333204286225-How-we-enforce-policies' },
      { label: 'Verificar tu identidad (ayuda)', url: 'https://help.fiverr.com/hc/en-us/articles/13127850435345-Verify-your-identity' },
    ],
    es: {
      description:
        'Fiverr es un marketplace de servicios freelance: publicas "gigs" (servicios con precio) o envías ofertas personalizadas, los clientes los compran a través de la plataforma y tú cobras al completar el pedido.',
      needs: [
        'Una sola cuenta de vendedor por persona: operar varias cuentas puede hacer perder la posibilidad de vender.',
        'Verificar tu identidad cuando se solicite, mediante un proveedor externo de verificación.',
        'Un método de cobro compatible, con su propio mínimo y comisión (por ejemplo PayPal o Payoneer).',
        'Un servicio que ofrecer y la disposición de mantener la comunicación y el cobro dentro de la plataforma.',
      ],
      consider: [
        'Los ingresos no están garantizados: dependen de que consigas clientes y de tu reputación en la plataforma.',
        'Según su ayuda, el freelancer recibe el 80 % del pago del cliente, lo que implica una comisión del 20 %. Conviene comprobarlo en tu panel, porque no consta en una declaración oficial reciente.',
        'Tras completar un pedido hay un periodo de liberación de 14 días (7 para algunos niveles) antes de poder retirar el dinero.',
        'Cada método de retirada tiene su mínimo y su comisión: por ejemplo, Payoneer tiene un mínimo de 10 $ y una comisión de 3 $.',
        'Cobrar fuera de la plataforma se considera infracción y puede acabar en la suspensión permanente, además de perder la protección de pagos.',
      ],
      faq: [
        {
          q: '¿Qué es Fiverr y cómo funciona?',
          a: 'Creas un perfil y publicas servicios con precio, o envías ofertas personalizadas a quien te contacta. El cliente paga a través de Fiverr, tú entregas el trabajo y, cuando el pedido se completa y pasa el periodo de liberación, el dinero queda disponible para retirar.',
        },
        {
          q: '¿Cuánto se gana?',
          a: 'Depende de tus precios, de la demanda de tu servicio y de tu reputación: no hay un ingreso garantizado. Fiverr tiene niveles de vendedor y planes como Seller Plus, que ofrecen herramientas y ventajas adicionales según su ayuda.',
        },
        {
          q: '¿Qué comisión cobra Fiverr?',
          a: 'Su ayuda indica que el freelancer recibe el 80 % del pago del cliente, lo que supone una comisión del 20 %. No consta en una declaración oficial reciente con esas palabras, así que conviene comprobarlo en tu panel. El cliente paga además una tarifa propia: una tarifa estándar del 5,5 % y 3,50 $ extra en pedidos de menos de 200 $.',
        },
        {
          q: '¿Cómo y cuándo se cobra?',
          a: 'El dinero queda disponible tras un periodo de liberación de 14 días desde que se marca el pedido como completado, o 7 días para vendedores Top Rated, Seller Plus y Pro Talent. Hay un pago anticipado con una comisión del 1 % del importe en liberación. La primera retirada puede tardar 24 horas más por seguridad.',
        },
        {
          q: '¿Cuál es el mínimo para retirar y hay comisiones?',
          a: 'Depende del método. PayPal tiene un mínimo de 1 $ y no cobra comisión de retirada, y Payoneer tiene un mínimo de 10 $ y una comisión de 3 $. El saldo se acumula hasta alcanzar el mínimo del método elegido. Consulta el resto de métodos en tu cuenta.',
        },
        {
          q: '¿Qué verificaciones piden?',
          a: 'Según su ayuda, usan un proveedor externo para verificar la identidad y dicen que el documento no se usa para otros fines ni se comparte con otros usuarios, y que nunca lo piden por correo. Si no se verifica, la cuenta puede quedar restringida: puedes completar los pedidos activos, pero no recibir nuevos.',
        },
        {
          q: '¿Qué reglas de cuenta hay?',
          a: 'Una cuenta por persona, sin identidades falsas y sin ocultar tu identidad o ubicación. Su sistema de aplicación de políticas es gradual: advertencia, segunda advertencia y suspensión, aunque las infracciones graves pueden saltarse esos pasos. Una restricción puede dar 60 días antes de la suspensión permanente, y crear una cuenta nueva tras una suspensión no está permitido.',
        },
        {
          q: '¿Qué pasa si me suspenden y tengo saldo?',
          a: 'Según su ayuda, si queda dinero en una cuenta suspendida hay que esperar 90 días antes de retirarlo, y existe la posibilidad de apelar contactando con el soporte, tal y como recogen sus términos.',
        },
      ],
      security: {
        says: [
          'Sus páginas de ayuda dicen que los pagos hechos dentro de la plataforma cuentan con protección de pago seguro y resolución de disputas.',
          'Afirma que el documento de identidad se verifica mediante un proveedor externo y no se usa para otros fines ni se comparte con otros usuarios.',
          'Dice que nunca pide verificar la identidad por correo electrónico.',
        ],
        know: [
          'Qué datos recoge, con quién los comparte y cuánto tiempo los conserva: consúltalo en su política de privacidad y sus términos oficiales.',
          'Lo que se resume aquí procede de páginas de ayuda y de condiciones de pago encontradas mediante buscador, algunas con meses de antigüedad.',
          'Quien cobra o contacta fuera de la plataforma pierde la protección de pagos y la resolución de disputas.',
          'Las comisiones y los periodos de liberación pueden cambiar: comprueba los vigentes en tu cuenta antes de fijar precios.',
        ],
      },
    },
    en: {
      description:
        'Fiverr is a freelance services marketplace: you publish "gigs" (services with a price) or send custom offers, clients buy them through the platform and you get paid when the order is completed.',
      needs: [
        'One seller account per person: operating several accounts can make you lose the ability to sell.',
        'Verifying your identity when asked, through a third-party verification provider.',
        'A compatible payout method, with its own minimum and fee (for example PayPal or Payoneer).',
        'A service to offer and the willingness to keep communication and payment inside the platform.',
      ],
      consider: [
        'Income is not guaranteed: it depends on finding clients and on your reputation on the platform.',
        'According to its help center, the freelancer receives 80% of the client\'s payment, which implies a 20% commission. Check it in your dashboard, as it does not appear in a recent official statement.',
        'After an order is completed there is a 14-day clearing period (7 for some levels) before you can withdraw the money.',
        'Each withdrawal method has its own minimum and fee: for example, Payoneer has a $10 minimum and a $3 fee.',
        'Getting paid off-platform is considered a violation and can lead to permanent suspension, plus loss of payment protection.',
      ],
      faq: [
        {
          q: 'What is Fiverr and how does it work?',
          a: 'You create a profile and publish services with a price, or send custom offers to people who contact you. The client pays through Fiverr, you deliver the work and, once the order is completed and the clearing period passes, the money becomes available to withdraw.',
        },
        {
          q: 'How much can you earn?',
          a: 'It depends on your prices, the demand for your service and your reputation: there is no guaranteed income. Fiverr has seller levels and plans such as Seller Plus, which according to its help center offer extra tools and advantages.',
        },
        {
          q: 'What commission does Fiverr charge?',
          a: 'Its help center indicates the freelancer receives 80% of the client\'s payment, meaning a 20% commission. It does not appear in a recent official statement in those words, so check it in your dashboard. The client also pays a fee of their own: a standard 5.5% fee and an extra $3.50 on orders under $200.',
        },
        {
          q: 'How and when do you get paid?',
          a: 'Money becomes available after a 14-day clearing period from when the order is marked complete, or 7 days for Top Rated, Seller Plus and Pro Talent sellers. There is an early payout with a fee of 1% of the amount being cleared. Your first withdrawal may take 24 hours longer for security.',
        },
        {
          q: 'What is the minimum to withdraw and are there fees?',
          a: 'It depends on the method. PayPal has a $1 minimum and no withdrawal fee, and Payoneer has a $10 minimum and a $3 fee. The balance accumulates until it reaches the minimum of the chosen method. Check the other methods in your account.',
        },
        {
          q: 'What verifications do they ask for?',
          a: 'According to its help center, they use a third-party provider to verify identity and say the ID is not used for other purposes or shared with other users, and that they never ask for it by email. If it is not verified, the account can be restricted: you can complete active orders but not receive new ones.',
        },
        {
          q: 'What account rules are there?',
          a: 'One account per person, no fake identities and no concealing your identity or location. Its enforcement system is graduated: a warning, a second warning and suspension, although severe violations can skip those steps. A restriction can give 60 days before permanent suspension, and creating a new account after a suspension is not allowed.',
        },
        {
          q: 'What happens if I am suspended and have a balance?',
          a: 'According to its help center, if money remains in a suspended account you must wait 90 days before withdrawing it, and you can appeal by contacting support, as its terms state.',
        },
      ],
      security: {
        says: [
          'Its help pages say payments made inside the platform come with secure payment protection and dispute resolution.',
          'It states that the ID document is verified through a third-party provider and is not used for other purposes or shared with other users.',
          'It says it never asks for identity verification by email.',
        ],
        know: [
          'What data it collects, who it shares it with and how long it keeps it: check its official privacy policy and terms.',
          'What is summarised here comes from help pages and payment terms found through a search engine, some of them months old.',
          'Anyone who pays or communicates off-platform loses payment protection and dispute resolution.',
          'Fees and clearing periods can change: check the current ones in your account before setting prices.',
        ],
      },
    },
  },
  upwork: {
    checkedAt: '2026-11-22',
    sources: [
      { label: 'Cómo usar Upwork como freelancer', url: 'https://www.upwork.com/i/how-it-works/freelancer/' },
      { label: '¿Es gratis unirse a Upwork? Precios', url: 'https://www.upwork.com/resources/is-upwork-free' },
      { label: 'Centro legal (Upwork)', url: 'https://www.upwork.com/legal' },
      { label: 'Verificación de identidad (ayuda)', url: 'https://support.upwork.com/hc/en-us/articles/360001176427-Verify-your-identity' },
      { label: 'Preguntas frecuentes sobre verificación de identidad (ayuda)', url: 'https://support.upwork.com/hc/en-us/articles/34397755511955-Identity-verification-Frequently-asked-questions' },
      { label: 'Preséntate con autenticidad (ayuda)', url: 'https://support.upwork.com/hc/en-us/articles/18513114070419-Represent-yourself-authentically' },
    ],
    es: {
      description:
        'Upwork es un marketplace de trabajo freelance: creas un perfil, envías propuestas a proyectos usando "Connects" y trabajas por horas o por precio fijo con clientes, con herramientas de contrato y de pago dentro de la plataforma.',
      needs: [
        'Una sola cuenta por persona, que puede incluir perfiles de freelancer, cliente y agencia. No se permite compartir, vender ni transferir la cuenta.',
        'Verificar tu identidad al registrarte y periódicamente después, con documento oficial, comprobación visual o número de teléfono.',
        'Connects para enviar propuestas: la cuenta básica recibe 10 al mes y se pueden comprar más.',
        'Un perfil que te represente con autenticidad.',
      ],
      consider: [
        'Los ingresos no están garantizados: compites con otros freelancers por cada proyecto.',
        'Presentar propuestas cuesta Connects: 0,15 $ cada uno, en paquetes de 10, y los no usados caducan al año.',
        'La comisión del freelancer es variable, de entre el 0 % y el 15 % de lo que ganas, y se ve antes de enviar la propuesta o aceptar la oferta. En contratos directos es del 5 %.',
        'Para que las horas estén cubiertas por la protección de pago por horas hay que haber usado el Work Diary, que muestra al cliente el tiempo trabajado y capturas.',
        'Freelancer Plus cuesta 19,99 $ al mes (27 $ si se contrata por la App Store de Apple) y da 100 Connects al mes.',
      ],
      faq: [
        {
          q: '¿Qué es Upwork y cómo funciona?',
          a: 'Creas un perfil, buscas proyectos, envías propuestas (cada una cuesta Connects) y, si el cliente te elige, firmáis un contrato por horas o por precio fijo. El pago pasa por la plataforma, con protección de pago según el tipo de contrato.',
        },
        {
          q: '¿Cuánto se gana?',
          a: 'Depende de tu especialidad, tu tarifa y de que consigas clientes. No hay un ingreso garantizado, y a lo que cobres hay que restar la comisión y el coste de los Connects.',
        },
        {
          q: '¿Qué comisiones hay?',
          a: 'La comisión de servicio del freelancer es variable, de entre el 0 % y el 15 % de tus ingresos. Se ve antes de enviar una propuesta o aceptar una oferta y se mantiene fija durante el contrato. Se cobra sobre lo ganado, no por adelantado. En contratos directos hay una comisión del 5 %, y los miembros activos de Freelancer Plus no pagan comisión en ellos.',
        },
        {
          q: '¿Qué son los Connects y cuánto cuestan?',
          a: 'Son créditos que se gastan al enviar propuestas. La cuenta básica recibe 10 al mes y Freelancer Plus, 100. Se pueden comprar a 0,15 $ cada uno en paquetes de 10, los no usados pasan al mes siguiente y caducan al año.',
        },
        {
          q: '¿Cómo y cuándo se cobra? ¿Hay mínimos?',
          a: 'Los métodos de retirada, sus mínimos y comisiones y el periodo de revisión de los pagos no se detallan aquí: compruébalos en tu cuenta o en su centro de ayuda antes de empezar.',
        },
        {
          q: '¿Qué verificaciones piden?',
          a: 'Según su acuerdo de usuario, la cuenta se verifica al registrarte y periódicamente después, y algunas funciones pueden limitarse durante el proceso. Sus páginas de ayuda citan documento oficial, comprobación visual y número de teléfono. Tras la notificación hay siete días para completar la verificación antes de que la cuenta quede en espera.',
        },
        {
          q: '¿Qué reglas de cuenta hay?',
          a: 'Una cuenta por persona salvo permiso escrito de Upwork, y no se puede compartir ni transferir. Debes presentarte con autenticidad. Sus reglas sobre pagos o contacto fuera de la plataforma, el uso de IA y los motivos de suspensión no se detallan aquí: consúltalas en sus términos.',
        },
        {
          q: '¿Cómo borro mi cuenta y mis datos?',
          a: 'Cómo se cierra la cuenta y cómo se piden los datos no se detalla aquí: consúltalo en su centro legal.',
        },
      ],
      security: {
        says: [
          'Sobre la verificación de identidad, dice que no vende la información enviada y que elimina las imágenes de verificación a los 30 días.',
          'Su acuerdo de usuario establece la verificación de la cuenta al registrarte y periódicamente después.',
        ],
        know: [
          'Qué datos recoge, con quién los comparte y cuánto tiempo los conserva: consúltalo en su política de privacidad y sus términos oficiales, en su centro legal.',
          'Lo que se resume aquí procede de páginas de ayuda y de recursos de Upwork encontrados mediante buscador, algunos con antigüedad.',
          'El Work Diary muestra al cliente el tiempo trabajado y capturas de pantalla de tu trabajo; que las capturas se apliquen se deduce de su documentación para desarrolladores, no de los términos.',
          'Las comisiones y los costes de los Connects pueden cambiar: comprueba los vigentes en tu cuenta.',
        ],
      },
    },
    en: {
      description:
        'Upwork is a freelance work marketplace: you create a profile, send proposals to projects using "Connects" and work hourly or for a fixed price with clients, with contract and payment tools inside the platform.',
      needs: [
        'One account per person, which can include freelancer, client and agency profiles. Sharing, selling or transferring the account is not allowed.',
        'Verifying your identity when you register and periodically afterwards, with an official ID, a visual check or a phone number.',
        'Connects to send proposals: the basic account receives 10 a month and more can be bought.',
        'A profile that represents you authentically.',
      ],
      consider: [
        'Income is not guaranteed: you compete with other freelancers for each project.',
        'Submitting proposals costs Connects: $0.15 each, in bundles of 10, and unused ones expire after a year.',
        'The freelancer fee is variable, between 0% and 15% of what you earn, and is shown before you submit the proposal or accept the offer. On direct contracts it is 5%.',
        'For hours to be covered by hourly payment protection you must have used the Work Diary, which shows the client the time worked and screenshots.',
        'Freelancer Plus costs $19.99 a month ($27 if bought through Apple\'s App Store) and gives 100 Connects a month.',
      ],
      faq: [
        {
          q: 'What is Upwork and how does it work?',
          a: 'You create a profile, look for projects, send proposals (each one costs Connects) and, if the client picks you, you sign an hourly or fixed-price contract. Payment goes through the platform, with payment protection depending on the contract type.',
        },
        {
          q: 'How much can you earn?',
          a: 'It depends on your specialty, your rate and on finding clients. There is no guaranteed income, and from what you charge you must subtract the fee and the cost of Connects.',
        },
        {
          q: 'What fees are there?',
          a: 'The freelancer service fee is variable, between 0% and 15% of your earnings. It is shown before you submit a proposal or accept an offer and stays fixed during the contract. It is charged on what you earn, not upfront. Direct contracts have a 5% fee, and active Freelancer Plus members pay no fee on them.',
        },
        {
          q: 'What are Connects and how much do they cost?',
          a: 'They are credits spent when sending proposals. The basic account receives 10 a month and Freelancer Plus 100. They can be bought at $0.15 each in bundles of 10, unused ones roll over to the next month and expire after a year.',
        },
        {
          q: 'How and when do you get paid? Are there minimums?',
          a: 'Withdrawal methods, their minimums and fees, and the payment review period are not detailed here: check them in your account or its help center before you start.',
        },
        {
          q: 'What verifications do they ask for?',
          a: 'According to its user agreement, the account is verified at registration and periodically afterwards, and some features may be limited during the process. Its help pages cite an official ID, a visual check and a phone number. After being notified you have seven days to complete verification before the account is put on hold.',
        },
        {
          q: 'What account rules are there?',
          a: 'One account per person unless Upwork gives written permission, and it cannot be shared or transferred. You must represent yourself authentically. Its rules on off-platform payment or contact, AI use and suspension reasons are not detailed here: check its terms.',
        },
        {
          q: 'How do I delete my account and data?',
          a: 'How the account is closed and how data is requested is not detailed here: check its legal center.',
        },
      ],
      security: {
        says: [
          'On identity verification, it says it does not sell the submitted information and deletes verification images after 30 days.',
          'Its user agreement sets account verification at registration and periodically afterwards.',
        ],
        know: [
          'What data it collects, who it shares it with and how long it keeps it: check its official privacy policy and terms in its legal center.',
          'What is summarised here comes from help pages and Upwork resources found through a search engine, some of them dated.',
          'The Work Diary shows the client the time worked and screenshots of your work; that screenshots apply is inferred from its developer documentation, not from the terms.',
          'Fees and the cost of Connects can change: check the current ones in your account.',
        ],
      },
    },
  },
  preply: {
    checkedAt: '2026-11-22',
    sources: [
      { label: 'Enseñar en Preply (web oficial)', url: 'https://preply.com/en/teach' },
      { label: 'Modelo de comisión (ayuda para tutores)', url: 'https://help.preply.com/en/articles/4171383-preply-commission-model' },
      { label: 'Cuándo y cómo se cobran las clases (ayuda)', url: 'https://help.preply.com/en/articles/4171348-when-and-how-you-get-paid-for-lessons' },
      { label: 'Cómo retirar tus ganancias (ayuda)', url: 'https://help.preply.com/en/articles/15083120-how-to-withdraw-your-earnings' },
      { label: 'Verificación de identidad (ayuda)', url: 'https://help.preply.com/en/articles/4175176-identity-verification-guidelines' },
      { label: 'Documentos legales (Preply)', url: 'https://preply.com/en/legal' },
    ],
    es: {
      description:
        'Preply es un marketplace de clases particulares online: creas un perfil de tutor, fijas tu tarifa por hora, los alumnos reservan clases contigo y se imparten por videollamada en su aula virtual.',
      needs: [
        'Ser mayor de 18 años.',
        'Un perfil con foto, un vídeo de presentación de hasta 2 minutos y descripción, que su equipo revisa en unos 3 días laborables.',
        'Un ordenador, conexión estable, webcam y micrófono.',
        'Verificar tu identidad con pasaporte o documento oficial antes de poder retirar tus ganancias.',
      ],
      consider: [
        'La comisión de Preply va del 18 % al 33 % según tus horas dadas: empiezas en el 33 %, baja al 28 % tras 20 horas y sigue bajando con la experiencia.',
        'La primera clase de prueba con un alumno nuevo tiene una comisión del 100 %: Preply se la queda entera.',
        'No hay garantía de alumnos: tienes que competir por reservas y no hay un horario ni un compromiso mínimo.',
        'Retirar cuesta una comisión según el método (por ejemplo, un 2 % con tope de 20 $ en PayPal) y los saldos se guardan en dólares.',
        'El pago de cada clase llega al saldo unos 15 minutos después de terminar en su aula virtual, y a las 72 horas si la das fuera de ella.',
      ],
      faq: [
        {
          q: '¿Qué es Preply y cómo funciona?',
          a: 'Te registras, completas tu perfil (foto, vídeo de presentación, descripción y disponibilidad) y su equipo lo revisa en unos 3 días laborables. Fijas tu tarifa por hora y puedes cambiarla cuando quieras. Los alumnos reservan y las clases se dan por videollamada.',
        },
        {
          q: '¿Cuánto se gana?',
          a: 'Su web dice que los tutores de inglés cobran de media entre 15 y 25 $ por hora y que los más populares ganan hasta 550 $ a la semana. Es una cifra de marketing para los mejores casos, no un ingreso garantizado. Lo que recibes es tu tarifa menos la comisión.',
        },
        {
          q: '¿Qué comisión cobra Preply?',
          a: 'Gratis registrarse y tener perfil. En la primera clase de prueba con un alumno nuevo, la comisión es del 100 %. En las siguientes, entre el 18 % y el 33 % según las horas dadas en total (pruebas incluidas): empieza en el 33 % y baja al 28 % tras 20 horas. Su ejemplo: con 10 $ por hora, un tutor nuevo recibe 6,70 $ por clase, y uno con más de 400 horas, 8,20 $.',
        },
        {
          q: '¿Cómo y cuándo se cobra?',
          a: 'Una clase se confirma unos 15 minutos después de su hora de fin en el aula de Preply, o a las 72 horas fuera de ella, y las ganancias pasan a tu saldo ya sin la comisión. Después retiras por transferencia bancaria (con Wise), Wise, PayPal, Payoneer o Skrill, según tu ubicación. Los plazos de cada método no constan en su ayuda para tutores: compruébalos al retirar.',
        },
        {
          q: '¿Cuáles son los mínimos y comisiones de retirada?',
          a: 'Transferencia bancaria y Wise: mínimo de 10 $ y máximo de 3.000 $ por operación, con una comisión fija de entre unos 0,56 $ y 1,13 $ más una de conversión si no es en dólares. PayPal: sin mínimo y comisión del 2 % (hasta 20 $). Payoneer: mínimo de 20 $ más 1 $ de comisión. Skrill: comisión del 1 %. PayPal, Payoneer y Skrill se procesan en dólares.',
        },
        {
          q: '¿Qué verificaciones piden?',
          a: 'Hay que verificar la identidad antes de retirar, con una foto de pasaporte o documento oficial tomada en ese momento: no se aceptan fotos previas. No verifican documentos de una lista de países o regiones sujetos a restricciones. Dicen que tus datos de identidad solo están disponibles para su personal hasta 60 días y se borran del sistema como máximo en un año.',
        },
        {
          q: '¿Qué reglas de cuenta hay?',
          a: 'No incluyas datos de contacto, precios de clases ni información engañosa en el perfil, o puede rechazarse. Dicen que los perfiles que no sigan sus políticas pueden bloquearse. La regla de una cuenta por persona, la de pagos fuera de la plataforma, la política de cancelación y los motivos de suspensión no se detallan aquí: están en sus términos.',
        },
        {
          q: '¿Cómo borro mi cuenta y mis datos?',
          a: 'Su política de privacidad incluye apartados sobre conservación de datos, derechos del usuario y transferencias internacionales, y remite a contactos de privacidad y de delegado de protección de datos para ejercer tus derechos.',
        },
      ],
      security: {
        says: [
          'Dicen que los datos de identidad solo los ve su personal durante 60 días como máximo y que se eliminan del sistema en un año como máximo.',
          'Su política de privacidad tiene secciones sobre seguridad, derechos del usuario, derechos según la legislación estatal y transferencias internacionales.',
          'Ofrece un contacto de delegado de protección de datos para consultas de privacidad.',
        ],
        know: [
          'Si se graban las clases, si se venden datos y cuánto tiempo se conservan no se detalla aquí: consúltalo en su política de privacidad.',
          'Los términos de servicio, la política de pagos y reembolsos y el código de conducta no se resumen aquí: están en su centro legal.',
          'Hay que verificar la identidad con un documento oficial antes de cobrar, y el saldo se guarda en dólares.',
          'La comisión es muy alta al principio: el 33 % y el 100 % en la primera clase de cada alumno. Revisa sus tablas actuales antes de fijar tu tarifa.',
        ],
      },
    },
    en: {
      description:
        'Preply is an online tutoring marketplace: you create a tutor profile, set your hourly rate, students book lessons with you and they take place by video call in its virtual classroom.',
      needs: [
        'Being over 18.',
        'A profile with a photo, an introduction video of up to 2 minutes and a description, which its team reviews in about 3 business days.',
        'A computer, a stable connection, a webcam and a microphone.',
        'Verifying your identity with a passport or official ID before you can withdraw your earnings.',
      ],
      consider: [
        'Preply\'s commission runs from 18% to 33% depending on your teaching hours: you start at 33%, it drops to 28% after 20 hours and keeps falling with experience.',
        'The first trial lesson with a new student carries a 100% commission: Preply keeps all of it.',
        'There is no guarantee of students: you compete for bookings and there is no schedule or minimum commitment.',
        'Withdrawing costs a fee depending on the method (for example 2% capped at $20 on PayPal) and balances are held in dollars.',
        'Payment for each lesson reaches your balance about 15 minutes after it ends in its virtual classroom, and after 72 hours if taught outside it.',
      ],
      faq: [
        {
          q: 'What is Preply and how does it work?',
          a: 'You register, complete your profile (photo, introduction video, description and availability) and its team reviews it in about 3 business days. You set your hourly rate and can change it any time. Students book and lessons take place by video call.',
        },
        {
          q: 'How much can you earn?',
          a: 'Its site says English tutors charge $15 to $25 an hour on average and that the most popular earn up to $550 a week. That is a marketing figure for the best cases, not guaranteed income. What you receive is your rate minus the commission.',
        },
        {
          q: 'What commission does Preply charge?',
          a: 'Signing up and hosting a profile is free. On the first trial lesson with a new student the commission is 100%. On later lessons it is between 18% and 33% depending on total hours taught (trials included): it starts at 33% and drops to 28% after 20 hours. Its example: at $10 an hour a new tutor receives $6.70 per lesson, and one with over 400 hours receives $8.20.',
        },
        {
          q: 'How and when do you get paid?',
          a: 'A lesson is confirmed about 15 minutes after its end time in Preply\'s classroom, or after 72 hours outside it, and the earnings move to your balance with the commission already taken out. You then withdraw by bank transfer (powered by Wise), Wise, PayPal, Payoneer or Skrill, depending on your location. Processing times for each method are not given in its tutor help: check them when you withdraw.',
        },
        {
          q: 'What are the withdrawal minimums and fees?',
          a: 'Bank transfer and Wise: $10 minimum and $3,000 maximum per transaction, with a fixed fee of roughly $0.56 to $1.13 plus a conversion fee if it is not in dollars. PayPal: no minimum and a 2% fee (up to $20). Payoneer: $20 minimum plus a $1 fee. Skrill: 1% fee. PayPal, Payoneer and Skrill are processed in dollars.',
        },
        {
          q: 'What verifications do they ask for?',
          a: 'You must verify your identity before withdrawing, with a photo of a passport or official ID taken at that moment: earlier photos are not accepted. They do not verify documents from a list of countries or regions under restrictions. They say your identity data is only available to their staff for up to 60 days and is removed from the system within a year at most.',
        },
        {
          q: 'What account rules are there?',
          a: 'Do not include contact details, lesson prices or misleading information in your profile, or it may be rejected. They say profiles that do not follow their policies may be blocked. The one-account rule, the off-platform payment rule, the cancellation policy and the suspension reasons are not detailed here: they are in its terms.',
        },
        {
          q: 'How do I delete my account and data?',
          a: 'Its privacy policy has sections on data retention, user rights and international transfers, and points to privacy and data protection officer contacts to exercise your rights.',
        },
      ],
      security: {
        says: [
          'They say identity data is only seen by their staff for up to 60 days and is removed from the system within a year at most.',
          'Its privacy policy has sections on security, user rights, state-specific rights and international transfers.',
          'It lists a data protection officer contact for privacy queries.',
        ],
        know: [
          'Whether lessons are recorded, whether data is sold and how long it is kept are not detailed here: check its privacy policy.',
          'The terms of service, the refund and payment policy and the code of conduct are not summarised here: they are in its legal center.',
          'You must verify your identity with an official document before getting paid, and the balance is held in dollars.',
          'The commission is high at first: 33% and 100% on each student\'s first lesson. Check its current tables before setting your rate.',
        ],
      },
    },
  },
  italki: {
    checkedAt: '2026-11-22',
    sources: [
      { label: 'Conviértete en profesor (italki)', url: 'https://teach.italki.com/' },
      { label: 'Requisitos de la solicitud (italki)', url: 'https://teach.italki.com/application' },
      { label: 'Términos de servicio (italki)', url: 'https://www.italki.com/en/tos' },
      { label: 'Política de privacidad (italki)', url: 'https://www.italki.com/en/privacy' },
      { label: 'Política de pagos (italki)', url: 'https://www.italki.com/paymentterms' },
      { label: 'Política para profesores (italki)', url: 'https://www.italki.com/instructorterms' },
    ],
    es: {
      description:
        'italki es un marketplace de clases de idiomas online: los profesores fijan sus precios y horarios, los alumnos compran clases con créditos y las clases se dan por videollamada.',
      needs: [
        'Ser mayor de 18 años y tener una única cuenta activa.',
        'Enviar una solicitud con vídeo de presentación, foto de perfil y copia de tu pasaporte o documento oficial, y aceptar una verificación de identidad.',
        'Para los profesores profesionales, certificados de enseñanza.',
        'Información fiscal completa y actualizada, sin la cual pueden restringirse las retiradas.',
      ],
      consider: [
        'El porcentaje de comisión no figura en sus términos: dicen que varía según el tipo de clase, el tamaño del paquete y tu rendimiento, y lo remiten a un artículo de ayuda.',
        'Sus términos no indican el mínimo de retirada ni los plazos de cobro, y los costes del método de retirada los cobra un tercero.',
        'Los créditos están ligados al dólar y italki no responde de las fluctuaciones de divisa al retirar.',
        'Pueden retrasar o detener el pago si hay disputas importantes o si incumples los términos, y la suspensión puede aplicarse sin aviso previo.',
        'Prohíben cobrar fuera de la plataforma o animar a los alumnos a trabajar contigo fuera de ella, y deberías pagar la comisión que italki habría recibido.',
      ],
      faq: [
        {
          q: '¿Qué es italki y cómo funciona?',
          a: 'Solicitas ser profesor con tu vídeo, foto y documento, y italki evalúa tu solicitud. Si te aprueban, fijas tus precios y horarios. El contrato de clase se forma entre alumno y profesor, y italki no es parte de él. Los alumnos pagan con créditos.',
        },
        {
          q: '¿Cuánto se gana?',
          a: 'Lo decide cada profesor: sus términos dicen que eres tú, y no italki, quien fija el importe de clases y paquetes. Su web habla de más de 10 millones de alumnos y de más de 150 idiomas, pero son afirmaciones de marketing y no garantizan que consigas alumnos.',
        },
        {
          q: '¿Qué comisión cobra italki?',
          a: 'El porcentaje no figura en sus términos. Sus términos dicen que la comisión se cobra cuando el alumno confirma la clase (o se confirma sola) y que puede variar según el tipo de clase, el número de clases del paquete y tu rendimiento. No se cobra comisión sobre los créditos que se reembolsan al alumno. Para el cálculo remiten a un artículo de su centro de ayuda.',
        },
        {
          q: '¿Cómo y cuándo se cobra?',
          a: 'Cuando la clase se confirma, los créditos pasan a tu monedero de profesor menos la comisión. Los alumnos tienen 72 horas tras el final para reportar problemas, y si no, se confirma sola. Retiras con métodos como PayPal y otros proveedores externos. Sus términos no indican el mínimo de retirada ni el calendario de pagos.',
        },
        {
          q: '¿Hay comisiones de retirada?',
          a: 'Según su política, el proveedor del método de retirada puede cobrar comisiones que italki no controla. No indican una comisión propia de retirada ni el tipo de cambio. Dicen que los créditos están ligados al dólar y que no responden de las fluctuaciones de divisa.',
        },
        {
          q: '¿Qué verificaciones piden?',
          a: 'Una copia del pasaporte o documento oficial, y aceptas que italki o un proveedor externo haga una verificación de identidad. Su política también permite comprobaciones de antecedentes, como registros penales, en la medida que lo permita la ley. Para profesores profesionales piden certificados de enseñanza.',
        },
        {
          q: '¿Qué reglas de cuenta hay?',
          a: 'Una sola cuenta activa por persona y sin cuentas de alumno falsas. No se puede pedir ni aceptar pagos fuera de la plataforma, ni poner datos de contacto personales en el perfil. Las cancelaciones o cambios con el consentimiento del alumno deben hacerse con más de 24 horas de antelación, salvo emergencias reales. Pueden retirar el estatus de profesor, congelar el monedero o cerrar la cuenta, y hay vías de reclamación y mediación.',
        },
        {
          q: '¿Cómo borro mi cuenta y mis datos?',
          a: 'Según su política de privacidad, puedes pedirlo en Ajustes > Privacidad o por correo. Sus resúmenes indican que las cuentas se consideran inactivas a los 12 meses, que se borran en un plazo de 90 días tras desactivarlas y que los créditos no usados se pierden al cancelar. Para profesores, parece que hay que contactar con soporte.',
        },
      ],
      security: {
        says: [
          'Su política dice que solo graban tus aportaciones si activas la grabación o aceptas grabar como requisito, y la política para profesores dice que nunca es obligatoria.',
          'Reconoce derechos de acceso, corrección, borrado, limitación, oposición y retirada de permisos, y respeta la señal Global Privacy Control.',
          'Dice que no vende información personal salvo lo necesario para prestar el servicio.',
          'Resume medidas de seguridad como cortafuegos, servidores seguros y SSL, y avisa de brechas cuando la ley lo exija.',
        ],
        know: [
          'Recoge datos como nombre, correo, teléfono, facturación, actividad del micrófono (volumen del sonido) y, para profesores, certificados, CV y datos fiscales como la fecha de nacimiento, la dirección y el número de identificación fiscal.',
          'Con la grabación activada, las grabaciones y transcripciones pueden usarse para entrenar IA, y el contenido elegible puede compartirse con socios de IA para sus propios fines, incluidos los comerciales. Se excluyen las grabaciones con menores.',
          'Personal autorizado puede unirse a una sesión en curso para observarla y acceder a las grabaciones por seguridad.',
          'Su política se contradice sobre la venta de datos: una sección dice que la publicidad puede ser una "venta" según leyes de privacidad estatales y otra que no vende datos.',
          'Comparte datos con proveedores de pago y, mediante un correo en forma de hash, con plataformas de publicidad.',
          'Sus políticas indican una fecha de entrada en vigor posterior a la de esta ficha, así que pueden cambiar.',
        ],
      },
    },
    en: {
      description:
        'italki is an online language lesson marketplace: teachers set their prices and hours, students buy lessons with credits and lessons take place by video call.',
      needs: [
        'Being over 18 and having a single active account.',
        'Submitting an application with an introduction video, a profile photo and a copy of your passport or official ID, and agreeing to an identity verification.',
        'For professional teachers, teaching certificates.',
        'Complete and up-to-date tax information, without which withdrawals can be restricted.',
      ],
      consider: [
        'The commission percentage is not in its terms: they say it varies by lesson type, package size and your performance, and refer to a help article.',
        'Its terms do not state the withdrawal minimum or payment timing, and withdrawal method costs are charged by a third party.',
        'Credits are tied to the dollar and italki is not responsible for currency fluctuations when withdrawing.',
        'They can delay or stop payment if there are significant disputes or you break the terms, and suspension can apply without prior notice.',
        'They prohibit being paid off-platform or encouraging students to work with you outside it, and you would owe the commission italki would have received.',
      ],
      faq: [
        {
          q: 'What is italki and how does it work?',
          a: 'You apply to become a teacher with your video, photo and ID, and italki evaluates your application. If approved, you set your prices and hours. The lesson contract is formed between student and teacher, and italki is not a party to it. Students pay with credits.',
        },
        {
          q: 'How much can you earn?',
          a: 'Each teacher decides: its terms say you, not italki, set the amount for lessons and packages. Its site talks about over 10 million students and over 150 languages, but those are marketing claims and do not guarantee you will find students.',
        },
        {
          q: 'What commission does italki charge?',
          a: 'The percentage is not stated in its terms. Its terms say the commission is charged when the student confirms the lesson (or it is confirmed automatically) and can vary by lesson type, the number of lessons in a package and your performance. No commission is charged on credits refunded to the student. For the calculation they refer to an article in its help center.',
        },
        {
          q: 'How and when do you get paid?',
          a: 'When the lesson is confirmed, the credits move to your teacher wallet minus the commission. Students have 72 hours after the end to report problems, and otherwise it is confirmed automatically. You withdraw with methods such as PayPal and other third-party providers. Its terms do not state the withdrawal minimum or the payment schedule.',
        },
        {
          q: 'Are there withdrawal fees?',
          a: 'According to its policy, the provider of the withdrawal method may charge fees italki does not control. They do not state a withdrawal fee of their own or the exchange rate. They say credits are tied to the dollar and that they are not responsible for currency fluctuations.',
        },
        {
          q: 'What verifications do they ask for?',
          a: 'A copy of your passport or official ID, and you agree that italki or a third-party vendor may perform an identity verification. Its policy also allows background checks, such as criminal records, to the extent permitted by law. For professional teachers they ask for teaching certificates.',
        },
        {
          q: 'What account rules are there?',
          a: 'Only one active account per person and no fake student accounts. You cannot ask for or accept payment outside the platform, or put personal contact details in your profile. Cancellations or changes with the student\'s consent must be made more than 24 hours ahead, except in real emergencies. They can revoke teacher status, freeze the wallet or close the account, and there are complaint and mediation routes.',
        },
        {
          q: 'How do I delete my account and data?',
          a: 'According to its privacy policy, you can request it in Settings > Privacy or by email. Its summaries indicate accounts are considered inactive after 12 months, are deleted within 90 days of deactivation and unused credits are forfeited on cancellation. For teachers, it seems you must contact support.',
        },
      ],
      security: {
        says: [
          'Its policy says they record your contributions only if you enable recording or agree to it as a requirement, and the teacher policy says it is never required.',
          'It recognises rights of access, correction, deletion, restriction, objection and withdrawal of permissions, and honours the Global Privacy Control signal.',
          'It says it does not sell personal information except as necessary to provide the service.',
          'It summarises security measures such as firewalls, secured servers and SSL, and says it will notify breaches where the law requires.',
        ],
        know: [
          'It collects data such as name, email, phone, billing, microphone activity (sound volume) and, for teachers, certificates, CV and tax data such as date of birth, address and tax identification number.',
          'With recording enabled, recordings and transcripts may be used to train AI, and eligible content may be shared with AI partners for their own purposes, including commercial ones. Recordings involving children are excluded.',
          'Authorised staff may join a session in progress to observe it and access recordings for safety.',
          'Its policy contradicts itself on selling data: one section says advertising may be a "sale" under state privacy laws and another says it does not sell data.',
          'It shares data with payment providers and, through a hashed email, with advertising platforms.',
          'Its policies show an effective date later than the date of this page, so they may change.',
        ],
      },
    },
  },
  usertesting: {
    checkedAt: '2026-11-22',
    sources: [
      { label: 'Cómo ser participante (UserTesting)', url: 'https://www.usertesting.com/be-a-user-tester' },
      { label: 'Preguntas frecuentes para participantes (UserTesting)', url: 'https://www.usertesting.com/faq-contributors' },
      { label: 'Política de privacidad (UserTesting)', url: 'https://www.usertesting.com/privacy-policy' },
    ],
    es: {
      description:
        'UserTesting es una plataforma en la que empresas observan cómo personas usan sus webs y apps; quienes participan ("contributors") completan tests, encuestas o conversaciones en directo y reciben una recompensa por cada uno.',
      needs: [
        'Registrarte con tu correo, hacer un test de práctica y rellenar datos demográficos básicos. Si el test se aprueba, empiezas a recibir avisos de oportunidades.',
        'Un micrófono: es obligatorio para el test de práctica, y basta el integrado, aunque su ayuda recomienda auriculares si no tienes uno.',
        'Un ordenador con Windows o Mac (Chrome, Firefox, Edge o Safari según el sistema) o un móvil con iOS 14+ o Android 10+, con la app de UserTesting si participas desde el móvil.',
        'Una cuenta de PayPal: es el único método de cobro.',
      ],
      consider: [
        'La recompensa no es una cifra fija: depende del tipo de test, la duración y la demanda del cliente, y se muestra en tu panel antes de aceptar.',
        'Los pagos de los tests completados se envían normalmente 14 días después.',
        'Aparecen tests de forma continua, pero hay que encajar con las preguntas de selección de cada uno: no hay garantía de tener tests disponibles.',
        'Las grabaciones de pantalla, audio y a veces vídeo las ve el cliente que crea el estudio, y UserTesting dice que no controla cómo usa esos datos.',
        'No retienen impuestos: eres responsable de determinar los que te correspondan.',
      ],
      faq: [
        {
          q: '¿Qué es UserTesting y cómo funciona?',
          a: 'Envías tu correo, haces un test de práctica y completas un perfil. Si se aprueba, recibes avisos de tests. Hay encuestas (sin grabación), tests grabados (hablas en voz alta mientras se graba pantalla y audio, y a veces vídeo) y conversaciones en directo por videollamada con un cliente a una hora fijada. Respondes a unas preguntas de selección para ver si encajas.',
        },
        {
          q: '¿Cuánto se paga?',
          a: 'No publican importes fijos: dicen que la recompensa varía según el tipo de test, la duración y la demanda del cliente, y que tu panel siempre muestra lo que cobrarás por cada test. Las cifras de un test estándar o de una conversación en directo no se publican: consúltalas en tu panel.',
        },
        {
          q: '¿Cómo y cuándo se cobra?',
          a: 'Solo por PayPal, y dicen que los pagos de los tests completados se envían normalmente 14 días después. No indican un mínimo de retirada ni comisiones para el participante.',
        },
        {
          q: '¿Tengo que pagar para participar?',
          a: 'No. Sus páginas dicen que ser participante no tiene coste.',
        },
        {
          q: '¿Qué equipo necesito?',
          a: 'Windows 7, 8 o 10, o macOS 10.7 o superior, con al menos 1 GB de RAM, 7 GB libres en disco y 3 Mbps de subida; Chrome, Firefox y Edge en Windows, Chrome, Firefox y Safari en Mac. En móvil, iOS 14+ o Android 10+, con 400 MB libres y al menos un 20 % de batería. No recomiendan dispositivos Xiaomi. Se necesita micrófono.',
        },
        {
          q: '¿Qué verificaciones y reglas de cuenta hay?',
          a: 'La edad mínima, la verificación de identidad, la regla de una cuenta por persona, las reglas sobre VPN, las valoraciones de calidad y los motivos de rechazo o suspensión no se detallan aquí: se explican en su centro de ayuda. Su política dice que un tercero puede recibir datos para verificar la calidad de los que facilitas.',
        },
        {
          q: '¿Qué datos recogen y quién ve mis grabaciones?',
          a: 'Recogen identidad y contacto, los datos de las sesiones (grabaciones de audio y vídeo y la información de la grabación de pantalla, incluido el comportamiento), datos del dispositivo (modelo, sistema, IP, ubicación general, navegador), datos de pago y de recomendaciones. Las ve el cliente que crea el estudio, que puede pedir una transcripción escrita si aceptaste la grabación de audio y un análisis automático.',
        },
        {
          q: '¿Cómo borro mi cuenta y mis datos?',
          a: 'No indican un procedimiento específico para participantes. Su política permite pedir acceso, rectificación, supresión y limitación desde su centro de preferencias o por teléfono, con respuesta en un máximo de 30 días, y reclamar ante la autoridad de control.',
        },
      ],
      security: {
        says: [
          'Su política dice que "nunca venderá tus datos personales" y que no vende los datos de tus sesiones a terceros.',
          'Afirma aplicar medidas técnicas y organizativas adecuadas, sin garantizar una seguridad absoluta, y muestra insignias de SOC, CSA y RGPD.',
          'Reconoce derechos de acceso, rectificación, supresión y limitación, con respuesta en un máximo de 30 días.',
          'Dice que el grupo de empresas que la integran cumple los marcos de transferencia de datos que cita.',
        ],
        know: [
          'No fija plazos de conservación: guarda tu información "el tiempo que sea necesario" y puede conservar copias archivadas.',
          'El cliente que crea el estudio ve tus grabaciones y la política indica que no controla cómo usa esos datos. Puede pedir transcripciones y un análisis automático, como sentimiento, palabras clave o "fricción" por exceso de clics o desplazamiento.',
          'Puede compartir datos con encargados del tratamiento, empresas del grupo, un tercero que comprueba la calidad de los datos, y en casos legales, de fraude o de venta de la empresa. Los datos pueden transferirse fuera de tu región.',
          'Sus términos públicos son el contrato de clientes: las condiciones específicas para participantes están en su centro de ayuda.',
          'Las políticas llevan fecha de 2026 y pueden cambiar.',
        ],
      },
    },
    en: {
      description:
        'UserTesting is a platform where companies watch how people use their websites and apps; participants ("contributors") complete tests, surveys or live conversations and receive a reward for each one.',
      needs: [
        'Signing up with your email, taking a practice test and filling in basic demographic details. If the test is approved, you start receiving notices of opportunities.',
        'A microphone: it is required for the practice test, and the built-in one is enough, although its help recommends a headset if you do not have one.',
        'A Windows or Mac computer (Chrome, Firefox, Edge or Safari depending on the system) or a phone with iOS 14+ or Android 10+, with the UserTesting app if you take part from mobile.',
        'A PayPal account: it is the only payout method.',
      ],
      consider: [
        'The reward is not a fixed figure: it depends on test type, duration and client demand, and is shown in your dashboard before you accept.',
        'Payments for completed tests are usually sent 14 days later.',
        'Tests appear continuously, but you must match each one\'s screening questions: there is no guarantee of available tests.',
        'Screen, audio and sometimes video recordings are seen by the client who creates the study, and UserTesting says it does not control how they use that data.',
        'They do not withhold taxes: you are responsible for determining any you owe.',
      ],
      faq: [
        {
          q: 'What is UserTesting and how does it work?',
          a: 'You submit your email, take a practice test and complete a profile. If it is approved, you receive test notices. There are surveys (no recording), recorded tests (you think aloud while screen and audio, and sometimes video, are recorded) and live conversations by video call with a customer at a set time. You answer screening questions to see if you match.',
        },
        {
          q: 'How much does it pay?',
          a: 'They do not publish fixed amounts: they say the reward varies by test type, duration and client demand, and that your dashboard always shows what you will get paid for each test. Figures for a standard test or a live conversation are not published, so check them in your dashboard.',
        },
        {
          q: 'How and when do you get paid?',
          a: 'Only by PayPal, and they say payments for completed tests are usually sent 14 days later. They do not state a withdrawal minimum or fees for the participant.',
        },
        {
          q: 'Do I have to pay to take part?',
          a: 'No. Its pages say being a participant costs nothing.',
        },
        {
          q: 'What equipment do I need?',
          a: 'Windows 7, 8 or 10, or macOS 10.7 or later, with at least 1 GB of RAM, 7 GB of free disk space and 3 Mbps upload; Chrome, Firefox and Edge on Windows, Chrome, Firefox and Safari on Mac. On mobile, iOS 14+ or Android 10+, with 400 MB free and at least 20% battery. Xiaomi devices are not recommended. A microphone is required.',
        },
        {
          q: 'What verifications and account rules are there?',
          a: 'The minimum age, identity verification, the one-account rule, VPN rules, quality ratings and the reasons for rejection or suspension are not detailed here: they are explained in its help center. Its policy says a third party may receive data to verify the quality of what you provide.',
        },
        {
          q: 'What data do they collect and who sees my recordings?',
          a: 'They collect identity and contact details, session data (audio and video recordings and the information from screen recording, including behaviour), device data (model, system, IP, general location, browser), payment data and referral data. The client who creates the study sees them, and may request a written transcript if you agreed to audio recording plus automated analysis.',
        },
        {
          q: 'How do I delete my account and data?',
          a: 'They do not state a specific procedure for participants. Its policy lets you request access, rectification, erasure and restriction through its preference center or by phone, with a reply within 30 days, and complain to the supervisory authority.',
        },
      ],
      security: {
        says: [
          'Its policy says it "will never sell your personal data" and does not sell your session data to third parties.',
          'It states it applies appropriate technical and organisational measures, without guaranteeing absolute security, and shows SOC, CSA and GDPR badges.',
          'It recognises rights of access, rectification, erasure and restriction, with a reply within 30 days.',
          'It says the group of companies behind it complies with the data transfer frameworks it cites.',
        ],
        know: [
          'It sets no retention periods: it keeps your information "as long as necessary" and may keep archived copies.',
          'The client who creates the study sees your recordings and the policy says it does not control how they use that data. They may request transcripts and automated analysis, such as sentiment, keywords or "friction" from excessive clicking or scrolling.',
          'It may share data with processors, group companies, a third party that checks data quality, and in legal, fraud or company-sale cases. Data may be transferred outside your region.',
          'Its public terms are the customer contract: the conditions specific to participants are in its help center.',
          'The policies are dated 2026 and may change.',
        ],
      },
    },
  },
  serpclix: {
    checkedAt: '2026-11-22',
    sources: [
      { label: 'Página para clickers (SerpClix)', url: 'https://www.serpclix.com/clickers/' },
      { label: 'Términos de uso (SerpClix)', url: 'https://www.serpclix.com/terms' },
      { label: 'Política de privacidad (SerpClix)', url: 'https://www.serpclix.com/privacy' },
      { label: 'Centro de ayuda (SerpClix)', url: 'https://help.serpclix.com/' },
      { label: 'Web oficial (SerpClix)', url: 'https://www.serpclix.com/' },
    ],
    es: {
      description:
        'SerpClix es una plataforma en la que empresas y agencias de SEO encargan clics en resultados de Google, y los miembros ("clickers") los realizan con una extensión del navegador, uno a uno, y cobran una pequeña cantidad por cada clic.',
      needs: [
        'Tener 14 años o más, según sus términos (la página para clickers no indica edad).',
        'Instalar su extensión del navegador, que indica qué palabra clave buscar, en qué resultado hacer clic y cuánto tiempo quedarte en la página.',
        'Una conexión residencial: no se permiten VPN, proxies, servidores dedicados, IP de centros de datos ni ocultar la IP, y si tu IP no supera su puntuación de calidad no puedes trabajar.',
        'Una cuenta de PayPal: es el único método de cobro.',
      ],
      consider: [
        'La paga por clic es pequeña: su web dice de 0,05 $ a 0,10 $, y que la mayoría de clickers activos ganan entre 5 y 20 $ al mes, y los más activos entre 40 y 150 $ o más. Ellos mismos dicen que no sustituye a un empleo.',
        'Los términos dicen que la tarifa depende de tu ubicación y puede cambiar sin previo aviso.',
        'El mínimo de cobro es de 5 $, y los pagos no reclamados en 30 días caducan y se pierden, según sus términos. No reenvían pagos en ninguna circunstancia, ni siquiera por un correo de PayPal erróneo.',
        'Pueden suspender la cuenta "por cualquier motivo"; si sospechan de fraude, se eliminan los créditos, el saldo vuelve a cero y no se paga nada.',
        'No filtran los pedidos por contenido, y los términos avisan de que podrías ver temas inapropiados o para adultos.',
      ],
      faq: [
        {
          q: '¿Qué es SerpClix y cómo funciona?',
          a: 'Los compradores encargan clics en resultados de búsqueda. Tú instalas la extensión, que te indica la palabra clave que buscar y la web en la que hacer clic, y te quedas en ella al menos 60 segundos (más de 120 si hay una segunda URL), cierras la pestaña sin usar el botón de atrás y esperas de 30 a 60 segundos entre pedidos. Todo debe hacerse a mano, uno a uno.',
        },
        {
          q: '¿Cuánto se paga?',
          a: 'Su web dice de 0,05 $ a 0,10 $ por clic según la tarea, y sus términos dicen que depende de tu ubicación y puede cambiar sin avisar. Sus propias cifras de referencia son de 5 a 20 $ al mes para la mayoría de clickers activos. No hay un límite diario indicado.',
        },
        {
          q: '¿Cómo y cuándo se cobra?',
          a: 'Solo por PayPal, a partir de un saldo de 5 $ (el importe puede cambiar sin avisar). Sus páginas no coinciden en el momento: los términos dicen que se paga la primera semana de cada mes por el trabajo del mes anterior, su FAQ dice que al final de cada mes y otra página que a principios de mes. Sin PayPal no se puede cobrar.',
        },
        {
          q: '¿Qué reglas de cuenta hay?',
          a: 'Una cuenta por hogar, sin compartir la cuenta y sin VPN, proxies ni IP de centros de datos. Pueden suspender la cuenta por una puntuación baja de IP, por sospecha de manipular el sistema o de tener más de una cuenta por hogar, o por discutir con su personal. Tampoco se admiten empleados o afiliados de los grandes buscadores.',
        },
        {
          q: '¿Qué programa de referidos hay?',
          a: 'Según su web, ganas el 10 % de lo que ganen las personas que invites durante sus primeros 3 meses, y se abona automáticamente a tu saldo. Quienes invites deben ser personas distintas, con sus propios dispositivos y conexiones: las cuentas duplicadas o del mismo hogar se eliminan.',
        },
        {
          q: '¿Qué riesgos hay?',
          a: 'Sus términos y su política no dicen si hacer clics a cambio de dinero cumple o incumple las políticas de los buscadores. Su centro de ayuda reconoce que todas las técnicas SEO conllevan algún riesgo y que los picos de clics poco naturales pueden filtrarse o marcarse. Los términos se ofrecen "tal cual" y limitan la responsabilidad de la empresa. Para ti, lo documentado es que puedes perder la cuenta y el saldo.',
        },
        {
          q: '¿Qué datos recoge la extensión?',
          a: 'Usuario o correo y contraseña, IP, versión del navegador y características del dispositivo, que usa para crear un identificador antifraude, y las búsquedas, elementos pulsados y páginas visitadas (URL, título, origen y hora) solo en las pestañas iniciadas desde la extensión. Dicen que el identificador es solo para seguridad y antifraude, no para publicidad.',
        },
        {
          q: '¿Cómo borro mi cuenta y mis datos?',
          a: 'No indican un procedimiento para miembros: la política solo dice que puedes corregir o actualizar tus datos en la web, y avisa de que pedir el borrado de ciertos datos puede impedir usar funciones. El contacto legal figura en la política.',
        },
      ],
      security: {
        says: [
          'Monumental Marketing LLC figura como la empresa que opera SerpClix y responsable de la política de privacidad.',
          'Dice que el identificador del dispositivo se usa solo para seguridad, prevención del fraude y cumplimiento de los términos, no para publicidad.',
          'Afirma que la extensión registra las páginas solo en las pestañas iniciadas desde ella.',
          'Dice aplicar estándares generales de la industria, sin garantizar una seguridad absoluta.',
        ],
        know: [
          'La política no dice que venda datos, pero reserva el derecho a compartir datos de uso con terceros "por cualquier motivo", y cita proveedores de "servicios de clics en buscadores y otros". El marketing directo requiere tu consentimiento y ser mayor de 18 años.',
          'Usa Google Analytics con remarketing en la web y servicios de terceros para geolocalizar la IP y detectar VPN o proxies.',
          'No indica plazos de conservación, derechos de acceso o supresión como tales, ni transferencias internacionales.',
          'Los términos incluyen una cláusula de confidencialidad sobre la información de los compradores, como dominios y backlinks.',
          'Sus propias cifras (recuento de clickers, pagos desde 2016) son autodeclaradas, y los términos reservan el derecho a cancelar o bloquear cuentas sin aviso.',
          'Esta ficha no cubre sus páginas de reseñas ni de "es legítimo"; para el detalle final de su centro de ayuda, consúltalo en su web.',
        ],
      },
    },
    en: {
      description:
        'SerpClix is a platform where businesses and SEO agencies order clicks on Google results, and members ("clickers") perform them with a browser extension, one at a time, and earn a small amount per click.',
      needs: [
        'Being 14 or older, according to its terms (the clicker page does not state an age).',
        'Installing its browser extension, which tells you which keyword to search, which result to click and how long to stay on the page.',
        'A residential connection: VPNs, proxies, dedicated servers, data center IPs and IP masking are not allowed, and if your IP does not meet its quality score you cannot work.',
        'A PayPal account: it is the only payout method.',
      ],
      consider: [
        'Pay per click is small: its site says $0.05 to $0.10, and that most active clickers earn $5 to $20 a month, and the busiest $40 to $150 or more. They say themselves it is not a replacement for a job.',
        'The terms say the rate depends on your location and may change without notice.',
        'The payout minimum is $5, and payments not claimed within 30 days expire and are forfeited, according to its terms. They do not resend payments under any circumstances, even for a wrong PayPal email.',
        'They can suspend the account "for any reason"; if they suspect fraud, credits are deleted, the balance is reset to zero and nothing is paid.',
        'They do not filter orders by content, and the terms warn you may see inappropriate or adult subjects.',
      ],
      faq: [
        {
          q: 'What is SerpClix and how does it work?',
          a: 'Buyers order clicks on search results. You install the extension, which tells you the keyword to search and the site to click, and you stay on it at least 60 seconds (over 120 if there is a second URL), close the tab without using the back button and wait 30 to 60 seconds between orders. Everything must be done manually, one at a time.',
        },
        {
          q: 'How much does it pay?',
          a: 'Its site says $0.05 to $0.10 per click depending on the task, and its terms say it depends on your location and may change without notice. Its own reference figures are $5 to $20 a month for most active clickers. No daily limit is stated.',
        },
        {
          q: 'How and when do you get paid?',
          a: 'Only by PayPal, from a $5 balance (the amount may change without notice). Its pages disagree on timing: the terms say payment is made in the first week of each month for the previous month\'s work, its FAQ says at the end of each month and another page says at the beginning of the month. Without PayPal you cannot be paid.',
        },
        {
          q: 'What account rules are there?',
          a: 'One account per household, no account sharing and no VPNs, proxies or data center IPs. They may suspend the account for a low IP score, for suspected system manipulation or more than one account per household, or for arguing with their staff. Employees or affiliates of the major search engines are not admitted either.',
        },
        {
          q: 'What referral program is there?',
          a: 'According to its site, you earn 10% of what the people you invite earn during their first 3 months, credited automatically to your balance. The people you invite must be separate persons, with their own devices and connections: duplicate or same-household accounts are removed.',
        },
        {
          q: 'What are the risks?',
          a: 'Its terms and policy do not say whether clicking for payment complies with or breaks search engines\' policies. Its help center acknowledges that all SEO techniques carry some risk and that unnatural-looking click spikes may be filtered or flagged. The terms are offered "as is" and limit the company\'s liability. For you, what is documented is that you can lose the account and the balance.',
        },
        {
          q: 'What data does the extension collect?',
          a: 'Username or email and password, IP, browser version and device characteristics, which it uses to create an anti-fraud identifier, and searches, clicked elements and pages visited (URL, title, referrer and time) only in tabs started from the extension. They say the identifier is only for security and fraud prevention, not for advertising.',
        },
        {
          q: 'How do I delete my account and data?',
          a: 'They do not state a procedure for members: the policy only says you can correct or update your data on the site, and warns that requesting deletion of certain data may stop you using some features. A legal contact is listed in the policy.',
        },
      ],
      security: {
        says: [
          'Monumental Marketing LLC is named as the company that operates SerpClix and is responsible for the privacy policy.',
          'It says the device identifier is used only for security, fraud prevention and enforcing the terms, not for advertising.',
          'It states the extension records pages only in tabs started from it.',
          'It says it applies generally accepted industry standards, without guaranteeing absolute security.',
        ],
        know: [
          'The policy does not say it sells data, but reserves the right to share usage data with third parties "for any reason", and cites providers of "search engine clicking and other services". Direct marketing requires your consent and being over 18.',
          'It uses Google Analytics with remarketing on the site and third-party services to geolocate the IP and detect VPNs or proxies.',
          'It does not state retention periods, access or erasure rights as such, or international transfers.',
          'The terms include a confidentiality clause about buyers\' information, such as domains and backlinks.',
          'Its own figures (clicker counts, payments since 2016) are self-reported, and the terms reserve the right to cancel or block accounts without notice.',
          'This page does not cover its reviews or "is it legit" pages; for the final details of its help center, check its site.',
        ],
      },
    },
  },
  bit2me: {
    checkedAt: '2026-11-22',
    sources: [
      { label: 'Web oficial (Bit2Me)', url: 'https://bit2me.com' },
      { label: 'Estructura de comisiones (ayuda de Bit2Me)', url: 'https://support.bit2me.com/es/support/solutions/articles/35000170034-estructura-de-comisiones' },
      { label: 'Términos y condiciones generales (Bit2Me)', url: 'https://legal.bit2me.com/en/support/solutions/articles/35000292850-general-terms-and-conditions-for-bit2me-services' },
      { label: 'Política de privacidad (Bit2Me)', url: 'https://legal.bit2me.com/en/support/solutions/articles/35000291559-privacy-policy' },
      { label: 'Política de verificación KYC (Bit2Me)', url: 'https://legal.bit2me.com/en/support/solutions/articles/35000293273-pbc-kyc-policy' },
      { label: 'Referidos fijos (Bit2Me)', url: 'https://legal.bit2me.com/en/support/solutions/articles/35000293270-fixed-referrals' },
      { label: 'Seguridad (Bit2Me)', url: 'https://bit2me.com/security' },
      { label: 'Earn (Bit2Me)', url: 'https://bit2me.com/suite/earn' },
    ],
    es: {
      description:
        'Bit2Me es una plataforma de criptomonedas para particulares: permite comprar, vender e intercambiar criptoactivos, usar una cartera, una tarjeta y un producto de intereses (Earn), y ofrece recompensas por invitar a otras personas. Es un servicio financiero y conlleva riesgo.',
      needs: [
        'Ser mayor de 18 años: sus términos dicen que se denegará la solicitud de cualquier menor.',
        'Verificar tu identidad. Sus políticas hablan de documento de identidad o pasaporte, justificantes de domicilio o bancarios, y de datos biométricos de imagen, y pueden pedir una nueva verificación en cualquier momento.',
        'Residir en un territorio en el que presten servicio, según una lista aparte.',
        'Usar el euro como moneda: es la única moneda de curso legal que aceptan.',
      ],
      consider: [
        'Criptomonedas pueden perder valor, y sus propios términos dicen que las operaciones son irreversibles una vez iniciadas.',
        'Hay comisiones: una base del 0,95 % en compra, venta e intercambio en la cartera, y costes de operación y gestión del 1,99 % si compras con euros u otras monedas tradicionales.',
        'Tu cripto se guarda en cuentas agrupadas con las de otros clientes y la pérdida podría repartirse proporcionalmente entre los afectados.',
        'El saldo en euros no es un depósito bancario ni está cubierto por el fondo de garantía de depósitos.',
        'Sus páginas muestran cifras de rentabilidad (hasta el 7 % en una y hasta el 19,20 % en otra) y la bonificación de bienvenida tiene condiciones que se muestran al abrir la cuenta.',
      ],
      faq: [
        {
          q: '¿Qué es Bit2Me y qué ofrece?',
          a: 'Una plataforma para comprar y vender más de 300 criptomonedas, con cartera, tarjeta, Earn, un sistema de trading (Pro), préstamos y un programa de fidelidad llamado Space Center. La empresa que figura es BITCOINFORME, S.L., que opera como Bit2Me.',
        },
        {
          q: '¿Qué comisiones cobra?',
          a: 'Según su artículo de ayuda: usar Bit2Me Pro es gratis y sus comisiones de trading van del 0 % al 0,6 % según el volumen de 30 días, el nivel de Space Center y si eres maker o taker. En la cartera hay una comisión base del 0,95 % por operación, y pueden aplicarse costes del 1,99 % al comprar con euros u otras monedas tradicionales. Depósitos y retiradas se indican como gratuitos, aunque algunos depósitos pueden conllevar costes según el método. No se indica el diferencial (spread).',
        },
        {
          q: '¿Hay comisión por inactividad?',
          a: 'Según su artículo de comisiones, una cuenta sin operaciones durante más de 12 meses, o sin inicio de sesión en los últimos 3 meses, puede tener una comisión mensual de 10 €, que se detiene cuando inicias sesión u operas.',
        },
        {
          q: '¿Cuál es la edad mínima y qué verificaciones piden?',
          a: 'La edad mínima es 18 años. Piden un documento de identidad o pasaporte y pueden pedir justificantes de domicilio o bancarios, además de datos biométricos de imagen. Verificar una tarjeta es obligatorio para usarla. Los niveles de verificación y los umbrales económicos no se publican con cifras: consúltalos al verificar tu cuenta.',
        },
        {
          q: '¿Cómo funciona la bonificación de bienvenida y los referidos?',
          a: 'Sus banners ofrecen "15 €" al abrir una cuenta, con condiciones (depósito mínimo, plazo, elegibilidad) que se muestran en la propia promoción. En los referidos fijos, la persona invitada debe verificar su cuenta y hacer una primera compra de criptomonedas con tarjeta o depósito en euros por un importe mínimo que se indica al acceder a la promoción. Los premios no se pueden retirar hasta 30 días después del registro y verificación, son saldo promocional condicionado y pueden eliminarse tras 24 meses sin iniciar sesión.',
        },
        {
          q: '¿Qué es Earn y qué riesgos tiene?',
          a: 'Es un producto para generar intereses con tus criptomonedas, pagados en la misma cripto o en B2M, nunca en euros. Sus tasas son variables y dependen en parte de tu nivel de Space Center. Según su propia página, es un préstamo a Bit2Me: si la empresa fuera insolvente, podrías perder parte o todos tus fondos, usa lo que prestas sin mantenerlo segregado y puede suspender temporalmente los reembolsos. La retirada anticipada de un bloqueo temporal descuenta el 10 %. Dicen que Earn no está regulado por MiCA.',
        },
        {
          q: '¿Está regulada?',
          a: 'Dicen estar autorizada por el regulador nacional de valores como proveedor de servicios de criptoactivos conforme al reglamento MiCA, y registrada como entidad de pago para ejecutar transferencias. Sus términos reconocen que ofrece productos que actualmente no están regulados ni supervisados, y que la autorización no cubre Earn.',
        },
        {
          q: '¿Cómo cierro mi cuenta y borro mis datos?',
          a: 'Sus términos dicen que puedes pedir terminar el contrato en cualquier momento, aunque no antes de cumplir tus obligaciones de pago pendientes. Para los datos, escribes a su correo de protección de datos: dicen que dejan de usarlos comercialmente en 48 horas, pero conservan algunos por obligación legal (verificación de identidad 10 años, transacciones de 5 a 6 años).',
        },
      ],
      security: {
        says: [
          'Dice guardar "gran parte" de los fondos de los usuarios en almacenamiento en frío con tecnología HSM y firma múltiple, y afirma disponer de 150 millones en fondos de seguro con un custodio externo.',
          'Su página de seguridad lista contraseña, doble factor, IP autorizada, análisis de comportamiento con IA y biometría como barreras de acceso.',
          'Afirma 5 auditorías consecutivas positivas, certificaciones ISO y "cero robos en su historia", que son datos autodeclarados.',
          'Su política reconoce derechos de acceso, rectificación, supresión, limitación, portabilidad y oposición, y que no seas objeto de decisiones solo automatizadas.',
        ],
        know: [
          'Sus términos dicen que tu cripto está en cuentas agrupadas con las de otros clientes y que no puedes verificar tu posición en un explorador de bloques.',
          'Recoge datos de identidad, biométricos de imagen para la verificación, transacciones, datos de dispositivo e IP, y puede usar IA para decisiones como bloquear cuentas de forma preventiva.',
          'Comparte datos con autoridades, otros proveedores de criptoactivos, proveedores de nube y verificación, socios comerciales y herramientas de marketing y analítica. No dice que venda datos.',
          'Los datos se tratan principalmente en el Espacio Económico Europeo, pero puede haber transferencias fuera con cláusulas contractuales tipo.',
          'Las páginas no coinciden en varias cifras: año de inicio (2014 o 2015), importe del seguro (dólares o euros), número de países (más de 100 o más de 150) y la rentabilidad máxima de Earn.',
          'Esta ficha no detalla su tabla de límites ni las condiciones de la tarjeta y de Earn: consúltalas en su centro legal.',
        ],
      },
    },
    en: {
      description:
        'Bit2Me is a cryptocurrency platform for individuals: it lets you buy, sell and exchange crypto-assets, use a wallet, a card and an interest product (Earn), and offers rewards for inviting others. It is a financial service and carries risk.',
      needs: [
        'Being over 18: its terms say any application from a minor will be denied.',
        'Verifying your identity. Its policies mention an ID or passport, proof of address or bank statements, and biometric image data, and they may ask for re-verification at any time.',
        'Living in a territory where they provide the service, according to a separate list.',
        'Using the euro as currency: it is the only legal tender they accept.',
      ],
      consider: [
        'Cryptocurrencies can lose value, and its own terms say transactions are irreversible once initiated.',
        'There are fees: a 0.95% base fee for buying, selling and exchanging in the wallet, and 1.99% operating and management costs if you buy with euros or other traditional currencies.',
        'Your crypto is held in accounts pooled with other clients\' and any loss could be shared pro rata among those affected.',
        'The euro balance is not a bank deposit and is not covered by the deposit guarantee fund.',
        'Its pages show yield figures (up to 7% on one and up to 19.20% on another) and the welcome bonus has conditions that are shown when you open the account.',
      ],
      faq: [
        {
          q: 'What is Bit2Me and what does it offer?',
          a: 'A platform to buy and sell over 300 cryptocurrencies, with a wallet, card, Earn, a trading system (Pro), loans and a loyalty program called Space Center. The company named is BITCOINFORME, S.L., which operates as Bit2Me.',
        },
        {
          q: 'What fees does it charge?',
          a: 'According to its help article: using Bit2Me Pro is free and its trading fees range from 0% to 0.6% depending on 30-day volume, your Space Center level and whether you are a maker or taker. In the wallet there is a 0.95% base fee per operation, and 1.99% costs may apply when buying with euros or other traditional currencies. Deposits and withdrawals are stated as free, although some deposits may carry costs depending on the method. The spread is not stated.',
        },
        {
          q: 'Is there an inactivity fee?',
          a: 'According to its fees article, an account with no transactions for over 12 months, or no login in the last 3 months, may be charged a monthly fee of €10, which stops when you log in or trade.',
        },
        {
          q: 'What is the minimum age and what verifications do they ask for?',
          a: 'The minimum age is 18. They ask for an ID or passport and may ask for proof of address or bank statements, plus biometric image data. Verifying a card is mandatory to use it. Verification levels and economic thresholds are not published with figures: check them when you verify your account.',
        },
        {
          q: 'How do the welcome bonus and referrals work?',
          a: 'Its banners offer "€15" when opening an account, with conditions (minimum deposit, time limit, eligibility) shown in the promotion itself. In fixed referrals, the invited person must verify their account and make a first crypto purchase by card or euro deposit for a minimum amount shown when accessing the promotion. Rewards cannot be withdrawn until 30 days after registration and verification, are conditional promotional balance and may be deleted after 24 months without login.',
        },
        {
          q: 'What is Earn and what risks does it have?',
          a: 'It is a product to earn interest on your crypto, paid in the same crypto or in B2M, never in euros. Its rates are variable and depend partly on your Space Center level. According to its own page, it is a loan to Bit2Me: if the company became insolvent you could lose some or all of your funds, it uses what you lend without keeping it segregated and may temporarily suspend repayments. Early withdrawal from a temporary lock deducts 10%. They say Earn is not regulated by MiCA.',
        },
        {
          q: 'Is it regulated?',
          a: 'They say they are authorised by the national securities regulator as a crypto-asset service provider under the MiCA regulation, and registered as a payment institution to execute transfers. Its terms acknowledge that it offers products that are currently neither regulated nor supervised, and that the authorisation does not cover Earn.',
        },
        {
          q: 'How do I close my account and delete my data?',
          a: 'Its terms say you can request to terminate the contract at any time, although not before settling your pending payment obligations. For data, you write to its data protection email: they say they stop commercial use within 48 hours, but keep some data for legal reasons (identity verification 10 years, transactions 5 to 6 years).',
        },
      ],
      security: {
        says: [
          'It says it keeps "a large part" of users\' funds in cold storage with HSM technology and multi-signature, and states it has 150 million in insurance funds with an external custodian.',
          'Its security page lists password, two-factor authentication, authorised IP, AI behaviour analysis and biometrics as access barriers.',
          'It claims 5 consecutive positive audits, ISO certifications and "zero thefts in its history", which are self-reported.',
          'Its policy recognises rights of access, rectification, erasure, restriction, portability and objection, and not to be subject to solely automated decisions.',
        ],
        know: [
          'Its terms say your crypto is in accounts pooled with other clients\' and that you cannot verify your position on a block explorer.',
          'It collects identity data, biometric image data for verification, transactions, device and IP data, and may use AI for decisions such as preventive account blocking.',
          'It shares data with authorities, other crypto-asset providers, cloud and verification providers, commercial partners and marketing and analytics tools. It does not say it sells data.',
          'Data is processed mainly within the European Economic Area, but transfers outside are possible under standard contractual clauses.',
          'Its pages disagree on several figures: starting year (2014 or 2015), insurance amount (dollars or euros), number of countries (over 100 or over 150) and the maximum Earn yield.',
          'This page does not detail its limits table or the card and Earn terms: check them in its legal center.',
        ],
      },
    },
  },
  coinbase: {
    checkedAt: '2026-11-22',
    sources: [
      { label: 'Comisiones y precios (ayuda de Coinbase)', url: 'https://help.coinbase.com/en/coinbase/trading-and-funding/pricing-and-fees/fees' },
      { label: 'Seguro (Coinbase)', url: 'https://www.coinbase.com/legal/insurance' },
      { label: 'Acuerdo de usuario (Coinbase)', url: 'https://www.coinbase.com/legal/user_agreement' },
      { label: 'Privacidad de datos (ayuda de Coinbase)', url: 'https://help.coinbase.com/en/coinbase/privacy-and-security/data-privacy/data-privacy-faq' },
      { label: 'Incentivo para nuevos usuarios (ayuda de Coinbase)', url: 'https://help.coinbase.com/en/coinbase/getting-started/getting-started-with-coinbase/new-customer-incentive' },
      { label: 'Cuotas de Coinbase Advanced (blog de Coinbase)', url: 'https://www.coinbase.com/blog/were-lowering-fees-for-many-active-traders-on-coinbase-advanced' },
    ],
    es: {
      description:
        'Coinbase es una plataforma de criptomonedas para particulares: permite comprar, vender y guardar criptoactivos, operar en un mercado avanzado (Coinbase Advanced) y tiene programas de recompensas por invitar a otras personas. Es un servicio financiero y conlleva riesgo.',
      needs: [
        'Ser mayor de 18 años (en algunas jurisdicciones la edad mínima es mayor).',
        'Verificar tu identidad con nombre, fecha de nacimiento, dirección, número de identificación oficial y origen de los fondos, según la normativa financiera.',
        'Un método de pago compatible, como transferencia bancaria o tarjeta, y vivir en un lugar donde Coinbase preste servicio.',
      ],
      consider: [
        'Las criptomonedas pueden perder valor, y Coinbase dice que los activos digitales no están asegurados ni garantizados por organismos de garantía de depósitos o de valores.',
        'En las compras sencillas el diferencial (spread) va incluido en el precio mostrado, junto con las comisiones aplicables. Coinbase Advanced no cobra diferencial, pero sí comisiones por volumen.',
        'La bonificación por invitar exige que la persona invitada se registre con tu enlace, complete la verificación y haga una compra mínima en un plazo de 90 días. Las compras en Advanced o Prime no suelen contar.',
        'Su seguro cubre solo una parte de los activos digitales frente a robo, y no cubre pérdidas por acceso no autorizado a tu cuenta si se vulneran o pierdes tus credenciales.',
        'Algunas ofertas de referidos ya han caducado, así que conviene comprobar las condiciones vigentes en tu cuenta.',
      ],
      faq: [
        {
          q: '¿Qué es Coinbase y qué ofrece?',
          a: 'Una plataforma para comprar y vender criptomonedas, con una versión sencilla y otra avanzada (Coinbase Advanced), cartera y otros productos. También tiene la suscripción Coinbase One, que da operaciones sencillas sin comisión dentro de un límite mensual de volumen.',
        },
        {
          q: '¿Qué comisiones cobra?',
          a: 'En las compras y ventas sencillas, el precio mostrado incluye el diferencial y las comisiones aplicables. Coinbase Advanced no incluye diferencial y usa un modelo de comisiones por volumen de 30 días y saldo mantenido: una reestructuración reciente fijó tarifas base del 0,50 % para maker y del 0,90 % para taker, con tramos desde 10.000 $ de volumen, según su blog. Hay tablas antiguas que todavía muestran cifras distintas. Consulta su página de comisiones para las tarifas vigentes.',
        },
        {
          q: '¿Cuál es la edad mínima y qué verificaciones piden?',
          a: 'Hay que certificar que tienes 18 años o más, y Coinbase valida la edad al verificar la identidad. Piden nombre, fecha de nacimiento, dirección, número de identificación oficial y origen de los fondos, porque la normativa financiera les obliga a validar tu identidad.',
        },
        {
          q: '¿Cómo funciona la bonificación por invitar?',
          a: 'En el programa general, la persona invitada debe registrarse con tu enlace como usuario nuevo y hacer una compra mínima por transferencia bancaria, tarjeta de débito o crédito. La compra debe hacerse en los 90 días siguientes a ser apta para operar, es decir, tras verificar su identidad. Las compras en Coinbase Advanced o Prime no suelen contar. Hay programas distintos por producto, como el de Coinbase One, con un mes de prueba para el invitado y 10 $ de descuento por referido hasta 100 $.',
        },
        {
          q: '¿Qué protección tienen mis fondos?',
          a: 'Según su acuerdo de usuario, el dinero en efectivo se mantiene en cuentas custodiales agrupadas en instituciones aseguradas, con cobertura por depositante hasta un límite, y avisa de que no es un banco asegurado. Su página de seguros dice que los activos digitales no están asegurados ni garantizados por esos organismos y que puede perder valor; su seguro contra delitos cubre una parte de los activos frente a robo, pero no pérdidas por acceso no autorizado a tu cuenta.',
        },
        {
          q: '¿Qué datos recoge y cómo los usa?',
          a: 'La verificación requiere datos personales de identidad y financieros. Con quién los comparte, cuánto tiempo los conserva y si los vende no se detalla aquí: consúltalo en su página de privacidad de datos.',
        },
        {
          q: '¿Cómo cierro mi cuenta y borro mis datos?',
          a: 'El cierre de cuenta y el borrado de datos se explican en su centro de ayuda: consúltalo allí.',
        },
        {
          q: '¿Se puede ganar con el programa de aprendizaje?',
          a: 'Las condiciones de un programa de aprender y ganar no se detallan aquí. Las recompensas que sí figuran dependen de que se cumplan condiciones concretas, y no son ingresos garantizados.',
        },
      ],
      security: {
        says: [
          'Dice mantener el efectivo de los clientes en cuentas custodiales agrupadas en instituciones aseguradas, con cobertura por depositante hasta un límite, y que no es un banco asegurado.',
          'Su página de seguros dice que su seguro contra delitos protege una parte de los activos digitales almacenados frente a robo, incluidas brechas de ciberseguridad.',
          'Afirma que la normativa financiera le obliga a recoger tus datos personales para validar tu identidad.',
        ],
        know: [
          'Su política de privacidad y su acuerdo de usuario completo no se resumen aquí: consúltalos en su sitio. Lo recogido procede de sus páginas de ayuda y legales, algunas con meses de antigüedad.',
          'Los activos digitales no están asegurados ni garantizados por organismos de garantía de depósitos o de valores y pueden perder valor.',
          'El seguro no cubre pérdidas por acceso no autorizado a tu cuenta si se vulneran o pierdes tus credenciales: activa la verificación en dos pasos y protege tus claves.',
          'Las comisiones y las condiciones de los referidos cambian: hay tablas antiguas que contradicen las nuevas y ofertas caducadas.',
          'Existen acuerdos y condiciones distintos según la región, así que lo que se aplica a tu cuenta puede variar.',
        ],
      },
    },
    en: {
      description:
        'Coinbase is a cryptocurrency platform for individuals: it lets you buy, sell and store crypto-assets, trade on an advanced market (Coinbase Advanced) and has reward programs for inviting others. It is a financial service and carries risk.',
      needs: [
        'Being over 18 (in some jurisdictions the minimum age is higher).',
        'Verifying your identity with name, date of birth, address, official ID number and source of funds, as financial regulations require.',
        'A compatible payment method, such as a bank transfer or card, and living where Coinbase provides the service.',
      ],
      consider: [
        'Cryptocurrencies can lose value, and Coinbase says digital assets are not insured or guaranteed by deposit or securities protection schemes.',
        'On simple purchases the spread is included in the price shown, along with any applicable fees. Coinbase Advanced charges no spread but does charge volume-based fees.',
        'The invite bonus requires the invited person to sign up through your link, complete verification and make a minimum purchase within 90 days. Purchases on Advanced or Prime generally do not count.',
        'Its insurance covers only a portion of digital assets against theft, and does not cover losses from unauthorized access to your account if your credentials are breached or lost.',
        'Some referral offers have already expired, so check the current terms in your account.',
      ],
      faq: [
        {
          q: 'What is Coinbase and what does it offer?',
          a: 'A platform to buy and sell cryptocurrencies, with a simple version and an advanced one (Coinbase Advanced), a wallet and other products. It also has the Coinbase One subscription, which gives simple trades with no fee within a monthly volume limit.',
        },
        {
          q: 'What fees does it charge?',
          a: 'On simple buys and sells, the price shown includes the spread and any applicable fees. Coinbase Advanced includes no spread and uses a fee model based on 30-day volume and balance held: a recent restructuring set base rates at 0.50% maker and 0.90% taker, with tiers starting at $10,000 in volume, according to its blog. Older tables still show different figures. Check its fees page for current rates.',
        },
        {
          q: 'What is the minimum age and what verifications do they ask for?',
          a: 'You must certify you are 18 or older, and Coinbase validates age during identity verification. They ask for name, date of birth, address, official ID number and source of funds, because financial regulations require them to validate your identity.',
        },
        {
          q: 'How does the invite bonus work?',
          a: 'In the general program, the invited person must sign up through your link as a new user and make a minimum purchase by bank transfer, debit card or credit card. The purchase must be made within 90 days of becoming eligible to trade, that is, after verifying their identity. Purchases on Coinbase Advanced or Prime generally do not count. There are different programs per product, such as Coinbase One, with a one-month trial for the invited person and $10 off per referral up to $100.',
        },
        {
          q: 'What protection do my funds have?',
          a: 'According to its user agreement, cash is held in pooled custodial accounts at insured institutions, with coverage per depositor up to a limit, and it warns it is not an insured bank. Its insurance page says digital assets are not insured or guaranteed by those bodies and may lose value; its crime insurance covers a portion of assets against theft, but not losses from unauthorized access to your account.',
        },
        {
          q: 'What data does it collect and how does it use it?',
          a: 'Verification requires personal identity and financial data. Who it shares it with, how long it keeps it and whether it sells it are not detailed here: check its data privacy page.',
        },
        {
          q: 'How do I close my account and delete my data?',
          a: 'Account closure and data deletion are explained in its help center: check it there.',
        },
        {
          q: 'Can you earn through the learning program?',
          a: 'The conditions of a learn-and-earn program are not detailed here. The rewards that do appear depend on meeting specific conditions and are not guaranteed income.',
        },
      ],
      security: {
        says: [
          'It says it holds customer cash in pooled custodial accounts at insured institutions, with coverage per depositor up to a limit, and that it is not an insured bank.',
          'Its insurance page says its crime insurance protects a portion of stored digital assets against theft, including cybersecurity breaches.',
          'It states financial regulations require it to collect your personal data to validate your identity.',
        ],
        know: [
          'Its privacy policy and full user agreement are not summarised here: check them on its site. What is gathered here comes from its help and legal pages, some of them months old.',
          'Digital assets are not insured or guaranteed by deposit or securities protection schemes and may lose value.',
          'The insurance does not cover losses from unauthorized access to your account if your credentials are breached or lost: enable two-step verification and protect your keys.',
          'Fees and referral conditions change: old tables contradict the new ones and some offers have expired.',
          'Different agreements and terms exist by region, so what applies to your account may vary.',
        ],
      },
    },
  },
  swagbucks: {
    checkedAt: '2026-11-22',
    sources: [
      { label: 'Cómo funciona Swagbucks', url: 'https://www.swagbucks.com/articles/how-does-swagbucks-work' },
      { label: 'Es Swagbucks dinero real', url: 'https://www.swagbucks.com/articles/is-swagbucks-real-money' },
      { label: 'Tienda de recompensas con PayPal (Swagbucks)', url: 'https://pages.swagbucks.com/rewards/PayPal' },
      { label: 'Términos de uso y desactivación (ayuda)', url: 'https://help.swagbucks.com/hc/en-us/sections/201043084-Terms-of-Use-and-Deactivation' },
      { label: 'Política de privacidad (Swagbucks)', url: 'https://appm.swagbucks.com/privacy-policy' },
      { label: 'Cuenta y privacidad (ayuda)', url: 'https://help.swagbucks.com/hc/en-us/categories/6899520053140-Account-Privacy' },
    ],
    es: {
      description:
        'Swagbucks es una plataforma de recompensas en la que acumulas puntos ("SB") por encuestas, compras con reembolso, ofertas, vídeos y otras tareas, y los canjeas por tarjetas regalo o dinero en PayPal.',
      needs: [
        'Registrarte con una cuenta propia: según su ayuda se puede desactivar una cuenta por tener más de una.',
        'Un correo y los datos de perfil para que te asignen encuestas.',
        'Una cuenta de PayPal si quieres canjear en efectivo, o elegir una tarjeta regalo.',
      ],
      consider: [
        'Según sus artículos, 100 SB equivalen a 1 $, y las tarjetas regalo pueden empezar desde 300 SB (3 $).',
        'Los mínimos para PayPal no coinciden entre sus páginas: un artículo habla de 2.500 SB (25 $) y las páginas de la tienda de recompensas, de 5 $. Compruébalo en tu cuenta.',
        'Las encuestas pueden descartarte durante el cuestionario sin pagar, y lo que ganas depende de tu perfil y del tiempo que dediques.',
        'Su política admite que ciertos datos compartidos con terceros pueden considerarse una "venta" o "compartición" según algunas leyes estatales, y permite oponerse.',
        'Conservan tus datos mientras la cuenta esté abierta y tres años más tras cerrarla, según su política.',
      ],
      faq: [
        {
          q: '¿Qué es Swagbucks y cómo funciona?',
          a: 'Te registras, completas tareas como encuestas, vídeos, ofertas o compras con reembolso, acumulas puntos SB y los canjeas por recompensas. Lo que ganas depende de las tareas disponibles para tu perfil.',
        },
        {
          q: '¿Cuánto vale un SB?',
          a: 'Sus artículos dicen que 100 SB equivalen a 1 $.',
        },
        {
          q: '¿Cuál es el mínimo para canjear?',
          a: 'Las tarjetas regalo pueden empezar desde 300 SB. Para PayPal las páginas no coinciden: un artículo dice 2.500 SB (25 $) y las páginas de la tienda de recompensas, 5 $. Esas páginas tienen entre uno y dos años, así que conviene comprobar el mínimo vigente en tu cuenta.',
        },
        {
          q: '¿Cuánto tarda el pago y hay comisiones?',
          a: 'Los plazos de PayPal y de las tarjetas, y si hay comisiones, no se detallan aquí: consúltalo en su tienda de recompensas.',
        },
        {
          q: '¿Qué edad mínima y reglas de cuenta hay?',
          a: 'La edad mínima y las reglas sobre VPN no se detallan aquí. Su ayuda tiene una sección de "Términos de uso y desactivación" que trata la desactivación por tener más de una cuenta: consúltala.',
        },
        {
          q: '¿Qué hacen con mis datos?',
          a: 'Su política describe los datos que recogen y dice que los conservan mientras la cuenta esté abierta y tres años más tras cerrarla. Indica que ciertos datos compartidos con terceros de confianza pueden considerarse venta o compartición según algunas leyes estatales, y que puedes oponerte. Su aviso de privacidad estatal, de hace casi dos años, dice que podrían vender datos personales sensibles.',
        },
        {
          q: '¿Qué pasa si no uso la cuenta?',
          a: 'Su regla de inactividad no se detalla aquí: consúltala en sus términos antes de dejar puntos acumulados.',
        },
        {
          q: '¿Cómo borro mi cuenta y mis datos?',
          a: 'Su ayuda tiene una sección de cuenta y privacidad. Su política menciona derechos de oposición y de privacidad según la normativa, con formularios en su aviso de privacidad.',
        },
      ],
      security: {
        says: [
          'Su política de privacidad describe las categorías de datos que recoge y con quién las comparte.',
          'Dice conservar los datos mientras la cuenta esté abierta y tres años tras cerrarla.',
          'Permite oponerse a que ciertos datos compartidos con terceros se traten como venta o compartición.',
        ],
        know: [
          'Esta ficha no resume sus términos de uso completos: consúltalos en su sitio. Algunas de las páginas en que se basa tienen uno o dos años.',
          'Su política admite que compartir datos con terceros puede considerarse venta o compartición, y uno de sus avisos habla de venta de datos sensibles.',
          'Los mínimos de canje y los plazos pueden haber cambiado: comprueba los vigentes en tu cuenta.',
          'La edad mínima, las reglas de VPN y los motivos de suspensión no se detallan aquí.',
        ],
      },
    },
    en: {
      description:
        'Swagbucks is a rewards platform where you collect points ("SB") for surveys, cashback shopping, offers, videos and other tasks, and redeem them for gift cards or PayPal cash.',
      needs: [
        'Registering with your own account: according to its help center an account can be deactivated for holding more than one.',
        'An email and profile details so surveys can be assigned to you.',
        'A PayPal account if you want to cash out, or choosing a gift card.',
      ],
      consider: [
        'According to its articles, 100 SB equal $1, and gift cards can start from 300 SB ($3).',
        'PayPal minimums do not match between its pages: one article says 2,500 SB ($25) and the rewards store pages say $5. Check it in your account.',
        'Surveys can screen you out during the questionnaire without paying, and what you earn depends on your profile and the time you put in.',
        'Its policy admits that some data shared with third parties may count as a "sale" or "share" under some state laws, and lets you opt out.',
        'They keep your data while the account is open and for three more years after closing it, according to its policy.',
      ],
      faq: [
        {
          q: 'What is Swagbucks and how does it work?',
          a: 'You register, complete tasks such as surveys, videos, offers or cashback purchases, collect SB points and redeem them for rewards. What you earn depends on the tasks available for your profile.',
        },
        {
          q: 'How much is an SB worth?',
          a: 'Its articles say 100 SB equal $1.',
        },
        {
          q: 'What is the minimum to redeem?',
          a: 'Gift cards can start from 300 SB. For PayPal the pages do not match: one article says 2,500 SB ($25) and the rewards store pages say $5. Those pages are one to two years old, so check the current minimum in your account.',
        },
        {
          q: 'How long does payment take and are there fees?',
          a: 'PayPal and gift card timing, and whether there are fees, are not detailed here: check its rewards store.',
        },
        {
          q: 'What minimum age and account rules are there?',
          a: 'The minimum age and VPN rules are not detailed here. Its help center has a "Terms of Use and Deactivation" section that covers deactivation for holding more than one account: check it.',
        },
        {
          q: 'What do they do with my data?',
          a: 'Its policy describes the data it collects and says it keeps it while the account is open and for three more years after closing it. It states that some data shared with trusted third parties may count as a sale or share under some state laws, and that you can opt out. Its state privacy notice, almost two years old, says it may sell sensitive personal data.',
        },
        {
          q: 'What happens if I do not use the account?',
          a: 'Its inactivity rule is not detailed here: check its terms before leaving points accumulated.',
        },
        {
          q: 'How do I delete my account and data?',
          a: 'Its help center has an account and privacy section. Its policy mentions opt-out and privacy rights under the regulations, with forms in its privacy notice.',
        },
      ],
      security: {
        says: [
          'Its privacy policy describes the categories of data it collects and who it shares them with.',
          'It says it keeps data while the account is open and for three years after closing it.',
          'It lets you opt out of certain data shared with third parties being treated as a sale or share.',
        ],
        know: [
          'This page does not summarise its full terms of use: check them on its site. Some of the pages it is based on are one or two years old.',
          'Its policy admits that sharing data with third parties can count as a sale or share, and one of its notices talks about selling sensitive data.',
          'Redemption minimums and timing may have changed: check the current ones in your account.',
          'The minimum age, VPN rules and suspension reasons are not detailed here.',
        ],
      },
    },
  },
  topsurveys: {
    checkedAt: '2026-11-22',
    sources: [
      { label: 'Web oficial (Top Surveys)', url: 'https://topsurveys.app' },
      { label: 'No vender mis datos personales (Top Surveys)', url: 'https://topsurveys.app/es-es/personal-information/' },
      { label: 'Términos y condiciones (Top Surveys)', url: 'https://topsurveys.app/es-es/terms/' },
      { label: 'Política de privacidad (Top Surveys)', url: 'https://topsurveys.app/es-es/policy/' },
    ],
    es: {
      description:
        'Top Surveys es una plataforma de encuestas y juegos con recompensas: completas encuestas, ofertas o juegos y canjeas tu saldo por PayPal, tarjetas regalo o transferencia bancaria.',
      needs: [
        'Registrarte gratis con tu correo y completar tu perfil (como sexo, edad y nivel de estudios) para que te asignen encuestas.',
        'Una forma de cobro: PayPal, tarjetas regalo o transferencia bancaria.',
        'Responder con sinceridad: su web dice que las respuestas sinceras garantizan la integridad.',
      ],
      consider: [
        'Su web dice que no hay límite de ganancias y que quienes combinan encuestas, ofertas y juegos llegan a ganar hasta 1.200 $ al mes. Es una cifra de marketing para los mejores casos, no un ingreso habitual.',
        'Las encuestas duran de 5 a 15 minutos, con el tiempo estimado antes de empezar, y no hay garantía de ser aceptado en cada una.',
        'Dicen que no hay mínimo para retirar y que las retiradas son instantáneas, pero no figura la tasa de conversión de monedas a dólares ni las comisiones de cobro.',
        'Su edad mínima, reglas de VPN, cuenta única, motivos de suspensión y el destino de tus datos no se detallan aquí: consúltalos en sus términos y su política de privacidad.',
        'Su página de "no vender mis datos" avisa de que, si te opones y tienes cuenta, la cuenta también se elimina.',
      ],
      faq: [
        {
          q: '¿Qué es Top Surveys y cómo funciona?',
          a: 'Te registras gratis, completas encuestas, ofertas y juegos disponibles según tu perfil y cobras tu saldo por PayPal, tarjetas regalo o transferencia. Su web dice que puedes empezar con las encuestas disponibles justo después de registrarte.',
        },
        {
          q: '¿Cuánto se gana?',
          a: 'Depende del número de encuestas únicas que completes. Su web afirma que no hay límite y que los mejores usuarios llegan a 1.200 $ al mes combinando encuestas, ofertas y juegos; es un caso máximo, no una cifra habitual.',
        },
        {
          q: '¿Cómo y cuándo se cobra?',
          a: 'Por PayPal, tarjetas regalo (su web habla de cientos y en otro lugar de más de 68) o transferencia bancaria, aunque la transferencia no aparece en todas sus secciones. Dicen que las retiradas son instantáneas y sin periodos de espera.',
        },
        {
          q: '¿Hay un mínimo para retirar o comisiones?',
          a: 'Su FAQ dice que no se requiere una cantidad mínima para retirar. Dicen que no hay cargos ni comisiones ocultos por unirte; no indican comisiones de cobro ni la conversión de sus monedas a dólares, ni la caducidad del saldo.',
        },
        {
          q: '¿Qué edad mínima y reglas de cuenta hay?',
          a: 'La edad mínima, la regla de cuenta única, las reglas sobre VPN y los motivos de suspensión no se detallan aquí: consúltalos en sus términos.',
        },
        {
          q: '¿Qué datos piden?',
          a: 'Para crear la cuenta, tu correo, y datos de perfil como sexo, edad y nivel de estudios para asignarte encuestas. Quién es el responsable, con quién comparte los datos y cuánto los conserva no se detalla aquí: consúltalo en su política de privacidad.',
        },
        {
          q: '¿Tiene programa de referidos?',
          a: 'Su web no anuncia un programa de referidos.',
        },
        {
          q: '¿Cómo borro mi cuenta y mis datos?',
          a: 'No se indica un procedimiento general. Su página de oposición a la venta de datos dice que, si te opones y tienes cuenta, esa cuenta también se eliminará, y que pueden pedirte datos para verificar la solicitud.',
        },
      ],
      security: {
        says: [
          'Su web dice que unirte es gratis y que no hay cargos ni comisiones ocultos.',
          'Ofrece una página para oponerte a la venta de tus datos personales.',
        ],
        know: [
          'Quién es el responsable, qué datos recoge, con quién los comparte, cuánto los conserva y cómo se borran: consúltalo en su política de privacidad y sus términos.',
          'Su página de oposición a la venta de datos no dice si vende datos, y avisa de que oponerte elimina tu cuenta.',
          'Las promesas de su web (retiradas instantáneas, ganancias de hasta 1.200 $ al mes) son afirmaciones de marketing, no condiciones verificadas.',
          'Sus propias páginas no coinciden en el número de tarjetas regalo ni en si hay transferencia bancaria.',
        ],
      },
    },
    en: {
      description:
        'Top Surveys is a surveys and games rewards platform: you complete surveys, offers or games and redeem your balance for PayPal, gift cards or bank transfer.',
      needs: [
        'Signing up for free with your email and completing your profile (such as sex, age and education level) so surveys can be assigned to you.',
        'A payout method: PayPal, gift cards or bank transfer.',
        'Answering honestly: its site says honest answers guarantee integrity.',
      ],
      consider: [
        'Its site says there is no earnings limit and that people who combine surveys, offers and games reach up to $1,200 a month. It is a marketing figure for the best cases, not a typical income.',
        'Surveys last 5 to 15 minutes, with the estimated time shown before starting, and there is no guarantee of being accepted into each one.',
        'They say there is no minimum to withdraw and that withdrawals are instant, but the conversion rate from coins to dollars and any cash-out fees are not stated.',
        'Its minimum age, VPN rules, single account, suspension reasons and what happens to your data are not detailed here: check its terms and privacy policy.',
        'Its "do not sell my data" page warns that, if you opt out and have an account, the account is also deleted.',
      ],
      faq: [
        {
          q: 'What is Top Surveys and how does it work?',
          a: 'You sign up for free, complete the surveys, offers and games available for your profile and cash out your balance by PayPal, gift cards or transfer. Its site says you can start with available surveys right after registering.',
        },
        {
          q: 'How much can you earn?',
          a: 'It depends on the number of unique surveys you complete. Its site claims there is no limit and that the best users reach $1,200 a month combining surveys, offers and games; that is a maximum case, not a typical figure.',
        },
        {
          q: 'How and when do you get paid?',
          a: 'By PayPal, gift cards (its site talks about hundreds and elsewhere over 68) or bank transfer, although bank transfer does not appear in all its sections. They say withdrawals are instant with no waiting periods.',
        },
        {
          q: 'Is there a withdrawal minimum or fees?',
          a: 'Its FAQ says no minimum amount is required to withdraw. They say there are no hidden charges or fees for joining; they do not state cash-out fees, the conversion of its coins to dollars, or balance expiry.',
        },
        {
          q: 'What minimum age and account rules are there?',
          a: 'The minimum age, the single-account rule, VPN rules and suspension reasons are not detailed here: check its terms.',
        },
        {
          q: 'What data do they ask for?',
          a: 'To create the account, your email, and profile data such as sex, age and education level to assign you surveys. Who is responsible, who it shares data with and how long it keeps it are not detailed here: check its privacy policy.',
        },
        {
          q: 'Does it have a referral program?',
          a: 'Its site does not advertise a referral program.',
        },
        {
          q: 'How do I delete my account and data?',
          a: 'No general procedure is stated. Its data sale opt-out page says that if you opt out and have an account, that account will also be deleted, and that they may ask for data to verify the request.',
        },
      ],
      security: {
        says: [
          'Its site says joining is free and there are no hidden charges or fees.',
          'It offers a page to opt out of the sale of your personal data.',
        ],
        know: [
          'Who is responsible, what data it collects, who it shares it with, how long it keeps it and how it is deleted: check its privacy policy and terms.',
          'Its data sale opt-out page does not say whether it sells data, and warns that opting out deletes your account.',
          'The promises on its site (instant withdrawals, earnings of up to $1,200 a month) are marketing claims, not verified conditions.',
          'Its own pages disagree on the number of gift cards and on whether bank transfer is available.',
        ],
      },
    },
  },
  'ipsos-isay': {
    checkedAt: '2026-11-22',
    sources: [
      { label: 'Recompensas y canje de puntos (Ipsos iSay)', url: 'https://www.ipsosisay.com/en-us/faq-rewards-redeeming-points' },
      { label: 'Cómo funciona un panel online (Ipsos iSay)', url: 'https://www.ipsosisay.com/en-us/article/online-panel-how-it-works' },
      { label: 'Edad mínima en encuestas online (Ipsos iSay)', url: 'https://www.ipsosisay.com/en-us/article/online-surveys-age-requirements' },
      { label: 'Términos y condiciones (Ipsos iSay)', url: 'https://www.ipsosisay.com/en-gb/terms-and-conditions' },
      { label: 'Aviso de privacidad de la web (Ipsos)', url: 'https://www.ipsos.com/en/ipsos-privacy-notice' },
    ],
    es: {
      description:
        'Ipsos iSay es un panel de la empresa de estudios de mercado Ipsos en el que te registras, recibes invitaciones por correo a encuestas, y acumulas puntos que canjeas por tarjetas regalo, crédito PayPal o donaciones.',
      needs: [
        'Registrarte, confirmar tu correo y completar tus datos personales.',
        'Tener 18 años o más según su artículo sobre edad mínima; las condiciones de algún mercado pueden fijar otra edad.',
        'Responder a las invitaciones que te lleguen por correo: la participación es siempre voluntaria.',
      ],
      consider: [
        'Los puntos se ganan por encuesta completada y no se garantiza un número de invitaciones.',
        'Los enlaces de recompensa son válidos 90 días desde que recibes el correo.',
        'Si cierras tu cuenta, queda inactiva o se desactiva, pierdes los puntos no usados, y la membresía puede cancelarse si pasas más de seis meses sin actividad o sin responder a invitaciones, según las condiciones de uno de sus mercados.',
        'Las condiciones y las recompensas varían entre mercados, y Ipsos tiene otros paneles distintos (como uno que mide la navegación con software instalado), que no son iSay.',
        'Las condiciones concretas de iSay dependen del mercado: consúltalas en su web oficial.',
      ],
      faq: [
        {
          q: '¿Qué es Ipsos iSay y cómo funciona?',
          a: 'Te registras, confirmas tu correo y rellenas tus datos personales. Después recibes invitaciones por correo a encuestas, y la participación es siempre voluntaria. Cada encuesta completada suma puntos.',
        },
        {
          q: '¿Cómo se canjean los puntos y qué recompensas hay?',
          a: 'Inicias sesión en iSay y vas a la pestaña de Recompensas. El catálogo incluye tarjetas regalo, crédito PayPal y donaciones benéficas, y los enlaces de recompensa son válidos 90 días desde el correo. El valor de un punto en dólares y el mínimo de canje se consultan en tu cuenta.',
        },
        {
          q: '¿Qué edad mínima hay?',
          a: 'Su artículo sobre edad mínima dice que hay que tener 18 años. Las condiciones de uno de sus mercados fijan 16 años y residir allí, así que la edad varía según el mercado. Su panel de medición de navegación con software instalado es otro y sí admite a menores acompañados.',
        },
        {
          q: '¿Qué pasa con mis puntos si dejo de usar la cuenta?',
          a: 'Según sus condiciones, si terminas la membresía, queda inactiva o se desactiva, la cuenta de puntos se cierra y pierdes los que no hayas usado. En uno de sus mercados, la membresía puede cancelarse tras más de seis meses sin actividad o sin responder a invitaciones.',
        },
        {
          q: '¿Hay comisiones?',
          a: 'No se indican comisiones ni plazos de pago en su información pública.',
        },
        {
          q: '¿Qué reglas de cuenta hay?',
          a: 'La regla de cuenta única, el uso de VPN y los criterios de calidad de datos no se detallan aquí: consúltalos en las condiciones de tu mercado.',
        },
        {
          q: '¿Qué datos recoge y quién es el responsable?',
          a: 'El aviso de privacidad del sitio web de Ipsos dice que Ipsos SA es responsable del sitio web, y recoge datos de identidad, contacto, técnicos (IP, dispositivo, navegador, ubicación) y respuestas de encuestas, entre otros. Ese aviso cubre el sitio web, no el panel iSay, que tiene su propia política de privacidad.',
        },
        {
          q: '¿Cómo borro mi cuenta y mis datos?',
          a: 'Según el aviso del sitio web, puedes ejercer derechos de acceso, rectificación, supresión, oposición, limitación, portabilidad y retirada del consentimiento mediante su formulario de contacto, con respuesta en un mes. El procedimiento concreto para cerrar tu cuenta de panel se consulta en su política del panel.',
        },
      ],
      security: {
        says: [
          'Ipsos describe que la participación en el panel es voluntaria y que la información personal se trata de forma confidencial y conforme a la ley.',
          'El aviso del sitio web reconoce derechos de acceso, rectificación, supresión, oposición, limitación, portabilidad y retirada del consentimiento, con respuesta en un mes.',
          'Dice que el marketing de terceros requiere un consentimiento expreso.',
        ],
        know: [
          'Esta ficha usa el aviso de privacidad del sitio web de Ipsos, que cubre el sitio web y no el panel iSay: consulta también la política del panel.',
          'Ese aviso no dice si se venden datos, no fija plazos de conservación ("el tiempo necesario") y dice que los datos anonimizados pueden usarse "indefinidamente" para investigación.',
          'Comparte datos con empresas del grupo y con proveedores externos, y los transfiere fuera del Espacio Económico Europeo con cláusulas contractuales tipo.',
          'Las condiciones y recompensas publicadas son de distintos mercados y puede que no sean las tuyas.',
          'Ipsos dispone de otros paneles, algunos de los cuales miden la navegación con software instalado: no los confundas con iSay.',
        ],
      },
    },
    en: {
      description:
        'Ipsos iSay is a panel run by the market research company Ipsos where you register, receive survey invitations by email, and collect points that you redeem for gift cards, PayPal credit or donations.',
      needs: [
        'Registering, confirming your email and filling in your personal details.',
        'Being 18 or older according to its minimum age article; the terms of some market may set a different age.',
        'Responding to the invitations that reach you by email: participation is always voluntary.',
      ],
      consider: [
        'Points are earned per completed survey and a number of invitations is not guaranteed.',
        'Reward links are valid for 90 days from when you receive the email.',
        'If you close your account, it becomes inactive or is deactivated, you lose unused points, and the membership can be terminated if you go over six months without activity or without responding to invitations, according to the terms of one of its markets.',
        'Terms and rewards vary between markets, and Ipsos has other, different panels (such as one that measures browsing with installed software), which are not iSay.',
        'The specific iSay conditions depend on the market: check them on its official site.',
      ],
      faq: [
        {
          q: 'What is Ipsos iSay and how does it work?',
          a: 'You register, confirm your email and fill in your personal details. Then you receive survey invitations by email, and participation is always voluntary. Each completed survey adds points.',
        },
        {
          q: 'How are points redeemed and what rewards are there?',
          a: 'You sign in to iSay and go to the Rewards tab. The catalog includes gift cards, PayPal credit and charity donations, and reward links are valid for 90 days from the email. The dollar value of a point and the redemption minimum are checked in your account.',
        },
        {
          q: 'What is the minimum age?',
          a: 'Its minimum age article says you must be 18. The terms of one of its markets set 16 and living there, so the age varies by market. Its browsing measurement panel with installed software is a different one and does admit accompanied minors.',
        },
        {
          q: 'What happens to my points if I stop using the account?',
          a: 'According to its terms, if you end the membership, it becomes inactive or is deactivated, the points account is closed and you lose any you have not used. In one of its markets, the membership can be terminated after more than six months without activity or without responding to invitations.',
        },
        {
          q: 'Are there fees?',
          a: 'No fees or payment timing are stated in its public information.',
        },
        {
          q: 'What account rules are there?',
          a: 'The single-account rule, VPN use and data quality criteria are not detailed here: check the terms of your market.',
        },
        {
          q: 'What data does it collect and who is responsible?',
          a: 'The privacy notice on Ipsos\'s website says Ipsos SA is responsible for the website, and it collects identity, contact, technical (IP, device, browser, location) and survey response data, among others. That notice covers the website, not the iSay panel, which has its own privacy policy.',
        },
        {
          q: 'How do I delete my account and data?',
          a: 'According to the website notice, you can exercise rights of access, rectification, erasure, objection, restriction, portability and withdrawal of consent through its contact form, with a reply within a month. The specific procedure to close your panel account is in its panel policy.',
        },
      ],
      security: {
        says: [
          'Ipsos describes participation in the panel as voluntary and personal information as handled in confidence and in accordance with the law.',
          'The website notice recognises rights of access, rectification, erasure, objection, restriction, portability and withdrawal of consent, with a reply within a month.',
          'It says third-party marketing requires express consent.',
        ],
        know: [
          'This page uses the privacy notice on Ipsos\'s website, which covers the website and not the iSay panel: check the panel policy too.',
          'That notice does not say whether data is sold, sets no retention periods ("as long as necessary") and says anonymised data may be used "indefinitely" for research.',
          'It shares data with group companies and external providers, and transfers it outside the European Economic Area under standard contractual clauses.',
          'The published terms and rewards are from different markets and may not be yours.',
          'Ipsos has other panels, some of which measure browsing with installed software: do not confuse them with iSay.',
        ],
      },
    },
  },
  paidviewpoint: {
    checkedAt: '2026-11-22',
    sources: [
      { label: 'Reglas de recompensas (PaidViewpoint)', url: 'https://paidviewpoint.com/legal/rewards-rules' },
      { label: 'Soporte (PaidViewpoint)', url: 'https://paidviewpoint.com/support' },
      { label: 'Adolescentes (PaidViewpoint)', url: 'https://paidviewpoint.com/teens' },
      { label: 'Quiénes somos (PaidViewpoint)', url: 'https://paidviewpoint.com/about' },
    ],
    es: {
      description:
        'PaidViewpoint es una plataforma de encuestas en la que respondes cuestionarios cortos y recibes una recompensa por cada uno, que cobras por PayPal una vez alcanzado el mínimo.',
      needs: [
        'Una cuenta de PayPal: según sus reglas, todos los miembros deben tener una y facilitar el correo asociado al registrarse.',
        'Una sola cuenta: si determinan que operas más de una, te bloquean.',
        'Alcanzar el mínimo de cobro de 15 $ la primera vez.',
      ],
      consider: [
        'El primer cobro exige 15 $; en buena situación, el segundo puede ser a 10 $ y los siguientes a 5 $, pero se reservan el derecho de volver a subir el mínimo a 15 $ a cualquier miembro, en cualquier momento.',
        'Los fondos pueden tardar hasta 72 horas en llegar a tu PayPal tras iniciar la transferencia.',
        'Si cambias el correo o el teléfono de tu PayPal, tus recompensas pueden congelarse 180 días: cámbialos justo después de cobrar.',
        'Pueden pedirte que verifiques tu cuenta de PayPal antes de cobrar.',
        'Sus términos de servicio y su política de privacidad no se resumen aquí: consúltalos en su sitio.',
      ],
      faq: [
        {
          q: '¿Qué es PaidViewpoint y cómo funciona?',
          a: 'Respondes encuestas cortas y acumulas recompensas por cada una, que cobras por PayPal. Los importes por encuesta se muestran dentro de tu cuenta.',
        },
        {
          q: '¿Cuál es el mínimo para cobrar?',
          a: 'La primera vez necesitas 15 $ en recompensas. Si tu cuenta está en buena situación, la segunda vez puedes cobrar a 10 $, y a 5 $ las siguientes. La empresa se reserva el derecho de subir de nuevo el umbral a 15 $ para cualquier miembro, en cualquier momento y por cualquier motivo.',
        },
        {
          q: '¿Cómo y cuándo se cobra?',
          a: 'Los pagos se hacen por PayPal, o por su socio Virtual Incentives, sin excepciones. En algunos países puede haber tarjetas regalo tras el primer cobro, y hoy todos los miembros necesitan una cuenta de PayPal. Tras solicitarlo, el soporte indica que verás el dinero en un máximo de 72 horas.',
        },
        {
          q: '¿Qué reglas de cuenta hay?',
          a: 'Una sola cuenta por persona: si determinan que operas más de una, te bloquean. Debes crear una cuenta de PayPal y facilitar el correo asociado al registrarte. Cambiar el correo o el teléfono de PayPal puede congelar tus recompensas 180 días.',
        },
        {
          q: '¿Qué edad mínima hay?',
          a: 'No consta una edad mínima general en esta ficha. Tienen una página para adolescentes en la que un padre, madre o tutor con una cuenta válida de PayPal ayuda a registrarse. La política de edad oficial está en sus términos.',
        },
        {
          q: '¿Hay comisiones?',
          a: 'No se indican comisiones. Los mínimos y plazos proceden de sus reglas de recompensas.',
        },
        {
          q: '¿Cómo borro mi cuenta y mis datos?',
          a: 'El procedimiento de borrado, quién es el responsable de los datos y cuánto los conservan no se detallan aquí: consúltalo en su página de soporte.',
        },
      ],
      security: {
        says: [
          'Sus reglas indican que los pagos se hacen únicamente por PayPal o por un socio de incentivos.',
          'Dicen que pueden pedir verificar tu cuenta de PayPal antes de cobrar por seguridad.',
        ],
        know: [
          'Qué datos recoge, con quién los comparte, cuánto los conserva y cómo se borran: consúltalo en su política de privacidad y sus términos.',
          'Los mínimos y plazos proceden de resultados de buscador sobre sus reglas de recompensas y su soporte, y pueden haber cambiado.',
          'Se reservan el derecho de volver a subir el mínimo de cobro a 15 $ a cualquier miembro y de bloquear cuentas múltiples.',
          'Cambiar el correo o el teléfono de PayPal puede congelar tus recompensas durante 180 días.',
        ],
      },
    },
    en: {
      description:
        'PaidViewpoint is a surveys platform where you answer short questionnaires and receive a reward for each one, which you cash out by PayPal once you reach the minimum.',
      needs: [
        'A PayPal account: according to its rules, all members must have one and provide the associated email when registering.',
        'A single account: if they determine you operate more than one, you are banned.',
        'Reaching the $15 cash-out minimum the first time.',
      ],
      consider: [
        'The first cash-out requires $15; in good standing, the second can be at $10 and later ones at $5, but they reserve the right to raise the minimum back to $15 for any member, at any time.',
        'Funds can take up to 72 hours to reach your PayPal after you start the transfer.',
        'If you change your PayPal email or phone, your rewards may be frozen for 180 days: change them right after cashing out.',
        'You may be asked to verify your PayPal account before cashing out.',
        'Its terms of service and privacy policy are not summarised here: check them on its site.',
      ],
      faq: [
        {
          q: 'What is PaidViewpoint and how does it work?',
          a: 'You answer short surveys and collect rewards for each, which you cash out by PayPal. Per-survey amounts are shown inside your account.',
        },
        {
          q: 'What is the minimum to cash out?',
          a: 'The first time you need $15 in rewards. If your account is in good standing, the second time you can cash out at $10, and at $5 after that. The company reserves the right to raise the threshold back to $15 for any member, at any time and for any reason.',
        },
        {
          q: 'How and when do you get paid?',
          a: 'Payments are made by PayPal, or by its partner Virtual Incentives, without exceptions. In some countries there may be gift cards after the first cash-out, and today all members need a PayPal account. After requesting it, support says you will see the money within 72 hours at most.',
        },
        {
          q: 'What account rules are there?',
          a: 'One account per person: if they determine you operate more than one, you are banned. You must create a PayPal account and provide the associated email when registering. Changing your PayPal email or phone can freeze your rewards for 180 days.',
        },
        {
          q: 'What is the minimum age?',
          a: 'No general minimum age is stated on this page. They have a page for teenagers in which a parent or guardian with a valid PayPal account helps with sign-up. The official age policy is in its terms.',
        },
        {
          q: 'Are there fees?',
          a: 'No fees are stated. The minimums and timing come from its rewards rules.',
        },
        {
          q: 'How do I delete my account and data?',
          a: 'The deletion procedure, who is responsible for the data and how long they keep it are not detailed here: check its support page.',
        },
      ],
      security: {
        says: [
          'Its rules say payments are made only by PayPal or an incentives partner.',
          'They say they may ask you to verify your PayPal account before cashing out for security.',
        ],
        know: [
          'What data it collects, who it shares it with, how long it keeps it and how it is deleted: check its privacy policy and terms.',
          'The minimums and timing come from search results about its rewards rules and support, and may have changed.',
          'They reserve the right to raise the cash-out minimum back to $15 for any member and to ban multiple accounts.',
          'Changing your PayPal email or phone can freeze your rewards for 180 days.',
        ],
      },
    },
  },
  outlier: {
    checkedAt: '2026-11-22',
    sources: [
      { label: 'Preguntas frecuentes (Outlier)', url: 'https://outlier.ai/faq' },
      { label: 'Términos de uso (Outlier)', url: 'https://outlier.ai/legal/terms-of-use' },
      { label: 'Política de privacidad (Outlier)', url: 'https://outlier.ai/legal/privacy-policy' },
      { label: 'Normas de la comunidad (Outlier)', url: 'https://outlier.ai/legal/community-guidelines' },
      { label: 'Guía de trabajo flexible (Outlier)', url: 'https://outlier.ai/legal/flexible-working-guidelines' },
    ],
    es: {
      description:
        'Outlier es una plataforma operada por Scale AI en la que colaboradores independientes dan feedback humano a modelos de IA: escriben instrucciones difíciles, crean rúbricas de evaluación y puntúan o clasifican respuestas, cobrando por hora o por tarea.',
      needs: [
        'Ser mayor de 18 años (o de la mayoría de edad legal de tu lugar de residencia) y tener una sola cuenta.',
        'Completar la incorporación: cuenta, elección de áreas de experiencia, pruebas de habilidades y verificación de identidad, que según su FAQ suele llevar de 30 a 90 minutos.',
        'Un documento de identidad válido y un móvil del país de residencia, un currículum y un perfil de LinkedIn.',
        'Residir en un lugar desde el que permitan trabajar: su guía de trabajo flexible tiene una lista de países permitidos y la ubicación se verifica al incorporarte.',
      ],
      consider: [
        'Las tarifas no se publican en cifras: según su FAQ varían según la experiencia, la complejidad del proyecto y la ubicación, y ves la tarifa antes de empezar cada proyecto.',
        'No hay mínimo de horas ni obligación de aceptar invitaciones, pero tampoco una garantía de que haya proyectos disponibles.',
        'Cedes de forma irrevocable todos los derechos sobre el trabajo que entregas (prompts, rúbricas, tareas completadas), según sus términos.',
        'Puede suspenderte "inmediatamente y sin previo aviso por cualquier motivo", y retener el pago durante una investigación.',
        'Su política admite que los datos de verificación y el contenido que subes pueden incluir rasgos de tu voz, cara y ojos, que algunas leyes consideran biométricos.',
      ],
      faq: [
        {
          q: '¿Qué es Outlier y cómo funciona?',
          a: 'Una plataforma operada por Scale AI que conecta a personas expertas con empresas de IA para dar feedback humano a modelos de lenguaje. Tras la incorporación y una calificación específica de cada proyecto, empiezas a trabajar en tareas como escribir prompts, crear rúbricas y puntuar respuestas.',
        },
        {
          q: '¿Cuánto se paga?',
          a: 'No publican cifras: dicen que las tarifas varían según la experiencia, la complejidad del proyecto y la ubicación, y que siempre ves la tarifa de la tarea antes de empezar. Se paga por hora o por tarea. Sus cifras de marketing (por ejemplo, "más de 500 millones" pagados) son afirmaciones de la empresa.',
        },
        {
          q: '¿Cómo y cuándo se cobra?',
          a: 'Según su FAQ, los pagos se procesan cada martes por el trabajo de la semana anterior, por PayPal, Airtm o transferencia bancaria ACH. Sus términos permiten retrasar o suspender el pago durante una investigación de cumplimiento, y la empresa no responde de las fluctuaciones de divisa. El mínimo de cobro y las comisiones de los métodos no se indican.',
        },
        {
          q: '¿Qué requisitos y reglas de cuenta hay?',
          a: 'Una sola cuenta y no se pueden compartir ni vender cuentas. Según sus normas, no se permiten VPN para ocultar tu ubicación o identidad salvo que un administrador lo pida, y las tareas deben completarse sin ayuda de otras personas, bots, scripts ni herramientas de terceros salvo que se exija. Hay obligaciones de confidencialidad sobre el contenido y los clientes.',
        },
        {
          q: '¿Qué verificaciones piden?',
          a: 'Identidad con documento válido, selfie o vídeo (con un proveedor externo de verificación) y datos como nombre, dirección, país, móvil y, en algunos casos, número de seguro social. Si te niegas a verificar la identidad, pueden denegarte el acceso.',
        },
        {
          q: '¿Quién es dueño de lo que produzco?',
          a: 'Según sus términos, cedes de forma irrevocable a la empresa todos los derechos sobre el producto de tu trabajo, y si la cesión no fuera posible concedes una licencia exclusiva, perpetua e irrevocable. Garantizas que eres titular del contenido que subes. No hay indicación de regalías más allá del pago de la tarea.',
        },
        {
          q: '¿Qué pasa con los impuestos?',
          a: 'Trabajas como contratista independiente: no retienen impuestos salvo que la ley lo exija, y eres el único responsable de tus declaraciones. No tienes derecho a prestaciones por desempleo. Un proveedor de pagos facilita la documentación fiscal.',
        },
        {
          q: '¿Cómo borro mi cuenta y mis datos?',
          a: 'Puedes desactivar tu cuenta y terminar los términos en cualquier momento. Para tus datos, su política reconoce derechos de acceso, rectificación, supresión, oposición, limitación y portabilidad, que se ejercen por correo al contacto de privacidad. Dicen que los datos de verificación se conservan hasta dos años tras tu última interacción.',
        },
      ],
      security: {
        says: [
          'Scale AI, Inc. y sus afiliadas, incluida Smart Ecosystem, Inc. (que opera como Outlier), figuran como responsables del tratamiento.',
          'Afirma que no vende, alquila ni comercia con los datos de verificación, y los conserva hasta dos años tras tu última interacción o lo que exija la ley.',
          'Reconoce derechos de acceso, rectificación, supresión, oposición, limitación, portabilidad y retirada del consentimiento, y de reclamar ante una autoridad.',
          'Sus normas de la comunidad piden mantener los dispositivos actualizados y trabajar desde una red y un lugar seguros.',
        ],
        know: [
          'Recoge datos de registro, imágenes del documento y selfies de verificación (que pueden considerarse biométricos), actividad y tareas, datos de pago y documentación fiscal. El contenido que subes puede incluir rasgos de tu voz, cara y ojos.',
          'Comparte con clientes tu nombre, ubicación, biografía, experiencia, educación, idiomas, certificaciones y habilidades para emparejarte con proyectos, y con redes publicitarias para marketing.',
          'Los datos se transfieren fuera de tu región, con cláusulas contractuales tipo o marcos de transferencia.',
          'Sus páginas no coinciden del todo: la web promete trabajar "desde cualquier lugar", pero su guía limita el trabajo a una lista de países y restringe la VPN, y sus términos dicen que no te dirigen, mientras su adenda de datos te trata como subencargado que sigue instrucciones documentadas.',
          'Para litigios, sus términos prevén arbitraje individual con renuncia a demandas colectivas y limitan su responsabilidad a lo ganado en los últimos 12 meses o 1.000 $ si no hubo pagos.',
          'Su centro de soporte no está accesible públicamente en la dirección que anuncia; consulta el soporte desde tu cuenta.',
        ],
      },
    },
    en: {
      description:
        'Outlier is a platform operated by Scale AI where independent contributors give human feedback to AI models: they write challenging prompts, create grading rubrics and rate or rank answers, paid hourly or per task.',
      needs: [
        'Being over 18 (or the age of legal majority where you live) and having a single account.',
        'Completing onboarding: account, expertise selection, skill screenings and identity verification, which according to its FAQ typically takes 30 to 90 minutes.',
        'A valid ID and a mobile phone from your country of residence, a resume and a LinkedIn profile.',
        'Living somewhere they allow work from: its flexible working guidelines list the permitted countries and location is verified at onboarding.',
      ],
      consider: [
        'Rates are not published as figures: according to its FAQ they vary by expertise, project complexity and location, and you see the rate before starting each project.',
        'There is no minimum of hours or obligation to accept invitations, but also no guarantee that projects are available.',
        'You irrevocably assign all rights to the work you submit (prompts, rubrics, completed tasks), according to its terms.',
        'It may suspend you "immediately without prior notice for any reason", and may withhold payment during an investigation.',
        'Its policy acknowledges that verification data and content you upload may include characteristics of your voice, face and eyes, which some laws consider biometric.',
      ],
      faq: [
        {
          q: 'What is Outlier and how does it work?',
          a: 'A platform operated by Scale AI that connects experts with AI companies to give human feedback to language models. After onboarding and a project-specific qualification, you start working on tasks such as writing prompts, creating rubrics and rating answers.',
        },
        {
          q: 'How much does it pay?',
          a: 'They do not publish figures: they say rates vary by expertise, project complexity and location, and that you always see the task rate before starting. Work is paid hourly or per task. Its marketing figures (for example, "$500M+" paid) are company claims.',
        },
        {
          q: 'How and when do you get paid?',
          a: 'According to its FAQ, payments are processed every Tuesday for the previous week\'s work, by PayPal, Airtm or ACH bank transfer. Its terms allow delaying or suspending payment during a compliance investigation, and the company is not responsible for currency fluctuations. The cash-out minimum and method fees are not stated.',
        },
        {
          q: 'What requirements and account rules are there?',
          a: 'One account, and accounts cannot be shared or sold. According to its guidelines, VPNs are not allowed to mislead about your location or identity unless an administrator requests it, and tasks must be completed without help from other people, bots, scripts or third-party tools unless required. There are confidentiality obligations about content and customers.',
        },
        {
          q: 'What verifications do they ask for?',
          a: 'Identity with a valid ID, selfie or video (through a third-party verification provider) and details such as name, address, country, mobile and, in some cases, social security number. If you refuse to verify your identity, you may be denied access.',
        },
        {
          q: 'Who owns what I produce?',
          a: 'According to its terms, you irrevocably assign to the company all rights in the work product, and if assignment is not possible you grant an exclusive, perpetual, irrevocable license. You warrant you own the content you submit. No royalties are indicated beyond payment for the task.',
        },
        {
          q: 'What about taxes?',
          a: 'You work as an independent contractor: they do not withhold taxes unless the law requires it, and you are solely responsible for your filings. You are not entitled to unemployment benefits. A payment vendor provides tax documentation.',
        },
        {
          q: 'How do I delete my account and data?',
          a: 'You can deactivate your account and terminate the terms at any time. For your data, its policy recognises rights of access, rectification, erasure, objection, restriction and portability, exercised by email to the privacy contact. They say verification data is kept for up to two years after your last interaction.',
        },
      ],
      security: {
        says: [
          'Scale AI, Inc. and its affiliates, including Smart Ecosystem, Inc. (which operates as Outlier), are named as data controllers.',
          'It states it does not sell, lease, trade or profit from verification data, and keeps it for up to two years after your last interaction or as the law requires.',
          'It recognises rights of access, rectification, erasure, objection, restriction, portability and withdrawal of consent, and to complain to an authority.',
          'Its community guidelines ask you to keep devices updated and work from a secure network and location.',
        ],
        know: [
          'It collects registration data, ID images and verification selfies (which may count as biometric), activity and tasks, payment data and tax documentation. Content you upload may include characteristics of your voice, face and eyes.',
          'It shares with customers your name, location, biography, experience, education, languages, certifications and skills to match you with projects, and with advertising networks for marketing.',
          'Data is transferred outside your region, with standard contractual clauses or transfer frameworks.',
          'Its pages do not fully match: the site promises work "from anywhere", but its guidelines limit work to a country list and restrict VPNs, and its terms say they do not direct you, while its data addendum treats you as a sub-processor following documented instructions.',
          'For disputes, its terms provide individual arbitration with a class action waiver and cap its liability at what you earned in the last 12 months or $1,000 if nothing was paid.',
          'Its support center is not publicly reachable at the address it advertises; use support from your account.',
        ],
      },
    },
  },
  dataannotation: {
    checkedAt: '2026-11-22',
    sources: [
      { label: 'Web oficial (DataAnnotation)', url: 'https://www.dataannotation.tech/' },
      { label: 'Preguntas frecuentes (DataAnnotation)', url: 'https://www.dataannotation.tech/faq' },
      { label: 'Términos de uso (DataAnnotation)', url: 'https://app.dataannotation.tech/terms-of-use' },
      { label: 'Aviso de privacidad (DataAnnotation)', url: 'https://app.dataannotation.tech/da-privacy-policy' },
      { label: 'Confianza y seguridad (DataAnnotation)', url: 'https://www.dataannotation.tech/trust-safety' },
    ],
    es: {
      description:
        'DataAnnotation es una plataforma en la que trabajadores independientes evalúan respuestas de chatbots, prueban resultados de IA y hacen tareas de escritura, programación, ciencias o idiomas para entrenar modelos, con pago por hora a través de PayPal.',
      needs: [
        'Ser mayor de 18 años, con internet fiable y un buen nivel de inglés.',
        'Aprobar la evaluación inicial (Starter Assessment), que según su FAQ lleva alrededor de una hora y solo se puede hacer una vez.',
        'Verificar tu identidad con un documento oficial con foto, y un selfie con giros de cabeza, mediante un proveedor externo.',
        'Una cuenta de PayPal para cobrar y un formulario fiscal si lo solicitan.',
      ],
      consider: [
        'Las tarifas son "desde" y dependen de la categoría: general de 25 a 50 $ por hora, multilingüe de 25 a 40 $, programación de 40 a 150 $ o más, ciencias y profesional de 40 a 125 $ o más. Su portada habla de "hasta 75 a 125 $ o más", que es un máximo.',
        'No hay mínimo de horas, pero tampoco garantía de proyectos: se añade a las personas a proyectos según su experiencia y rendimiento, y las contribuciones deficientes pueden hacer perder el acceso a futuros proyectos.',
        'Cedes a la empresa todos los derechos sobre el trabajo que entregas, sin contraprestación adicional.',
        'Pueden terminar la relación "en cualquier momento y por cualquier motivo", y solo pagan el trabajo ya realizado y no rechazado.',
        'Los testimonios de ingresos altos de su portada son publicaciones de usuarios, no datos de la empresa.',
      ],
      faq: [
        {
          q: '¿Qué es DataAnnotation y cómo funciona?',
          a: 'Una plataforma de trabajo por tareas, sin compromiso a largo plazo ni horas mínimas, en la que haces proyectos como evaluar respuestas de chatbots, escritura creativa, programación o ciencias. Haces la evaluación inicial, y si la apruebas recibes acceso a la plataforma a los pocos días.',
        },
        {
          q: '¿Cuánto se paga?',
          a: 'Según su FAQ: general de 25 a 50 $ por hora, multilingüe de 25 a 40 $, programación de 40 a 150 $ o más, ciencias de 40 a 125 $ o más y profesional de 40 a 125 $ o más, con posibilidad de más según rendimiento. Su portada habla de "hasta 75 a 125 $ o más" y de hasta 150 $ o más en programación. Son cifras máximas y las reales dependen de la evaluación, el proyecto y el rendimiento.',
        },
        {
          q: '¿Cómo y cuándo se cobra?',
          a: 'Por PayPal, en dólares: dicen que los pagos llegan a los pocos días de pedirlos. Sus términos exigen una cuenta de PayPal u otra plataforma que ellos indiquen. No se indican un mínimo de cobro, comisiones ni un calendario fijo.',
        },
        {
          q: '¿Qué requisitos pide?',
          a: 'Un título universitario o experiencia equivalente para trabajo general; experiencia en programación para código; un máster, doctorado o licenciatura con 10 años de experiencia para ciencias; y credenciales colegiadas en derecho, finanzas o medicina para el nivel profesional. Para multilingüe, fluidez nativa en otro idioma. Todos deben dominar el inglés.',
        },
        {
          q: '¿Qué reglas de cuenta hay?',
          a: 'No puedes permitir que otras personas usen tus credenciales, y el trabajo es confidencial: incluye el trabajo entregado y la naturaleza de las tareas, y hay que destruirlo al terminar. Pueden rechazar trabajo por fraude, información falsa o incumplir instrucciones. Las reglas sobre VPN y cuenta única durante el trabajo no se detallan: piden desactivar la VPN durante la verificación.',
        },
        {
          q: '¿Quién es dueño de lo que produzco?',
          a: 'Según sus términos, cedes a la empresa todos los derechos sobre el producto de tu trabajo, sin contraprestación adicional, y si la cesión no fuera posible concedes una licencia exclusiva, perpetua e irrevocable con derecho a sublicenciar. Su aviso de privacidad añade que el trabajo y las salidas de herramientas de IA se usan para entrenar modelos.',
        },
        {
          q: '¿Qué pasa con los impuestos?',
          a: 'Trabajas como contratista independiente, sin prestaciones de empleado, y eres responsable de tus impuestos y gastos. Si te lo piden, debes entregar un formulario fiscal W-9 o W-8.',
        },
        {
          q: '¿Cómo borro mi cuenta y mis datos?',
          a: 'Se solicita por correo según su aviso de privacidad, que reconoce derechos de acceso, corrección, supresión y portabilidad, con respuesta en un máximo de 45 días. Pueden conservar datos por motivos legales o contractuales, y lo ya entregado a terceros no se puede recuperar ni borrar.',
        },
      ],
      security: {
        says: [
          'Su aviso reconoce derechos de saber, acceder, corregir, suprimir, portar y limitar el uso de datos sensibles, y de retirar el consentimiento, con respuesta en un máximo de 45 días.',
          'Dice que los datos del documento de identidad se guardan para verificar la identidad con un proveedor externo.',
          'Dice que nunca te pedirá dinero ni ninguna forma de pago, y su página de confianza avisa de suplantaciones de su marca.',
          'Afirma que los datos de la web no se venden ni se comparten.',
        ],
        know: [
          'Para los contratistas recoge número de seguro social, carné, pasaporte, número fiscal, fecha de nacimiento, datos demográficos, audio y vídeo, y datos biométricos como reconocimiento facial, además de modelos de voz y de cara.',
          'Su aviso dice que, aunque no vende los datos de la web, si participas en una tarea tus datos pueden venderse según el acuerdo que firmes para esa tarea.',
          'Los datos pueden usarse para entrenar modelos de IA y para dar información a laboratorios de IA, y se tratan fuera de tu región.',
          'Su FAQ dice que los datos biométricos del documento se guardan solo para verificar la identidad, mientras que su aviso los lista también para realizar las tareas y entrenar IA bajo condiciones de cada proyecto.',
          'Las pasarelas de pago y los datos financieros los guarda el proveedor de pagos, no la empresa.',
          'Sus términos incluyen arbitraje individual con renuncia a demandas colectivas, un plazo de un año para reclamar y una responsabilidad limitada a lo que se te deba por las tareas. También avisan de que puedes ver contenido explícito o violento.',
        ],
      },
    },
    en: {
      description:
        'DataAnnotation is a platform where independent workers evaluate chatbot responses, test AI outputs and do writing, coding, science or language tasks to train models, paid hourly through PayPal.',
      needs: [
        'Being over 18, with reliable internet and a good level of English.',
        'Passing the Starter Assessment, which according to its FAQ takes about an hour and can only be taken once.',
        'Verifying your identity with an official photo ID and a selfie with head turns, through a third-party provider.',
        'A PayPal account to get paid and a tax form if requested.',
      ],
      consider: [
        'Rates are "starting at" and depend on the category: general $25 to $50 an hour, multilingual $25 to $40, coding $40 to $150 or more, STEM and professional $40 to $125 or more. Its homepage talks about "up to $75 to $125 or more", which is a maximum.',
        'There is no minimum of hours, but also no guarantee of projects: people are added to projects based on expertise and performance, and subpar contributions can mean losing access to future projects.',
        'You assign the company all rights in the work you submit, with no further consideration.',
        'They may end the relationship "at any time and for any or no reason", and pay only for work already done and not rejected.',
        'The high-earnings testimonials on its homepage are user posts, not company data.',
      ],
      faq: [
        {
          q: 'What is DataAnnotation and how does it work?',
          a: 'A task-based work platform with no long-term commitment or minimum hours, where you do projects such as evaluating chatbot responses, creative writing, coding or science. You take the Starter Assessment, and if you pass you get access to the platform within a few days.',
        },
        {
          q: 'How much does it pay?',
          a: 'According to its FAQ: general $25 to $50 an hour, multilingual $25 to $40, coding $40 to $150 or more, STEM $40 to $125 or more and professional $40 to $125 or more, with the possibility of more based on performance. Its homepage talks about "up to $75 to $125 or more" and up to $150 or more for coding. Those are maximum figures and actual pay depends on assessment, project and performance.',
        },
        {
          q: 'How and when do you get paid?',
          a: 'By PayPal, in dollars: they say payments arrive within a few days of requesting them. Its terms require a PayPal account or another platform they specify. A cash-out minimum, fees and a fixed schedule are not stated.',
        },
        {
          q: 'What requirements does it ask for?',
          a: 'A bachelor\'s degree or equivalent experience for general work; programming experience for coding; a master\'s, PhD or bachelor\'s with 10 years of experience for STEM; and licensed credentials in law, finance or medicine for the professional level. For multilingual, native fluency in another language. Everyone must be fluent in English.',
        },
        {
          q: 'What account rules are there?',
          a: 'You may not let others use your credentials, and the work is confidential: it covers delivered work and the nature of the tasks, and must be destroyed at the end. They may reject work for fraud, false information or not following instructions. Rules on VPNs and a single account during work are not detailed: they ask you to turn off VPNs during verification.',
        },
        {
          q: 'Who owns what I produce?',
          a: 'According to its terms, you assign the company all rights in the work product, with no further consideration, and if assignment is not possible you grant an exclusive, perpetual, irrevocable license with the right to sublicense. Its privacy notice adds that work and AI tool outputs are used to train models.',
        },
        {
          q: 'What about taxes?',
          a: 'You work as an independent contractor, without employee benefits, and are responsible for your taxes and expenses. If asked, you must provide a W-9 or W-8 tax form.',
        },
        {
          q: 'How do I delete my account and data?',
          a: 'It is requested by email according to its privacy notice, which recognises rights of access, correction, deletion and portability, with a reply within 45 days at most. They may keep data for legal or contractual reasons, and what has already been given to third parties cannot be retrieved or deleted.',
        },
      ],
      security: {
        says: [
          'Its notice recognises rights to know, access, correct, delete, port and limit the use of sensitive data, and to withdraw consent, with a reply within 45 days at most.',
          'It says ID document data is stored to verify identity with a third-party provider.',
          'It says it will never ask you for money or any form of payment, and its trust page warns of impersonation of its brand.',
          'It states website data is not sold or shared.',
        ],
        know: [
          'For contractors it collects social security number, driver\'s license, passport, tax ID, date of birth, demographics, audio and video, and biometric data such as facial recognition, plus voice and face models.',
          'Its notice says that, while it does not sell website data, if you take part in a specific task your data may be sold under the agreement you sign for that task.',
          'Data may be used to train AI models and to give insights to AI labs, and is processed outside your region.',
          'Its FAQ says biometric data from the ID is stored for identity verification only, while its notice also lists it for performing tasks and AI training under each project\'s conditions.',
          'Payment details and financial data are held by the payment provider, not the company.',
          'Its terms include individual arbitration with a class action waiver, a one-year deadline to make claims and liability limited to what is owed to you for tasks. They also warn you may see explicit or violent content.',
        ],
      },
    },
  },
  meridial: {
    checkedAt: '2026-11-22',
    sources: [
      { label: 'Web oficial (Meridial)', url: 'https://meridial.ai/' },
      { label: 'Preguntas frecuentes (Meridial)', url: 'https://meridial.ai/faq' },
      { label: 'Conviértete en experto (Meridial)', url: 'https://meridial.ai/become-an-expert' },
      { label: 'Política de privacidad (Meridial)', url: 'https://meridial.ai/meridial-privacy-policy' },
      { label: 'Centro de privacidad (Meridial)', url: 'https://meridial.ai/privacy-center' },
    ],
    es: {
      description:
        'Meridial es un marketplace de contratistas expertos impulsado por Invisible Technologies: conecta a profesionales de áreas como derecho, ciencias, finanzas, programación o lingüística con proyectos de entrenamiento y evaluación de IA.',
      needs: [
        'Experiencia profesional, práctica activa o credenciales formales en tu área, y nivel de inglés suficiente.',
        'Crear un perfil, completar un breve paso de confirmación y aplicar a proyectos: si te seleccionan, firmas una declaración de trabajo (SOW).',
        'Un navegador moderno, 8 GB de RAM y una conexión estable de al menos 10 Mbps.',
        'Ser mayor de 18 años: su política dice que el servicio no está dirigido a menores de esa edad.',
      ],
      consider: [
        'No se garantiza trabajo inmediato, y en el momento de consulta su página de proyectos mostraba pocos proyectos abiertos.',
        'No publican tarifas en cifras: indican un rango por proyecto y lo confirman antes de empezar.',
        'Dicen que no hay comisión de plataforma y que cada minuto de proyecto se paga, con pagos cada dos semanas. El método y el mínimo de cobro no se indican.',
        'Su política describe que el trabajo puede incluir grabación de pantalla, comprobaciones de presencia por webcam, seguimiento ocular y métricas de teclado y ratón, algo que no aparece en las páginas de captación.',
        'Trabajas como contratista independiente y gestionas tus propios impuestos.',
      ],
      faq: [
        {
          q: '¿Qué es Meridial y cómo funciona?',
          a: 'Un marketplace de contratistas expertos que conecta con proyectos de IA como feedback tipo RLHF, evaluaciones, clasificación, pruebas adversarias y tareas de entornos de aprendizaje por refuerzo. Creas un perfil, aplicas y, si encajas, firmas una declaración de trabajo y contribuyes a tu ritmo.',
        },
        {
          q: '¿Cuánto se paga?',
          a: 'No publican cifras: dicen que cada proyecto publica un rango de tarifa que se confirma antes de empezar, y que se paga todo el tiempo dedicado. No hay comisión de plataforma según su web, pero las comisiones del proveedor de pagos no se indican.',
        },
        {
          q: '¿Cómo y cuándo se cobra?',
          a: 'Dicen que los pagos se procesan cada dos semanas a los datos de cuenta de tu perfil, mediante proveedores de pago externos. El método concreto y el mínimo no se indican.',
        },
        {
          q: '¿Hay garantía de trabajo?',
          a: 'No: su FAQ dice que no hay garantía de trabajo inmediato. Hay proyectos y expertos de muchos dominios, pero los proyectos disponibles varían.',
        },
        {
          q: '¿Qué equipo y verificaciones piden?',
          a: 'Un navegador moderno, 8 GB de RAM y al menos 10 Mbps. Según su política, pueden pedirte un selfie y una imagen de documento de identidad. Sus páginas de captación dicen que la cámara es solo para confirmar la identidad, no durante los proyectos, pero su política indica que puede usarse durante las tareas.',
        },
        {
          q: '¿Qué monitorización hay durante el trabajo?',
          a: 'Su política describe grabación de pantalla durante las tareas, comprobaciones de presencia o identidad por webcam (obligatoria cuando se indique), seguimiento ocular y métricas de actividad de teclado y ratón. Los clientes pueden recibir esos datos cuando lo exijan. Dicen que las grabaciones de pantalla y los datos biométricos de monitorización se conservan 14 días tras completar la tarea.',
        },
        {
          q: '¿Qué pasa con los impuestos?',
          a: 'Eres contratista independiente, no empleado, y gestionas tus propias obligaciones fiscales. Su política dice que los proveedores de pago facilitan los documentos fiscales y que puede recogerse un número fiscal.',
        },
        {
          q: '¿Cómo borro mi cuenta y mis datos?',
          a: 'Mediante su centro de privacidad, indicando tu nombre completo y el correo de la cuenta de contratista. Su política reconoce derechos de acceso, corrección, supresión, oposición, limitación, portabilidad y retirada del consentimiento, con respuesta en 30 o 45 días según la normativa aplicable.',
        },
      ],
      security: {
        says: [
          'Invisible Technologies Inc. figura como responsable del tratamiento de los datos de cuenta, pago, plataforma y monitorización.',
          'Su política afirma que no "vende" ni "comparte" tu información personal, y que los datos biométricos y de verificación no se venden.',
          'Dice conservar los datos de integridad y verificación hasta tres años tras tu última interacción, y las grabaciones de pantalla y los datos biométricos de monitorización 14 días tras la tarea.',
          'Reconoce derechos de acceso, corrección, supresión, oposición, limitación y portabilidad, y que las decisiones de baja o de fraude están sujetas a revisión humana.',
        ],
        know: [
          'Recoge nombre, contacto, fecha de nacimiento, país, educación y empleo, CV, referencias, documento o número fiscal, selfies, audio y vídeo, datos de pago, IP, dispositivo y datos de monitorización.',
          'Puede compartir datos con clientes (incluidos los de monitorización cuando lo exijan), proveedores, afiliadas, otros contratistas y autoridades. Los clientes pueden ser responsables independientes del trabajo que generes.',
          'Con tu consentimiento puede usar tu información biográfica para ayudar a los clientes a encontrar contratistas.',
          'Sus páginas de captación no mencionan la monitorización que describe su política, y la política dice que algunos clientes pueden exigir su propia VPN o un registro de tiempo.',
          'No consta en sus páginas quién es el dueño del trabajo que entregas, ni las reglas sobre cuenta única, uso de IA, confidencialidad o motivos de baja: consulta tu contrato de proyecto.',
          'Sus páginas también difieren en el tamaño de la comunidad (millones o miles de expertos).',
        ],
      },
    },
    en: {
      description:
        'Meridial is an expert contractor marketplace powered by Invisible Technologies: it connects professionals in areas such as law, science, finance, coding or linguistics with AI training and evaluation projects.',
      needs: [
        'Professional experience, active practice or formal credentials in your field, and a sufficient level of English.',
        'Creating a profile, completing a brief confirmation step and applying to projects: if selected, you sign a statement of work (SOW).',
        'A modern browser, 8 GB of RAM and a stable connection of at least 10 Mbps.',
        'Being over 18: its policy says the service is not directed to those under that age.',
      ],
      consider: [
        'Immediate work is not guaranteed, and at the time of checking its projects page showed few open projects.',
        'They do not publish rates as figures: they indicate a range per project and confirm it before starting.',
        'They say there is no platform cut and that every minute on a project is paid, with payments every two weeks. The payment method and cash-out minimum are not stated.',
        'Its policy describes that work may include screen recording, webcam presence checks, eye tracking and keyboard and mouse metrics, which does not appear on its recruiting pages.',
        'You work as an independent contractor and manage your own taxes.',
      ],
      faq: [
        {
          q: 'What is Meridial and how does it work?',
          a: 'An expert contractor marketplace that connects to AI projects such as RLHF-style feedback, evaluations, ranking, red-teaming and reinforcement learning environment tasks. You create a profile, apply and, if you fit, sign a statement of work and contribute on your own schedule.',
        },
        {
          q: 'How much does it pay?',
          a: 'They do not publish figures: they say each project publishes a rate range that is confirmed before starting, and that all time spent is paid. There is no platform cut according to its site, but payment provider fees are not stated.',
        },
        {
          q: 'How and when do you get paid?',
          a: 'They say payments are processed every two weeks to the account details in your profile, through third-party payment providers. The specific method and minimum are not stated.',
        },
        {
          q: 'Is work guaranteed?',
          a: 'No: its FAQ says there is no guarantee of immediate work. There are projects and experts in many domains, but available projects vary.',
        },
        {
          q: 'What equipment and verifications do they ask for?',
          a: 'A modern browser, 8 GB of RAM and at least 10 Mbps. According to its policy, you may be asked for a selfie and an image of a government ID. Its recruiting pages say the camera is only for identity confirmation, not during projects, but its policy indicates it may be used during tasks.',
        },
        {
          q: 'What monitoring is there during work?',
          a: 'Its policy describes screen recording during tasks, webcam presence or identity checks (mandatory where indicated), eye tracking and keyboard and mouse activity metrics. Customers may receive that data where they require it. They say screen recordings and biometric monitoring data are kept for 14 days after the task is completed.',
        },
        {
          q: 'What about taxes?',
          a: 'You are an independent contractor, not an employee, and manage your own tax obligations. Its policy says payment vendors provide tax documents and that a taxpayer ID may be collected.',
        },
        {
          q: 'How do I delete my account and data?',
          a: 'Through its privacy center, stating your full name and the contractor account email. Its policy recognises rights of access, correction, deletion, objection, restriction, portability and withdrawal of consent, with a reply in 30 or 45 days depending on the applicable regulation.',
        },
      ],
      security: {
        says: [
          'Invisible Technologies Inc. is named as the data controller for account, payment, platform and monitoring data.',
          'Its policy states it does not "sell" or "share" your personal information, and that biometric and verification data is not sold.',
          'It says it keeps integrity and verification data for up to three years after your last interaction, and screen recordings and biometric monitoring data for 14 days after the task.',
          'It recognises rights of access, correction, deletion, objection, restriction and portability, and that termination or fraud decisions are subject to human review.',
        ],
        know: [
          'It collects name, contact, date of birth, country, education and employment, CV, references, government or tax ID, selfies, audio and video, payment data, IP, device and monitoring data.',
          'It may share data with customers (including monitoring data where they require it), providers, affiliates, other contractors and authorities. Customers may be separate controllers of the work you generate.',
          'With your consent it may use your biographical information to help customers find contractors.',
          'Its recruiting pages do not mention the monitoring its policy describes, and the policy says some customers may require their own VPN or time tracker.',
          'Its pages do not state who owns the work you deliver, or the rules on a single account, AI use, confidentiality or removal reasons: check your project contract.',
          'Its pages also differ on the size of the community (millions or thousands of experts).',
        ],
      },
    },
  },
  appen: {
    checkedAt: '2026-11-23',
    sources: [
      { label: 'Pagos: preguntas frecuentes (Appen Experts)', url: 'https://appenexperts.com/faq/payments/general-payments-faq/' },
      { label: 'Opciones de cobro y comisiones (Appen Experts)', url: 'https://appenexperts.com/faq/payments/flexible-payout-options-with-dots/' },
      { label: 'Normas para colaboradores (Appen Experts)', url: 'https://appenexperts.com/faq/general-onboarding/getting-started/appen-experts-contributor-standards-what-appen-experts-expects-from/' },
      { label: 'Qué esperar de la plataforma (Appen Experts)', url: 'https://appenexperts.com/faq/general-onboarding/getting-started/what-you-can-expect-from-appen-experts/' },
      { label: 'Desde dónde puedes trabajar (Appen Experts)', url: 'https://appenexperts.com/faq/general-onboarding/getting-started/where-am-i-allowed-to-work-from/' },
      { label: 'Términos de servicio (Appen Experts)', url: 'https://appenexperts.com/terms-of-service/' },
      { label: 'Declaración de privacidad (Appen)', url: 'https://www.appen.com/legal-policies/privacy-statement' },
    ],
    es: {
      description:
        'Appen es una empresa de datos para inteligencia artificial con más de 20 años de trayectoria. Su portal de colaboradores, que antes se llamaba Appen Connect y CrowdGen y hoy figura como Appen Experts, publica proyectos de anotación, evaluación y recogida de datos en los que trabajas como contratista independiente.',
      needs: [
        'Ser mayor de 18 años: sus términos de uso indican que el sitio solo puede usarse a partir de esa edad.',
        'Crear una cuenta de colaborador (solo se permite una cuenta activa) y completar las cualificaciones que pida cada proyecto, que debes hacer tú mismo y sin ayuda.',
        'Trabajar siempre desde el país (y el estado, en EE. UU.) de residencia que figura en tu perfil, salvo que el proyecto permita otra cosa.',
        'Un método de cobro disponible en tu país: PayPal, transferencia bancaria local, Payoneer, Airtm, SWIFT o tarjeta regalo, según el caso.',
      ],
      consider: [
        'El trabajo no está garantizado: no imponen horarios ni cantidad de tareas, y los proyectos abren y cierran según la demanda de sus clientes.',
        'Algunos proyectos tienen requisitos de perfil, de idioma o de ubicación, que se indican en la descripción de cada uno.',
        'Las horas se declaran tú mismo: hay que enviarlas antes del día 2 de cada mes (18:00, hora del Pacífico) y el pago se procesa a partir del día 14.',
        'La empresa dice que no cobra comisiones, pero los proveedores de pago sí pueden cobrarlas, y retienen el pago cuando es inferior a esas comisiones. El mínimo de cobro no figura en las páginas consultadas.',
        'Falsear la ubicación, usar bots o colaborar con otros colaboradores en las cualificaciones son motivos de sanción, y pueden limitar o cerrar tu cuenta a su criterio.',
        'Sus términos limitan su responsabilidad a 10 $ y fijan arbitraje vinculante en Washington, con renuncia a demandas colectivas.',
      ],
      faq: [
        {
          q: '¿Qué es Appen y cómo funciona?',
          a: 'Una empresa que prepara datos para entrenar inteligencia artificial. Te registras en su portal de colaboradores, completas las cualificaciones de los proyectos que te interesan y, si te aceptan, trabajas en ellos y declaras tus horas. Eres contratista independiente, no empleado.',
        },
        {
          q: '¿Cuánto se paga?',
          a: 'Las tarifas dependen de cada proyecto y no figuran en las páginas generales. Dicen que su objetivo es pagar por encima del salario mínimo en cada mercado donde operan, pero lo presentan como un objetivo, no como una garantía.',
        },
        {
          q: '¿Cómo y cuándo se cobra?',
          a: 'Según su calendario habitual, el procesamiento empieza el día 14 de cada mes y los fondos suelen llegar entre el 14 y el 20. Los métodos (PayPal, transferencia local, Payoneer, Airtm, SWIFT, tarjeta regalo) dependen del país. En EE. UU., PayPal es gratis un pago al mes y después cuesta 0,25 $; Payoneer cobra 0,75 $ más sus propias comisiones.',
        },
        {
          q: '¿Hay garantía de trabajo?',
          a: 'No. Dicen que no imponen horarios de trabajo, y sus términos rechazan garantías. La cantidad de tareas depende de los proyectos abiertos en cada momento.',
        },
        {
          q: '¿Puedo trabajar desde otro país o con VPN?',
          a: 'Debes trabajar desde el país de residencia que figura en tu perfil, salvo que el proyecto permita otro. Falsear la ubicación está prohibido y se piden verificaciones de ubicación. Sobre el uso de VPN no encontré una regla concreta en las páginas consultadas, así que consúltala en tu proyecto.',
        },
        {
          q: '¿Puedo tener más de una cuenta?',
          a: 'No: solo se permite una cuenta activa. Las cualificaciones deben completarse de forma independiente, y usar bots o colaborar con otros está prohibido.',
        },
        {
          q: '¿Qué pasa con los impuestos?',
          a: 'Sus términos indican que las partes son independientes y no hay relación de empleo, así que gestionas tus propias obligaciones fiscales. Para colaboradores de EE. UU. con más de 600 $ en 2026 mencionan un formulario 1099.',
        },
        {
          q: '¿Cómo borro mi cuenta y mis datos?',
          a: 'Su declaración de privacidad reconoce derechos de acceso, corrección, supresión, portabilidad, oposición y limitación. Se ejercen desde la opción de gestionar mis datos de su web o escribiendo a dpo@appen.com, y piden verificar tu identidad.',
        },
      ],
      security: {
        says: [
          'Su declaración de privacidad dice que Appen Limited y sus filiales actúan como responsables del tratamiento y que no venden, alquilan ni comparten información que te identifique con terceros ajenos para su uso independiente.',
          'Indica que conserva los datos solo el tiempo razonablemente necesario, sin fijar plazos concretos.',
          'Reconoce derechos de acceso, corrección, supresión, portabilidad, oposición y limitación, y que puedes reclamar ante la autoridad de control local.',
        ],
        know: [
          'Recoge datos de contacto, identificación, información laboral, IP, ubicación del dispositivo y cookies, y más datos de selección si te presentas a un puesto.',
          'Puede compartir datos con empresas del grupo, proveedores de servicios y autoridades cuando la ley lo exija, y transferirlos fuera de tu país.',
          'Los términos del portal los fija Appen AI Inc., mientras que la declaración de privacidad nombra a Appen Limited: son entidades distintas.',
          'Sus términos le dan la propiedad de los datos de uso no identificables, permiten terminar la relación en cualquier momento y suspender la cuenta con o sin aviso si sospechan un incumplimiento.',
          'Exigen mantener confidencial la información de los proyectos según tu contrato de colaborador independiente, que no figura en las páginas consultadas: léelo antes de aceptarlo.',
        ],
      },
    },
    en: {
      description:
        'Appen is an AI data company with over 20 years in the field. Its contributor portal, formerly Appen Connect and CrowdGen and now listed as Appen Experts, publishes annotation, evaluation and data-collection projects that you work on as an independent contractor.',
      needs: [
        'Being over 18: its website terms say the site may only be used from that age.',
        'Creating a contributor account (only one active account is allowed) and completing the qualifications each project asks for, which you must do independently and without help.',
        'Always working from the country (and state, in the US) of residence on your profile, unless the project allows otherwise.',
        'A payout method available in your country: PayPal, local bank transfer, Payoneer, Airtm, SWIFT or gift card, depending on the case.',
      ],
      consider: [
        'Work is not guaranteed: they do not set schedules or task volumes, and projects open and close with their customers\' demand.',
        'Some projects have profile, language or location requirements, stated in each project description.',
        'You report your own hours: they must be submitted by the 2nd of each month (6:00 PM Pacific) and payment processing starts on the 14th.',
        'The company says it does not charge fees, but payment providers may, and payment is held when it is lower than those fees. The cash-out minimum is not stated in the pages checked.',
        'Falsifying your location, using bots or colluding with other contributors on qualifications are grounds for sanctions, and they may limit or close your account at their discretion.',
        'Its terms cap its liability at $10 and set binding arbitration in Washington with a class action waiver.',
      ],
      faq: [
        {
          q: 'What is Appen and how does it work?',
          a: 'A company that prepares data to train artificial intelligence. You sign up on its contributor portal, complete the qualifications for the projects you are interested in and, if accepted, work on them and report your hours. You are an independent contractor, not an employee.',
        },
        {
          q: 'How much does it pay?',
          a: 'Rates depend on each project and are not on its general pages. They say their goal is to pay above minimum wage in every market where they operate, but present it as a goal, not a guarantee.',
        },
        {
          q: 'How and when do you get paid?',
          a: 'On their standard schedule, processing starts on the 14th of each month and funds usually arrive between the 14th and the 20th. Methods (PayPal, local transfer, Payoneer, Airtm, SWIFT, gift card) depend on the country. In the US, PayPal is free for one payment a month and then costs $0.25; Payoneer charges $0.75 plus its own fees.',
        },
        {
          q: 'Is work guaranteed?',
          a: 'No. They say they do not impose work schedules, and their terms disclaim warranties. The amount of tasks depends on the projects open at any time.',
        },
        {
          q: 'Can I work from another country or with a VPN?',
          a: 'You must work from the country of residence on your profile unless the project allows another. Falsifying location is prohibited and location checks are required. I did not find a specific VPN rule in the pages checked, so confirm it on your project.',
        },
        {
          q: 'Can I have more than one account?',
          a: 'No: only one active account is allowed. Qualifications must be completed independently, and using bots or colluding with others is prohibited.',
        },
        {
          q: 'What about taxes?',
          a: 'Its terms say the parties are independent and there is no employment relationship, so you manage your own tax obligations. For US contributors earning over $600 in 2026 they mention a 1099 form.',
        },
        {
          q: 'How do I delete my account and data?',
          a: 'Its privacy statement recognises rights of access, correction, erasure, portability, objection and restriction. You exercise them through the manage my data option on its website or by writing to dpo@appen.com, and they ask you to verify your identity.',
        },
      ],
      security: {
        says: [
          'Its privacy statement says Appen Limited and its affiliates act as data controllers and that they do not sell, rent or otherwise share information that identifies you with unaffiliated third parties for their independent use.',
          'It says it keeps data only as long as reasonably necessary, without setting specific periods.',
          'It recognises rights of access, correction, erasure, portability, objection and restriction, and that you can complain to your local supervisory authority.',
        ],
        know: [
          'It collects contact details, identification, employment information, IP, device location and cookies, plus extra screening data if you apply for a role.',
          'It may share data with group companies, service providers and authorities where the law requires, and transfer it outside your country.',
          'The portal terms are set by Appen AI Inc., while the privacy statement names Appen Limited: these are different entities.',
          'Its terms give it ownership of non-identifiable usage data, allow ending the relationship at any time and suspending the account with or without notice if a breach is suspected.',
          'They require keeping project information confidential under your independent contributor agreement, which is not in the pages checked: read it before accepting.',
        ],
      },
    },
  },
  'sms-profit': {
    checkedAt: '2026-11-23',
    operatingSystem: 'Android',
    sources: [
      { label: 'Web oficial, FAQ y descarga (SMS Profit)', url: 'https://smsprofit.net/' },
      { label: 'Política de privacidad (SMS Profit)', url: 'https://www.iubenda.com/privacy-policy/59821103' },
      { label: 'Valoraciones públicas (Trustpilot)', url: 'https://www.trustpilot.com/review/smsprofit.net' },
    ],
    es: {
      description:
        'SMS Profit es una aplicación para Android que paga por recibir mensajes SMS de prueba. Según su web, operadores y proveedores de SMS necesitan enviar mensajes de prueba a otros países para comprobar que sus rutas funcionan, y la app los recibe en segundo plano.',
      needs: [
        'Un móvil Android 5.1 o superior: no hay versión para iPhone.',
        'Instalar el APK desde su web y permitir la instalación de apps de origen desconocido: no está en Google Play.',
        'Registrarte con un correo, introducir y verificar un número de teléfono y dejar la app funcionando.',
        'Una cuenta de PayPal o una cartera USDT para cobrar: no pagan a tarjeta, banco ni saldo móvil.',
      ],
      consider: [
        'Su web no publica la tarifa por SMS ni el mínimo de retiro: solo dice que puedes pedir el pago al alcanzar el saldo mínimo. Consúltalo dentro de la app antes de contar con ello.',
        'Ofrecen 0,5 $ por registrarte y dicen que, si estás conectado, recibirás normalmente al menos un SMS cada 24 horas.',
        'Dicen que el pago llega "en unos días" y que en PayPal tienes que aceptarlo. Algunas reseñas en Trustpilot mencionan retrasos y un mínimo de retiro que cambia tras el primer cobro, algo que su web no recoge.',
        'Las pruebas pueden contener enlaces: su propia FAQ pide ignorar todos los SMS de prueba y no responder a ninguno.',
        'El sistema puede bloquear tu cuenta si usas el mismo correo de pago o número de teléfono en varias cuentas, o si cambias de correo a menudo con los mismos números.',
        'Recibir SMS internacionales puede tener coste según tu operador y tu plan: compruébalo antes.',
      ],
      faq: [
        {
          q: '¿Qué es SMS Profit y cómo funciona?',
          a: 'Una app de Android que recibe mensajes SMS de prueba enviados desde otros países. Los mensajes llevan un identificador con letras y números, se procesan y se devuelven a su sistema, y cobras por cada SMS recibido. Instalas la app, verificas tu número y la dejas funcionando en segundo plano.',
        },
        {
          q: '¿Cuánto se paga?',
          a: 'Su web no indica la tarifa por SMS. Dicen que, si estás conectado, recibirás normalmente al menos un SMS cada 24 horas, y ofrecen 0,5 $ por el registro. Para mejores condiciones invitan a contactar con ellos.',
        },
        {
          q: '¿Cómo y cuándo se cobra?',
          a: 'Por PayPal o USDT; no hacen transferencias a móvil, tarjeta ni banco por las altas comisiones. Pides el retiro al alcanzar el saldo mínimo, que su web no especifica, y dicen que el dinero llega en unos días.',
        },
        {
          q: '¿Está en Google Play y es seguro instalarla?',
          a: 'No está en Google Play: dicen que necesita funciones de SMS que la tienda ya no permite, y que el sistema puede mostrar un aviso de seguridad al instalarla, lo que consideran normal. Su web no lista los permisos concretos que pide. Dicen que el contenido de tus mensajes privados no se envía a sus servidores, solo los mensajes de prueba con su identificador.',
        },
        {
          q: '¿Puedo usar varios dispositivos o varios números?',
          a: 'Dicen que con una cuenta puedes usar todos los dispositivos que quieras, incluido doble SIM, y verificar varios números. Lo que puede bloquear la cuenta es repetir el mismo correo de pago o número en cuentas distintas.',
        },
        {
          q: '¿Cómo borro mi cuenta?',
          a: 'En la sección Cuenta de la app, con la opción Eliminar cuenta. Dicen que después no podrás volver a iniciar sesión ni registrarte con ese correo. Su política de privacidad reconoce además derechos de acceso, rectificación, supresión, portabilidad y oposición, con respuesta en un mes.',
        },
        {
          q: '¿Qué valoración tiene?',
          a: 'En Trustpilot tiene 4,2 sobre 5 con 71 reseñas, con un 47 % de cinco estrellas y un 28 % de una estrella. La propia plataforma avisa de que la empresa no ha invitado a sus clientes a valorar últimamente, así que las reseñas pueden no ser representativas.',
        },
      ],
      security: {
        says: [
          'Dicen que no reenvían información de tus mensajes privados a sus servidores: la app solo envía los mensajes de prueba que contienen su identificador único.',
          'Indican que las pruebas son un servicio real para operadores y proveedores de SMS que verifican rutas de entrega.',
          'Su política de privacidad reconoce derechos de acceso, rectificación, supresión, portabilidad y oposición, y dice responder en un mes.',
        ],
        know: [
          'La app no está en Google Play y requiere instalar un APK, con el aviso de seguridad que muestra Android.',
          'Su web habla de acceso a "ciertas funciones de SMS", pero no detalla los permisos exactos ni se ha publicado una auditoría independiente.',
          'Los mensajes de prueba pueden contener enlaces: no hay que abrirlos ni responder.',
          'Quien trata los datos es SMS Profit, con sede en Ras Al Khaimah (Emiratos Árabes Unidos). Su política no fija plazos de conservación ni lista con quién comparte los datos.',
          'No se encontraron términos de uso, reglas sobre VPN, edad mínima, países admitidos, ni qué pasa con el saldo si cierran tu cuenta: pregúntalo por correo a support@smsprofit.net antes de depender de ello.',
        ],
      },
    },
    en: {
      description:
        'SMS Profit is an Android app that pays for receiving test SMS messages. According to its website, SMS providers and mobile operators need to send test messages to other countries to check that their routes work, and the app receives them in the background.',
      needs: [
        'An Android 5.1 or later phone: there is no iPhone version.',
        'Installing the APK from its website and allowing installation of apps from unknown sources: it is not on Google Play.',
        'Registering with an email, entering and verifying a phone number and leaving the app running.',
        'A PayPal account or a USDT wallet to get paid: they do not pay to a card, bank or mobile balance.',
      ],
      consider: [
        'Its website does not publish the rate per SMS or the withdrawal minimum: it only says you can request payment once you reach the minimum balance. Check it inside the app before counting on it.',
        'They offer $0.5 for registering and say that, if you are online, you will normally get at least one SMS every 24 hours.',
        'They say payment arrives "in a few days" and that on PayPal you have to accept it. Some Trustpilot reviews mention delays and a withdrawal minimum that changes after the first payout, which its website does not mention.',
        'The tests may contain links: its own FAQ asks you to ignore all test SMS and not reply to any of them.',
        'The system may block your account if you use the same payment email or phone number on several accounts, or if you often change emails with the same numbers.',
        'Receiving international SMS may carry a cost depending on your carrier and plan: check before using it.',
      ],
      faq: [
        {
          q: 'What is SMS Profit and how does it work?',
          a: 'An Android app that receives test SMS messages sent from other countries. The messages carry an ID of letters and numbers, are processed and sent back to its system, and you get paid for each SMS received. You install the app, verify your number and leave it running in the background.',
        },
        {
          q: 'How much does it pay?',
          a: 'Its website does not state the rate per SMS. They say that, if you are online, you will normally receive at least one SMS every 24 hours, and they offer $0.5 for registering. For better terms they invite you to contact them.',
        },
        {
          q: 'How and when do you get paid?',
          a: 'By PayPal or USDT; they do not transfer to a phone, card or bank because of high fees. You request the withdrawal once you reach the minimum balance, which its website does not specify, and they say the money arrives in a few days.',
        },
        {
          q: 'Is it on Google Play and is it safe to install?',
          a: 'It is not on Google Play: they say it needs SMS functions the store no longer allows, and that the system may show a security warning when installing it, which they call normal. Its website does not list the specific permissions it asks for. They say the content of your private messages is not sent to their servers, only the test messages with their ID.',
        },
        {
          q: 'Can I use several devices or several numbers?',
          a: 'They say one account can use as many devices as you want, including dual SIM, and verify several numbers. What can get the account blocked is repeating the same payment email or number across different accounts.',
        },
        {
          q: 'How do I delete my account?',
          a: 'In the Account section of the app, with the Delete Account option. They say you will not be able to log in or register again with that email afterwards. Its privacy policy also recognises rights of access, rectification, erasure, portability and objection, with a reply within one month.',
        },
        {
          q: 'What rating does it have?',
          a: 'On Trustpilot it has 4.2 out of 5 from 71 reviews, with 47% five-star and 28% one-star. The platform itself warns that the company has not invited customers to review recently, so the reviews may not be representative.',
        },
      ],
      security: {
        says: [
          'They say they do not forward information about your private messages to their servers: the app only sends the test messages that contain their unique ID.',
          'They state the tests are a real service for operators and SMS providers that verify delivery routes.',
          'Its privacy policy recognises rights of access, rectification, erasure, portability and objection, and says it replies within one month.',
        ],
        know: [
          'The app is not on Google Play and requires installing an APK, with the security warning Android shows.',
          'Its website talks about access to "certain SMS functions" but does not detail the exact permissions, and no independent audit has been published.',
          'Test messages may contain links: do not open them or reply.',
          'The data is handled by SMS Profit, based in Ras Al Khaimah (United Arab Emirates). Its policy sets no retention periods and does not list who it shares data with.',
          'No terms of use, VPN rules, minimum age, supported countries or what happens to your balance if your account is closed were found: ask by email at support@smsprofit.net before relying on it.',
        ],
      },
    },
  },
  premise: {
    checkedAt: '2026-11-22',
    operatingSystem: 'iOS, Android',
    sources: [
      { label: 'Página para colaboradores (Premise)', url: 'https://contributors.premise.com/' },
      { label: 'Términos de uso (Premise)', url: 'https://tos.premise.com/terms-of-use/en/' },
      { label: 'Política de privacidad (Premise)', url: 'https://tos.premise.com/privacy-policy/en/' },
      { label: 'Normas de la comunidad (Premise)', url: 'https://tos.premise.com/community-guidelines/en/' },
      { label: 'Privacidad y seguridad (Premise)', url: 'https://premise.com/privacy-and-security/' },
    ],
    es: {
      description:
        'Premise es una app móvil en la que completas tareas pagadas, como encuestas, fotos, capturas de pantalla o vídeos de lo que observas, que la empresa recopila como datos de mercado para clientes del sector privado y público.',
      needs: [
        'Ser mayor de 18 años o de la mayoría de edad de tu lugar de residencia.',
        'Un móvil con la app de Premise y servicios de ubicación activados: cada tarea indica el lugar, el plazo y lo que hay que entregar.',
        'Una sola cuenta y un solo dispositivo por persona: no se permiten cuentas ni dispositivos múltiples.',
        'Un método de cobro disponible en tu país (PayPal, Payoneer, recarga móvil u otros que indique la app).',
      ],
      consider: [
        'El importe de cada tarea se muestra en la app, no en sus páginas, y el mínimo de retirada varía según el país y puede cambiar.',
        'Hay un plazo de seis meses para cobrar tras la notificación de tarea completada, y a los fondos no retirados se les puede aplicar una tarifa de 1 $ por año.',
        'Las tareas se revisan en 3 a 5 días, y la decisión del equipo de calidad es definitiva: un trabajo rechazado solo puede revisarse una vez.',
        'Concedes a la empresa una licencia perpetua, irrevocable y transferible sobre lo que subes, que puede entregar a clientes y a los clientes de estos, y que puede publicarse en redes sociales.',
        'Falsear la ubicación (GPS), usar varias cuentas o completar tareas desde otro dispositivo es motivo de suspensión.',
      ],
      faq: [
        {
          q: '¿Qué es Premise y cómo funciona?',
          a: 'Una app móvil con un marketplace de tareas: eliges las actividades que quieras (encuestas, fotos, capturas de pantalla, vídeos o grabaciones) y cada aviso de tarea indica requisitos, plazo, lugar y entrega, y si se añade dinero a tu saldo. Sus páginas dicen que no se establece una relación laboral.',
        },
        {
          q: '¿Cuánto se paga?',
          a: 'Sus páginas no publican importes: dicen que el pago de cada tarea se muestra en la app antes de aceptarla. Su página para colaboradores promete ingresos de forma general, pero lo que cobras depende de las tareas disponibles en tu zona.',
        },
        {
          q: '¿Cómo y cuándo se cobra?',
          a: 'Según su página, por PayPal, Payoneer o Bitcoin según los métodos de tu país, y dicen que es "al instante". Sus términos listan también recarga móvil y Coinbase, indican un mínimo de retirada "típico" que varía según el país, y fijan un plazo de seis meses para cobrar. Al instante no es una garantía: el pago depende de la revisión de la tarea.',
        },
        {
          q: '¿Hay comisiones?',
          a: 'La única tarifa que indican es de 1 $ por cada año que los fondos sigan sin cobrarse. Los costes de datos y de dispositivo corren por tu cuenta, y eres responsable de los impuestos, aunque pueden enviarte documentos fiscales.',
        },
        {
          q: '¿Qué reglas de cuenta hay?',
          a: 'Una cuenta y un dispositivo por persona, sin compartir cuentas, sin software automático ni macros, sin falsear la ubicación, sin información falsa y sin colaborar con otros colaboradores. Solo se puede usar la app desde un móvil. Las reglas sobre VPN no se detallan. Pueden suspender la cuenta por incumplir las normas o "con o sin motivo".',
        },
        {
          q: '¿Qué pasa si rechazan mi tarea?',
          a: 'Recibes comentarios y puedes pedir una nueva revisión una vez. Los trabajos rechazados desde hace 14 días o más no se vuelven a revisar. La decisión del equipo de calidad es definitiva, y no se detalla un proceso de apelación más allá de esa revisión.',
        },
        {
          q: '¿Quién es dueño de las fotos y datos que subo?',
          a: 'No cedes la propiedad, pero concedes a la empresa un derecho no exclusivo, mundial, perpetuo, irrevocable, sin regalías y transferible para explotar y sublicenciar tu contenido para cualquier fin, incluso a clientes y a sus clientes. Renuncias a derechos morales y de imagen, y aceptas que los datos personales que aparezcan en el contenido se compartan con clientes, incluida su publicación en redes sociales.',
        },
        {
          q: '¿Cómo borro mi cuenta y mis datos?',
          a: 'Puedes eliminar la cuenta en la app o desinstalarla, y corregir o borrar tu información desde tu cuenta. Su política reconoce derechos de acceso, corrección, supresión, oposición, limitación y portabilidad. Pueden conservar datos exigidos por ley, por intereses legítimos o sobre fraude o incumplimientos.',
        },
      ],
      security: {
        says: [
          'Premise Data Corporation figura como responsable del tratamiento.',
          'Su página de seguridad dice contar con certificación SOC 2 Tipo 2 y con el sello Cyber Essentials, y trabajar para ajustarse al RGPD y a la CCPA, con datos en servidores de un proveedor de nube pública.',
          'Dice que sus colaboradores son anónimos mediante identificadores únicos en lugar de nombres.',
          'Reconoce derechos de acceso, corrección, supresión, oposición, limitación, portabilidad y retirada del consentimiento.',
        ],
        know: [
          'Su política indica que puede compartir o vender lo que recoge de los colaboradores, incluidas imágenes, vídeos, grabaciones y capturas, con socios, clientes y los clientes de estos. Su página de seguridad dice, en cambio, que nunca comparte datos personales con clientes ni proveedores.',
          'Recoge identificadores, imágenes y vídeos, ubicación precisa (también en segundo plano si lo permites), contactos y batería si lo permites, datos del dispositivo (modelo, sistema, número de serie, identificadores publicitarios, movimiento), IP, registros, datos de red wifi y móvil, nombres de apps del dispositivo e historial de navegación.',
          'Usa proveedores de analítica y publicidad como Google, Branch, Leanplum, Amplitude y FullStory.',
          'No fija plazos de conservación, solo "el tiempo razonablemente necesario".',
          'Los datos pueden tratarse fuera de tu región, en lugares que la propia política dice que pueden tener menor protección de datos.',
          'Su página de seguridad habla de recoger solo el mínimo de datos personales y de que sus derechos están siempre bajo tu control, lo que no encaja con la licencia irrevocable ni con la posibilidad de venta que recogen sus términos y su política.',
        ],
      },
    },
    en: {
      description:
        'Premise is a mobile app where you complete paid tasks, such as surveys, photos, screenshots or videos of what you observe, which the company compiles as market data for private and public sector customers.',
      needs: [
        'Being over 18 or the age of majority where you live.',
        'A phone with the Premise app and location services on: each task states the place, deadline and what must be delivered.',
        'One account and one device per person: multiple accounts or devices are not allowed.',
        'A payout method available in your country (PayPal, Payoneer, mobile top-up or others the app indicates).',
      ],
      consider: [
        'The amount for each task is shown in the app, not on its pages, and the withdrawal minimum varies by country and may change.',
        'There is a six-month window to cash out after a task completion notice, and unclaimed funds may be charged $1 per year.',
        'Tasks are reviewed in 3 to 5 days, and the quality team\'s decision is final: a rejected task can be re-reviewed only once.',
        'You grant the company a perpetual, irrevocable, transferable license over what you upload, which it may give to customers and their customers, and which may be posted on social media.',
        'Faking your location (GPS), using several accounts or completing tasks from another device is grounds for suspension.',
      ],
      faq: [
        {
          q: 'What is Premise and how does it work?',
          a: 'A mobile app with a task marketplace: you pick the activities you want (surveys, photos, screenshots, videos or recordings) and each task notice states requirements, deadline, place and deliverable, and whether money is added to your balance. Its pages say no employment relationship is established.',
        },
        {
          q: 'How much does it pay?',
          a: 'Its pages do not publish amounts: they say the payment for each task is shown in the app before you accept it. Its contributor page promises earnings in general terms, but what you receive depends on the tasks available in your area.',
        },
        {
          q: 'How and when do you get paid?',
          a: 'According to its page, by PayPal, Payoneer or Bitcoin depending on the methods in your country, and they say it is "instant". Its terms also list mobile top-up and Coinbase, state a "typical" withdrawal minimum that varies by country, and set a six-month window to cash out. Instant is not a guarantee: payment depends on the task review.',
        },
        {
          q: 'Are there fees?',
          a: 'The only fee it states is $1 for each year the funds remain uncashed. Data and device costs are yours, and you are responsible for taxes, although they may send you tax documents.',
        },
        {
          q: 'What account rules are there?',
          a: 'One account and one device per person, no account sharing, no automatic software or macros, no faking location, no false information and no collaborating with other contributors. The app may only be used from a mobile phone. Rules on VPNs are not detailed. They may suspend the account for breaking the rules or "with or without cause".',
        },
        {
          q: 'What happens if my task is rejected?',
          a: 'You get feedback and can request a new review once. Tasks rejected for 14 days or more are not re-reviewed. The quality team\'s decision is final, and no appeal process is detailed beyond that review.',
        },
        {
          q: 'Who owns the photos and data I upload?',
          a: 'You do not assign ownership, but you grant the company a non-exclusive, worldwide, perpetual, irrevocable, royalty-free, transferable right to exploit and sublicense your content for any purpose, including to customers and their customers. You waive moral and publicity rights, and agree that personal data appearing in the content may be shared with customers, including posting it on social media.',
        },
        {
          q: 'How do I delete my account and data?',
          a: 'You can delete the account in the app or uninstall it, and correct or delete your information from your account. Its policy recognises rights of access, correction, erasure, objection, restriction and portability. They may keep data required by law, for legitimate interests or about fraud or violations.',
        },
      ],
      security: {
        says: [
          'Premise Data Corporation is named as the data controller.',
          'Its security page says it has SOC 2 Type 2 certification and the Cyber Essentials seal, and works to align with the GDPR and CCPA, with data on servers of a public cloud vendor.',
          'It says its contributors are anonymous through unique IDs instead of names.',
          'It recognises rights of access, correction, erasure, objection, restriction, portability and withdrawal of consent.',
        ],
        know: [
          'Its policy states it may share or sell what it collects from contributors, including images, videos, recordings and screen captures, with partners, customers and their customers. Its security page says instead that it never shares personal data with customers or vendors.',
          'It collects identifiers, images and videos, precise location (also in the background if you allow it), contacts and battery if you allow it, device data (model, system, serial number, advertising IDs, motion), IP, logs, wifi and cellular network data, app names on the device and browsing history.',
          'It uses analytics and advertising vendors such as Google, Branch, Leanplum, Amplitude and FullStory.',
          'It sets no retention periods, only "as long as reasonably necessary".',
          'Data may be processed outside your region, in places the policy itself says may have lower data protection.',
          'Its security page talks about collecting only the minimum personal data and about your rights always being under your control, which does not fit the irrevocable license or the possibility of sale in its terms and policy.',
        ],
      },
    },
  },
  repocket: {
    checkedAt: '2026-11-22',
    operatingSystem: 'Windows, macOS, iOS, Android',
    sources: [
      { label: 'Web oficial (Repocket)', url: 'https://repocket.com/' },
      { label: 'Términos de servicio (Repocket)', url: 'https://repocket.com/terms-and-conditions' },
      { label: 'Política de privacidad (Repocket)', url: 'https://repocket.com/privacy-policy' },
      { label: 'Política de pagos y recompensas (Repocket)', url: 'https://repocket.com/payment-and-rewards-policy' },
      { label: 'Política de uso compartido de internet (Repocket)', url: 'https://repocket.com/internet-sharing-policy' },
      { label: 'Contrato de licencia (Repocket)', url: 'https://repocket.com/eula' },
    ],
    es: {
      description:
        'Repocket es una app que comparte tu conexión a internet no usada: mientras está activa, tu IP externa puede formar parte de una red proxy gestionada, por la que pasa tráfico de terceros, y recibes una recompensa calculada principalmente por gigabyte.',
      needs: [
        'Ser mayor de 18 años según sus términos (otros documentos de la empresa indican 16).',
        'Una sola cuenta y dispositivos que sean tuyos o que tengas autorización para usar.',
        'Instalar su software en Windows, macOS, iOS o Android, o usar su extensión de navegador.',
        'Un método de cobro compatible, como monedero cripto, plataformas de intercambio o servicios bancarios o de transferencia.',
      ],
      consider: [
        'Tu IP puede aparecer como origen del tráfico de terceros, lo que puede traducirse en CAPTCHAs, límites de velocidad o restricciones de conexión, y tú eres responsable de que tu proveedor de internet, tu empleador u otros acuerdos lo permitan.',
        'No se publica la tarifa por gigabyte, el mínimo de retirada ni los plazos de pago: sus páginas dicen que se muestran en el servicio y pueden cambiar en cualquier momento.',
        'Las ganancias son "estimadas y provisionales" hasta que se confirman, y pueden retenerse, ajustarse o revertirse si un socio reclama sobre la calidad.',
        'Un saldo sin pagar puede perderse tras 12 meses seguidos de inactividad.',
        'Los costes de comisiones de red, de proveedor de pagos y de conversión se descuentan o se te repercuten.',
      ],
      faq: [
        {
          q: '¿Qué es Repocket y cómo funciona?',
          a: 'Instalas su software y, mientras el uso compartido de ancho de banda está activo, tu IP externa puede formar parte de una red proxy que gestiona la empresa. Sus páginas describen usos como recogida de datos web, verificación de anuncios, seguimiento de precios, SEO, investigación de tarifas y estudios de mercado. Los compradores se describen como "socios" y no se nombran.',
        },
        {
          q: '¿Cuánto se paga?',
          a: 'Sus páginas dicen que las ganancias se calculan principalmente por gigabyte, según la demanda, el valor comercial del tráfico, la región y la calidad de la IP, pero no publican una cifra. La tarifa puede cambiar en cualquier momento. Su portada habla de "cobrar a diario", pero no es un ingreso garantizado.',
        },
        {
          q: '¿Cómo y cuándo se cobra?',
          a: 'Los pagos se solicitan: pueden incluir transferencias a monederos cripto, plataformas de intercambio o servicios bancarios. Existe un umbral de retirada cuyo importe se muestra en el servicio, y sus políticas dicen que solicitarlo no garantiza la aprobación ni el plazo. Se exigen comprobaciones de identidad, sanciones y antiblanqueo.',
        },
        {
          q: '¿Hay comisiones?',
          a: 'Sus políticas indican que se pueden descontar o repercutir comisiones de red blockchain, del proveedor de pagos, de conversión y bancarias, sin cifras concretas. Los impuestos son responsabilidad tuya.',
        },
        {
          q: '¿Es obligatorio compartir ancho de banda?',
          a: 'Sus páginas no coinciden: la política de uso compartido dice que la participación es voluntaria y que puedes darte de baja por correo, mientras que sus términos dicen que compartir ancho de banda es una función necesaria para usar el servicio.',
        },
        {
          q: '¿Qué reglas de cuenta hay?',
          a: 'Una sola cuenta por persona, y pueden limitar el número de dispositivos, IP o conexiones. No se permite usar proxies, VPN ni herramientas de suplantación para ocultar abusos o manipular cómo se mide el servicio. Pueden suspender la cuenta y congelar pagos con o sin aviso previo, y puedes apelar por correo.',
        },
        {
          q: '¿Qué riesgos asumo?',
          a: 'Tu IP actúa como punto de salida, así que tráfico de terceros puede parecer originarse en ella. La empresa dice usar detección automática, listas de bloqueo y restricciones de destino, sin garantía, y que los terceros no acceden a tu dispositivo, archivos ni red local. Aun así, el uso es "bajo tu propia responsabilidad" y aceptas indemnizar a la empresa por la actividad de red asociada a tu cuenta.',
        },
        {
          q: '¿Cómo cierro mi cuenta y borro mis datos?',
          a: 'Sus términos dicen que puedes dejar de usar el servicio y pedir el cierre de la cuenta según los procedimientos que ofrezcan, y desinstalar el software. No describen un botón de borrado en la app. Su política reconoce derechos de acceso, rectificación, supresión, restricción, oposición y portabilidad, por correo.',
        },
      ],
      security: {
        says: [
          'Repocket Pte. Ltd. figura como responsable del tratamiento de los datos.',
          'Afirma que terceros no acceden a tu dispositivo, archivos locales, red local, navegador, cuentas ni aplicaciones, y que usa detección automática y listas de bloqueo.',
          'Dice aplicar medidas técnicas y organizativas razonables, sin garantizar una seguridad absoluta.',
          'Reconoce derechos de acceso, rectificación, supresión, restricción, oposición, portabilidad y reclamación, con respuesta en 30 días.',
        ],
        know: [
          'Recoge correo, contraseña con hash, IP, datos de consentimiento, sistema y modelo de dispositivo, identificadores de sesión, registros de inicio de sesión, país inferido por IP, estadísticas de contribución de ancho de banda y datos de pago.',
          'Dice que no vende ni comparte información personal para publicidad conductual entre contextos, aunque esa redacción es ambigua sobre otros usos.',
          'No fija plazos de conservación: dicen que varían.',
          'Sus términos limitan su responsabilidad a lo ganado en 12 meses o a una cantidad fija pequeña, y su contrato de licencia a una cifra aún menor.',
          'Sus páginas también difieren en la edad mínima (18, 16 o la mayoría de edad si es mayor), y en que la portada habla de pago diario mientras la política de pagos lo condiciona a un umbral y a comprobaciones.',
          'La política de uso compartido es de 2025 y el resto, de 2026, por lo que puede estar desactualizada.',
        ],
      },
    },
    en: {
      description:
        'Repocket is an app that shares your unused internet connection: while it is active, your external IP may form part of a managed proxy network through which third-party traffic passes, and you receive a reward calculated mainly per gigabyte.',
      needs: [
        'Being over 18 according to its terms (other company documents say 16).',
        'A single account and devices you own or are authorised to use.',
        'Installing its software on Windows, macOS, iOS or Android, or using its browser extension.',
        'A compatible payout method, such as a crypto wallet, exchange platforms or bank or transfer services.',
      ],
      consider: [
        'Your IP may appear as the origin of third-party traffic, which can lead to CAPTCHAs, throttling or connection restrictions, and you are responsible for your internet provider, employer or other agreements allowing it.',
        'The per-gigabyte rate, withdrawal minimum and payment timing are not published: its pages say they are shown in the service and may change at any time.',
        'Earnings are "estimated and provisional" until confirmed, and can be withheld, adjusted or reversed if a partner disputes quality.',
        'An unpaid balance can be forfeited after 12 consecutive months of inactivity.',
        'Network fees, payment provider fees and conversion costs are deducted or passed on to you.',
      ],
      faq: [
        {
          q: 'What is Repocket and how does it work?',
          a: 'You install its software and, while bandwidth sharing is active, your external IP may form part of a proxy network run by the company. Its pages describe uses such as web data collection, ad verification, price monitoring, SEO, fare research and market research. Buyers are described as "partners" and are not named.',
        },
        {
          q: 'How much does it pay?',
          a: 'Its pages say earnings are calculated mainly per gigabyte, based on demand, commercial value of the traffic, region and IP quality, but they do not publish a figure. The rate may change at any time. Its homepage talks about "getting paid daily", but it is not guaranteed income.',
        },
        {
          q: 'How and when do you get paid?',
          a: 'Payments are requested: they may include transfers to crypto wallets, exchange platforms or bank services. A withdrawal threshold exists whose amount is shown in the service, and its policies say requesting it does not guarantee approval or timing. Identity, sanctions and anti-money-laundering checks are required.',
        },
        {
          q: 'Are there fees?',
          a: 'Its policies indicate blockchain network fees, payment provider fees, conversion and banking fees may be deducted or passed on, with no specific figures. Taxes are your responsibility.',
        },
        {
          q: 'Is bandwidth sharing mandatory?',
          a: 'Its pages do not match: the internet sharing policy says participation is voluntary and you can opt out by email, while its terms say bandwidth sharing is a feature required to use the service.',
        },
        {
          q: 'What account rules are there?',
          a: 'One account per person, and they may limit the number of devices, IPs or connections. Using proxies, VPNs or spoofing tools to hide abuse or manipulate how the service is measured is not allowed. They may suspend the account and freeze payouts with or without prior notice, and you can appeal by email.',
        },
        {
          q: 'What risks do I take on?',
          a: 'Your IP acts as an exit point, so third-party traffic may appear to originate from it. The company says it uses automatic detection, blocklists and destination restrictions, without guarantee, and that third parties do not access your device, files or local network. Even so, use is "at your own risk" and you agree to indemnify the company for network activity associated with your account.',
        },
        {
          q: 'How do I delete my account and data?',
          a: 'Its terms say you can stop using the service and request account closure under the procedures they offer, and uninstall the software. They do not describe a delete button in the app. Its policy recognises rights of access, rectification, erasure, restriction, objection and portability, by email.',
        },
      ],
      security: {
        says: [
          'Repocket Pte. Ltd. is named as the data controller.',
          'It states third parties do not access your device, local files, local network, browser, accounts or applications, and that it uses automatic detection and blocklists.',
          'It says it applies reasonable technical and organisational measures, without guaranteeing absolute security.',
          'It recognises rights of access, rectification, erasure, restriction, objection, portability and complaint, with a reply within 30 days.',
        ],
        know: [
          'It collects email, hashed password, IP, consent data, device system and model, session identifiers, login logs, IP-inferred country, bandwidth contribution statistics and payout data.',
          'It says it does not sell or share personal information for cross-context behavioural advertising, although that wording is ambiguous about other uses.',
          'It sets no retention periods: they say they vary.',
          'Its terms limit its liability to what you earned in 12 months or a small fixed amount, and its license agreement to an even smaller figure.',
          'Its pages also differ on minimum age (18, 16 or the age of majority if higher), and on the homepage talking about daily payment while the payment policy conditions it on a threshold and checks.',
          'The sharing policy dates from 2025 and the rest from 2026, so it may be outdated.',
        ],
      },
    },
  },
  'pawns-app': {
    checkedAt: '2026-11-22',
    operatingSystem: 'iOS, Android',
    sources: [
      { label: 'Web oficial (Pawns.app)', url: 'https://pawns.app/' },
      { label: 'Centro de ayuda (Pawns.app)', url: 'https://help.pawns.app/' },
      { label: 'Cuánto pagan (ayuda de Pawns.app)', url: 'https://help.pawns.app/en/articles/8658806-how-much-do-you-pay' },
      { label: 'Comisiones de pago (ayuda de Pawns.app)', url: 'https://help.pawns.app/en/articles/8658813-what-are-the-payout-fees' },
      { label: 'Términos de uso (Pawns.app)', url: 'https://pawns.app/terms-of-use/' },
      { label: 'Política de privacidad (Pawns.app)', url: 'https://pawns.app/privacy-policy/' },
      { label: 'Política de uso aceptable (Pawns.app)', url: 'https://pawns.app/acceptable-use-policy/' },
    ],
    es: {
      description:
        'Pawns.app es una app móvil que paga por encuestas, juegos con recompensa y otras tareas. Según sus términos, en algunas versiones también ofrece "uso compartido de tráfico": permite que la empresa y sus clientes enruten tráfico de internet a través de tu dispositivo y conexión.',
      needs: [
        'Ser mayor de 18 años; donde la mayoría de edad es mayor, la de tu lugar, y los menores necesitan permiso de un progenitor o tutor.',
        'Una sola cuenta por persona.',
        'Verificar tu teléfono por SMS para pedir un pago, y quizá tu identidad.',
        'Para el uso compartido de tráfico, una IP residencial de un proveedor de consumo y un solo dispositivo por IP.',
      ],
      consider: [
        'Las cifras de su portada son máximos: "más de 1 $" por encuesta de 5 a 10 minutos y "hasta 500 $ al mes" solo para los usuarios más activos. Ellos mismos dicen que los resultados individuales varían.',
        'Su ayuda dice hasta 5 $ por encuesta y de 10 a 100 $ por jugar a juegos móviles, mientras que la portada habla de hasta 353 $ en un juego.',
        'El uso compartido de tráfico es opcional y depende de la versión: puede acarrear anuncios dirigidos, CAPTCHAs, bloqueos temporales de servicios de streaming y restricciones de tu contrato con el proveedor de internet.',
        'Los pagos tienen mínimo de 5 $ y comisiones: 4 % (mínimo 0,25 $) por PayPal, Venmo y ATH, 2 $ por bitcoin y 0 $ por tarjetas regalo virtuales.',
        'Pueden bloquear la cuenta y no pagar las ganancias acumuladas sin previo aviso.',
      ],
      faq: [
        {
          q: '¿Qué es Pawns.app y cómo funciona?',
          a: 'Una app móvil para iOS y Android donde haces encuestas, juegos con recompensa y otras actividades como misiones, ruleta o sorteos. Su portada no menciona el uso compartido de tráfico, pero sus términos lo describen como una función opcional disponible en algunas versiones, que permite a la empresa y a sus clientes enrutar tráfico por tu conexión.',
        },
        {
          q: '¿Cuánto se paga?',
          a: 'Encuestas: "más de 1 $" por las de 5 a 10 minutos, con ejemplos de 1,10 $ y 1,53 $, y hasta 5 $ según su ayuda. Juegos: su ayuda dice de 10 a 100 $, y su portada habla de ejemplos de hasta 353 $. Para el uso compartido de tráfico no se publica una tarifa por gigabyte. Dicen que solo los más activos pueden llegar a 500 $ al mes y que los resultados varían.',
        },
        {
          q: '¿Cómo y cuándo se cobra?',
          a: 'Por PayPal, Venmo, ATH, bitcoin o tarjetas regalo, y su portada habla de ACH y de la plataforma Tremendous. El mínimo es de 5 $ según su ayuda, aunque sus términos dicen que puede variar y los premios de ruleta o misiones pueden tener condiciones adicionales. No se publica un plazo oficial: los comentarios de usuarios que hablan de cobros rápidos son testimonios.',
        },
        {
          q: '¿Qué comisiones hay?',
          a: 'Según su ayuda: 4 % (mínimo de 0,25 $ por operación) para PayPal, Venmo y ATH; 2 $ para bitcoin, que se puede evitar con un monedero externo; y 0 $ para tarjetas regalo virtuales. Pueden añadir comisiones por solicitudes repetidas si no recibiste el pago sin culpa suya. Las reclamaciones deben hacerse en 60 días.',
        },
        {
          q: '¿Qué reglas de cuenta hay?',
          a: 'Una cuenta por usuario y no se pueden compartir cuentas. Para el uso compartido de tráfico solo se permite un dispositivo por IP, con una IP residencial. No se permiten VPN, proxies ni suplantación de ubicación: su ayuda dice que hacerlo supone la cancelación de la cuenta. Pueden restringir o bloquear cuentas y no pagar lo acumulado.',
        },
        {
          q: '¿Qué verificaciones piden?',
          a: 'La verificación por SMS es obligatoria para pedir un pago, y pueden pedir una verificación de identidad. Su política dice que no accede ni almacena el contenido detallado de tus respuestas a encuestas y ofertas, que recogen los socios con sus propias políticas.',
        },
        {
          q: '¿Qué pasa con mi conexión si activo el uso compartido de tráfico?',
          a: 'Según sus términos, los clientes no saben qué usuario concreto presta el tráfico y pueden pedir tráfico desde un país o región; los usos citados son investigación web y de mercado, SEO, protección de marca y distribución de contenido, y algunos clientes podrían usarlo para streaming. Puedes recibir CAPTCHAs o anuncios específicos, y la empresa no asume costes de datos ni de ancho de banda.',
        },
        {
          q: '¿Cómo borro mi cuenta y mis datos?',
          a: 'Puedes eliminar la cuenta en la app o escribir al correo de contacto. Desinstalar la app detiene el uso compartido de tráfico, pero no es lo mismo que borrar la cuenta. Su política reconoce derechos de acceso, rectificación, supresión, restricción, portabilidad y oposición, con respuesta en un mes.',
        },
      ],
      security: {
        says: [
          'Pawns.App Ltd figura como responsable del tratamiento, con un correo de contacto para privacidad.',
          'Dice que no recoge intencionadamente ubicación precisa (nivel GPS) y que el uso compartido de tráfico no está pensado para acceder al contenido de tu dispositivo.',
          'Su portada afirma que todo el tráfico va cifrado y muestra sellos de seguridad sin verificación independiente.',
          'Reconoce derechos de acceso, rectificación, supresión, restricción, portabilidad, oposición y retirada del consentimiento.',
        ],
        know: [
          'Recoge correo, identificador de cuenta, datos de inicio de sesión, método de pago, teléfono para SMS, IP y ubicación aproximada, identificadores de dispositivo, sesiones y, opcionalmente, edad, región, estudios, empleo y hogar.',
          'Con el uso compartido de tráfico se tratan la IP, la ubicación aproximada, identificadores de dispositivo y métricas de uso para calcular las ganancias.',
          'Los datos pueden compartirse con proveedores, socios de encuestas y ofertas, clientes del uso compartido de tráfico, autoridades y compradores en una transacción empresarial, y tratarse en países con una protección distinta.',
          'No fija plazos de conservación y no indica si vende datos.',
          'Su portada no menciona el uso compartido de tráfico, lo que no encaja con que sus términos y su política lo describan con detalle.',
          'Su ayuda dice que desinstalar no deja rastro y la cuenta sigue activa, mientras que sus términos hablan de terminar borrando la cuenta o la aplicación: son cosas distintas.',
        ],
      },
    },
    en: {
      description:
        'Pawns.app is a mobile app that pays for surveys, rewarded games and other tasks. According to its terms, some versions also offer "traffic sharing": it lets the company and its clients route internet traffic through your device and connection.',
      needs: [
        'Being over 18; where the age of majority is higher, that of your place, and minors need a parent or guardian\'s permission.',
        'A single account per person.',
        'Verifying your phone by SMS to request a payout, and possibly your identity.',
        'For traffic sharing, a residential IP from a consumer provider and one device per IP.',
      ],
      consider: [
        'The figures on its homepage are maximums: "$1.00+" per 5 to 10 minute survey and "up to $500 a month" only for the most active users. They say themselves individual results vary.',
        'Its help says up to $5 per survey and $10 to $100 for playing mobile games, while the homepage talks about up to $353 on one game.',
        'Traffic sharing is optional and version-dependent: it can bring targeted ads, CAPTCHAs, temporary blocks on streaming services and restrictions from your internet provider contract.',
        'Payouts have a $5 minimum and fees: 4% (minimum $0.25) on PayPal, Venmo and ATH, $2 for bitcoin and $0 for virtual gift cards.',
        'They may block the account and not pay accumulated earnings without notice.',
      ],
      faq: [
        {
          q: 'What is Pawns.app and how does it work?',
          a: 'A mobile app for iOS and Android where you do surveys, rewarded games and other activities such as quests, prize wheel or draws. Its homepage does not mention traffic sharing, but its terms describe it as an optional feature available in some versions, which lets the company and its clients route traffic through your connection.',
        },
        {
          q: 'How much does it pay?',
          a: 'Surveys: "$1.00+" for the 5 to 10 minute ones, with examples of $1.10 and $1.53, and up to $5 according to its help. Games: its help says $10 to $100, and its homepage talks about examples of up to $353. For traffic sharing no per-gigabyte rate is published. They say only the most active can reach $500 a month and that results vary.',
        },
        {
          q: 'How and when do you get paid?',
          a: 'By PayPal, Venmo, ATH, bitcoin or gift cards, and its homepage talks about ACH and the Tremendous platform. The minimum is $5 according to its help, although its terms say it may vary and prize wheel or quest winnings may have additional conditions. No official timing is published: user comments about fast payouts are testimonials.',
        },
        {
          q: 'What fees are there?',
          a: 'According to its help: 4% (minimum $0.25 per transaction) for PayPal, Venmo and ATH; $2 for bitcoin, which can be avoided with an external wallet; and $0 for virtual gift cards. They may add fees for repeated requests if you did not receive payment through no fault of theirs. Claims must be made within 60 days.',
        },
        {
          q: 'What account rules are there?',
          a: 'One account per user and accounts cannot be shared. For traffic sharing only one device per IP is allowed, with a residential IP. VPNs, proxies and location spoofing are not allowed: its help says doing so means account termination. They may restrict or block accounts and not pay what has accumulated.',
        },
        {
          q: 'What verifications do they ask for?',
          a: 'SMS verification is mandatory to request a payout, and they may ask for identity verification. Its policy says it does not access or store the detailed content of your answers in surveys and offers, which partners collect under their own policies.',
        },
        {
          q: 'What happens to my connection if I enable traffic sharing?',
          a: 'According to its terms, clients do not know which specific user provides the traffic and may request traffic from a country or region; the uses cited are web and market research, SEO, brand protection and content delivery, and some clients may use it for streaming. You may receive CAPTCHAs or specific ads, and the company does not cover data or bandwidth costs.',
        },
        {
          q: 'How do I delete my account and data?',
          a: 'You can delete the account in the app or write to the contact email. Uninstalling the app stops traffic sharing, but it is not the same as deleting the account. Its policy recognises rights of access, rectification, erasure, restriction, portability and objection, with a reply within a month.',
        },
      ],
      security: {
        says: [
          'Pawns.App Ltd is named as the data controller, with a privacy contact email.',
          'It says it does not intentionally collect precise (GPS-level) location and that traffic sharing is not intended to access the content of your device.',
          'Its homepage states all traffic is encrypted and shows security badges that cannot be independently verified.',
          'It recognises rights of access, rectification, erasure, restriction, portability, objection and withdrawal of consent.',
        ],
        know: [
          'It collects email, account ID, login data, payout method, phone for SMS, IP and approximate location, device identifiers, sessions and, optionally, age, region, education, employment and household.',
          'With traffic sharing, the IP, approximate location, device identifiers and usage metrics to calculate earnings are processed.',
          'Data may be shared with providers, survey and offer partners, traffic sharing clients, authorities and buyers in a business transaction, and processed in countries with different protection.',
          'It sets no retention periods and does not say whether it sells data.',
          'Its homepage does not mention traffic sharing, which does not fit its terms and policy describing it in detail.',
          'Its help says uninstalling leaves no trace and the account stays active, while its terms talk about terminating by deleting the account or the application: they are different things.',
        ],
      },
    },
  },
  beruby: {
    checkedAt: '2026-11-22',
    operatingSystem: 'iOS, Android',
    sources: [
      { label: 'Web oficial (beruby)', url: 'https://es.beruby.com/' },
      { label: 'Preguntas frecuentes (beruby)', url: 'https://es.beruby.com/web/what-is-beruby' },
      { label: 'Condiciones legales (beruby)', url: 'https://es.beruby.com/web/terms-and-conditions' },
      { label: 'Política de privacidad (beruby)', url: 'https://es.beruby.com/web/privacy-policy' },
      { label: 'Cashback (beruby)', url: 'https://es.beruby.com/cashback' },
      { label: 'Extensión del navegador (beruby)', url: 'https://es.beruby.com/web/beruby-cashback' },
    ],
    es: {
      description:
        'beruby es una plataforma de cashback con web, app y extensión de navegador: accedes a las tiendas desde sus enlaces, la tienda paga una comisión a beruby y esta te devuelve una parte en forma de saldo, que puedes retirar cuando se confirma.',
      needs: [
        'Ser mayor de 18 años con capacidad para contratar, según sus condiciones, y registrarte desde el país en el que resides.',
        'Una sola cuenta por persona, con una sola cuenta de PayPal o bancaria.',
        'Entrar a las tiendas desde sus enlaces con las cookies activadas y sin navegadores que bloqueen anuncios, para que la tienda identifique la visita.',
        'Una cuenta de PayPal o, según tu región, una cuenta bancaria para cobrar.',
      ],
      consider: [
        'Los porcentajes publicados son máximos ("hasta") y cambian: la web muestra ejemplos como hasta el 17,5 % en una tienda de moda o hasta el 3,5 % en una de electrónica y libros, y los importes de ejemplo son pequeños.',
        'El cashback aparece primero como estimado (en unas 24 a 48 horas) y solo se confirma cuando la tienda confirma el pago sin devolución ni cancelación, según el calendario de cada tienda.',
        'beruby no garantiza que cada compra se registre ni que los pagos lleguen a tiempo, y reclamar una compra no registrada exige pruebas y que la tienda acepte reclamaciones, en un plazo de 30 días.',
        'Los pagos se piden desde el saldo confirmado: su política habla de 10 € para solicitar el pago a cuenta bancaria, y las condiciones no fijan una cifra.',
        'Una cuenta puede cerrarse tras un año sin actividad, y el saldo pendiente solo se devuelve si supera el mínimo y se pide el pago.',
      ],
      faq: [
        {
          q: '¿Qué es beruby y cómo funciona?',
          a: 'Entras a una tienda desde un enlace de beruby, compras, y la tienda paga una comisión a beruby, de la que te devuelve una parte como cashback en tu saldo en euros. Además de tiendas, hay sección de viajes, ofertas (encuestas, juegos móviles, registros), cupones y recomendaciones por enlace. Dicen que el servicio es gratuito.',
        },
        {
          q: '¿Cuánto se gana?',
          a: 'Depende de cada tienda: se calcula sobre el valor de la compra sin impuestos, gastos ni envío, y se muestra en la página de cada tienda. Los ejemplos de su portada son máximos y varían, por ejemplo 90 € en una tienda de electrónica darían unos 3 €. Las tiendas pueden cambiar sus comisiones y beruby traslada la que se pague en ese momento. Sus cifras de usuarios y de dinero repartido son afirmaciones de la empresa.',
        },
        {
          q: '¿Cuándo se acredita el cashback?',
          a: 'Aparece en tu saldo como estimado en unas 24 a 48 horas de media, pero solo pasa a confirmado cuando la tienda confirma que la compra se pagó y no se devolvió ni canceló. La tienda paga a beruby según su propio calendario, y hasta entonces no se puede retirar.',
        },
        {
          q: '¿Cómo se cobra y cuál es el mínimo?',
          a: 'Por PayPal en todas partes, y por transferencia bancaria solo según tu región de residencia. Si PayPal no está disponible, buscan la mejor alternativa. Las condiciones remiten a la sección "Solicitar cobro" para el mínimo, y su política de privacidad habla de 10 € para pedir el pago a cuenta bancaria. No indican comisiones de PayPal, y para otras alternativas el coste de envío es tuyo.',
        },
        {
          q: '¿Qué pasa si no me registra una compra?',
          a: 'Puedes reclamarla en un plazo de 30 días desde la compra o la cancelación. Intentarán reclamarla solo si sus sistemas muestran una visita desde su web en el momento de la compra, tienes pruebas con todos los datos y la tienda acepta reclamaciones. Si la tienda se niega, dicen que no es responsabilidad suya. Las compras devueltas o canceladas no se confirman.',
        },
        {
          q: '¿Cómo funcionan las invitaciones?',
          a: 'Puedes invitar por correo hasta 5 direcciones a la vez, con permiso expreso del amigo, o compartir tu enlace personal. Ganas una sexta parte de lo que genera tu invitado directo en las tiendas de su red, y una sexta parte de la actividad de sus propios invitados en las ofertas marcadas. Las apuestas y casinos solo dan comisión por referidos directos. Los topes y plazos no se detallan.',
        },
        {
          q: '¿Qué reglas de cuenta hay?',
          a: 'Una cuenta por persona: las duplicadas se cancelan, y la sospecha de varias cuentas puede llevar a una exclusión temporal o permanente. Está prohibida la mensajería masiva con datos del sitio, copiar contenido y usar software no autorizado. Pueden denegar el acceso si dudan de tus datos o conducta, y cambiar el servicio y las condiciones sin aviso previo. Las reglas sobre VPN no se indican.',
        },
        {
          q: '¿Cómo borro mi cuenta y mis datos?',
          a: 'En "Mis datos" > "Darse de baja": no se puede reutilizar la misma cuenta y se pierden todos los datos personales. También puedes pedir el borrado por correo. Su política reconoce derechos de acceso, rectificación, supresión, limitación, oposición y portabilidad, con respuesta en un mes.',
        },
      ],
      security: {
        says: [
          'MiRubi Internet, S.L. figura como la empresa que opera beruby y como responsable del tratamiento.',
          'Dice que la extensión está desarrollada por beruby y no supone riesgo, y que los formularios de contacto usan cifrado SSL.',
          'Reconoce derechos de acceso, rectificación, supresión, limitación, oposición, portabilidad, retirada del consentimiento y a no ser objeto de decisiones automatizadas, con respuesta en un mes.',
          'No menciona ninguna venta de datos.',
        ],
        know: [
          'Recoge correo, móvil, cuenta bancaria y datos de pago como obligatorios, y nombre, dirección, edad y género de forma opcional, además de IP, identificador publicitario móvil, características del dispositivo y actividad de la cuenta.',
          'Usa los datos para publicidad por correo, promociones, concursos y perfiles que valoran la propensión de compra, con base en el interés legítimo.',
          'Sus páginas no coinciden: los términos dicen que no se ceden datos a terceros salvo obligación legal o servicio contratado, y la política cita encargados dentro y fuera de la UE y empresas de su grupo como destinatarios.',
          'También difieren en la edad (18 en las condiciones, menores con permiso de sus padres en la política), el número de tiendas (más de 700 o más de 1.000) y el correo para ejercer derechos de privacidad.',
          'La extensión usa "píxeles" para detectar visitas y activaciones, y su política menciona entre las características del dispositivo el micrófono y la cámara.',
          'Los datos pueden tratarse fuera de tu región, con contratos vinculantes o decisiones de adecuación.',
        ],
      },
    },
    en: {
      description:
        'beruby is a cashback platform with a website, app and browser extension: you reach stores through its links, the store pays beruby a commission and beruby gives you back part of it as a balance, which you can withdraw once it is confirmed.',
      needs: [
        'Being over 18 with legal capacity to contract, according to its terms, and registering from the country where you live.',
        'One account per person, with a single PayPal or bank account.',
        'Reaching stores through its links with cookies enabled and without ad-blocking browsers, so the store can identify the visit.',
        'A PayPal account or, depending on your region, a bank account to get paid.',
      ],
      consider: [
        'Published percentages are maximums ("up to") and change: its site shows examples such as up to 17.5% at a fashion store or up to 3.5% at an electronics and books store, and the example amounts are small.',
        'Cashback first shows as estimated (in about 24 to 48 hours) and is only confirmed when the store confirms payment without return or cancellation, on each store\'s schedule.',
        'beruby does not guarantee every purchase is tracked or that payments arrive on time, and claiming an untracked purchase requires proof and the store accepting claims, within 30 days.',
        'Payouts are requested from the confirmed balance: its policy talks about €10 to request payment to a bank account, and the terms do not set a figure.',
        'An account can be closed after a year without activity, and the pending balance is only returned if it exceeds the minimum and a payout is requested.',
      ],
      faq: [
        {
          q: 'What is beruby and how does it work?',
          a: 'You enter a store through a beruby link, buy, and the store pays beruby a commission, part of which comes back to you as cashback in your euro balance. Besides stores there is a travel section, offers (surveys, mobile games, sign-ups), coupons and link recommendations. They say the service is free.',
        },
        {
          q: 'How much can you earn?',
          a: 'It depends on each store: it is calculated on the purchase value excluding taxes, fees and shipping, and shown on each store\'s page. The examples on its homepage are maximums and vary, for example €90 at an electronics store would give about €3. Stores may change their commissions and beruby passes on whatever is paid at that moment. Its user and money-shared figures are company claims.',
        },
        {
          q: 'When is cashback credited?',
          a: 'It appears in your balance as estimated in about 24 to 48 hours on average, but only becomes confirmed when the store confirms the purchase was paid and not returned or cancelled. The store pays beruby on its own schedule, and until then it cannot be withdrawn.',
        },
        {
          q: 'How do you get paid and what is the minimum?',
          a: 'By PayPal everywhere, and by bank transfer only depending on your region of residence. If PayPal is not available, they look for the best alternative. The terms refer to the "Request payout" section for the minimum, and its privacy policy talks about €10 to request payment to a bank account. They do not state PayPal fees, and for other alternatives the cost of sending is yours.',
        },
        {
          q: 'What if a purchase is not tracked?',
          a: 'You can claim it within 30 days of the purchase or cancellation. They will try to claim it only if their systems show a visit from their site at the time of purchase, you have proof with all the details and the store accepts claims. If the store refuses, they say it is not their responsibility. Returned or cancelled purchases are not confirmed.',
        },
        {
          q: 'How do invitations work?',
          a: 'You can invite up to 5 email addresses at a time, with your friend\'s express permission, or share your personal link. You earn one sixth of what your direct invitee generates in the stores in their network, and one sixth of the activity of their own invitees on marked offers. Betting and casinos only pay commission on direct referrals. Caps and deadlines are not detailed.',
        },
        {
          q: 'What account rules are there?',
          a: 'One account per person: duplicates are cancelled, and suspected multiple accounts can lead to temporary or permanent exclusion. Mass messaging with site data, copying content and using unauthorised software are prohibited. They may deny access if they doubt your data or conduct, and change the service and terms without prior notice. Rules on VPNs are not stated.',
        },
        {
          q: 'How do I delete my account and data?',
          a: 'In "My data" > "Unsubscribe": the same account cannot be reused and all personal data is lost. You can also request deletion by email. Its policy recognises rights of access, rectification, erasure, restriction, objection and portability, with a reply within a month.',
        },
      ],
      security: {
        says: [
          'MiRubi Internet, S.L. is named as the company that operates beruby and as data controller.',
          'It says the extension is developed by beruby and poses no risk, and that contact forms use SSL encryption.',
          'It recognises rights of access, rectification, erasure, restriction, objection, portability, withdrawal of consent and not to be subject to automated decisions, with a reply within a month.',
          'It does not mention any sale of data.',
        ],
        know: [
          'It collects email, mobile, bank account and payment data as mandatory, and name, address, age and gender as optional, plus IP, mobile advertising ID, device characteristics and account activity.',
          'It uses data for email advertising, promotions, contests and profiling that assesses purchase propensity, based on legitimate interest.',
          'Its pages do not match: the terms say data is not given to third parties except where legally required or for a contracted service, and the policy cites processors inside and outside the EU and group companies as recipients.',
          'They also differ on age (18 in the terms, minors with parental consent in the policy), the number of stores (over 700 or over 1,000) and the email for exercising privacy rights.',
          'The extension uses "pixels" to detect visits and activations, and its policy lists the microphone and camera among device characteristics.',
          'Data may be processed outside your region, under binding contracts or adequacy decisions.',
        ],
      },
    },
  },
  'la-cuponera': {
    checkedAt: '2026-11-22',
    operatingSystem: 'iOS, Android',
    sources: [
      { label: 'Web oficial (La Cuponera)', url: 'https://lacuponera.es/' },
      { label: 'Preguntas frecuentes (La Cuponera)', url: 'https://lacuponera.es/preguntas-frecuentes' },
      { label: 'Qué es La Cuponera y cómo funciona', url: 'https://www.lacuponera.es/que-es-la-cuponera' },
      { label: 'Términos y condiciones (Procter & Gamble)', url: 'https://termsandconditions.pg.com/es-es/' },
      { label: 'Política de privacidad (Procter & Gamble)', url: 'https://privacypolicy.pg.com/es-ES' },
    ],
    es: {
      description:
        'La Cuponera es la app de cashback de Procter & Gamble: eliges ofertas de sus marcas, compras en cualquier tienda física u online, subes una foto del ticket y, tras la validación, el reembolso se acumula en tu "tarjeta monedero" para retirarlo.',
      needs: [
        'Registrarte con tus datos personales y un correo electrónico válido.',
        'Comprar los productos de la oferta en un supermercado, perfumería, farmacia o tienda online, y subir una foto del ticket (o el PDF si es online) donde se vean la tienda, los productos con su precio, la fecha y hora, el número de operación y el total.',
        'Una cuenta bancaria o Bizum para cobrar.',
        'Guardar el ticket hasta recibir el reembolso.',
      ],
      consider: [
        'Solo vale para productos de las marcas de Procter & Gamble que figuran en cada oferta, y no se acumula con promociones tipo 3x2 o 2x1, descuentos por unidad ni cupones físicos aplicados en caja.',
        'El reembolso solo se solicita a partir de 10 €, y si llegas a 50 € sin retirarlos debes pedir el reembolso para seguir participando en nuevas ofertas.',
        'Un ticket puede rechazarse si está ilegible, cortado o borroso, si el producto no coincide con la oferta, si ya se registró antes o si está manipulado o es una fotocopia.',
        'No se indican el porcentaje de cashback por producto, el plazo de validación, las comisiones ni la caducidad del saldo.',
        'No tiene términos ni política de privacidad propios: sus enlaces llevan a las condiciones y la política generales de Procter & Gamble.',
      ],
      faq: [
        {
          q: '¿Qué es La Cuponera y cómo funciona?',
          a: 'Una app de cashback de Procter & Gamble: seleccionas ofertas, compras en cualquier tienda, subes una foto del ticket y el dinero se acumula en tu tarjeta monedero tras la validación. Además tiene secciones de promociones, sorteos, muestras y consejos. Usar los cupones es gratuito.',
        },
        {
          q: '¿Cuánto se gana?',
          a: 'Depende de cada oferta de cada producto: el porcentaje de cashback no figura en las páginas generales y se ve en la propia oferta de la app. Se trata de devoluciones sobre productos de marcas como cuidado del hogar, higiene, cuidado personal y salud, y no son ingresos fijos.',
        },
        {
          q: '¿Cómo y cuándo se cobra?',
          a: 'Cuando alcanzas un mínimo de 10 €, solicitas el reembolso y lo cobras por Bizum o transferencia a tu cuenta bancaria. Si pasan más de 7 días laborables en el caso de Bizum, o el plazo de las transferencias, hay que contactar con soporte. El plazo de las transferencias no se indica. PayPal y tarjetas regalo no figuran.',
        },
        {
          q: '¿Qué tickets se rechazan?',
          a: 'Los ilegibles, cortados o borrosos, los de productos que no coinciden con la oferta, los ya registrados antes y los manipulados o fotocopias. Tiene que verse la tienda, los productos con su precio individual, la fecha y hora, el número de operación y el total pagado.',
        },
        {
          q: '¿Qué promociones no se acumulan?',
          a: 'Las promociones tipo 3x2 o 2x1, los descuentos porcentuales en la primera o segunda unidad y otros cupones físicos de Procter & Gamble aplicados directamente en caja generalmente no se pueden acumular con el reembolso.',
        },
        {
          q: '¿Qué reglas de cuenta hay?',
          a: 'No se detallan la edad mínima para el cashback, la regla de una sola cuenta ni el uso de VPN. Puedes cambiar tu cuenta bancaria mientras no haya un reembolso en trámite. No hay un proceso de reclamación descrito más allá de contactar con soporte técnico por la web.',
        },
        {
          q: '¿Cómo borro mi cuenta y mis datos?',
          a: 'No se explica en las páginas de La Cuponera. La política de privacidad de Procter & Gamble dice que puedes pedir el borrado o retirar tu consentimiento mediante su centro de preferencias, y que conserva los datos hasta que lo hagas, con plazos máximos de inactividad.',
        },
      ],
      security: {
        says: [
          'Procter & Gamble es la empresa responsable que figura en la política de privacidad vinculada desde la app.',
          'Su política dice que no vende datos personales a cambio de una compensación monetaria.',
          'Reconoce derechos de acceso, corrección, supresión, oposición, limitación y portabilidad, que se piden en su centro de preferencias.',
          'Los datos pueden usarse con tu consentimiento para ofertas de socios.',
        ],
        know: [
          'Recoge nombre, correo, teléfono, dirección, fecha de nacimiento, datos de pago, edad, sexo, tamaño del hogar, IP, identificadores de cookies y móvil, y geolocalización precisa si usas la app con consentimiento.',
          'La propia política parece contradecirse: dice que no vende datos a cambio de dinero, pero un apartado indica que puede vender "ID únicos" e información de la cuenta a terceros.',
          'Los datos pueden tratarse fuera de tu región, con cláusulas contractuales tipo y marcos de transferencia de datos.',
          'Conserva datos durante un máximo de 50 meses de inactividad en general, 24 meses en ofertas de reembolso y 10 años para garantías, según su política.',
          'La Cuponera no tiene condiciones ni política de privacidad específicas en su propia web: las páginas enlazadas son las generales del grupo, y la de privacidad es de 2026 y la de condiciones de 2025.',
          'No se detallan un programa de invitaciones, la edad mínima ni el borrado de cuenta específico de la app.',
        ],
      },
    },
    en: {
      description:
        'La Cuponera is Procter & Gamble\'s cashback app: you pick offers on its brands, buy at any physical or online store, upload a photo of the receipt and, after validation, the refund builds up in your "wallet card" for you to withdraw.',
      needs: [
        'Registering with your personal details and a valid email address.',
        'Buying the offer\'s products at a supermarket, perfumery, pharmacy or online store, and uploading a photo of the receipt (or the PDF if online) showing the store, products with their price, date and time, operation number and total.',
        'A bank account or Bizum to get paid.',
        'Keeping the receipt until you receive the refund.',
      ],
      consider: [
        'It only applies to products from the Procter & Gamble brands listed in each offer, and does not stack with 3x2 or 2x1 promotions, per-unit discounts or physical coupons applied at checkout.',
        'The refund can only be requested from €10, and if you reach €50 without withdrawing it you must request the refund to keep taking part in new offers.',
        'A receipt can be rejected if it is illegible, cut off or blurry, if the product does not match the offer, if it was already registered or if it is tampered with or a photocopy.',
        'The cashback percentage per product, the validation period, fees and balance expiry are not stated.',
        'It has no terms or privacy policy of its own: its links lead to Procter & Gamble\'s general terms and policy.',
      ],
      faq: [
        {
          q: 'What is La Cuponera and how does it work?',
          a: 'A Procter & Gamble cashback app: you select offers, buy at any store, upload a photo of the receipt and the money builds up in your wallet card after validation. It also has sections for promotions, raffles, samples and tips. Using the coupons is free.',
        },
        {
          q: 'How much can you earn?',
          a: 'It depends on each offer for each product: the cashback percentage is not on the general pages and is seen in the offer itself in the app. These are refunds on products from brands such as home care, hygiene, personal care and health, and are not fixed income.',
        },
        {
          q: 'How and when do you get paid?',
          a: 'When you reach a minimum of €10, you request the refund and get paid by Bizum or transfer to your bank account. If more than 7 business days pass for Bizum, or the transfer period, you must contact support. The transfer period is not stated. PayPal and gift cards do not appear.',
        },
        {
          q: 'Which receipts are rejected?',
          a: 'Illegible, cut off or blurry ones, those for products that do not match the offer, those already registered and those tampered with or photocopies. The store, products with their individual price, date and time, operation number and total paid must be visible.',
        },
        {
          q: 'Which promotions do not stack?',
          a: '3x2 or 2x1 promotions, percentage discounts on the first or second unit and other Procter & Gamble physical coupons applied directly at checkout generally cannot be combined with the refund.',
        },
        {
          q: 'What account rules are there?',
          a: 'The minimum age for cashback, the single account rule and VPN use are not detailed. You can change your bank account as long as no refund is in process. No claims process is described beyond contacting technical support through the site.',
        },
        {
          q: 'How do I delete my account and data?',
          a: 'It is not explained on La Cuponera\'s pages. Procter & Gamble\'s privacy policy says you can request deletion or withdraw consent through its preference center, and that it keeps data until you do, with maximum inactivity periods.',
        },
      ],
      security: {
        says: [
          'Procter & Gamble is the controller named in the privacy policy linked from the app.',
          'Its policy says it does not sell personal data in exchange for monetary compensation.',
          'It recognises rights of access, correction, deletion, objection, restriction and portability, requested through its preference center.',
          'Data may be used with your consent for partner offers.',
        ],
        know: [
          'It collects name, email, phone, address, date of birth, payment data, age, sex, household size, IP, cookie and mobile identifiers, and precise geolocation if you use the app with consent.',
          'The policy itself seems to contradict itself: it says it does not sell data for money, but one section indicates it may sell "unique IDs" and account information to third parties.',
          'Data may be processed outside your region, under standard contractual clauses and data transfer frameworks.',
          'It keeps data for up to 50 months of inactivity in general, 24 months in refund offers and 10 years for warranties, according to its policy.',
          'La Cuponera has no specific terms or privacy policy on its own site: the linked pages are the group\'s general ones, and the privacy one is from 2026 and the terms from 2025.',
          'A referral program, the minimum age and app-specific account deletion are not detailed.',
        ],
      },
    },
  },
  sproutgigs: {
    checkedAt: '2026-11-22',
    sources: [
      { label: 'Web oficial (SproutGigs)', url: 'https://sproutgigs.com/' },
      { label: 'Tarifas de trabajos (SproutGigs)', url: 'https://sproutgigs.com/pricing.php' },
      { label: 'Términos de uso (SproutGigs)', url: 'https://sproutgigs.com/terms.php' },
      { label: 'Política de privacidad (SproutGigs)', url: 'https://sproutgigs.com/privacy.php' },
      { label: 'Documentación de la API (SproutGigs)', url: 'https://sproutgigs.com/api/documentation.php' },
    ],
    es: {
      description:
        'SproutGigs es un marketplace de microtrabajos: quienes publican tareas pagan por las que quedan satisfechos, y los trabajadores las completan y cobran tras la aprobación. También tiene servicios ("gigs") de freelancers de precio fijo.',
      needs: [
        'Ser mayor de 18 años, no residir en un país sujeto a sanciones y facilitar datos de registro correctos: la información falsa o incompleta puede llevar a la suspensión.',
        'Una sola cuenta por persona, sin crear varias cuentas desde una misma IP o wifi compartida ni usar VPN o proxy para ocultar la IP.',
        'Completar tú mismo cada tarea: están prohibidos los bots, scripts y agentes de IA para buscar trabajos, hacer tareas o enviar pruebas.',
        'Trabajar solo en tareas que corresponden a tu propio país, según sus términos.',
      ],
      consider: [
        'Cobras solo por las tareas que el comprador aprueba, y no se publica un plazo de aprobación.',
        'En los trabajos de tipo "Power Job", la comisión a los freelancers es del 15 % por cada tarea marcada como satisfactoria. En el resto, las tarifas publicadas son sobre todo del lado comprador.',
        'El mínimo de retirada depende del nivel: según su documentación técnica, 5 $ para los niveles avanzado y experto y 10 $ para los iniciales. La comisión de retirada varía y se consulta en la página de retiradas.',
        'Un sistema de control del fraude puede limitar tu acceso al dinero, y las cuentas pueden restringirse.',
        'Sus propios términos y su política de privacidad conservan datos de IP y registros de acceso hasta 5 años.',
      ],
      faq: [
        {
          q: '¿Qué es SproutGigs y cómo funciona?',
          a: 'Un marketplace donde los compradores publican microtareas y pagan solo por las que les satisfacen, y donde los freelancers ofrecen también servicios de precio fijo. Los trabajadores completan tareas, envían la prueba y cobran cuando el comprador las aprueba.',
        },
        {
          q: '¿Cuánto se gana?',
          a: 'Depende de las tareas disponibles y de que te las aprueben. No hay un ingreso garantizado, y a lo cobrado en trabajos de tipo Power Job se resta una comisión del 15 % por tarea satisfactoria.',
        },
        {
          q: '¿Cuál es el mínimo para retirar y cómo se cobra?',
          a: 'Según su documentación técnica, el mínimo retirable es de 5 $ para los niveles avanzado y experto y de 10 $ para los iniciales. Su página de tarifas dice que la comisión de retirada varía y remite a la página de retiradas. Los métodos de pago y los plazos no se detallan aquí: consúltalos en tu cuenta antes de empezar.',
        },
        {
          q: '¿Qué comisiones hay?',
          a: 'Sus tarifas publicadas son sobre todo del lado comprador: 0,65 $ por aprobación de un trabajo clásico y un 7 % por cada tarea clásica marcada como satisfactoria. Del lado del freelancer, el 15 % en Power Jobs. Depósitos, reembolsos y tickets de soporte son gratuitos.',
        },
        {
          q: '¿Qué reglas de cuenta hay?',
          a: 'Una sola cuenta por persona. No se permiten varias cuentas desde una IP o wifi compartida, ni VPN o proxy para enmascarar la IP, ni bots, scripts o agentes de IA. Las tareas deben hacerlas el titular de la cuenta en persona, salvo lectores de pantalla por accesibilidad. Solo puedes trabajar en tareas basadas en tu propio país.',
        },
        {
          q: '¿Qué pasa si me rechazan una tarea?',
          a: 'El pago depende de la aprobación del comprador. Sus páginas no detallan el proceso de revisión ni de disputa, y tiene una página para presentar quejas.',
        },
        {
          q: '¿Qué datos recoge?',
          a: 'Su política dice conservar direcciones IP y registros de acceso para seguridad, detección de fraude y prevención de abuso hasta 5 años, y compartir información con autoridades cuando lo exija la ley. No se detalla aquí qué otros datos recoge ni con quién los comparte: consúltalo en su política de privacidad.',
        },
        {
          q: '¿Cómo borro mi cuenta y mis datos?',
          a: 'No se detalla aquí: consúltalo en su política de privacidad y su página de soporte.',
        },
      ],
      security: {
        says: [
          'Su política de privacidad indica que conserva IP y registros de acceso para seguridad, detección de fraude y prevención de abuso.',
          'Dice que comparte información con autoridades cuando la ley lo exige.',
          'Su sistema de control del fraude puede limitar el acceso al dinero o los gastos de las cuentas.',
        ],
        know: [
          'Conserva datos de IP y registros de acceso hasta 5 años.',
          'La política de privacidad es de 2025 y sus términos, de 2026, por lo que pueden haber cambiado.',
          'El responsable del tratamiento, los datos recogidos, los destinatarios y los derechos del usuario no se detallan aquí: consúltalos en su política oficial.',
          'La información de esta ficha procede de sus páginas de tarifas, términos, privacidad y documentación técnica, y su portada también incluye reglas sobre qué trabajos no admite.',
        ],
      },
    },
    en: {
      description:
        'SproutGigs is a micro-job marketplace: buyers post tasks and pay for the ones they are satisfied with, and workers complete them and get paid after approval. It also has fixed-price freelancer services ("gigs").',
      needs: [
        'Being over 18, not residing in a sanctioned country and providing correct registration details: false or incomplete information can lead to suspension.',
        'One account per person, without creating several accounts from one IP or shared wifi or using a VPN or proxy to mask your IP.',
        'Completing each task yourself: bots, scripts and AI agents are prohibited from browsing jobs, doing tasks or submitting proofs.',
        'Working only on tasks that correspond to your own country, according to its terms.',
      ],
      consider: [
        'You are paid only for tasks the buyer approves, and no approval period is published.',
        'On "Power Job" type work, the commission on freelancers is 15% per task marked satisfactory. Elsewhere, the published fees are mostly on the buyer side.',
        'The withdrawal minimum depends on the level: according to its technical documentation, $5 for the advanced and expert levels and $10 for starters. The withdrawal fee varies and is checked on the withdrawal page.',
        'A fraud monitoring system can limit your access to money, and accounts can be restricted.',
        'Its terms and privacy policy keep IP data and access logs for up to 5 years.',
      ],
      faq: [
        {
          q: 'What is SproutGigs and how does it work?',
          a: 'A marketplace where buyers post micro-tasks and pay only for the ones that satisfy them, and where freelancers also offer fixed-price services. Workers complete tasks, submit proof and get paid when the buyer approves them.',
        },
        {
          q: 'How much can you earn?',
          a: 'It depends on available tasks and on getting them approved. There is no guaranteed income, and from what you earn on Power Job type work a 15% fee per satisfactory task is deducted.',
        },
        {
          q: 'What is the withdrawal minimum and how do you get paid?',
          a: 'According to its technical documentation, the withdrawable minimum is $5 for the advanced and expert levels and $10 for starters. Its fees page says the withdrawal fee varies and refers to the withdrawal page. Payment methods and timing are not detailed here: check them in your account before you start.',
        },
        {
          q: 'What fees are there?',
          a: 'Its published fees are mostly on the buyer side: $0.65 per approval of a classic job and 7% on each classic task marked satisfactory. On the freelancer side, 15% on Power Jobs. Deposits, refunds and support tickets are free.',
        },
        {
          q: 'What account rules are there?',
          a: 'One account per person. Multiple accounts from a shared IP or wifi, VPNs or proxies to mask your IP, and bots, scripts or AI agents are not allowed. Tasks must be done by the account holder in person, except screen readers for accessibility. You can only work on tasks based in your own country.',
        },
        {
          q: 'What happens if a task is rejected?',
          a: 'Payment depends on the buyer\'s approval. Its pages do not detail the review or dispute process, and it has a page to submit complaints.',
        },
        {
          q: 'What data does it collect?',
          a: 'Its policy says it keeps IP addresses and access logs for security, fraud detection and abuse prevention for up to 5 years, and shares information with authorities when the law requires. What other data it collects and who it shares it with is not detailed here: check its privacy policy.',
        },
        {
          q: 'How do I delete my account and data?',
          a: 'It is not detailed here: check its privacy policy and support page.',
        },
      ],
      security: {
        says: [
          'Its privacy policy states it keeps IP and access logs for security, fraud detection and abuse prevention.',
          'It says it shares information with authorities when the law requires.',
          'Its fraud monitoring system can limit access to money or spending on accounts.',
        ],
        know: [
          'It keeps IP data and access logs for up to 5 years.',
          'The privacy policy dates from 2025 and its terms from 2026, so they may have changed.',
          'The data controller, the data collected, the recipients and user rights are not detailed here: check its official policy.',
          'The information on this page comes from its fees, terms, privacy and technical documentation pages, and its homepage also includes rules on which jobs it does not allow.',
        ],
      },
    },
  },
  superprof: {
    checkedAt: '2026-11-22',
    sources: [
      { label: 'Condiciones generales de uso (Superprof)', url: 'https://www.superprof.es/cgu.html' },
      { label: 'Cómo funciona Superprof para profesores', url: 'https://www.superprof.es/blog/guia-profesor-particular/' },
      { label: 'Comparativa Superprof y Tusclasesparticulares', url: 'https://www.superprof.es/blog/tusclasesparticulares-vs-superprof/' },
      { label: 'Cómo funciona Superprof: tarifas y pase de alumno (versión en inglés)', url: 'https://www.superprof.com/blog/how-superprof-works/' },
    ],
    es: {
      description:
        'Superprof es un directorio de clases particulares: los profesores publican un anuncio gratuito con su tarifa, y los alumnos contactan con ellos con un pase de suscripción mensual, con clases de prueba y packs de horas.',
      needs: [
        'Ser adulto, según las condiciones generales (la versión en inglés indica 16 años como edad mínima del servicio).',
        'Un solo perfil por persona, gestionado desde tu panel de control.',
        'Un anuncio sin datos de contacto directos: no se pueden incluir teléfono, correo ni web en el anuncio.',
        'Una forma de cobrar las clases: puedes acordarlo con el alumno o hacerlo por la plataforma.',
      ],
      consider: [
        'Publicar es gratuito, pero hay una oferta Premium anual para profesores (99 € al año según las condiciones, con renovación automática), y blogs de la propia empresa mencionan otras cifras.',
        'Si el cobro se hace por la plataforma, se aplica una comisión del 10 % al profesor, salvo que tenga Premium. Si pactas el pago por fuera, no hay comisión de plataforma.',
        'Para recibir el pago íntegro de un pack de horas, hay que planificar y completar todas las horas dentro de la plataforma; si no se completan, el profesor debe reembolsar al alumno las horas no realizadas.',
        'Muchos perfiles ofrecen la clase de prueba gratis: es habitual y a veces se espera de ti.',
        'Los precios de sus blogs no coinciden con los de las condiciones, y varios artículos tienen años de antigüedad.',
      ],
      faq: [
        {
          q: '¿Qué es Superprof y cómo funciona?',
          a: 'Creas un anuncio gratuito con tus materias, tarifa y descripción. Los alumnos pagan una suscripción mensual (el Pase Alumno) para contactar con tantos profesores como quieran y acceder a sus clases de prueba. Tú decides el precio de tus clases y los packs de horas, normalmente de 5 o 10.',
        },
        {
          q: '¿Cuánto se gana?',
          a: 'Lo decide cada profesor con su tarifa: depende de la materia, la demanda y tu reputación. Superprof no garantiza un número de alumnos, y a lo que cobres por la plataforma hay que restar la comisión.',
        },
        {
          q: '¿Qué comisiones y costes hay?',
          a: 'Publicar es gratis. Si el pago pasa por la plataforma, la comisión es del 10 % salvo con Premium. El Premium cuesta 99 € al año con renovación automática según las condiciones, aunque blogs de la empresa citan 9 € al mes o 69 € al año. Un artículo antiguo habla de una comisión única de 9 € cuando el alumno encuentra a su profesor, que no coincide con el modelo actual.',
        },
        {
          q: '¿Qué precio paga el alumno y cómo afecta al profesor?',
          a: 'Según las condiciones, el Pase Alumno cuesta 29 € al mes, con renovación automática y cancelación en cualquier momento. Las cifras de sus blogs son otras (por ejemplo, 19 €), y la versión en inglés habla de 49 $ al mes. Para ti, importa porque el alumno ya ha pagado por contactar, y las clases de prueba gratuitas forman parte del modelo.',
        },
        {
          q: '¿Qué reglas de cuenta hay?',
          a: 'Un solo perfil por usuario. Los anuncios no pueden incluir datos de contacto directos. Para recibir el pago completo de un pack, hay que hacerlo todo por la plataforma. Las reglas de verificación de identidad y los motivos de suspensión no se detallan aquí.',
        },
        {
          q: '¿Cómo se cobra?',
          a: 'Si el pago pasa por la plataforma, se te abona tras descontar la comisión. Los métodos, plazos y mínimos de cobro no se detallan aquí: consúltalos en tu panel de profesor. Los impuestos son responsabilidad tuya.',
        },
        {
          q: '¿Qué datos recoge y quién es el responsable?',
          a: 'Superprof SAS figura como responsable del tratamiento. Según sus condiciones, no vende ni alquila los datos de sus miembros, solo guarda los últimos 4 dígitos de las tarjetas y usa HTTPS. El detalle de qué datos recoge y con quién los comparte no se resume aquí: consúltalo en su política de privacidad.',
        },
        {
          q: '¿Cómo borro mi cuenta y mis datos?',
          a: 'La baja se gestiona desde tu panel. En la versión en inglés de su política, para pedir la eliminación completa de datos hay que escribir a su correo de contacto con el asunto "Data Deletion", y los datos se conservan indefinidamente salvo petición expresa. El Premium puede cancelarse hasta el día anterior a la renovación.',
        },
      ],
      security: {
        says: [
          'Superprof SAS figura como responsable del tratamiento de los datos.',
          'Dice que no vende ni alquila los datos de sus miembros.',
          'Afirma que solo guarda los últimos 4 dígitos de las tarjetas y que usa HTTPS.',
          'Permite cancelar el Premium hasta el día anterior a la renovación, y avisa por correo un mes antes.',
        ],
        know: [
          'Sus condiciones piden que cada usuario tenga un solo perfil y que los anuncios no incluyan datos de contacto.',
          'En la versión en inglés, los datos se conservan indefinidamente salvo petición expresa de eliminación.',
          'Gran parte de la información de esta ficha procede de sus condiciones generales y de artículos de blog de la propia empresa, algunos con años, por lo que pueden estar desactualizados.',
          'Sus propias páginas dan cifras distintas para el Premium y para el Pase Alumno.',
          'La edad mínima difiere entre la versión española (adultos) y la inglesa (16 años).',
        ],
      },
    },
    en: {
      description:
        'Superprof is a private tutoring directory: tutors post a free ad with their rate, and students contact them with a monthly subscription pass, with trial lessons and lesson packs.',
      needs: [
        'Being an adult, according to the general terms (the English version states 16 as the minimum age for the service).',
        'One profile per person, managed from your dashboard.',
        'An ad without direct contact details: phone, email or website cannot be included in the ad.',
        'A way to get paid for lessons: you can agree it with the student or do it through the platform.',
      ],
      consider: [
        'Posting is free, but there is an annual Premium offer for tutors (€99 a year according to the terms, with automatic renewal), and the company\'s own blogs mention other figures.',
        'If payment goes through the platform, a 10% commission applies to the tutor, unless they have Premium. If you agree payment outside, there is no platform commission.',
        'To receive the full payment for a lesson pack, all hours must be scheduled and completed within the platform; if they are not, the tutor must refund the student for the hours not given.',
        'Many profiles offer the trial lesson for free: it is common and sometimes expected of you.',
        'The prices in its blogs do not match those in the terms, and several articles are years old.',
      ],
      faq: [
        {
          q: 'What is Superprof and how does it work?',
          a: 'You create a free ad with your subjects, rate and description. Students pay a monthly subscription (the Student Pass) to contact as many tutors as they like and access their trial lessons. You decide the price of your lessons and packs, usually of 5 or 10 hours.',
        },
        {
          q: 'How much can you earn?',
          a: 'Each tutor decides with their rate: it depends on the subject, demand and your reputation. Superprof does not guarantee a number of students, and from what you charge through the platform you must subtract the commission.',
        },
        {
          q: 'What commissions and costs are there?',
          a: 'Posting is free. If payment goes through the platform, the commission is 10% except with Premium. Premium costs €99 a year with automatic renewal according to the terms, although company blogs cite €9 a month or €69 a year. An old article talks about a single €9 commission when the student finds their tutor, which does not match the current model.',
        },
        {
          q: 'What does the student pay and how does it affect the tutor?',
          a: 'According to the terms, the Student Pass costs €29 a month, with automatic renewal and cancellation any time. Its blogs give other figures (for example, €19), and the English version talks about $49 a month. For you it matters because the student has already paid to contact, and free trial lessons are part of the model.',
        },
        {
          q: 'What account rules are there?',
          a: 'One profile per user. Ads cannot include direct contact details. To receive the full payment for a pack, it must all be done through the platform. Identity verification rules and suspension reasons are not detailed here.',
        },
        {
          q: 'How do you get paid?',
          a: 'If payment goes through the platform, it is paid to you after deducting the commission. Payout methods, timing and minimums are not detailed here: check them in your tutor dashboard. Taxes are your responsibility.',
        },
        {
          q: 'What data does it collect and who is responsible?',
          a: 'Superprof SAS is named as data controller. According to its terms, it does not sell or rent its members\' data, only stores the last 4 digits of cards and uses HTTPS. What data it collects and who it shares it with is not summarised here: check its privacy policy.',
        },
        {
          q: 'How do I delete my account and data?',
          a: 'Unsubscribing is handled from your dashboard. In the English version of its policy, to request full data deletion you write to its contact email with the subject "Data Deletion", and data is kept indefinitely unless expressly requested. Premium can be cancelled up to the day before renewal.',
        },
      ],
      security: {
        says: [
          'Superprof SAS is named as the data controller.',
          'It says it does not sell or rent its members\' data.',
          'It states it only stores the last 4 digits of cards and uses HTTPS.',
          'It lets you cancel Premium up to the day before renewal, and warns by email a month before.',
        ],
        know: [
          'Its terms ask each user to have a single profile and ads not to include contact details.',
          'In the English version, data is kept indefinitely unless deletion is expressly requested.',
          'Much of the information on this page comes from its general terms and from the company\'s own blog articles, some years old, so it may be outdated.',
          'Its own pages give different figures for Premium and for the Student Pass.',
          'The minimum age differs between the Spanish version (adults) and the English one (16).',
        ],
      },
    },
  },
  classgap: {
    checkedAt: '2026-11-22',
    sources: [
      { label: 'Cómo ser profesor online (ClassGap)', url: 'https://www.classgap.com/en/become-an-online-tutor' },
      { label: 'Preguntas frecuentes (ClassGap)', url: 'https://www.classgap.com/en/info/faq' },
      { label: 'Reservas (ClassGap)', url: 'https://www.classgap.com/es/info/bookings' },
      { label: 'Cómo cobrar y pagar las clases online (ClassGap)', url: 'https://www.classgap.com/es-ar/blog/como-cobrar-pagar-clases-online' },
      { label: 'Política de privacidad de ClassGap for Enterprise', url: 'https://www.classgap.com/es/blog/politica-privacidad-classgap-for-enterprise' },
    ],
    es: {
      description:
        'ClassGap es una plataforma de clases particulares online: creas un perfil de profesor con tus materias, disponibilidad y tarifa, los alumnos reservan y pagan a través de la plataforma, y tú cobras cuando la clase se confirma.',
      needs: [
        'Un perfil de profesor con asignaturas, disponibilidad y tarifa por hora.',
        'Clases de prueba gratuitas de 20 minutos, que su FAQ recomienda ofrecer.',
        'Datos veraces y actualizados: si das datos falsos, pueden denegarte el acceso.',
        'Un método de cobro compatible: transferencia bancaria según tu región o PayPal.',
      ],
      consider: [
        'La comisión es variable y alta al principio: su página para profesores habla de un 32 % para principiantes (menos de 25 horas), con tramos que bajan hasta el 16 % para quienes superan las 500 horas en dos años.',
        'La visibilidad que elijas en la primera clase con un alumno nuevo cambia la comisión: sin visibilidad, la normal; con visibilidad básica, el 50 % de esa primera clase; con visibilidad alta, el 100 %.',
        'Sus páginas no coinciden en el esquema de comisiones ni en el mínimo de cobro (25 € o 50 €), y algunas están desactualizadas.',
        'El dinero se guarda hasta que profesor y alumno confirman la clase, y se acumula como saldo antes de pagarse.',
        'Las obligaciones fiscales corren por tu cuenta: ClassGap dice que no controla su cumplimiento.',
      ],
      faq: [
        {
          q: '¿Qué es ClassGap y cómo funciona?',
          a: 'Una plataforma de clases particulares online. Creas el perfil con asignaturas, disponibilidad y tarifa, el alumno reserva y paga a la plataforma, y el dinero queda guardado de forma segura hasta que ambos confirman que la clase se hizo. Después se acumula como saldo del profesor.',
        },
        {
          q: '¿Cuánto se gana?',
          a: 'Depende de tu tarifa, tus horas y la demanda de tus materias, y de la comisión que se aplique. No hay un ingreso garantizado.',
        },
        {
          q: '¿Qué comisión cobra?',
          a: 'Según su página para profesores, varía según las horas impartidas en el último año: 32 % para principiantes (menos de 25 horas), 27 % intermedios, 23 % avanzados, 18 % expertos y 16 % para "leyendas" (500 horas o más en dos años). En la primera clase con un alumno nuevo depende de la visibilidad que elijas (sin visibilidad, la normal; básica, el 50 %; alta, el 100 %). Otra página describe un esquema distinto, con un 10 % si la reserva llega por tu propio enlace y un mínimo de 1,25 € por hora.',
        },
        {
          q: '¿Cómo y cuándo se cobra?',
          a: 'Según su FAQ, por transferencia bancaria o por PayPal según tu región, con un mínimo de 25 € que se abona a final de mes. Su página de reservas fija el umbral de transferencia automática en 50 €, y una página del blog menciona un ingreso el día 25 de cada mes. Consulta el mínimo vigente en tu panel.',
        },
        {
          q: '¿Qué reglas de cuenta hay?',
          a: 'Datos veraces y actualizados, con posible denegación de acceso si son falsos. La edad mínima, la regla de una cuenta por persona, la verificación de identidad y las normas sobre contacto fuera de la plataforma no se detallan aquí: consúltalas en sus términos.',
        },
        {
          q: '¿Qué pasa si una clase no se confirma?',
          a: 'El dinero permanece guardado hasta que profesor y alumno confirman. Las condiciones de cancelación y de disputa no se detallan aquí: consúltalas en su página de reservas.',
        },
        {
          q: '¿Qué datos recoge?',
          a: 'La política de ClassGap for Enterprise, de hace unos años, indica que al registrarte como profesor recoge nombre, correo, teléfono y datos de tarjeta, que conserva los datos mientras dure la relación y los plazos legales, y que en un punto fija 18 años y en otro 16. Esa política puede no reflejar la actual para profesores particulares.',
        },
        {
          q: '¿Cómo borro mi cuenta y mis datos?',
          a: 'No se detalla aquí: consúltalo en su política de privacidad y su página de ayuda.',
        },
      ],
      security: {
        says: [
          'Dice que el dinero de las clases queda guardado de forma segura hasta que se confirma la clase.',
          'Afirma que no controla el cumplimiento de las obligaciones fiscales de los profesores, que son suyas.',
          'Su política indica que conserva los datos mientras dure la relación comercial y durante los plazos legales posteriores.',
        ],
        know: [
          'Recoge nombre, correo, teléfono y datos de tarjeta de los profesores.',
          'La política que se conoce es la de su versión para empresas, de hace unos años, y puede no reflejar la actual.',
          'La edad mínima aparece como 18 años en un punto y 16 en otro de esa política.',
          'Sus páginas dan esquemas de comisión y mínimos de cobro distintos, y el texto de sus términos no se resume aquí.',
          'Si das datos falsos, la plataforma puede denegarte el acceso presente y futuro.',
        ],
      },
    },
    en: {
      description:
        'ClassGap is an online tutoring platform: you create a tutor profile with your subjects, availability and rate, students book and pay through the platform, and you get paid when the lesson is confirmed.',
      needs: [
        'A tutor profile with subjects, availability and hourly rate.',
        'Free 20-minute trial lessons, which its FAQ recommends offering.',
        'Truthful and up-to-date details: if you give false data, they may deny you access.',
        'A compatible payout method: bank transfer depending on your region or PayPal.',
      ],
      consider: [
        'The commission is variable and high at first: its tutor page talks about 32% for beginners (under 25 hours), with tiers that drop to 16% for those over 500 hours in two years.',
        'The visibility you choose on the first lesson with a new student changes the commission: none, the normal one; basic visibility, 50% of that first lesson; high visibility, 100%.',
        'Its pages do not match on the commission scheme or the payout minimum (€25 or €50), and some are outdated.',
        'The money is held until tutor and student confirm the lesson, and it builds up as a balance before being paid.',
        'Tax obligations are yours: ClassGap says it does not check compliance with them.',
      ],
      faq: [
        {
          q: 'What is ClassGap and how does it work?',
          a: 'An online tutoring platform. You create the profile with subjects, availability and rate, the student books and pays the platform, and the money is held securely until both confirm the lesson took place. Then it accrues as the tutor\'s balance.',
        },
        {
          q: 'How much can you earn?',
          a: 'It depends on your rate, your hours and demand for your subjects, and on the commission applied. There is no guaranteed income.',
        },
        {
          q: 'What commission does it charge?',
          a: 'According to its tutor page, it varies by hours taught in the last year: 32% for beginners (under 25 hours), 27% intermediate, 23% advanced, 18% expert and 16% for "legends" (500 hours or more in two years). On the first lesson with a new student it depends on the visibility you choose (none, the normal one; basic, 50%; high, 100%). Another page describes a different scheme, with 10% if the booking comes through your own link and a minimum of €1.25 per hour.',
        },
        {
          q: 'How and when do you get paid?',
          a: 'According to its FAQ, by bank transfer or PayPal depending on your region, with a €25 minimum paid at the end of the month. Its bookings page sets the automatic transfer threshold at €50, and a blog page mentions a payment on the 25th of each month. Check the current minimum in your dashboard.',
        },
        {
          q: 'What account rules are there?',
          a: 'Truthful and updated details, with possible denial of access if they are false. The minimum age, the one-account rule, identity verification and rules on contact outside the platform are not detailed here: check its terms.',
        },
        {
          q: 'What happens if a lesson is not confirmed?',
          a: 'The money stays held until tutor and student confirm. Cancellation and dispute conditions are not detailed here: check its bookings page.',
        },
        {
          q: 'What data does it collect?',
          a: 'The ClassGap for Enterprise policy, a few years old, indicates that when you register as a tutor it collects name, email, phone and card data, that it keeps data for the duration of the relationship and the legal periods, and that in one place it sets 18 years and in another 16. That policy may not reflect the current one for private tutors.',
        },
        {
          q: 'How do I delete my account and data?',
          a: 'It is not detailed here: check its privacy policy and help page.',
        },
      ],
      security: {
        says: [
          'It says lesson money is held securely until the lesson is confirmed.',
          'It states it does not check tutors\' compliance with tax obligations, which are theirs.',
          'Its policy indicates it keeps data for the duration of the commercial relationship and the legal periods afterwards.',
        ],
        know: [
          'It collects tutors\' name, email, phone and card data.',
          'The policy known is that of its business version, a few years old, and may not reflect the current one.',
          'The minimum age appears as 18 in one place and 16 in another in that policy.',
          'Its pages give different commission schemes and payout minimums, and the text of its terms is not summarised here.',
          'If you give false data, the platform may deny you present and future access.',
        ],
      },
    },
  },
  tusclasesparticulares: {
    checkedAt: '2026-11-22',
    sources: [
      { label: 'Dar clases particulares (Tusclasesparticulares)', url: 'https://tusclasesparticulares.com/dar-clases-particulares/' },
      { label: 'Condiciones de uso para profesores', url: 'https://tusclasesparticulares.com/informacion/condicionesuso-profesores.aspx' },
      { label: 'Política de datos (Tusclasesparticulares)', url: 'https://tusclasesparticulares.com/informacion/politicadedatos.aspx' },
      { label: 'Ayuda (Tusclasesparticulares)', url: 'https://tusclasesparticulares.com/ayuda/' },
      { label: 'Web oficial (Tusclasesparticulares)', url: 'https://tusclasesparticulares.com/' },
    ],
    es: {
      description:
        'Tusclasesparticulares es un directorio de profesores particulares: publicas anuncios por materia y ubicación, los alumnos te contactan por mensajería y pactáis directamente el precio y el pago, sin que la plataforma cobre comisión por las clases.',
      needs: [
        'Registrarte y publicar un anuncio por materia, con un título de 40 a 130 caracteres y una descripción sin datos de contacto.',
        'Validar tu teléfono por SMS para publicar anuncios gratuitos.',
        'Si operas con nombre de marca, en grupo o con local, registrarte como "centro educativo".',
        'Para el perfil verificado, tener alumnos o exalumnos, una línea móvil de tu región y una foto real y cercana.',
      ],
      consider: [
        'No cobra comisión por las clases: su FAQ dice que lo que ganas es 100 % para ti. La página para profesores añade un asterisco sin explicar junto a "sin comisiones".',
        'Los anuncios gratuitos son limitados (hasta 3), y publicar más cuesta, con un plan anual de 9,95 € según su FAQ.',
        'Hay servicios de pago con renovación automática: anuncio destacado (30 días), profesor verificado (365 días) y paquetes para subir el anuncio. Los precios no figuran en lo que se publica.',
        'No hay devolución en sus servicios, y el saldo prepagado no caduca ni se reembolsa.',
        'La plataforma no interviene en el pago de las clases: lo acordáis tú y el alumno, y no gestiona tus impuestos.',
      ],
      faq: [
        {
          q: '¿Qué es Tusclasesparticulares y cómo funciona?',
          a: 'Un marketplace en línea donde los profesores publican anuncios por materia y ubicación (presencial u online). Los alumnos contactan por mensajería interna o, en algunos casos, piden ver tu teléfono. Tú pones el precio. La plataforma dice que no presta servicios de formación y no responde de la relación de enseñanza.',
        },
        {
          q: '¿Cuánto se gana?',
          a: 'Su portada muestra una estimación de 302 € a la semana, con hipótesis de 20 a 25 horas semanales en capitales de provincia y materias muy demandadas como inglés o matemáticas. Es una cifra de marketing, no una garantía: depende de tu tarifa, tu materia y tu demanda.',
        },
        {
          q: '¿Qué comisiones y costes hay?',
          a: 'Registrarse y publicar hasta 3 anuncios es gratis y no hay comisión por las clases. Un plan anual de 9,95 € permite publicar más anuncios (sus páginas dicen unas veces uno adicional y otras ilimitados). El anuncio destacado y el profesor verificado son suscripciones de pago con renovación automática, y existe un saldo prepagado para anuncios y destacados. Los importes no se publican.',
        },
        {
          q: '¿Cómo se cobra?',
          a: 'Directamente entre profesor y alumno: la plataforma no interviene en el pago de las clases y el precio y el método los acordáis vosotros. Sus propios servicios de pago (suscripciones y saldo) se cobran con tarjeta a través de un procesador de pagos.',
        },
        {
          q: '¿Qué reglas de cuenta hay?',
          a: 'No se permiten correos alternativos para aumentar el número de anuncios, ni datos de contacto en el título, la descripción, la foto o el vídeo, ni copiar textos de otros anuncios, ni mensajes comerciales no solicitados. Los anuncios deben ser de clases, sin venta de productos. Pueden retirar anuncios y suspender o cerrar cuentas por incumplir.',
        },
        {
          q: '¿Qué es el perfil verificado y el programa de confianza?',
          a: 'Según las condiciones, el perfil verificado exige residir en el país de la plataforma, tener una línea móvil de allí y alumnos o exalumnos, y mantiene beneficios si verificas el teléfono por SMS, tienes opiniones y una foto real. Para contactar con alumnos hay que tener activado el programa de confianza, cuyos criterios no se detallan.',
        },
        {
          q: '¿Qué datos recoge y con quién los comparte?',
          a: 'La política de datos (marzo de 2024) cita nombre, correo, teléfono, datos de uso y tarjeta mediante pasarela de pago, y comparte con usuarios con los que te comunicas, proveedores, agencias de publicidad y autoridades. Las condiciones añaden que, al aceptarlas, consientes compartir tus datos de contacto y perfil con otra empresa del sector para llamadas y correos comerciales, que no aparece en la lista de la política.',
        },
        {
          q: '¿Cómo borro mi cuenta y mis datos?',
          a: 'En tu foto de perfil > Configuración > Eliminar mi cuenta. Los servicios de pago deben cancelarse aparte antes de la renovación, y el saldo no se reembolsa. Se retiran tus anuncios, fotos y vídeos, y algunos datos pueden conservarse bloqueados por motivos legales. No se indica un plazo.',
        },
      ],
      security: {
        says: [
          'TUS MEDIA, S.L. figura como responsable del tratamiento de los datos.',
          'Su política reconoce derechos de acceso, rectificación, supresión, limitación, oposición, portabilidad y retirada del consentimiento, y de reclamar ante la autoridad de protección de datos.',
          'Los pagos con tarjeta de sus servicios se procesan a través de un proveedor de pagos externo.',
          'Las opiniones de alumnos se publican tras comprobar que son genuinas y sin contenido inapropiado.',
        ],
        know: [
          'Su FAQ dice que siempre comprueba los diplomas de sus profesores, mientras que sus condiciones dicen que no tiene forma de controlar que sean profesionales.',
          'Las condiciones citan una empresa del sector como destinataria de tus datos para comunicaciones comerciales que no está en la política de privacidad.',
          'La edad mínima aparece como 18 años en un apartado y 16 en otro de su política.',
          'No indica si vende datos, y fija plazos de conservación solo de forma general, por los periodos legales.',
          'Algunos proveedores están fuera de tu región, con transferencias amparadas en un marco de adecuación.',
          'Hay una política aparte para anunciantes que no se resume aquí.',
        ],
      },
    },
    en: {
      description:
        'Tusclasesparticulares is a private tutor directory: you post ads by subject and location, students contact you by messaging and you agree the price and payment directly, with the platform charging no commission on lessons.',
      needs: [
        'Registering and publishing one ad per subject, with a title of 40 to 130 characters and a description without contact details.',
        'Validating your phone by SMS to publish free ads.',
        'If you operate under a brand name, as a group or with premises, registering as an "educational center".',
        'For the verified profile, having students or former students, a mobile line from your region and a real, close-up photo.',
      ],
      consider: [
        'It charges no commission on lessons: its FAQ says what you earn is 100% yours. The tutor page adds an unexplained asterisk next to "no commissions".',
        'Free ads are limited (up to 3), and publishing more costs, with an annual plan of €9.95 according to its FAQ.',
        'There are paid services with automatic renewal: featured ad (30 days), verified tutor (365 days) and packs to bump the ad. The prices are not in what is published.',
        'There is no refund on its services, and the prepaid balance does not expire or get refunded.',
        'The platform does not intervene in lesson payment: you and the student agree it, and it does not manage your taxes.',
      ],
      faq: [
        {
          q: 'What is Tusclasesparticulares and how does it work?',
          a: 'An online marketplace where tutors post ads by subject and location (in person or online). Students contact through internal messaging or, in some cases, ask to see your phone. You set the price. The platform says it provides no training services and is not responsible for the teaching relationship.',
        },
        {
          q: 'How much can you earn?',
          a: 'Its homepage shows an estimate of €302 a week, assuming 20 to 25 hours a week in provincial capitals and in-demand subjects such as English or maths. It is a marketing figure, not a guarantee: it depends on your rate, subject and demand.',
        },
        {
          q: 'What commissions and costs are there?',
          a: 'Registering and publishing up to 3 ads is free and there is no commission on lessons. An annual €9.95 plan lets you publish more ads (its pages say sometimes one extra and other times unlimited). The featured ad and verified tutor are paid subscriptions with automatic renewal, and there is a prepaid balance for ads and featured ads. The amounts are not published.',
        },
        {
          q: 'How do you get paid?',
          a: 'Directly between tutor and student: the platform does not intervene in lesson payment and you agree the price and method. Its own paid services (subscriptions and balance) are charged by card through a payment processor.',
        },
        {
          q: 'What account rules are there?',
          a: 'Alternative emails to increase the number of ads, contact details in the title, description, photo or video, copying other ads\' text and unsolicited commercial messages are not allowed. Ads must be about lessons, with no product sales. They may remove ads and suspend or close accounts for breaches.',
        },
        {
          q: 'What are the verified profile and the trust program?',
          a: 'According to the terms, the verified profile requires living in the platform\'s home country, having a mobile line from there and students or former students, and keeps benefits if you verify your phone by SMS, have reviews and a real photo. To contact students you must have the trust program activated, whose criteria are not detailed.',
        },
        {
          q: 'What data does it collect and who does it share it with?',
          a: 'The data policy (March 2024) cites name, email, phone, usage data and card through a payment gateway, and shares with users you communicate with, providers, advertising agencies and authorities. The terms add that, by accepting them, you consent to sharing your contact and profile data with another company in the sector for commercial calls and emails, which is not in the policy\'s list.',
        },
        {
          q: 'How do I delete my account and data?',
          a: 'In your profile photo > Settings > Delete my account. Paid services must be cancelled separately before renewal, and the balance is not refunded. Your ads, photos and videos are removed, and some data may be kept blocked for legal reasons. No timeline is stated.',
        },
      ],
      security: {
        says: [
          'TUS MEDIA, S.L. is named as the data controller.',
          'Its policy recognises rights of access, rectification, erasure, restriction, objection, portability and withdrawal of consent, and to complain to the data protection authority.',
          'Card payments for its services are processed through an external payment provider.',
          'Student reviews are published after checking they are genuine and without inappropriate content.',
        ],
        know: [
          'Its FAQ says it always checks its tutors\' diplomas, while its terms say it has no way of checking they are professionals.',
          'The terms cite a company in the sector as a recipient of your data for commercial communications that is not in the privacy policy.',
          'The minimum age appears as 18 in one section and 16 in another of its policy.',
          'It does not say whether it sells data, and sets retention periods only generally, for legal periods.',
          'Some providers are outside your region, with transfers covered by an adequacy framework.',
          'There is a separate policy for advertisers that is not summarised here.',
        ],
      },
    },
  },
  testio: {
    checkedAt: '2026-11-22',
    sources: [
      { label: 'Conviértete en tester (test IO)', url: 'https://test.io/company/become-a-tester' },
      { label: 'Pago por informe de bug (Academia test IO)', url: 'https://academy.test.io/en/articles/2659032-bug-report-payout' },
      { label: 'Cómo se cobra con test IO (Academia)', url: 'https://academy.test.io/en/articles/7958032-how-to-make-money-with-test-io' },
      { label: 'Políticas para testers (test IO)', url: 'https://test.io/policies-testers' },
      { label: 'Privacidad de datos (test IO)', url: 'https://test.io/dataprivacy' },
      { label: 'Rechazos de bugs y disputas (Academia)', url: 'https://academy.test.io/en/articles/2541994-bug-rejections-dispute-feature' },
    ],
    es: {
      description:
        'test IO es una plataforma de pruebas de apps y webs con testers freelance: participas en ciclos de pruebas cortos, informas de errores (bugs) y se te paga por los informes aprobados, según su tipo y gravedad.',
      needs: [
        'Un ordenador y, idealmente, un dispositivo móvil para las pruebas.',
        'Una cuenta bancaria o de PayPal para cobrar.',
        'Aceptar el acuerdo de confidencialidad con test IO (y, a veces, con el cliente) y mantener en secreto lo que descubres y los datos de acceso.',
        'Firmar un acuerdo de confidencialidad adicional para ciertas pruebas de hardware, porque algunos dispositivos son prototipos.',
      ],
      consider: [
        'Solo cobras por los informes de bugs aprobados por el líder del equipo, y la cantidad depende del tipo y la gravedad: su web habla de hasta 50 $ por los más valiosos.',
        'Hay un bono del 10 % solo si el cliente revisa a mano los bugs del ciclo; si se aceptan automáticamente, cobras solo la base.',
        'Los ciclos suelen durar unas 24 horas, a veces solo de 2 a 8, y puedes aceptar o rechazar pruebas sin penalización.',
        'El pago es mensual: lo ganado en un mes va a la factura de ese mes, que se solicita en la ventana del mes siguiente.',
        'Los informes no legítimos o mal documentados se rechazan, y no se pueden borrar los rechazados.',
      ],
      faq: [
        {
          q: '¿Qué es test IO y cómo funciona?',
          a: 'Una plataforma de pruebas con testers freelance. Aceptas un ciclo de pruebas, buscas errores en la app o web según las instrucciones, envías informes de bugs y un líder del equipo los revisa antes de que el cliente los acepte o rechace. También hay otras tareas, como reproducciones y casos de prueba, que se pagan de forma distinta.',
        },
        {
          q: '¿Cuánto se paga?',
          a: 'Depende del tipo de bug y de su gravedad: cada prueba tiene una tabla de pagos en su resumen. Su web dice que los bugs más valiosos pagan hasta 50 $. Solo se paga lo que aprueba el líder del equipo. Sus artículos sobre ingresos son promocionales y las cantidades pueden haber cambiado.',
        },
        {
          q: '¿Cómo y cuándo se cobra?',
          a: 'Necesitas una cuenta bancaria o PayPal. El pago es mensual: lo ganado en una prueba va a la factura del mes en que se hizo, y esa factura se solicita en la ventana del mes siguiente. El mínimo de cobro y las comisiones no se detallan aquí: consúltalos en tu panel.',
        },
        {
          q: '¿Qué es el bono del 10 %?',
          a: 'Recibes un 10 % extra solo si el cliente revisa manualmente los bugs del ciclo. Si los bugs se aceptan automáticamente, cobras solo el pago base, y una rebaja de la gravedad por parte del cliente puede afectar al bono, aunque no al pago base.',
        },
        {
          q: '¿Qué pasa si rechazan mi informe?',
          a: 'Los informes que no son legítimos o no están bien documentados se rechazan, y puedes recurrir con la función de disputa. Puedes borrar un informe solo antes de que lo revise el líder del equipo, y los rechazados no se pueden borrar.',
        },
        {
          q: '¿Qué reglas de cuenta hay?',
          a: 'Hay que mantener la confidencialidad de lo que descubres y de los datos de acceso, y firmar el NDA con test IO. La regla de una cuenta por persona, la edad mínima, el uso de IA y la propiedad de los informes no se detallan aquí: consúltalos en sus términos para testers.',
        },
        {
          q: '¿Qué datos recoge?',
          a: 'Su página de privacidad lista los datos personales de los testers que se necesitan para el contrato, los pagos y las comprobaciones de antiblanqueo. Los datos se borran cuando ya no hacen falta o termina el plazo legal.',
        },
        {
          q: '¿Cómo borro mi cuenta y mis datos?',
          a: 'Desde la pestaña Cuenta de la interfaz de tester. Según su FAQ, eso borra también la información personal, aunque las facturas se conservan durante un plazo legal.',
        },
      ],
      security: {
        says: [
          'Su política de privacidad dice que los datos personales se borran cuando ya no son necesarios para prestar o terminar el servicio, o cuando acaba el plazo legal de conservación.',
          'Permite borrar la cuenta desde la interfaz de tester, con borrado de la información personal.',
          'Sus términos para testers exigen confidencialidad sobre lo descubierto y sobre los datos de acceso.',
        ],
        know: [
          'Recoge datos personales para el contrato, los pagos y las comprobaciones de antiblanqueo.',
          'Las facturas se conservan durante un plazo legal incluso si borras la cuenta.',
          'Los términos para testers, la propiedad de los informes, la regla de cuenta única y las normas sobre IA no se resumen aquí.',
          'Algunas de las páginas en que se basa esta ficha son de fechas distintas, y los pagos pueden haber cambiado.',
        ],
      },
    },
    en: {
      description:
        'test IO is an app and website testing platform with freelance testers: you take part in short test cycles, report bugs and are paid for approved reports, according to their type and severity.',
      needs: [
        'A computer and, ideally, a mobile device for testing.',
        'A bank or PayPal account to get paid.',
        'Accepting the non-disclosure agreement with test IO (and sometimes with the customer) and keeping what you find and login details confidential.',
        'Signing an additional non-disclosure agreement for certain hardware tests, because some devices are prototypes.',
      ],
      consider: [
        'You are paid only for bug reports approved by the team leader, and the amount depends on type and severity: its site talks about up to $50 for the most valuable.',
        'There is a 10% bonus only if the customer manually reviews the cycle\'s bugs; if they are auto-accepted, you receive only the base.',
        'Cycles usually last about 24 hours, sometimes only 2 to 8, and you can accept or decline tests without penalty.',
        'Payment is monthly: what you earn in a month goes on that month\'s bill, which is requested in the following month\'s window.',
        'Non-legitimate or poorly documented reports are rejected, and rejected ones cannot be deleted.',
      ],
      faq: [
        {
          q: 'What is test IO and how does it work?',
          a: 'A testing platform with freelance testers. You accept a test cycle, look for errors in the app or site following the instructions, submit bug reports and a team leader reviews them before the customer accepts or rejects them. There are also other tasks, such as reproductions and test cases, that pay differently.',
        },
        {
          q: 'How much does it pay?',
          a: 'It depends on the bug type and severity: each test has a payout table in its overview. Its site says the most valuable bugs pay up to $50. Only what the team leader approves is paid. Its articles on earning are promotional and amounts may have changed.',
        },
        {
          q: 'How and when do you get paid?',
          a: 'You need a bank account or PayPal. Payment is monthly: what you earn in a test goes on the bill for the month it took place, and that bill is requested in the following month\'s window. The payout minimum and fees are not detailed here: check them in your dashboard.',
        },
        {
          q: 'What is the 10% bonus?',
          a: 'You receive an extra 10% only if the customer manually reviews the cycle\'s bugs. If bugs are auto-accepted, you receive only the base payout, and a severity downgrade by the customer can affect the bonus, though not the base payment.',
        },
        {
          q: 'What happens if my report is rejected?',
          a: 'Reports that are not legitimate or are poorly documented are rejected, and you can contest with the dispute feature. You can delete a report only before the team leader reviews it, and rejected ones cannot be deleted.',
        },
        {
          q: 'What account rules are there?',
          a: 'You must keep what you find and login details confidential, and sign the NDA with test IO. The one-account rule, minimum age, AI use and report ownership are not detailed here: check its tester terms.',
        },
        {
          q: 'What data does it collect?',
          a: 'Its privacy page lists the testers\' personal data needed for the contract, payouts and anti-money-laundering screening. Data is deleted when no longer needed or the legal period ends.',
        },
        {
          q: 'How do I delete my account and data?',
          a: 'From the Account tab of the tester interface. According to its FAQ, that also deletes personal information, although invoices are kept for a legal period.',
        },
      ],
      security: {
        says: [
          'Its privacy policy says personal data is deleted when no longer needed to provide or end the service, or when the legal retention period ends.',
          'It lets you delete the account from the tester interface, with deletion of personal information.',
          'Its tester terms require confidentiality about what is found and about login details.',
        ],
        know: [
          'It collects personal data for the contract, payouts and anti-money-laundering screening.',
          'Invoices are kept for a legal period even if you delete the account.',
          'The tester terms, report ownership, the one-account rule and AI rules are not summarised here.',
          'Some of the pages this page is based on are from different dates, and payouts may have changed.',
        ],
      },
    },
  },
  userlytics: {
    checkedAt: '2026-11-22',
    sources: [
      { label: 'Tests UX pagados (Userlytics)', url: 'https://www.userlytics.com/user-experience-research/paid-ux-testing/' },
      { label: 'Preguntas frecuentes para testers (Userlytics)', url: 'https://www.userlytics.com/user-experience-research/paid-ux-testing/frequently-asked-questions-testers/' },
      { label: 'Términos de servicio para testers (Userlytics)', url: 'https://www.userlytics.com/user-experience-research/legal-resources/terms-of-service-testers/' },
      { label: 'Política de privacidad para testers (Userlytics)', url: 'https://www.userlytics.com/user-experience-research/privacy-policy-testers/' },
      { label: 'Política de privacidad (Userlytics)', url: 'https://www.userlytics.com/privacy-policy' },
    ],
    es: {
      description:
        'Userlytics es una plataforma de pruebas de usabilidad remotas: pruebas una web, app o prototipo hablando en voz alta mientras se graba tu pantalla y tu voz, y cobras una recompensa por cada estudio completado.',
      needs: [
        'Marcar que tienes 16 años o más en el registro; sus términos hablan de la edad legal o permiso de un progenitor.',
        'Un micrófono y, para algunos estudios, una cámara web.',
        'Un ordenador con Windows 7 o superior o macOS reciente, con 4 GB de RAM, 5 GB libres y conexión ADSL o mejor.',
        'Una cuenta de PayPal: es el método de cobro.',
      ],
      consider: [
        'La recompensa por estudio va de unos 10 a 50 $ según su página, con pruebas de 20 a 40 minutos, y las invitaciones son aleatorias y limitadas.',
        'Sus páginas no coinciden en el plazo de pago: cada 15 días tras la aprobación del cliente, o como máximo 30 días tras completar la prueba.',
        'Pueden no pagarte por perfil incorrecto, mala configuración, cuentas duplicadas, pruebas de baja calidad, estudios caducados o informes incompletos.',
        'Cedes de forma irrevocable la propiedad del vídeo y audio de las grabaciones, y aceptas que se usen para entrenar sistemas de IA.',
        'Pueden usar fragmentos de tus grabaciones como muestras para clientes potenciales o en marketing.',
      ],
      faq: [
        {
          q: '¿Qué es Userlytics y cómo funciona?',
          a: 'Una plataforma de pruebas de usabilidad remotas. Te invitan a estudios, pruebas una web, app o prototipo hablando en voz alta, y grabas pantalla y audio (en algunos estudios, también cámara). Los clientes puntúan a los testers, y las respuestas deshonestas en los filtros pueden llevar a malas valoraciones y a no recibir más invitaciones.',
        },
        {
          q: '¿Cuánto se paga?',
          a: 'Su página dice "incentivo por estudio" de 10 a 50 $, con pruebas de 20 a 40 minutos. No se indica otra cifra y no hay garantía de invitaciones.',
        },
        {
          q: '¿Cómo y cuándo se cobra?',
          a: 'Por PayPal. Su FAQ dice que las pruebas aprobadas se pagan una vez cada 15 días tras la aprobación del cliente, mientras que sus términos hablan de un máximo de 30 días tras completar la prueba. El mínimo de cobro y las comisiones no se indican. Pagan en dólares, y en euros según sus términos a quienes están en la región correspondiente.',
        },
        {
          q: '¿Qué equipo necesito?',
          a: 'Según sus términos: conexión ADSL o mejor, webcam y micrófono operativos, procesador Intel i3 de doble núcleo, 4 GB de RAM, 5 GB de disco, Windows 7 de 64 bits o macOS 10.9, un correo válido y una cuenta de PayPal. Su FAQ habla de macOS 10.11 o superior, y de cámara solo en algunos estudios.',
        },
        {
          q: '¿Qué reglas de cuenta hay?',
          a: 'Una cuenta por persona: los duplicados pueden suponer la retirada de cuentas y pagos y un bloqueo permanente. Hay que seguir las tareas, hablar en voz alta, vestir de forma apropiada, no compartir el material probado, no contactar directamente con clientes y mantener la confidencialidad. No puedes cambiar tu correo: hay que contactar con soporte.',
        },
        {
          q: '¿Quién ve mis grabaciones y qué datos recogen?',
          a: 'Los clientes ven tu perfil demográfico, no tu nombre completo, según su FAQ. Recoge nombre, correo, edad, ubicación aproximada, datos demográficos, grabaciones de pantalla y audio, expresiones faciales si se usa la cámara, respuestas, observaciones de comportamiento e identificadores del dispositivo y de fraude.',
        },
        {
          q: '¿Cómo borro mi cuenta y mis datos?',
          a: 'No se indica un procedimiento de borrado de cuenta. Su política reconoce derechos de acceso, rectificación, supresión, limitación, portabilidad y oposición, con respuesta en un mes, por correo al contacto de privacidad. Para los estudios, el responsable de esos datos es el cliente.',
        },
      ],
      security: {
        says: [
          'Userlytics figura como responsable del tratamiento de los datos de panelistas, y los clientes como responsables de los datos de sus estudios.',
          'Su página dice contar con certificación ISO 27001 y avisar de brechas en 72 horas cuando la ley lo exija.',
          'Reconoce derechos de acceso, rectificación, supresión, limitación, portabilidad, oposición y retirada del consentimiento, con respuesta en un mes.',
          'Dice que los clientes ven el perfil demográfico del tester, no su nombre completo.',
        ],
        know: [
          'Sus términos dicen que cedes de forma irrevocable la propiedad de los derechos del vídeo y el audio, y que el feedback se cede sin contraprestación adicional.',
          'Aceptas que los datos de las pruebas se usen para entrenar o mejorar modelos de IA, y puede usar partes de las grabaciones como muestras para clientes o en marketing.',
          'No indica plazos de conservación específicos para testers, solo criterios generales y hasta diez años para registros contables.',
          'Sus páginas describen de forma distinta quién controla las grabaciones: la política habla del cliente como responsable, y los términos transfieren la propiedad a Userlytics.',
          'También difieren en la edad mínima, el plazo de pago, el sistema operativo mínimo y el nombre de la empresa.',
          'Los datos pueden tratarse fuera de tu región, con un marco de transferencias y cláusulas contractuales tipo.',
        ],
      },
    },
    en: {
      description:
        'Userlytics is a remote usability testing platform: you test a website, app or prototype speaking aloud while your screen and voice are recorded, and receive a reward for each completed study.',
      needs: [
        'Ticking that you are 16 or older at sign-up; its terms talk about legal age or a parent\'s permission.',
        'A microphone and, for some studies, a webcam.',
        'A computer with Windows 7 or later or a recent macOS, with 4 GB of RAM, 5 GB free and ADSL or better.',
        'A PayPal account: it is the payout method.',
      ],
      consider: [
        'The reward per study ranges from about $10 to $50 according to its page, with tests of 20 to 40 minutes, and invitations are random and limited.',
        'Its pages do not match on payment timing: every 15 days after client approval, or at most 30 days after completing the test.',
        'They may not pay for an incorrect profile, poor setup, duplicate accounts, substandard testing, expired studies or incomplete reports.',
        'You irrevocably assign ownership of the video and audio of recordings, and agree they may be used to train AI systems.',
        'They may use portions of your recordings as samples for potential clients or in marketing.',
      ],
      faq: [
        {
          q: 'What is Userlytics and how does it work?',
          a: 'A remote usability testing platform. You are invited to studies, test a website, app or prototype speaking aloud, and record screen and audio (in some studies, also camera). Clients rate testers, and dishonest answers in screeners can lead to poor ratings and no more invitations.',
        },
        {
          q: 'How much does it pay?',
          a: 'Its page says an "incentive per study" of $10 to $50, with tests of 20 to 40 minutes. No other figure is stated and there is no guarantee of invitations.',
        },
        {
          q: 'How and when do you get paid?',
          a: 'By PayPal. Its FAQ says approved tests are paid once every 15 days after client approval, while its terms talk about a maximum of 30 days after completing the test. The payout minimum and fees are not stated. They pay in dollars, and in euros according to its terms for those in the corresponding region.',
        },
        {
          q: 'What equipment do I need?',
          a: 'According to its terms: ADSL or better, working webcam and microphone, an Intel i3 dual-core processor, 4 GB of RAM, 5 GB of disk, 64-bit Windows 7 or macOS 10.9, a valid email and a PayPal account. Its FAQ talks about macOS 10.11 or later, and camera only in some studies.',
        },
        {
          q: 'What account rules are there?',
          a: 'One account per person: duplicates can mean removal of accounts and payments and a permanent ban. You must follow the tasks, speak aloud, dress appropriately, not share the tested material, not contact clients directly and keep confidentiality. You cannot change your email: you must contact support.',
        },
        {
          q: 'Who sees my recordings and what data do they collect?',
          a: 'Clients see your demographic profile, not your full name, according to its FAQ. It collects name, email, age, approximate location, demographics, screen and audio recordings, facial expressions if the camera is used, responses, behavioural observations and device and fraud identifiers.',
        },
        {
          q: 'How do I delete my account and data?',
          a: 'No account deletion procedure is stated. Its policy recognises rights of access, rectification, erasure, restriction, portability and objection, with a reply within a month, by email to the privacy contact. For studies, the controller of that data is the client.',
        },
      ],
      security: {
        says: [
          'Userlytics is named as the controller of panelist data, and clients as controllers of their study data.',
          'Its page says it has ISO 27001 certification and notifies breaches within 72 hours when the law requires.',
          'It recognises rights of access, rectification, erasure, restriction, portability, objection and withdrawal of consent, with a reply within a month.',
          'It says clients see the tester\'s demographic profile, not their full name.',
        ],
        know: [
          'Its terms say you irrevocably assign ownership of the rights in the video and audio, and that feedback is assigned for no additional consideration.',
          'You agree test data may be used to train or improve AI models, and it may use parts of recordings as samples for clients or in marketing.',
          'It sets no tester-specific retention periods, only general criteria and up to ten years for accounting records.',
          'Its pages describe differently who controls recordings: the policy talks about the client as controller, and the terms transfer ownership to Userlytics.',
          'They also differ on minimum age, payment timing, minimum operating system and the company name.',
          'Data may be processed outside your region, with a transfer framework and standard contractual clauses.',
        ],
      },
    },
  },
  testbirds: {
    checkedAt: '2026-11-22',
    sources: [
      { label: 'Preguntas frecuentes para testers (Testbirds Nest)', url: 'https://nest.testbirds.com/faq/category/list' },
      { label: 'Aviso de privacidad y cookies (Testbirds)', url: 'https://www.testbirds.com/en/testbirds-privacy-cookies-notice/' },
      { label: 'Código de conducta (Testbirds)', url: 'https://www.testbirds.com/en/about-us/code-of-conduct/' },
      { label: 'Información legal (Testbirds)', url: 'https://www.testbirds.com/en/legal/' },
      { label: 'Web oficial (Testbirds)', url: 'https://www.testbirds.com/' },
    ],
    es: {
      description:
        'Testbirds es una plataforma de pruebas colaborativas: los testers ("Birds") se registran en el Nest, completan su perfil y sus dispositivos, y reciben invitaciones por correo a pruebas pagadas de usabilidad, bugs y entrevistas remotas para clientes.',
      needs: [
        'Un correo permanente (los correos desechables se eliminan), un perfil básico y uno avanzado, y al menos un dispositivo real registrado: no se aceptan máquinas virtuales.',
        'Superar un test de entrada, que no se paga, antes de acceder a las pruebas pagadas.',
        'Un número de identificación fiscal para cobrar: dicen que no pueden pagar lo ganado sin él.',
        'Una cuenta bancaria o de PayPal para cobrar.',
      ],
      consider: [
        'Las pruebas de usabilidad tienen un pago fijo indicado en cada prueba (de unos 10 a 50 € o más según el FAQ), y los tests de bugs pagan por bug único (de unos 1 € a 5 €). Son cifras de referencia y se cobra tras aprobar el informe.',
        'El mínimo de cobro es de 6 €, solo cuentan los importes aprobados hace más de dos días y se puede pedir un pago cada 48 horas.',
        'Los pagos se hacen a fin de mes y pueden tardar de 30 a 40 días desde la solicitud, con comisiones de PayPal o bancarias según el método.',
        'Los informes se aprueban, se devuelven para revisión o se rechazan, y llegar tarde o enviar informes incompletos puede dar cero puntos o el rechazo.',
        'Usar IA para generar comentarios en una prueba está estrictamente prohibido, y varias cuentas se consideran trampa y se borran.',
      ],
      faq: [
        {
          q: '¿Qué es Testbirds y cómo funciona?',
          a: 'Una plataforma de pruebas colaborativas. Te registras, completas el perfil y registras tus dispositivos, y recibes invitaciones por correo según el dispositivo y el perfil. Te apuntas a una prueba (por orden de llegada, con suplentes), la haces normalmente en uno o dos días y un revisor aprueba tu informe o pide cambios.',
        },
        {
          q: '¿Cuánto se paga?',
          a: 'Depende de cada prueba. Su FAQ habla de pagos fijos por prueba de usabilidad (de unos 10 a 50 € o más según la complejidad), de entre 1 y 5 € por bug según la gravedad, y de una regla orientativa de unos 10 € por hora o más. Las entrevistas remotas pagan bastante más por hora. No hay garantía de invitaciones.',
        },
        {
          q: '¿Cómo y cuándo se cobra?',
          a: 'Por transferencia bancaria o PayPal, en euros. El mínimo es de 6 €, solo se pagan importes aprobados hace más de dos días, y se puede pedir un pago cada 48 horas. Los pagos se hacen a fin de mes y pueden tardar de 30 a 40 días desde la solicitud. El pago por transferencia puede ser más lento.',
        },
        {
          q: '¿Qué comisiones o impuestos hay?',
          a: 'PayPal descuenta su propia comisión de recepción, y puede haber comisiones de terceros y de conversión de divisa. Trabajas como autónomo, sin contrato laboral ni seguro, y eres responsable de tus impuestos. Para pagar hace falta tu número de identificación fiscal, y Testbirds comunica datos a las autoridades fiscales según la normativa europea.',
        },
        {
          q: '¿Qué reglas de cuenta hay?',
          a: 'Una cuenta por persona: varias se consideran trampa y se borran, con posibles acciones legales. No se pueden compartir cuentas ni hacer una prueba junto a un amigo. Está estrictamente prohibido usar IA para generar comentarios. Faltar a una prueba en la que te apuntaste puede excluirte temporalmente de invitaciones o incluso bloquearte.',
        },
        {
          q: '¿Qué pasa si rechazan mi informe?',
          a: 'Hay tres resultados: aceptado, "necesita revisión" (el revisor indica qué falta) y rechazado, que normalmente solo ocurre si envías el informe tarde o repetidamente incompleto. Una vez enviado, no puedes editarlo salvo que Testbirds lo reabra. Pierdes los puntos de experiencia si el informe se declina.',
        },
        {
          q: '¿Cómo borro mi cuenta y mis datos?',
          a: 'Primero contacta con el equipo de la comunidad. Después: iniciar sesión, tu nombre de usuario, Ajustes, "Eliminar cuenta" abajo a la derecha y confirmar. No se puede deshacer, se borra toda la información personal y tu trabajo pasa a un usuario "Anónimo". Hay un modo silencioso como alternativa, y para eliminar hace falta un saldo de 6 € o más pendiente de cobrar.',
        },
      ],
      security: {
        says: [
          'Su FAQ dice que los clientes ven los informes y bugs, pero nunca tus datos personales, y que en las entrevistas remotas solo se comparten datos personales si es imprescindible y con tu permiso.',
          'Su política reconoce derechos de acceso, rectificación, supresión, limitación, oposición y portabilidad, con respuesta en un mes.',
          'Dice que el consentimiento de cookies y analítica es voluntario y que el boletín es de doble confirmación.',
          'Su código de conducta compromete a informar a los trabajadores sobre las normas fiscales.',
        ],
        know: [
          'Su FAQ dice que tus datos personales nunca se darán a terceros, pero su política de privacidad lista proveedores como herramientas de marketing, analítica y redes sociales, y menciona posibles transferencias fuera de la UE.',
          'La política no nombra con claridad qué entidad del grupo es responsable de los datos de los testers.',
          'La política es de marzo de 2023, no lista los datos específicos de testers (pago, número fiscal, documentos) y puede estar desactualizada.',
          'No se detallan aquí los términos y condiciones para testers ni quién es el dueño de los informes que entregas.',
          'Sus páginas muestran direcciones de correo oficiales distintas y advierten de estafadores que se hacen pasar por la empresa.',
          'Sus puntos de experiencia y de comunidad son puntos no monetarios.',
        ],
      },
    },
    en: {
      description:
        'Testbirds is a crowdtesting platform: testers ("Birds") register on the Nest, complete their profile and devices, and receive email invitations to paid usability tests, bug tests and remote interviews for clients.',
      needs: [
        'A permanent email (throwaway emails are deleted), a basic and an advanced profile, and at least one real registered device: virtual machines are not accepted.',
        'Passing an entry test, which is unpaid, before accessing paid tests.',
        'A tax identification number to get paid: they say they cannot pay out what you earned without it.',
        'A bank or PayPal account to get paid.',
      ],
      consider: [
        'Usability tests have a fixed payment stated in each test (from about €10 to €50 or more according to the FAQ), and bug tests pay per unique bug (from about €1 to €5). They are reference figures and you are paid after the report is approved.',
        'The payout minimum is €6, only amounts approved more than two days ago count and you can request one payout every 48 hours.',
        'Payments are made at the end of the month and can take 30 to 40 days from the request, with PayPal or bank fees depending on the method.',
        'Reports are approved, returned for review or declined, and being late or submitting incomplete reports can give zero points or a rejection.',
        'Using AI to generate feedback on a test is strictly prohibited, and multiple accounts are considered cheating and are deleted.',
      ],
      faq: [
        {
          q: 'What is Testbirds and how does it work?',
          a: 'A crowdtesting platform. You register, complete your profile and register your devices, and receive email invitations based on device and profile. You sign up for a test (first come first served, with back-ups), do it usually in one or two days and a reviewer approves your report or asks for changes.',
        },
        {
          q: 'How much does it pay?',
          a: 'It depends on each test. Its FAQ talks about fixed payments per usability test (from about €10 to €50 or more depending on complexity), between €1 and €5 per bug depending on severity, and a rule of thumb of about €10 an hour or more. Remote interviews pay a lot more per hour. There is no guarantee of invitations.',
        },
        {
          q: 'How and when do you get paid?',
          a: 'By bank transfer or PayPal, in euros. The minimum is €6, only amounts approved more than two days ago are paid, and you can request one payout every 48 hours. Payments are made at the end of the month and can take 30 to 40 days from the request. Bank transfer can be slower.',
        },
        {
          q: 'What fees or taxes are there?',
          a: 'PayPal deducts its own receiving fee, and there may be third-party and currency conversion fees. You work as a freelancer, with no work contract or insurance, and are responsible for your taxes. Your tax identification number is needed to pay, and Testbirds transmits data to tax authorities under European regulations.',
        },
        {
          q: 'What account rules are there?',
          a: 'One account per person: several are considered cheating and are deleted, with possible legal action. Accounts cannot be shared nor tests done together with a friend. Using AI to generate feedback is strictly prohibited. Missing a test you signed up for can exclude you temporarily from invitations or even get you banned.',
        },
        {
          q: 'What happens if my report is rejected?',
          a: 'There are three outcomes: accepted, "needs review" (the reviewer states what is missing) and declined, which usually only happens if you submit the report late or repeatedly incomplete. Once submitted, you cannot edit it unless Testbirds reopens it. You lose experience points if the report is declined.',
        },
        {
          q: 'How do I delete my account and data?',
          a: 'First contact the community team. Then: log in, your username, Settings, "Delete Account" at the bottom right and confirm. It cannot be undone, all personal information is deleted and your work is reassigned to an "Anonymous" user. There is a silent mode as an alternative, and deleting requires a pending balance of €6 or more to be paid out.',
        },
      ],
      security: {
        says: [
          'Its FAQ says clients see reports and bugs, but never your personal details, and that in remote interviews personal data is shared only if absolutely necessary and with your permission.',
          'Its policy recognises rights of access, rectification, erasure, restriction, objection and portability, with a reply within a month.',
          'It says consent for cookies and analytics is voluntary and that the newsletter is double opt-in.',
          'Its code of conduct commits to informing workers about tax rules.',
        ],
        know: [
          'Its FAQ says your personal data will never be given to third parties, but its privacy policy lists providers such as marketing, analytics and social media tools, and mentions possible transfers outside the EU.',
          'The policy does not clearly name which group entity is responsible for testers\' data.',
          'The policy is from March 2023, does not list tester-specific data (payment, tax number, documents) and may be outdated.',
          'The terms and conditions for testers and who owns the reports you deliver are not detailed here.',
          'Its pages show different official email addresses and warn of scammers posing as the company.',
          'Its experience and community points are non-monetary points.',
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
