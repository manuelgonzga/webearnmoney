import { getAppBySlug } from '@/data/methods';
import { AppLogo } from './AppLogo';
import { TrackedAffiliateLink } from './TrackedAffiliateLink';
import { canarina } from '@/lib/fonts';
import { HighlightedText } from './HighlightedText';

type Locale = 'es' | 'en';

const YOUTUBE_URL = 'https://www.youtube.com/@extraearningsco';
const TOTAL_STEPS = 8;

/** Texto con marcas: **negrita**, ++negrita verde++ y [texto](blog:slug) para enlazar a un artículo. */
function Rich({ text, locale }: { text: string; locale: Locale }) {
  return (
    <>
      {text.split(/(\*\*.+?\*\*|\+\+.+?\+\+|\[.+?\]\(blog:[a-z0-9-]+\))/g).map((part, i) => {
        if (part.startsWith('**')) {
          return <strong key={i} className="font-semibold text-gray-900 dark:text-gray-100">{part.slice(2, -2)}</strong>;
        }
        if (part.startsWith('++')) {
          return <strong key={i} className="font-semibold text-emerald-600 dark:text-emerald-400">{part.slice(2, -2)}</strong>;
        }
        const link = part.match(/^\[(.+?)\]\(blog:([a-z0-9-]+)\)$/);
        if (link) {
          return (
            <a key={i} href={`/${locale}/blog/${link[2]}`} className="font-semibold text-emerald-600 dark:text-emerald-400 underline underline-offset-2 hover:no-underline">
              {link[1]}
            </a>
          );
        }
        return <span key={i}>{part}</span>;
      })}
    </>
  );
}

type Section = {
  heading: string;
  paragraphs?: string[];
  list?: string[];
  /** Apps (slug de methods.ts) con su descripción, mostradas como tarjetas tras los párrafos. */
  apps?: { slug: string; desc: string }[];
  /** Párrafos que van después de las tarjetas de apps. */
  after?: string[];
  /** Aviso destacado (p. ej. descargo de responsabilidad), mostrado tras los párrafos. */
  notice?: string;
};

type Step = {
  title: string;
  /** Palabras del título que se pintan en verde. */
  keywords: string[];
  /** Título corto para el índice. */
  short: string;
  intro: string[];
  sections: Section[];
};

type Copy = {
  indexTitle: string;
  indexSub: string;
  soon: string;
  stepWord: string;
  back: string;
  createAccount: (name: string) => string;
  videoText: (n: number) => string;
  videoButton: string;
  steps: Step[];
};

const copy: Record<Locale, Copy> = {
  es: {
    indexTitle: 'Los 8 pasos de la guía',
    indexSub: 'Ve directo al paso que quieras.',
    soon: 'Próximamente',
    stepWord: 'Paso',
    back: '↑ Volver a los pasos',
    createAccount: (name) => `Crear cuenta en ${name}`,
    videoText: () => '¿Quieres ver cómo funcionan por dentro? En mi canal de YouTube te lo enseño.',
    videoButton: 'Ver mi canal →',
    steps: [
      {
        title: 'Paso 1: cobra por algo que ya tienes 📶',
        keywords: ['ya', 'tienes'],
        short: 'Cobra por algo que ya tienes',
        intro: [
          '¡Empezamos! Este es el primer método de la guía, y te aviso desde ya: es con el que **menos vas a cobrar**. Pero también es el único en el que ++no tienes que hacer literalmente nada++.',
          'Por eso lo ponemos primero: se monta en un par de minutos, es gratis y empieza a trabajar para ti desde ya.',
        ],
        sections: [
          {
            heading: '¿Qué son estas aplicaciones?',
            paragraphs: [
              'Se llaman aplicaciones de **ancho de banda compartido**. Hay empresas que necesitan usar conexiones a internet de personas normales y corrientes para cosas como comparar precios, comprobar que sus anuncios se ven bien en distintos países o recopilar datos de mercado. Y en lugar de montar todo eso por su cuenta, pagan a usuarios como tú por usar una parte de su conexión.',
              'Es decir: **te pagan por prestar internet que no estás usando**. Tú no tienes que hacer ninguna tarea, ni mirar anuncios, ni rellenar nada.',
            ],
          },
          {
            heading: '¿Cómo funcionan?',
            paragraphs: [
              'Es muy sencillo: instalas la aplicación, inicias sesión y **se queda sola abierta en segundo plano, sin que tengas que hacer nada**. Mientras tanto, tú sigues navegando, jugando o viendo series como siempre, **sin tener que estar pendiente**. La app va sumando saldo y, cuando llegas a un mínimo, puedes cobrarlo.',
              'Solo usan tu conexión: no necesitan acceder a tus archivos ni a tus cuentas. Eso sí, consumen algo de datos, así que lo ideal es tenerlas en un equipo conectado a una wifi sin límite de datos.',
              '**Mi recomendación:** instálalas en los dispositivos que **tengas encendidos la mayor parte del día**, y **ponlas también en el ordenador que uses en tu día a día**. Hay una razón para esto que entenderás en el **paso 4**, así que de momento hazme caso. 😉',
            ],
          },
          {
            heading: '¿Cuánto se gana?',
            paragraphs: [
              'Entre ++1 y 10 $ al mes++. Sé que es poco, y por eso quiero que recuerdes una cosa: es **el primer paso de la guía y en el que menos se gana**. Pero es dinero que entra sin mover un dedo, y en los pasos siguientes subimos de nivel.',
              'Además, puedes **conectar más de un dispositivo** en cada una de estas aplicaciones: el ordenador, el portátil, otro equipo que tengas en casa... Cuantos más conectes, más puedes sacar.',
              'Lo que cobres también **depende de tu ubicación**: según el país en el que estés y tu conexión, unas personas sacarán más y otras menos.',
            ],
          },
          {
            heading: 'Las dos que te recomiendo',
            paragraphs: ['Mi consejo es que **instales las dos**. Así aprovechas al máximo tu conexión y sumas lo de ambas.'],
            apps: [
              { slug: 'honeygain', desc: 'La más conocida de este tipo de apps. Instalas, inicias sesión y te olvidas.' },
              { slug: 'bytelixir', desc: 'La segunda que uso. Funciona igual y se puede tener al mismo tiempo que Honeygain.' },
            ],
            after: [
              'Déjalas funcionando **al menos hasta que termine la guía**. Si pasado ese tiempo ves que en tu país no merece la pena, las quitas sin problema y no habrás perdido nada.',
              'Y un detalle importante: aunque den poco, esto es una **parte clave de la rutina**. En el **paso 4** te explicaré por qué te va a venir tan bien tener estas dos montadas e instaladas.',
            ],
          },
        ],
      },
      {
        title: 'Paso 2: cobra por dar tu opinión 📱',
        keywords: ['opinión'],
        short: 'Cobra por dar tu opinión',
        intro: [
          'Si el primero era el de no hacer nada, este es el siguiente nivel: **aquí ya participas tú**, pero sin esfuerzo y sin horarios. Es un método pensado para aprovechar esos ++ratos muertos++ que todos tenemos a lo largo del día.',
        ],
        sections: [
          {
            heading: '¿Qué son estas aplicaciones?',
            paragraphs: [
              'Son aplicaciones de **encuestas remuneradas**. Las marcas y empresas necesitan saber qué piensa la gente antes de lanzar un producto o un anuncio, y pagan a personas normales por responder a sus preguntas. Tú das tu opinión y ellas te pagan por ello.',
            ],
          },
          {
            heading: '¿Cómo funcionan?',
            paragraphs: [
              'Te registras, rellenas un pequeño perfil con tus datos básicos (edad, país, intereses) y la app te va avisando de las encuestas que encajan contigo. Eliges las que quieras, las respondes y **sumas saldo**. Cuando llegas al mínimo, lo cobras, normalmente por PayPal o con tarjetas regalo.',
              'Un consejo: sé sincero con tu perfil. Cuanto mejor encajes con lo que buscan las marcas, más encuestas te llegarán y menos veces te dirán que no cumples los requisitos.',
            ],
          },
          {
            heading: '¿Cuándo las uso? Tus ratos muertos',
            paragraphs: [
              'Esta es la clave del método: **no hace falta sentarse a hacerlo**. Se hace en esos huecos que ya tienes y que ahora mismo se van en mirar el móvil sin más:',
            ],
            list: [
              'Esperando el autobús, el metro o el tren.',
              'En la cola del supermercado o en la sala de espera.',
              'Cuando estás en el sofá y no sabes qué ver.',
              'En el descanso del trabajo o entre clase y clase.',
              'Un rato antes de dormir.',
            ],
          },
          {
            heading: '¿Cuánto se gana?',
            paragraphs: [
              'Cada encuesta suele pagar **unos céntimos o poco más de un dólar**, según lo larga que sea. Por eso, usadas con calma en tus ratos muertos y a diario, lo normal es que esta parte te aporte ++entre 30 y 80 $ al mes++. No es un sueldo, pero ya es mucho más que el paso anterior, y se nota a final de mes.',
              'Y una advertencia para que no te frustres: algunas encuestas te descartarán a mitad por no encajar con lo que buscan. Es normal y le pasa a todo el mundo. Cuando ocurra, pasa a la siguiente y listo.',
            ],
          },
          {
            heading: 'La clave: combinarlas y elegir bien',
            paragraphs: [
              'Aquí está lo que de verdad marca la diferencia. **Una sola aplicación no te da encuestas suficientes**, porque cada una tiene las suyas y depende de tu perfil. Por eso lo que funciona es tener varias a la vez.',
              'Pero no es solo cuestión de tener varias: es cuestión de **elegir bien por dónde empezar**. Antes de ponerte con nada, abre las apps y **mira en cuál te ofrecen la mejor recompensa**. Una encuesta de 5 minutos puede pagarte el doble en una aplicación que en otra, y eso cambia mucho el resultado a final de mes.',
              'Haz primero las que mejor pagan, y cuando se te acaben, pasa a la siguiente aplicación. Así tu tiempo siempre va a lo que más rinde y ++ganas más en el mismo rato++. Combinar es lo que te permite elegir, y elegir es lo que multiplica lo que te llevas.',
              'Y todo esto, **sin agobios**. No se trata de pasarte horas, sino de usarlas cuando tengas un rato libre. Si un día no te apetece, no pasa nada. La constancia, aunque sea poquito cada día, es lo que suma.',
            ],
          },
          {
            heading: 'Mi recomendación',
            paragraphs: [
              'En el **móvil**, ten siempre instaladas **Attapoll** y **PrimeOpinion**. Y si trabajas con el **ordenador**, añade también **Swagbucks**.',
              'Por cierto, Swagbucks tendrá **una función especial** que veremos en el siguiente paso. Por eso te conviene tenerla ya creada. 😉',
            ],
            apps: [
              { slug: 'attapoll', desc: 'Para el móvil. Interfaz sencilla y pagos rápidos por PayPal.' },
              { slug: 'prime-opinion', desc: 'Para el móvil. Te avisa cuando tienes una encuesta disponible.' },
              { slug: 'swagbucks', desc: 'Para el ordenador. Además de encuestas, ganas puntos con vídeos y tareas diarias.' },
            ],
            after: [
              'Al igual que en el paso anterior, lo que cobres dependerá de tu país y de tu perfil. Pruébalas durante la guía y, si alguna no te da encuestas, déjala de lado sin problema.',
            ],
          },
        ],
      },
      {
        title: 'Paso 3: recupera dinero de lo que ya compras 🛒',
        keywords: ['recupera'],
        short: 'Recupera dinero de lo que ya compras',
        intro: [
          'Llegamos al tercer método, y es de los más cómodos: **no te pide tiempo, solo que compres como siempre**. Es el cashback, y funciona más como un ++ahorro++ que como un ingreso: parte de lo que gastas vuelve a ti.',
        ],
        sections: [
          {
            heading: '¿Qué es el cashback?',
            paragraphs: [
              'Cuando compras online, la tienda paga una comisión a quien le ha llevado al cliente. Las plataformas de cashback se quedan con una parte y **te devuelven el resto**. Compras lo mismo, al mismo precio, pero **recuperas un porcentaje de lo que gastas**.',
              'Es decir: no es dinero extra de la nada, es dinero que **ya ibas a gastar** y que ahora, en parte, te devuelven.',
            ],
          },
          {
            heading: '¿Cómo funciona?',
            paragraphs: [
              'Te registras, entras en la tienda donde quieres comprar **a través de la plataforma** (o con su extensión) y compras con normalidad. El cashback aparece primero como pendiente y, cuando la tienda confirma la compra, pasa a estar disponible. Al llegar al mínimo, lo cobras, normalmente por PayPal, transferencia o tarjetas regalo según la plataforma.',
              'Cada tienda tiene sus propias condiciones, así que échales un vistazo antes de comprar: a veces el cashback no cuenta si usas ciertos cupones o si hay productos excluidos.',
            ],
          },
          {
            heading: 'La clave: instala las extensiones',
            paragraphs: [
              'Aquí está lo que más importa. Si quieres hacer este método, te recomiendo **instalar la extensión de cada plataforma en tu navegador**. Así, cada vez que vayas a comprar en una tienda con cashback, **te salta la oferta automáticamente** y solo tienes que activarla.',
              'Sin la extensión, dependes de acordarte de entrar por la plataforma antes de comprar, y lo normal es que se te olvide. Una compra sin activar es ++cashback perdido++.',
              'Y como en el paso anterior, **elige bien**: cada plataforma ofrece un porcentaje distinto en la misma tienda. Antes de pagar, mira cuál te devuelve más y activa esa.',
            ],
          },
          {
            heading: '¿Cuánto se gana?',
            paragraphs: [
              'Aquí no hay una cifra fija, porque depende de **cuánto compres** y de dónde. Es el único método de la guía que va ligado a tus compras: si compras poco online, recuperarás poco; si compras a menudo, se nota. Cada tienda devuelve un porcentaje distinto.',
              'Piensa en él como **un descuento que se aplica solo** a lo que ya tenías pensado comprar. No te vas a hacer rico con esto, pero ahorrar en lo que ya gastas es dinero que se queda en tu bolsillo.',
            ],
          },
          {
            heading: 'Ojo si vives en Latinoamérica',
            paragraphs: [
              'Este método, aunque es efectivo porque te ahorra en tus compras, **no es tan efectivo en Latinoamérica**. **iGraal solo funciona en Europa**. **Swagbucks sí sirve** en Latinoamérica, pero no esperes encontrar muchos comercios locales: la mayoría de tiendas serán internacionales. **TopCashback es la que más comercios tiene**.',
              'Si vives en España o en otro país europeo, puedes aprovechar las tres. Si estás en Latinoamérica, empieza por TopCashback y Swagbucks y comprueba si hay tiendas en las que ya compres.',
            ],
          },
          {
            heading: 'Las tres que te recomiendo',
            paragraphs: ['Mi consejo es que **instales las extensiones de las que estén disponibles en tu país**, y compares antes de cada compra.'],
            apps: [
              { slug: 'topcashback', desc: 'La que más comercios tiene. Tiene extensión de navegador que te avisa cuando estás en una tienda con cashback.' },
              { slug: 'igraal', desc: 'Solo para Europa. Muy fuerte en moda, viajes y supermercados online, con extensión que te avisa en cada tienda.' },
              { slug: 'swagbucks', desc: 'Sirve también en Latinoamérica, aunque con pocos comercios locales. Y ya la tienes del paso anterior, así que aprovéchala.' },
            ],
            after: [
              'Si en tu país no encuentras tiendas en las que sueles comprar, déjalo de lado sin problema. Y si compras online con frecuencia, tener las extensiones instaladas es una de las formas más fáciles de **ahorrar sin esfuerzo**.',
            ],
          },
        ],
      },
      {
        title: 'Paso 4: estudios más serios y mejor pagados 💻',
        keywords: ['serios'],
        short: 'Estudios más serios y mejor pagados',
        intro: [
          'Subimos otro nivel. Hasta ahora has visto métodos que no piden casi nada de ti. Aquí te propongo uno que pide **un poco más de atención**, pero que paga bastante mejor por el tiempo que le dedicas: **estudios más serios**, de los que hacen universidades y empresas de verdad.',
          'Y lo mejor es que no necesitas dedicarles horas: necesitas ++estar atento++. Te lo explico.',
        ],
        sections: [
          {
            heading: '¿Qué son estas plataformas?',
            paragraphs: [
              'Son dos plataformas distintas que juntas forman un dúo muy potente, y las dos pagan por participar en estudios reales:',
            ],
            list: [
              '**Prolific:** investigadores y universidades de todo el mundo buscan participantes para estudios académicos. Tú respondes cuestionarios o haces pequeñas tareas, y te pagan por tu tiempo. La media ronda los **8 y 12 $ por hora**.',
              '**UserTesting:** empresas pagan por ver cómo usuarios reales navegan sus webs, apps y prototipos antes de lanzarlos. Tu trabajo es completar unas tareas y **narrar en voz alta lo que piensas**. Cada test dura entre 15 y 20 minutos y paga **unos 10 $** de media.',
            ],
          },
          {
            heading: '¿Por qué son más serios que las encuestas?',
            paragraphs: [
              'Porque **quien los paga necesita datos de calidad**: una universidad que investiga, una empresa que va a lanzar un producto. Por eso pagan más por tu tiempo que una encuesta corriente, te explican bien lo que tienes que hacer y esperan que lo hagas con atención.',
              'A cambio, hay **menos cantidad** que en las encuestas y no están disponibles a todas horas. Los estudios aparecen cuando aparecen, y se llenan rápido. Y eso nos lleva a lo más importante.',
            ],
          },
          {
            heading: 'La clave: tenlas siempre encendidas',
            paragraphs: [
              'Este es el truco de todo el paso: **entrar el primero**. Los estudios buenos tienen plazas limitadas, y quien llega antes se las queda. Por eso te recomiendo tener **las dos abiertas siempre en el ordenador**, mientras lo estés usando o incluso mientras haces otra cosa en casa.',
              'Y lo más importante: **activa las notificaciones** de las dos. Así, cuando salga un estudio, te avisan al momento y puedes entrar en segundos, sin estar mirando la pantalla. ++Quien avisa primero, cobra primero++.',
              '**Prolific además tiene extensión de navegador.** Instálala para no depender de tener la pestaña abierta: es la forma más cómoda de enterarte en cuanto aparece un estudio.',
            ],
          },
          {
            heading: 'Por qué este dúo es tan bueno',
            paragraphs: [
              'Porque **se complementan**. Prolific te da estudios más a menudo y cobras por el tiempo que dura cada uno. UserTesting aparece menos, pero cada test paga bien para lo poco que dura. Mientras una está tranquila, la otra puede traerte algo, y entre las dos **cubres muchos más huecos** que con una sola.',
              'Y todo esto sin cambiar tu rutina: las dejas ahí, haces lo tuyo, y cuando suena el aviso, entras. ++Es dinero por estar atento++, no por pasarte horas delante del ordenador.',
            ],
          },
          {
            heading: '¿Cuánto se gana?',
            paragraphs: [
              'Depende de **la disponibilidad, de tu perfil y de lo rápido que entres**. Con constancia y las notificaciones activadas, lo normal es moverse en una horquilla orientativa de ++40 a 150 $ al mes en Prolific++ y ++40 a 200 $ al mes en UserTesting++, aunque hay meses mejores y peores.',
              'No siempre hay estudios para ti: algunos días no saldrá nada, y otros saldrán varios seguidos. Es normal. Lo importante es estar preparado cuando salgan.',
            ],
          },
          {
            heading: 'Ojo: puede haber lista de espera',
            paragraphs: [
              'Un detalle importante: **estas dos plataformas pueden tener lista de espera**. Tú rellenas tu perfil y ellas te van aceptando **según lo que necesiten en cada momento**, así que puede que no entres el primer día.',
              'Yo tuve suerte: **me aceptaron en las dos al momento**. Pero es algo que puede pasar, y no depende de ti. Si te toca esperar, no te desanimes: **rellena tu perfil con calma y con datos reales**, y mientras tanto sigue con el resto de pasos de la guía.',
            ],
          },
          {
            heading: 'Ahora entenderás lo del primer paso',
            paragraphs: [
              'Te dije en el paso 1 que había una razón para instalar esas apps **en el ordenador que usas en tu día a día**. Aquí la tienes: si vas a tener el ordenador encendido para estar pendiente de Prolific y UserTesting, **las apps del paso 1 trabajan en ese mismo tiempo**.',
              'Así que, como mínimo, **te ayudarán a compensar el gasto de luz** que supone tenerlo encendido. Es dinero que ya entra sin hacer nada extra, mientras esperas lo importante.',
            ],
          },
          {
            heading: 'Las dos que te recomiendo',
            paragraphs: ['Mi consejo es que **te registres en las dos** y actives las notificaciones desde el primer día.'],
            apps: [
              { slug: 'prolific', desc: 'Estudios académicos de universidades de todo el mundo. Tiene extensión de navegador para que no se te escape ninguno.' },
              { slug: 'usertesting', desc: 'Pruebas de usabilidad pagadas. Al registrarte hay un test de práctica que, si lo superas, te da acceso a los tests reales.' },
            ],
            after: [
              'Como siempre, lo que veas dependerá de tu país y de tu perfil. Dedícales unos días con las notificaciones activas y, si ves que en tu caso salen pocos estudios, no pasa nada: pasa al siguiente paso con lo que ya tienes.',
            ],
          },
        ],
      },
      {
        title: 'Paso 5: entrena a la IA y cobra bastante mejor 🤖',
        keywords: ['entrena'],
        short: 'Entrena a la IA y cobra bastante mejor',
        intro: [
          'Este es el paso en el que **más subimos de nivel**. Hasta ahora todo era dinero de apoyo; aquí hablamos de algo que se paga **bastante mejor**: ++entrenar inteligencias artificiales++.',
          'Suena complicado, pero no lo es tanto. Y hay trabajos de todo tipo, así que casi siempre encuentras algo que encaje con lo que sabes.',
        ],
        sections: [
          {
            heading: '¿En qué consiste?',
            paragraphs: [
              'Los laboratorios de inteligencia artificial necesitan **personas reales que revisen, evalúen y mejoren** lo que la IA escribe, programa o responde. Para eso contratan a gente a través de plataformas, y esas plataformas pagan por proyecto o por hora.',
              'Hay trabajos de **todo tipo**: redactar, corregir respuestas, evaluar si la IA lo ha hecho bien, revisar código, y muchos más. Por eso es un método tan flexible: casi siempre hay algo que encaje con tu perfil.',
            ],
          },
          {
            heading: '¿Qué necesito?',
            paragraphs: [
              'Lo principal es **tener nivel de inglés**: es necesario, porque casi todos los proyectos están en ese idioma. A partir de ahí, lo demás depende del proyecto. En muchos no hace falta experiencia técnica previa, y en otros sí se valora que sepas de un tema concreto.',
            ],
          },
          {
            heading: 'Las dos que te recomiendo',
            paragraphs: [
              'Son dos plataformas distintas y mi consejo es **no elegir una, sino usar las dos**, pero con una estrategia concreta:',
            ],
            list: [
              '**micro1:** una vez dentro, eliges tú a qué proyectos aplicas, y se cobra **bastante bien**. La criba inicial es una entrevista con su propia IA. Es la que más proyectos abiertos tiene.',
              '**DataAnnotation:** en mi opinión, **es mejor**. Pero tiene una prueba inicial que **casi nadie consigue pasar**, así que no te la juegues a ella sola.',
            ],
            apps: [
              { slug: 'micro1', desc: 'Más proyectos abiertos y se cobra bastante bien. Hay trabajos de todo tipo de entrenamiento de IA. Necesitas nivel de inglés.' },
              { slug: 'dataannotation', desc: 'Mejor en mi opinión, pero con una prueba inicial muy exigente. Proyectos de redacción, revisión de código y evaluación de respuestas de IA.' },
            ],
          },
          {
            heading: 'Mi recomendación: así lo haría yo',
            paragraphs: [
              '**Empieza a aplicar a micro1 desde ya.** Cuanto antes entres en su proceso, antes puedes empezar a trabajar. Es la apuesta segura.',
              'Y **un día tranquilo, con calma y sin prisas, haz la prueba de DataAnnotation**. Si suena la flauta y la pasas, genial: tendrás la mejor de las dos. Si no, no pierdes nada, porque ya vas con micro1 adelantado.',
              'Si quieres prepararte, tengo dos artículos que te pueden ayudar: [cómo es la entrevista de micro1 y sus tarifas](blog:micro1-entrevista-con-zara-y-tarifas) y [cómo aprobar la prueba de DataAnnotation](blog:dataannotation-como-aprobar-la-prueba).',
            ],
          },
          {
            heading: '¿Cuánto se gana?',
            paragraphs: [
              'Aquí se cobra **bastante mejor que en los pasos anteriores**, sobre todo porque se paga por tu conocimiento y no por unos minutos sueltos. Lo que ganes dependerá de los proyectos que consigas, del tiempo que le dediques y de tu nivel de inglés.',
              'Como en todo: no siempre hay trabajo disponible. Pero con las dos plataformas activas, **tienes más oportunidades de que haya algo para ti**.',
            ],
          },
        ],
      },
      {
        title: 'Paso 6: pon tu dinero extra a trabajar 📈',
        keywords: ['trabajar'],
        short: 'Pon tu dinero extra a trabajar',
        intro: [
          'Hasta aquí has montado varias formas de conseguir dinero extra. Ahora toca decidir **qué hacer con él**. Mi propuesta es que no lo dejes quieto: que lo ++pongas a trabajar++.',
        ],
        sections: [
          {
            heading: 'Antes de nada: no soy asesor financiero',
            paragraphs: [
              'Quiero dejarlo claro desde el principio, por ti y por mí.',
            ],
            notice:
              '**No soy asesor financiero.** Todo lo que cuento en este paso es contenido informativo y mi opinión personal, no una recomendación de inversión. **Invertir conlleva riesgos, incluida la pérdida del dinero**: invierte solo lo que puedas permitirte perder e infórmate bien por tu cuenta.',
          },
          {
            heading: 'Por qué invertir lo que ganas aquí',
            paragraphs: [
              'Lo que consigas con las plataformas de los pasos anteriores es **dinero extra**: dinero que no tenías antes y con el que no contabas para tu día a día. Y lo normal es gastarlo en lo primero que se cruce. Mi idea es otra: que ese dinero extra se convierta en **más dinero extra**, sacándole todo su potencial.',
              'Y aquí está lo bueno de este método: como es dinero **literalmente extra**, no tienes ese miedo ni ese cargo de conciencia inicial a perder. No estás jugándote tus ahorros, estás usando algo que antes no existía. Eso hace que empezar sea mucho más fácil, y que puedas ir con la cabeza fría.',
            ],
          },
          {
            heading: '¿Qué es Bit2Me y cómo funciona?',
            paragraphs: [
              'Bit2Me es una plataforma para **comprar, vender y guardar criptomonedas**. Te creas una cuenta, verificas tu identidad, metes dinero y, desde la app, eliges qué comprar. Tiene catálogo amplio, soporte 24/7 y una versión Pro con comisiones más ajustadas para cuando ya tengas algo de práctica.',
              'Es una de las opciones más completas para dar tus primeros pasos invirtiendo, y se maneja con facilidad desde el móvil.',
            ],
          },
          {
            heading: '¿Por qué te recomiendo esta?',
            paragraphs: [
              'Hay muchas plataformas, pero te recomiendo Bit2Me por una razón muy práctica: **está disponible a nivel global**. Sea cual sea el país desde el que sigas esta guía, es una de las que puedes usar, y eso no se puede decir de muchas.',
              'Además, ofrece formación propia (una academia para aprender lo básico), algo que viene muy bien si estás empezando.',
            ],
          },
          {
            heading: '¿Qué puedes hacer con ella?',
            paragraphs: ['Estas son las cosas más útiles para empezar:'],
            list: [
              '**Comprar poco a poco.** Puedes empezar con cantidades pequeñas, e incluso activar **compras recurrentes** para ir comprando de forma automática, sin tener que estar pendiente del precio.',
              '**Usar la versión Pro** cuando ya tengas práctica, para pagar menos comisiones.',
              '**Aprender con su academia** antes de meter dinero.',
              '**Invertir en stablecoins y recibir una compensación**, que es lo que te explico a continuación.',
            ],
          },
          {
            heading: 'Stablecoins e interés compuesto',
            paragraphs: [
              'Las **stablecoins** son criptomonedas diseñadas para mantener un valor estable, normalmente ligado a una moneda como el dólar o el euro. No suben ni bajan como el resto de criptos, y por eso muchas personas las usan para empezar con menos sobresaltos.',
              'En algunas plataformas puedes **mantener tus stablecoins y recibir una compensación** por ello, de forma parecida a los intereses que te daría un banco. Y aquí entra el **interés compuesto**: si esas ganancias las vas **reinvirtiendo**, empiezan a generar sus propias ganancias, y con el tiempo el efecto se multiplica. Por eso se dice que es más importante la constancia que la cantidad con la que empiezas.',
              'Eso sí, **la compensación no está garantizada** y las stablecoins tampoco están libres de riesgo, así que revisa bien las condiciones antes de usarlas.',
            ],
          },
          {
            heading: 'Mi recomendación',
            paragraphs: [
              'Crea tu cuenta en Bit2Me desde ahora, **aunque todavía no tengas nada que invertir**. Tenerla lista y verificada te ahorra tiempo cuando empiecen a entrar los primeros ingresos de los pasos anteriores.',
              'Y cuando tengas algo, ve poco a poco: **aporta cantidades pequeñas y con constancia**, y reinvierte lo que vayas ganando. Es la forma de que el interés compuesto trabaje a tu favor.',
            ],
            apps: [
              { slug: 'bit2me', desc: 'Plataforma para comprar, vender y guardar criptomonedas, con soporte 24/7, academia y compras recurrentes. Disponible a nivel global.' },
            ],
          },
        ],
      },
      {
        title: 'Paso 7: lo más importante, un trabajo remoto 🌍',
        keywords: ['trabajo'],
        short: 'Lo más importante: un trabajo remoto',
        intro: [
          'Todos los pasos que has visto hasta ahora están muy bien: son una forma estupenda de **sumar dinero extra** sin cambiar tu vida. Pero te lo voy a decir claro: **lo más importante es tener un trabajo**.',
          'Y hoy ya no hace falta que sea en tu ciudad. Con estas dos plataformas puedes encontrar un ++trabajo remoto e internacional++, desde casa y para empresas de cualquier parte del mundo.',
        ],
        sections: [
          {
            heading: '¿Por qué un trabajo lo cambia todo?',
            paragraphs: [
              'Porque un trabajo te da algo que ningún método de dinero extra te da: **estabilidad**. Un ingreso que sabes que va a llegar, que puedes planificar y que, además, suele ser **mucho mayor** que lo que sumas con las apps y las encuestas.',
              'Los pasos anteriores funcionan genial como **complemento**: es el dinero que sobra y que, como viste en el paso 6, puedes poner a trabajar. Un trabajo remoto es la base sobre la que todo lo demás rinde más.',
            ],
          },
          {
            heading: 'Dos plataformas para encontrarlo',
            paragraphs: [
              'Estas son dos opciones distintas y muy buenas, cada una para un tipo de perfil:',
            ],
            list: [
              '**Mercor:** conecta a profesionales con empresas de todo el mundo para trabajar **por horas, en remoto**, como contratista, según tu especialidad: programación, redacción, finanzas, derecho, medicina y más.',
              '**BairesDev:** una empresa de desarrollo de software que contrata a profesionales tecnológicos para integrarlos **en remoto en equipos de clientes internacionales**. No es trabajo suelto: es un **puesto estable y a largo plazo**.',
            ],
          },
          {
            heading: '¿Cuál te encaja?',
            paragraphs: [
              'Si tienes **una especialidad** (sea cual sea) y quieres trabajar con flexibilidad y por horas, empieza por **Mercor**.',
              'Si tienes **perfil tecnológico** y buscas un puesto estable a largo plazo, mira **BairesDev**. Eso sí, sus ofertas suelen limitarse a ciertos países, sobre todo de Latinoamérica, así que **revisa los requisitos de cada puesto**.',
            ],
          },
          {
            heading: '¿Cómo es el proceso?',
            paragraphs: [
              '**En Mercor** empiezas con una entrevista en vídeo de unos 20 minutos y verificas tu identidad. Cuando te asignan un proyecto, **cobras cada semana**.',
              '**En BairesDev** la selección es más exigente: pruebas técnicas, entrevistas y una evaluación de inglés. Merece la pena prepararse con calma.',
              'En los dos casos, tener **buen nivel de inglés** te abre muchas más puertas.',
            ],
          },
          {
            heading: '¿Cuánto se gana?',
            paragraphs: [
              'En Mercor las tarifas van **desde unos 16 $ por hora en perfiles generalistas hasta 200 $ en especialistas senior**, y la disponibilidad depende de tu país. En BairesDev depende del puesto y de tu experiencia.',
              'En los dos casos, hablamos de **otro nivel** respecto a los pasos anteriores, porque se paga tu profesión y no unos minutos sueltos.',
            ],
          },
          {
            heading: 'Mi recomendación',
            paragraphs: [
              '**No esperes a tenerlo todo listo para aplicar.** Si tu perfil encaja, prueba ya con las dos: aplicar no cuesta nada, y los procesos de selección llevan su tiempo.',
              'Y mientras esperas respuesta, **sigue con el resto de pasos de la guía**: así tu dinero extra no se detiene.',
            ],
            apps: [
              { slug: 'mercor', desc: 'Trabajo remoto por horas para empresas de todo el mundo, según tu especialidad. Entrevista en vídeo de unos 20 minutos y cobro semanal.' },
              { slug: 'bairesdev', desc: 'Puestos estables y a largo plazo en remoto para perfiles tecnológicos, en equipos de clientes internacionales. Selección exigente.' },
            ],
          },
        ],
      },
      {
        title: 'Paso 8: otras opciones, solo si encajan contigo ✨',
        keywords: ['encajan'],
        short: 'Otras opciones, solo si encajan contigo',
        intro: [
          'Este último paso es distinto. Aquí he juntado **otras opciones que se han quedado sueltas** y que no son para todo el mundo. Solo te las recomiendo **si de verdad encajan contigo**.',
          'Si ninguna te cuadra, no pasa nada: con los siete pasos anteriores ya tienes una base sólida. ++No hace falta hacerlo todo++.',
        ],
        sections: [
          {
            heading: 'Gemsloot: si juegas y te gusta',
            paragraphs: [
              'Es una plataforma de **juegos móviles con recompensas**: acumulas puntos jugando y completando ofertas sencillas, y los canjeas por dinero real por PayPal, criptomonedas o tarjetas regalo. Funciona en Android e iOS y se puede retirar desde cantidades mínimas.',
              '**Solo tiene sentido si ya juegas** y lo disfrutas. Si no te gustan los juegos, pasa de largo.',
            ],
            apps: [
              { slug: 'gemsloot', desc: 'Juegos móviles con recompensas. Canjeas tus puntos por PayPal, criptomonedas o tarjetas regalo.' },
            ],
          },
          {
            heading: 'Atlas Capture: si haces bastantes tareas de casa',
            paragraphs: [
              'Con tu iPhone grabas **clips cortos de actividades cotidianas** (cocinar, limpiar, ordenar) que se usan para entrenar inteligencia artificial. Cada tarea muestra su pago antes de empezar, y cobras por Wise o cripto cuando llegas al mínimo.',
              'Si **ya haces bastantes tareas de casa a la semana** y quieres cobrar por ello, es dinero por algo que ibas a hacer igualmente. Necesitas un iPhone (iOS 16.4 o superior) y un soporte de cabeza. Y un consejo: usa mi código de referido **GAJGG9MR** al registrarte, que aporta un buen bono.',
            ],
            apps: [
              { slug: 'atlas-capture', desc: 'Grabas tareas cotidianas con tu iPhone para entrenar IA. Cada tarea muestra su pago antes de empezar.' },
            ],
          },
          {
            heading: 'Kryptex: si tienes un ordenador potente',
            paragraphs: [
              'Kryptex hace **minería de criptomonedas** con tu ordenador: mina automáticamente la que más compensa según tu hardware, y puedes cobrar en Bitcoin, dólares o por PayPal.',
              '**Solo compensa si tu ordenador es potente.** Y ten en cuenta el gasto de luz que supone, porque minar hace trabajar a tu equipo al máximo. Si no tienes un equipo potente, no te molestes.',
            ],
            apps: [
              { slug: 'kryptex', desc: 'Minería de criptomonedas automática según tu hardware. Cobras en Bitcoin, dólares o por PayPal.' },
            ],
          },
          {
            heading: 'Preply: si tienes buen nivel de inglés y puedes dar clases',
            paragraphs: [
              'Preply es una de las plataformas de **clases online** más grandes del mundo. Tú defines tu tarifa por hora, tu disponibilidad y el idioma que enseñas, y la plataforma te asigna alumnos y se encarga de los pagos, los recordatorios y la sala de clase virtual.',
              'No exige titulación, aunque tenerla mejora tu posicionamiento. **Si tienes buen nivel de inglés y te ves dando clases**, puede ser una de las opciones mejor pagadas de este paso.',
            ],
            apps: [
              { slug: 'preply', desc: 'Clases online donde tú pones la tarifa y la disponibilidad. La plataforma te asigna alumnos y gestiona los pagos.' },
            ],
          },
          {
            heading: 'Fiverr: si tienes una habilidad que puedas comercializar',
            paragraphs: [
              'Fiverr es un marketplace donde publicas tus servicios como **gigs con precio fijo**, desde 5 $ en adelante. Va muy bien para servicios concretos y repetibles: logos, traducciones, textos, edición de vídeo, voz en off, SEO y mucho más. Tú defines el servicio, el precio y los extras.',
              '**Solo tiene sentido si tienes una habilidad que puedas ofrecer.** Y ten paciencia: los primeros clientes suelen tardar en llegar.',
            ],
            apps: [
              { slug: 'fiverr', desc: 'Publica tus servicios como gigs con precio fijo, desde 5 $. Tú pones el servicio, el precio y los extras.' },
            ],
          },
          {
            heading: 'Y hasta aquí la guía',
            paragraphs: [
              'Has llegado al final. No hace falta hacerlo todo: **elige lo que encaje contigo, empieza poco a poco y ve sumando**. Tres cosas bien hechas rinden más que diez a medias.',
              'Vuelve a esta guía siempre que quieras. ¡Mucho ánimo!',
            ],
          },
        ],
      },
    ],
  },
  en: {
    indexTitle: 'The 8 steps of the guide',
    indexSub: 'Jump straight to the step you want.',
    soon: 'Coming soon',
    stepWord: 'Step',
    back: '↑ Back to the steps',
    createAccount: (name) => `Create account on ${name}`,
    videoText: () => 'Want to see how they work behind the scenes? On my YouTube channel I show you.',
    videoButton: 'Watch my channel →',
    steps: [
      {
        title: 'Step 1: get paid for something you already have 📶',
        keywords: ['already', 'have'],
        short: 'Get paid for something you already have',
        intro: [
          "Let's go! This is the first method in the guide, and I'll warn you right away: it's the one where you'll **earn the least**. But it's also the only one where ++you literally don't have to do anything++.",
          "That's why it comes first: it takes a couple of minutes to set up, it's free, and it starts working for you right away.",
        ],
        sections: [
          {
            heading: 'What are these apps?',
            paragraphs: [
              "They're called **bandwidth-sharing** apps. Some companies need to use the internet connections of ordinary people for things like comparing prices, checking that their ads display correctly in different countries, or collecting market data. And instead of building all that themselves, they pay users like you to use a small part of your connection.",
              "In other words: **they pay you to lend internet you aren't using**. You don't have to do any task, watch ads, or fill anything in.",
            ],
          },
          {
            heading: 'How do they work?',
            paragraphs: [
              "It's very simple: you install the app, log in, and **it stays open in the background on its own, with nothing for you to do**. Meanwhile you keep browsing, gaming or watching shows as usual, **without having to keep an eye on it**. The app adds up your balance and, once you reach a minimum, you can cash out.",
              "They only use your connection: they don't need access to your files or your accounts. They do use some data, though, so the ideal is to run them on a device connected to an unlimited Wi-Fi.",
              "**My recommendation:** install them on the devices you **keep on for most of the day**, and **also on the computer you use every day**. There's a reason for this that you'll understand in **step 4**, so for now just trust me. 😉",
            ],
          },
          {
            heading: 'How much can you earn?',
            paragraphs: [
              "Between ++$1 and $10 a month++. I know it's not much, so remember one thing: it's **the first step of the guide and the one where you earn the least**. But it's money that comes in without lifting a finger, and in the next steps we level up.",
              "You can also **connect more than one device** to each of these apps: your computer, your laptop, another machine at home... The more you connect, the more you can earn.",
              "What you earn also **depends on your location**: depending on your country and your connection, some people will earn more and others less.",
            ],
          },
          {
            heading: 'The two I recommend',
            paragraphs: ['My advice is to **install both**. That way you make the most of your connection and add up what each one pays.'],
            apps: [
              { slug: 'honeygain', desc: 'The best known app of this kind. Install it, log in, and forget about it.' },
              { slug: 'bytelixir', desc: "The second one I use. It works the same way and can run alongside Honeygain." },
            ],
            after: [
              "Leave them running **at least until you finish the guide**. If by then you see they aren't worth it in your country, just remove them and you'll have lost nothing.",
              "And one important detail: even if they pay little, this is a **key part of the routine**. In **step 4** I'll explain why it'll be so useful to have these two set up and installed.",
            ],
          },
        ],
      },
      {
        title: 'Step 2: get paid for giving your opinion 📱',
        keywords: ['opinion'],
        short: 'Get paid for giving your opinion',
        intro: [
          "If the first one was about doing nothing, this is the next level: **here you do take part**, but with no effort and no schedule. It's a method designed to use those ++idle moments++ we all have throughout the day.",
        ],
        sections: [
          {
            heading: 'What are these apps?',
            paragraphs: [
              "They're **paid survey** apps. Brands and companies need to know what people think before launching a product or an ad, and they pay ordinary people to answer their questions. You give your opinion and they pay you for it.",
            ],
          },
          {
            heading: 'How do they work?',
            paragraphs: [
              "You sign up, fill in a small profile with your basic details (age, country, interests), and the app notifies you about surveys that match you. You pick the ones you want, answer them and **add to your balance**. When you reach the minimum, you cash out, usually via PayPal or gift cards.",
              "One tip: be honest in your profile. The better you match what brands are looking for, the more surveys you'll get and the less often you'll be told you don't qualify.",
            ],
          },
          {
            heading: 'When do I use them? Your idle moments',
            paragraphs: [
              "This is the key to the method: **you don't need to sit down to do it**. It's done in those gaps you already have and that right now just go to scrolling your phone:",
            ],
            list: [
              'Waiting for the bus, the metro or the train.',
              'In the supermarket queue or a waiting room.',
              "When you're on the sofa and don't know what to watch.",
              'On your work break or between classes.',
              'A little while before bed.',
            ],
          },
          {
            heading: 'How much can you earn?',
            paragraphs: [
              "Each survey usually pays **a few cents or a little over a dollar**, depending on how long it is. So, used calmly in your idle moments and every day, this part normally brings in ++between $30 and $80 a month++. It's not a salary, but it's already a lot more than the previous step, and you notice it at the end of the month.",
              "And a warning so you don't get frustrated: some surveys will screen you out halfway because you don't match what they're looking for. That's normal and happens to everyone. When it does, move on to the next one.",
            ],
          },
          {
            heading: 'The key: combine them and choose well',
            paragraphs: [
              "Here's what really makes the difference. **A single app doesn't give you enough surveys**, because each one has its own and depends on your profile. That's why what works is having several at once.",
              "But it's not just about having several: it's about **choosing well where to start**. Before doing anything, open the apps and **check which one offers the best reward**. A 5-minute survey can pay you double in one app than in another, and that changes your end-of-month result a lot.",
              "Do the best-paying ones first, and when you run out, move on to the next app. That way your time always goes where it pays most and ++you earn more in the same time++. Combining lets you choose, and choosing is what multiplies what you take home.",
              "And all of this **without stress**. It's not about spending hours, but about using them when you have a free moment. If one day you don't feel like it, no problem. Consistency, even a little each day, is what adds up.",
            ],
          },
          {
            heading: 'My recommendation',
            paragraphs: [
              'On your **phone**, always keep **Attapoll** and **PrimeOpinion** installed. And if you work on a **computer**, add **Swagbucks** too.',
              "By the way, Swagbucks will have **a special feature** that we'll see in the next step. That's why it's worth having it set up already. 😉",
            ],
            apps: [
              { slug: 'attapoll', desc: 'For your phone. Simple interface and fast PayPal payouts.' },
              { slug: 'prime-opinion', desc: 'For your phone. It notifies you when a survey is available.' },
              { slug: 'swagbucks', desc: 'For your computer. Besides surveys, you earn points with videos and daily tasks.' },
            ],
            after: [
              "As in the previous step, what you earn will depend on your country and your profile. Try them during the guide and, if one doesn't give you surveys, just set it aside.",
            ],
          },
        ],
      },
      {
        title: 'Step 3: get money back on what you already buy 🛒',
        keywords: ['back'],
        short: 'Get money back on what you already buy',
        intro: [
          "We've reached the third method, and it's one of the most comfortable: **it doesn't ask for your time, just that you shop as usual**. It's cashback, and it works more like ++savings++ than like income: part of what you spend comes back to you.",
        ],
        sections: [
          {
            heading: 'What is cashback?',
            paragraphs: [
              'When you buy online, the store pays a commission to whoever brought it the customer. Cashback platforms keep a part and **give you back the rest**. You buy the same thing at the same price, but **you get back a percentage of what you spend**.',
              "In other words: it's not extra money from nowhere, it's money you **were going to spend anyway** and that now, in part, comes back to you.",
            ],
          },
          {
            heading: 'How does it work?',
            paragraphs: [
              'You sign up, go to the store where you want to buy **through the platform** (or with its extension) and shop as normal. The cashback first shows up as pending and, once the store confirms the purchase, it becomes available. When you reach the minimum, you cash out, usually via PayPal, bank transfer or gift cards depending on the platform.',
              "Each store has its own conditions, so take a quick look before buying: sometimes cashback doesn't count if you use certain coupons or if some products are excluded.",
            ],
          },
          {
            heading: 'The key: install the extensions',
            paragraphs: [
              "Here's what matters most. If you want to do this method, I recommend **installing each platform's extension in your browser**. That way, every time you're about to buy from a store with cashback, **the offer pops up automatically** and you just have to activate it.",
              "Without the extension, you depend on remembering to go through the platform before buying, and you'll usually forget. A purchase you didn't activate is ++lost cashback++.",
              'And as in the previous step, **choose well**: each platform offers a different percentage for the same store. Before paying, check which one gives you more back and activate that one.',
            ],
          },
          {
            heading: 'How much can you earn?',
            paragraphs: [
              "There's no fixed figure here, because it depends on **how much you buy** and where. It's the only method in the guide tied to your purchases: if you shop little online, you'll get back little; if you shop often, you'll notice it. Each store returns a different percentage.",
              "Think of it as **a discount that applies itself** to what you were already planning to buy. You won't get rich with this, but saving on what you already spend is money that stays in your pocket.",
            ],
          },
          {
            heading: 'Heads up if you live in Latin America',
            paragraphs: [
              "This method, although effective because it saves you money on your purchases, **is not as effective in Latin America**. **iGraal only works in Europe**. **Swagbucks does work** in Latin America, but don't expect to find many local stores: most will be international. **TopCashback is the one with the most stores**.",
              "If you live in Spain or another European country, you can use all three. If you're in Latin America, start with TopCashback and Swagbucks and check whether there are stores where you already shop.",
            ],
          },
          {
            heading: 'The three I recommend',
            paragraphs: ['My advice is to **install the extensions of the ones available in your country**, and compare before each purchase.'],
            apps: [
              { slug: 'topcashback', desc: 'The one with the most stores. It has a browser extension that alerts you when you are on a store with cashback.' },
              { slug: 'igraal', desc: 'Europe only. Very strong in fashion, travel and online supermarkets, with an extension that alerts you in each store.' },
              { slug: 'swagbucks', desc: 'Also works in Latin America, though with few local stores. And you already have it from the previous step, so make the most of it.' },
            ],
            after: [
              "If you can't find stores where you usually shop in your country, just set it aside. And if you shop online often, having the extensions installed is one of the easiest ways to **save without effort**.",
            ],
          },
        ],
      },
      {
        title: 'Step 4: more serious, better-paid studies 💻',
        keywords: ['serious'],
        short: 'More serious, better-paid studies',
        intro: [
          "Let's level up. So far you've seen methods that ask almost nothing of you. Here I'm proposing one that asks for **a little more attention**, but pays quite a lot better for the time you give it: **more serious studies**, the kind real universities and companies run.",
          "And the best part is that you don't need to spend hours on them: you need to ++stay alert++. Let me explain.",
        ],
        sections: [
          {
            heading: 'What are these platforms?',
            paragraphs: [
              'They are two different platforms that together make a very powerful duo, and both pay you to take part in real studies:',
            ],
            list: [
              '**Prolific:** researchers and universities around the world look for participants for academic studies. You answer questionnaires or do small tasks, and you get paid for your time. The average is around **$8 to $12 per hour**.',
              '**UserTesting:** companies pay to see how real users browse their websites, apps and prototypes before launching them. Your job is to complete some tasks and **narrate out loud what you think**. Each test lasts between 15 and 20 minutes and pays **about $10** on average.',
            ],
          },
          {
            heading: 'Why are they more serious than surveys?',
            paragraphs: [
              'Because **whoever pays for them needs quality data**: a university doing research, a company about to launch a product. That is why they pay more for your time than an ordinary survey, explain clearly what you need to do, and expect you to do it with attention.',
              "In return, there are **fewer of them** than surveys and they aren't available around the clock. Studies show up when they show up, and they fill fast. And that leads to the most important thing.",
            ],
          },
          {
            heading: 'The key: keep them always on',
            paragraphs: [
              "This is the trick of the whole step: **get in first**. Good studies have limited spots, and whoever arrives first takes them. That's why I recommend keeping **both open on your computer at all times**, while you're using it or even while you do something else around the house.",
              "And most importantly: **turn on notifications** for both. That way, when a study comes up, they alert you right away and you can get in within seconds, without staring at the screen. ++Whoever gets alerted first gets paid first++.",
              "**Prolific also has a browser extension.** Install it so you don't depend on keeping the tab open: it's the most comfortable way to find out the moment a study appears.",
            ],
          },
          {
            heading: 'Why this duo is so good',
            paragraphs: [
              "Because they **complement each other**. Prolific gives you studies more often, and you get paid for the time each one takes. UserTesting shows up less, but each test pays well for how short it is. While one is quiet, the other may bring you something, and between the two **you cover many more gaps** than with just one.",
              "And all of this without changing your routine: you leave them there, do your own thing, and when the alert sounds, you jump in. ++It's money for staying alert++, not for spending hours at the computer.",
            ],
          },
          {
            heading: 'How much can you earn?',
            paragraphs: [
              "It depends on **availability, your profile and how fast you get in**. With consistency and notifications on, you can normally expect an approximate range of ++$40 to $150 a month on Prolific++ and ++$40 to $200 a month on UserTesting++, although some months are better than others.",
              "There won't always be studies for you: some days nothing will come up, and others several will come in a row. That's normal. What matters is being ready when they do.",
            ],
          },
          {
            heading: 'Heads up: there may be a waiting list',
            paragraphs: [
              'One important detail: **these two platforms may have a waiting list**. You fill in your profile and they accept you **depending on what they need at any given time**, so you may not get in on day one.',
              "I was lucky: **I was accepted into both right away**. But it can happen, and it doesn't depend on you. If you have to wait, don't be discouraged: **fill in your profile calmly and with real information**, and in the meantime keep going with the rest of the steps in the guide.",
            ],
          },
          {
            heading: "Now you'll understand step 1",
            paragraphs: [
              'I told you in step 1 that there was a reason to install those apps **on the computer you use every day**. Here it is: if you are going to keep your computer on to stay alert for Prolific and UserTesting, **the step 1 apps work during that same time**.',
              "So, at the very least, **they'll help offset the electricity cost** of keeping it on. It's money that comes in without doing anything extra, while you wait for the important stuff.",
            ],
          },
          {
            heading: 'The two I recommend',
            paragraphs: ['My advice is to **sign up for both** and turn on notifications from day one.'],
            apps: [
              { slug: 'prolific', desc: "Academic studies from universities around the world. It has a browser extension so you don't miss any." },
              { slug: 'usertesting', desc: 'Paid usability tests. When you sign up there is a practice test that, if you pass it, gives you access to the real tests.' },
            ],
            after: [
              "As always, what you see will depend on your country and your profile. Give them a few days with notifications on and, if you see that few studies come up in your case, no problem: move on to the next step with what you already have.",
            ],
          },
        ],
      },
      {
        title: 'Step 5: train AI and get paid quite a bit more 🤖',
        keywords: ['train'],
        short: 'Train AI and get paid quite a bit more',
        intro: [
          "This is the step where we **level up the most**. Until now everything was supporting income; here we're talking about something that pays **quite a bit better**: ++training artificial intelligence++.",
          "It sounds complicated, but it isn't that much. And there are all kinds of jobs, so you can almost always find something that fits what you know.",
        ],
        sections: [
          {
            heading: 'What does it involve?',
            paragraphs: [
              'AI labs need **real people to review, evaluate and improve** what the AI writes, codes or answers. To do that they hire people through platforms, and those platforms pay per project or per hour.',
              "There are **all kinds** of jobs: writing, correcting answers, evaluating whether the AI got it right, reviewing code, and many more. That's why it's such a flexible method: there's almost always something that fits your profile.",
            ],
          },
          {
            heading: 'What do I need?',
            paragraphs: [
              'The main thing is **a good level of English**: it is required, because almost all projects are in that language. Beyond that, the rest depends on the project. Many do not require previous technical experience, and in others it helps to know a specific subject.',
            ],
          },
          {
            heading: 'The two I recommend',
            paragraphs: [
              "They're two different platforms and my advice is **not to pick one, but to use both**, with a specific strategy:",
            ],
            list: [
              '**micro1:** once inside, you choose which projects to apply to, and it pays **quite well**. The initial screening is an interview with their own AI. It has the most open projects.',
              '**DataAnnotation:** in my opinion, **it is better**. But it has an initial test that **almost nobody manages to pass**, so don\'t bet everything on it alone.',
            ],
            apps: [
              { slug: 'micro1', desc: 'More open projects and it pays quite well. There are all kinds of AI training jobs. You need a good level of English.' },
              { slug: 'dataannotation', desc: 'Better in my opinion, but with a very demanding initial test. Writing projects, code review and evaluation of AI answers.' },
            ],
          },
          {
            heading: 'My recommendation: how I would do it',
            paragraphs: [
              '**Start applying to micro1 right now.** The sooner you get into their process, the sooner you can start working. It is the safe bet.',
              "And **on a quiet day, calmly and with no rush, take the DataAnnotation test**. If you get lucky and pass it, great: you'll have the better of the two. If not, you lose nothing, because you're already ahead with micro1.",
              "If you want to prepare, I have two articles that can help: [what the micro1 interview and its rates are like](blog:micro1-entrevista-con-zara-y-tarifas) and [how to pass the DataAnnotation test](blog:dataannotation-como-aprobar-la-prueba).",
            ],
          },
          {
            heading: 'How much can you earn?',
            paragraphs: [
              "Here you earn **quite a bit more than in the previous steps**, mainly because you're paid for your knowledge and not for a few loose minutes. What you earn will depend on the projects you get, the time you put in and your level of English.",
              "As with everything: there isn't always work available. But with both platforms active, **you have more chances that there's something for you**.",
            ],
          },
        ],
      },
      {
        title: 'Step 6: put your extra money to work 📈',
        keywords: ['work'],
        short: 'Put your extra money to work',
        intro: [
          "So far you've set up several ways to earn extra money. Now it's time to decide **what to do with it**. My proposal is that you don't leave it sitting there: that you ++put it to work++.",
        ],
        sections: [
          {
            heading: "First of all: I'm not a financial advisor",
            paragraphs: [
              'I want to make this clear from the start, for your sake and mine.',
            ],
            notice:
              "**I'm not a financial advisor.** Everything I say in this step is informational content and my personal opinion, not investment advice. **Investing involves risk, including losing your money**: only invest what you can afford to lose and do your own research.",
          },
          {
            heading: 'Why invest what you earn here',
            paragraphs: [
              "What you earn from the platforms in the previous steps is **extra money**: money you didn't have before and weren't counting on for your day to day. And the usual thing is to spend it on whatever comes first. My idea is different: that this extra money becomes **more extra money**, getting its full potential out of it.",
              "And here's the good thing about this method: since it's **literally extra** money, you don't have that initial fear or guilt about losing. You're not gambling your savings, you're using something that didn't exist before. That makes starting much easier, and lets you keep a cool head.",
            ],
          },
          {
            heading: 'What is Bit2Me and how does it work?',
            paragraphs: [
              'Bit2Me is a platform to **buy, sell and store cryptocurrencies**. You create an account, verify your identity, add money and, from the app, choose what to buy. It has a wide catalogue, 24/7 support and a Pro version with tighter fees for when you have some practice.',
              "It's one of the most complete options for taking your first steps investing, and it's easy to use from your phone.",
            ],
          },
          {
            heading: 'Why do I recommend this one?',
            paragraphs: [
              "There are many platforms, but I recommend Bit2Me for a very practical reason: **it's available globally**. Whatever country you're following this guide from, it's one you can use, and that can't be said of many.",
              "It also offers its own training (an academy to learn the basics), which is very handy when you're starting out.",
            ],
          },
          {
            heading: 'What can you do with it?',
            paragraphs: ['These are the most useful things to start with:'],
            list: [
              "**Buy little by little.** You can start with small amounts, and even set up **recurring purchases** to buy automatically, without watching the price.",
              '**Use the Pro version** once you have some practice, to pay lower fees.',
              '**Learn with its academy** before putting money in.',
              "**Invest in stablecoins and receive compensation**, which I explain next.",
            ],
          },
          {
            heading: 'Stablecoins and compound interest',
            paragraphs: [
              "**Stablecoins** are cryptocurrencies designed to keep a stable value, usually tied to a currency like the dollar or the euro. They don't go up and down like other cryptos, which is why many people use them to start with fewer surprises.",
              "On some platforms you can **hold your stablecoins and receive compensation** for it, somewhat like the interest a bank would give you. And this is where **compound interest** comes in: if you keep **reinvesting** those earnings, they start generating their own earnings, and over time the effect multiplies. That's why consistency matters more than the amount you start with.",
              "That said, **the compensation is not guaranteed** and stablecoins are not risk-free either, so read the conditions carefully before using them.",
            ],
          },
          {
            heading: 'My recommendation',
            paragraphs: [
              "Create your Bit2Me account now, **even if you don't have anything to invest yet**. Having it ready and verified saves you time when the first earnings from the previous steps start coming in.",
              "And when you have something, go little by little: **contribute small amounts, consistently**, and reinvest what you earn. That's how compound interest works in your favour.",
            ],
            apps: [
              { slug: 'bit2me', desc: 'Platform to buy, sell and store cryptocurrencies, with 24/7 support, an academy and recurring purchases. Available globally.' },
            ],
          },
        ],
      },
      {
        title: 'Step 7: the most important thing, a remote job 🌍',
        keywords: ['job'],
        short: 'The most important thing: a remote job',
        intro: [
          "All the steps you've seen so far are great: they're a wonderful way to **add extra money** without changing your life. But I'll say it plainly: **the most important thing is having a job**.",
          "And today it no longer has to be in your city. With these two platforms you can find a ++remote, international job++, from home and for companies anywhere in the world.",
        ],
        sections: [
          {
            heading: 'Why does a job change everything?',
            paragraphs: [
              "Because a job gives you something no extra-money method does: **stability**. An income you know is coming, that you can plan around, and that is usually **much higher** than what you add up with apps and surveys.",
              "The earlier steps work great as a **complement**: it's the money left over that, as you saw in step 6, you can put to work. A remote job is the foundation that makes everything else go further.",
            ],
          },
          {
            heading: 'Two platforms to find one',
            paragraphs: [
              "These are two different and very good options, each for a different kind of profile:",
            ],
            list: [
              '**Mercor:** connects professionals with companies around the world to work **hourly, remotely**, as a contractor, according to your specialty: programming, writing, finance, law, medicine and more.',
              '**BairesDev:** a software development company that hires tech professionals to join **international clients\' teams remotely**. It\'s not one-off work: it\'s a **stable, long-term position**.',
            ],
          },
          {
            heading: 'Which one fits you?',
            paragraphs: [
              "If you have **a specialty** (whatever it is) and want to work flexibly and by the hour, start with **Mercor**.",
              "If you have a **tech profile** and are looking for a stable long-term position, look at **BairesDev**. That said, their offers are usually limited to certain countries, mainly in Latin America, so **check the requirements of each position**.",
            ],
          },
          {
            heading: "What's the process like?",
            paragraphs: [
              '**At Mercor** you start with a video interview of about 20 minutes and verify your identity. When you are assigned a project, **you get paid every week**.',
              '**At BairesDev** the selection is tougher: technical tests, interviews and an English assessment. It is worth preparing calmly.',
              'In both cases, having a **good level of English** opens many more doors.',
            ],
          },
          {
            heading: 'How much can you earn?',
            paragraphs: [
              "At Mercor, rates range **from about $16 an hour for generalist profiles up to $200 for senior specialists**, and availability depends on your country. At BairesDev it depends on the position and your experience.",
              "In both cases we're talking about **another level** compared to the previous steps, because you're paid for your profession and not for a few loose minutes.",
            ],
          },
          {
            heading: 'My recommendation',
            paragraphs: [
              "**Don't wait until you have everything ready to apply.** If your profile fits, try both now: applying costs nothing, and selection processes take time.",
              "And while you wait for an answer, **keep going with the rest of the steps in the guide**: that way your extra money doesn't stop.",
            ],
            apps: [
              { slug: 'mercor', desc: 'Hourly remote work for companies around the world, according to your specialty. Video interview of about 20 minutes and weekly pay.' },
              { slug: 'bairesdev', desc: "Stable, long-term remote positions for tech profiles, in international clients' teams. Demanding selection." },
            ],
          },
        ],
      },
      {
        title: 'Step 8: other options, only if they fit you ✨',
        keywords: ['fit'],
        short: 'Other options, only if they fit you',
        intro: [
          "This last step is different. Here I've gathered **other options that were left loose** and that aren't for everyone. I only recommend them **if they truly fit you**.",
          "If none of them suit you, that's fine: with the seven previous steps you already have a solid base. ++You don't have to do everything++.",
        ],
        sections: [
          {
            heading: 'Gemsloot: if you play and enjoy it',
            paragraphs: [
              "It's a **mobile gaming rewards** platform: you collect points by playing and completing simple offers, and redeem them for real money via PayPal, cryptocurrencies or gift cards. It works on Android and iOS and you can withdraw from small minimum amounts.",
              "**It only makes sense if you already play** and enjoy it. If you don't like games, skip it.",
            ],
            apps: [
              { slug: 'gemsloot', desc: 'Mobile games with rewards. Redeem your points for PayPal, cryptocurrencies or gift cards.' },
            ],
          },
          {
            heading: 'Atlas Capture: if you do a lot of housework',
            paragraphs: [
              'With your iPhone you record **short clips of everyday activities** (cooking, cleaning, tidying) that are used to train artificial intelligence. Each task shows its pay before you start, and you cash out via Wise or crypto once you reach the minimum.',
              "If you **already do quite a bit of housework each week** and want to get paid for it, it's money for something you were going to do anyway. You need an iPhone (iOS 16.4 or later) and a head mount. And a tip: use my referral code **GAJGG9MR** when you sign up, which adds a nice bonus.",
            ],
            apps: [
              { slug: 'atlas-capture', desc: 'Record everyday tasks with your iPhone to train AI. Each task shows its pay before you start.' },
            ],
          },
          {
            heading: 'Kryptex: if you have a powerful computer',
            paragraphs: [
              'Kryptex does **cryptocurrency mining** with your computer: it automatically mines the one that pays best for your hardware, and you can cash out in Bitcoin, dollars or via PayPal.',
              "**It only pays off if your computer is powerful.** And keep in mind the electricity cost, because mining pushes your machine to the limit. If you don't have a powerful machine, don't bother.",
            ],
            apps: [
              { slug: 'kryptex', desc: 'Automatic cryptocurrency mining based on your hardware. Cash out in Bitcoin, dollars or via PayPal.' },
            ],
          },
          {
            heading: 'Preply: if you have good English and can teach',
            paragraphs: [
              "Preply is one of the largest **online tutoring** platforms in the world. You set your hourly rate, your availability and the language you teach, and the platform assigns you students and handles payments, reminders and the virtual classroom.",
              "No qualification is required, although having one improves your ranking. **If you have good English and see yourself teaching**, it can be one of the best-paid options in this step.",
            ],
            apps: [
              { slug: 'preply', desc: 'Online lessons where you set the rate and the availability. The platform assigns you students and handles payments.' },
            ],
          },
          {
            heading: 'Fiverr: if you have a skill you can sell',
            paragraphs: [
              "Fiverr is a marketplace where you publish your services as **fixed-price gigs**, starting from $5. It works very well for specific, repeatable services: logos, translations, texts, video editing, voice-overs, SEO and much more. You define the service, the price and the extras.",
              "**It only makes sense if you have a skill to offer.** And be patient: the first clients usually take a while to arrive.",
            ],
            apps: [
              { slug: 'fiverr', desc: 'Publish your services as fixed-price gigs, from $5. You set the service, the price and the extras.' },
            ],
          },
          {
            heading: "And that's the guide",
            paragraphs: [
              "You've reached the end. You don't have to do everything: **pick what fits you, start little by little and keep adding**. Three things done well pay more than ten half-done.",
              'Come back to this guide whenever you want. Good luck!',
            ],
          },
        ],
      },
    ],
  },
};

const hollowButton =
  'inline-flex items-center justify-center rounded-lg border border-emerald-400 dark:border-emerald-500 px-4 py-2 text-sm font-semibold ' +
  'text-emerald-600 dark:text-emerald-400 transition-all duration-200 ' +
  'hover:bg-emerald-500 hover:text-white dark:hover:bg-emerald-500 dark:hover:text-white hover:border-transparent';

function AppCard({ slug, desc, createAccount }: { slug: string; desc: string; createAccount: (n: string) => string }) {
  const found = getAppBySlug(slug);
  if (!found) return null;
  const { app } = found;
  return (
    <div className="my-3 flex gap-4 rounded-xl border-l-4 border-emerald-500 bg-emerald-50/60 dark:bg-emerald-950/30 p-5">
      <AppLogo domain={app.domain} iconUrl={app.iconUrl} name={app.name} size={56} className="shrink-0" decorative />
      <div className="min-w-0 flex-1">
        <p className="text-lg font-bold text-gray-900 dark:text-gray-100">{app.name}</p>
        <p className="mt-1 mb-3 text-sm leading-relaxed text-gray-600 dark:text-gray-400">{desc}</p>
        <TrackedAffiliateLink href={app.url} appName={app.name} className={hollowButton}>
          {createAccount(app.name)}
        </TrackedAffiliateLink>
      </div>
    </div>
  );
}

export function GuideSteps({ locale }: { locale: Locale }) {
  const t = copy[locale];

  return (
    <section>
      {/* Índice */}
      <div id="pasos" className="scroll-mt-24 mb-12 rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-5 sm:p-6">
        <h2 className="text-xl font-extrabold text-gray-900 dark:text-gray-100">{t.indexTitle}</h2>
        <p className="mt-1 mb-4 text-sm text-gray-500 dark:text-gray-400">{t.indexSub}</p>
        <ol className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {Array.from({ length: TOTAL_STEPS }, (_, i) => {
            const step = t.steps[i];
            const n = i + 1;
            const inner = (
              <>
                <span
                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-bold ${
                    step
                      ? 'bg-emerald-500 text-white'
                      : 'bg-gray-100 dark:bg-gray-800 text-gray-400 dark:text-gray-500'
                  }`}
                >
                  {n}
                </span>
                <span className="min-w-0 text-sm font-semibold leading-snug">
                  {step ? step.short : `${t.stepWord} ${n}`}
                  {!step && <span className="block text-xs font-normal">{t.soon}</span>}
                </span>
              </>
            );
            return (
              <li key={n}>
                {step ? (
                  <a
                    href={`#paso-${n}`}
                    className="flex items-center gap-3 rounded-xl border border-gray-200 dark:border-gray-800 p-3 text-gray-800 dark:text-gray-200 transition-colors hover:border-emerald-400 hover:bg-emerald-50/60 dark:hover:bg-emerald-950/30"
                  >
                    {inner}
                  </a>
                ) : (
                  <div
                    aria-disabled="true"
                    className="flex items-center gap-3 rounded-xl border border-dashed border-gray-200 dark:border-gray-800 p-3 text-gray-400 dark:text-gray-500"
                  >
                    {inner}
                  </div>
                )}
              </li>
            );
          })}
        </ol>
      </div>

      {/* Pasos */}
      {t.steps.map((step, i) => (
        <article key={i} id={`paso-${i + 1}`} className="scroll-mt-24 mb-16">
          <h2 className={`${canarina.className} text-2xl md:text-3xl leading-tight text-gray-900 dark:text-gray-100 mb-4`}>
            <HighlightedText text={step.title} keywords={step.keywords} />
          </h2>
          {step.intro.map((p, j) => (
            <p key={j} className="mb-4 text-gray-700 dark:text-gray-300 leading-relaxed">
              <Rich locale={locale} text={p} />
            </p>
          ))}

          {step.sections.map((s, j) => (
            <div key={j}>
              <h3 className="mt-8 mb-3 text-lg font-bold text-gray-800 dark:text-gray-200">{s.heading}</h3>
              {s.paragraphs?.map((p, k) => (
                <p key={k} className="mb-4 text-gray-700 dark:text-gray-300 leading-relaxed">
                  <Rich locale={locale} text={p} />
                </p>
              ))}
              {s.notice && (
                <div className="my-4 rounded-xl border border-amber-200 dark:border-amber-900/60 bg-amber-50/70 dark:bg-amber-950/30 p-4 text-sm leading-relaxed text-gray-700 dark:text-gray-300">
                  <Rich locale={locale} text={s.notice} />
                </div>
              )}
              {s.list && (
                <ul className="mb-4 space-y-2">
                  {s.list.map((item, k) => (
                    <li key={k} className="flex gap-2 text-gray-700 dark:text-gray-300">
                      <span className="mt-0.5 text-emerald-500 shrink-0">✓</span>
                      <span><Rich locale={locale} text={item} /></span>
                    </li>
                  ))}
                </ul>
              )}
              {s.apps?.map((a) => (
                <AppCard key={a.slug} slug={a.slug} desc={a.desc} createAccount={t.createAccount} />
              ))}
              {s.after?.map((p, k) => (
                <p key={k} className="mt-4 text-gray-700 dark:text-gray-300 leading-relaxed">
                  <Rich locale={locale} text={p} />
                </p>
              ))}
            </div>
          ))}

          {/* Canal de YouTube */}
          <div className="mt-6 flex flex-col items-start gap-3 rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-5 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">{t.videoText(i + 1)}</p>
            <a href={YOUTUBE_URL} target="_blank" rel="noopener noreferrer" className={`${hollowButton} shrink-0`}>
              {t.videoButton}
            </a>
          </div>

          <a
            href="#pasos"
            className="mt-6 inline-block text-sm font-medium text-gray-500 dark:text-gray-400 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
          >
            {t.back}
          </a>
        </article>
      ))}
    </section>
  );
}
