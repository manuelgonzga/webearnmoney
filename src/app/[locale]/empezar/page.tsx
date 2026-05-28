import { Footer } from '@/components/Footer';
import { FaqSection } from '@/components/FaqSection';
import { faqsEs, faqsEn } from '@/components/SchemaMarkup';
import { getLocale } from 'next-intl/server';
import Link from 'next/link';
import type { Metadata } from 'next';

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://extraearnings.co';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const isEs = locale === 'es';
  return {
    title: isEs
      ? 'Cómo empezar a ganar dinero online sin agobiarte · ExtraEarnings'
      : 'How to start earning money online without burning out · ExtraEarnings',
    description: isEs
      ? 'Guía práctica y honesta para combinar apps de ingresos extra sin saturarte. Encuestas, juegos, estudios, wifi pasivo y más. Por dónde empezar y qué combinar según tu perfil.'
      : 'A practical and honest guide to combining extra income apps without burning out. Surveys, games, research studies, passive wifi, and more. Where to start and what to combine based on your profile.',
    alternates: {
      canonical: `${SITE_URL}/${locale}/empezar`,
      languages: { es: `${SITE_URL}/es/empezar`, en: `${SITE_URL}/en/empezar` },
    },
  };
}

/* ── Small reusable UI pieces ── */

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="text-2xl font-extrabold text-gray-900 dark:text-gray-100 mt-14 mb-4 leading-tight">
      {children}
    </h2>
  );
}

function SubTitle({ children }: { children: React.ReactNode }) {
  return (
    <h3 className="text-lg font-bold text-gray-800 dark:text-gray-200 mt-8 mb-2">
      {children}
    </h3>
  );
}

function TipBox({ children }: { children: React.ReactNode }) {
  return (
    <div className="my-6 flex gap-3 rounded-xl border border-emerald-100 dark:border-emerald-900/50 bg-emerald-50/60 dark:bg-emerald-950/30 p-4">
      <span className="text-emerald-500 shrink-0 mt-0.5">
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24"
          fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <line x1="9" y1="18" x2="15" y2="18" /><line x1="10" y1="22" x2="14" y2="22" />
          <path d="M15.09 14c.18-.98.65-1.74 1.41-2.5A4.65 4.65 0 0 0 18 8 6 6 0 0 0 6 8c0 1 .23 2.23 1.5 3.5A4.61 4.61 0 0 1 8.91 14" />
        </svg>
      </span>
      <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">{children}</p>
    </div>
  );
}

function WarningBox({ children }: { children: React.ReactNode }) {
  return (
    <div className="my-6 flex gap-3 rounded-xl border border-amber-100 dark:border-amber-900/50 bg-amber-50/60 dark:bg-amber-950/30 p-4">
      <span className="text-amber-500 shrink-0 mt-0.5">
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24"
          fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
          <line x1="12" y1="9" x2="12" y2="13" /><line x1="12" y1="17" x2="12.01" y2="17" />
        </svg>
      </span>
      <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">{children}</p>
    </div>
  );
}

function CommunityQuote({ text, source }: { text: string; source: string }) {
  return (
    <blockquote className="my-4 pl-4 border-l-2 border-emerald-300 dark:border-emerald-700">
      <p className="text-sm italic text-gray-600 dark:text-gray-400 leading-relaxed">&ldquo;{text}&rdquo;</p>
      <cite className="text-xs text-gray-400 dark:text-gray-600 not-italic mt-1 block">— {source}</cite>
    </blockquote>
  );
}

function CategoryCard({
  icon, title, effort, earning, desc, cta, href,
}: {
  icon: React.ReactNode; title: string; effort: string; earning: string; desc: string; cta: string; href: string;
}) {
  return (
    <div className="flex flex-col rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-5">
      <div className="flex items-start gap-3 mb-3">
        <span className="flex items-center justify-center w-9 h-9 rounded-lg bg-emerald-50 dark:bg-emerald-950/50 text-emerald-600 dark:text-emerald-400 border border-emerald-100 dark:border-emerald-900/50 shrink-0">
          {icon}
        </span>
        <div className="flex-1 min-w-0">
          <p className="font-bold text-gray-900 dark:text-gray-100">{title}</p>
          <div className="flex flex-wrap gap-2 mt-1.5">
            <span className="text-xs px-2 py-0.5 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400">{effort}</span>
            <span className="text-xs px-2 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-400">{earning}</span>
          </div>
        </div>
      </div>
      <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed flex-1">{desc}</p>
      <Link href={href} className="mt-4 text-xs font-semibold text-emerald-600 dark:text-emerald-400 hover:underline">
        {cta} →
      </Link>
    </div>
  );
}

/* ── Category icons ── */
const SURVEY_ICON = <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>;
const GAMING_ICON = <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="6" width="20" height="12" rx="2"/><path d="M6 12h4"/><path d="M8 10v4"/><circle cx="15" cy="13" r="1"/><circle cx="18" cy="11" r="1"/></svg>;
const RESEARCH_ICON = <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>;
const AI_ICON = <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="8" rx="2"/><rect x="2" y="14" width="20" height="8" rx="2"/><line x1="6" y1="6" x2="6.01" y2="6"/><line x1="6" y1="18" x2="6.01" y2="18"/></svg>;
const WIFI_ICON = <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12.55a11 11 0 0 1 14.08 0"/><path d="M1.42 9a16 16 0 0 1 21.16 0"/><path d="M8.53 16.11a6 6 0 0 1 6.95 0"/><circle cx="12" cy="20" r="1" fill="currentColor" stroke="none"/></svg>;
const PHOTO_ICON = <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg>;

function ProfileCard({
  title, tags, lines,
}: {
  title: string; tags: string[]; lines: string[];
}) {
  return (
    <div className="rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-5">
      <p className="font-bold text-gray-900 dark:text-gray-100 mb-2">{title}</p>
      <div className="flex flex-wrap gap-1.5 mb-3">
        {tags.map((tag) => (
          <span key={tag} className="text-xs px-2 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-400 font-medium">{tag}</span>
        ))}
      </div>
      <ul className="space-y-1">
        {lines.map((line, i) => (
          <li key={i} className="text-sm text-gray-600 dark:text-gray-400 flex gap-2">
            <span className="text-emerald-500 shrink-0">·</span>
            <span>{line}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ── Page ── */

export default async function StartGuidePage() {
  const locale = await getLocale();
  const isEs = locale === 'es';

  if (isEs) {
    return (
      <>
        <main className="max-w-3xl mx-auto px-4 py-12 pb-20">

          {/* Hero */}
          <div className="mb-10">
            <p className="text-xs font-bold uppercase tracking-widest text-emerald-600 dark:text-emerald-400 mb-3">Guía de inicio</p>
            <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 dark:text-gray-100 leading-tight mb-4">
              Cómo empezar sin agobiarte
            </h1>
            <p className="text-lg text-gray-600 dark:text-gray-400 leading-relaxed">
              Una guía honesta sobre por dónde empezar, qué combinar y cómo encajar estas apps en tu día a día sin que se conviertan en una segunda obligación.
            </p>
          </div>

          {/* Intro */}
          <SectionTitle>El error más común: instalarlo todo el primer día</SectionTitle>
          <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
            La mayoría de la gente que empieza con esto hace lo mismo: ve una lista de apps, instala todo de golpe y al cabo de una semana no ha tocado ninguna o las ha desinstalado todas. Es demasiado a la vez, los resultados tardan en aparecer y sin haber entendido bien cómo funciona cada cosa es fácil frustrarse.
          </p>
          <p className="mt-4 text-gray-700 dark:text-gray-300 leading-relaxed">
            La realidad es que cada categoría de apps funciona de forma muy distinta, pide un tipo de atención diferente y encaja mejor o peor en tu rutina según cómo seas. No hay una combinación perfecta para todo el mundo. Lo que funciona es ir probando poco a poco, ver qué se adapta a ti y quedarte con eso.
          </p>

          <TipBox>
            El objetivo no es maximizar ingresos desde el minuto uno. Es encontrar 2 o 3 cosas que encajen de verdad en tu día sin que lo notes, y dejar que el dinero se acumule solo con el tiempo.
          </TipBox>

          {/* Fases */}
          <SectionTitle>Cómo empezar paso a paso</SectionTitle>

          <SubTitle>Primeras 2 semanas: pon la base pasiva</SubTitle>
          <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
            Lo primero que hay que hacer es instalar las apps que no requieren ninguna acción diaria. Son las que menos tiempo piden y las que mejor sirven para entender el funcionamiento general sin agobios.
          </p>
          <ul className="mt-3 space-y-2">
            {[
              'Instala Honeygain y Pawns.app en los dispositivos que ya tienes encendidos habitualmente.',
              'Deja el reparto de ancho de banda activo y no vuelvas a tocarlas.',
              'Instala también Attapoll en el móvil. Activa las notificaciones y responde las encuestas que lleguen en ratos muertos (cola del super, transporte, esperas). Sin más.',
            ].map((item, i) => (
              <li key={i} className="flex gap-2 text-sm text-gray-600 dark:text-gray-400">
                <span className="flex items-center justify-center w-5 h-5 rounded-full bg-emerald-100 dark:bg-emerald-900/40 text-emerald-600 dark:text-emerald-400 text-xs font-bold shrink-0 mt-0.5">{i + 1}</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <SubTitle>Semanas 3 y 4: explora con calma</SubTitle>
          <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
            Con la base puesta, ya puedes echarle un vistazo a las demás categorías. No para instalarlo todo, sino para leer las guías de cada una y ver cuáles encajan con tu perfil y tu tiempo real.
          </p>
          <ul className="mt-3 space-y-2">
            {[
              'Lee la guía de Prolific y Respondent. Si tu perfil encaja, activa una cuenta y dale un vistazo cada día: es la categoría con mejor relación tiempo/dinero.',
              'Si ya pasas tiempo jugando, prueba una app de gaming para los ratos entre partida y partida o los descansos del trabajo.',
              'Si tienes perfil técnico (programación, matemáticas, redacción avanzada), lee la guía de Outlier o Mercor.',
            ].map((item, i) => (
              <li key={i} className="flex gap-2 text-sm text-gray-600 dark:text-gray-400">
                <span className="flex items-center justify-center w-5 h-5 rounded-full bg-emerald-100 dark:bg-emerald-900/40 text-emerald-600 dark:text-emerald-400 text-xs font-bold shrink-0 mt-0.5">{i + 1}</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <SubTitle>Mes 2 en adelante: optimiza lo que ya funciona</SubTitle>
          <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
            A estas alturas ya sabes qué apps usas realmente y cuáles has abandonado. Céntrate en las que sí has mantenido y ve mejorando tu uso de ellas: completa el perfil de encuestas, activa Content Delivery en Honeygain si está disponible en tu país, o sube el ritmo en los estudios de investigación si estás recibiendo buenos proyectos. No añadas más cosas sin haber consolidado las anteriores.
          </p>

          <WarningBox>
            Si llevas dos semanas sin abrir una app, probablemente no encaja con tu rutina. No pasa nada. Desinstálala y quédate con lo que sí usas.
          </WarningBox>

          {/* Categorías */}
          <SectionTitle>Cómo encaja cada categoría en tu día</SectionTitle>
          <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-6">
            Cada tipo de app pide un nivel de atención muy diferente. Entender esto es clave para no frustrarse ni sobrecargar tu tiempo.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <CategoryCard
              icon={SURVEY_ICON}
              title="Encuestas en el móvil"
              effort="Ratos muertos · 20 a 30 min/día"
              earning="$30 a $90/mes"
              desc="La mejor combinación para el día a día. Siempre 1 o 2 apps instaladas en el móvil para responder cuando estás esperando, en el transporte o en cualquier pausa. Sin obsesionarse: si no hay encuestas, no hay encuestas."
              cta="Ver guías"
              href={`/${locale}/encuestas-remuneradas`}
            />
            <CategoryCard
              icon={GAMING_ICON}
              title="Apps de juegos"
              effort="Solo si ya juegas · 0 esfuerzo extra"
              earning="$30 a $90/mes"
              desc="Solo merece la pena si ya pasas tiempo jugando. Úsala para los ratos entre búsqueda de partida, descansos del trabajo o del estudio. Con una sola app tienes suficiente: no intentes completar varias a la vez."
              cta="Ver guías"
              href={`/${locale}/ganar-jugando`}
            />
            <CategoryCard
              icon={RESEARCH_ICON}
              title="Estudios de investigación"
              effort="Vistazo diario · alta rentabilidad/hora"
              earning="$40 a $200/sesión"
              desc="Un vistazo de 2 minutos al día a la plataforma. Cuando aparece un estudio que encaja, la paga por hora es muy superior a cualquier encuesta. Lee la guía de cada uno para entender cómo mantener la cuenta en buen estado."
              cta="Ver guías"
              href={`/${locale}/estudios-de-investigacion`}
            />
            <CategoryCard
              icon={AI_ICON}
              title="IA y trabajo remoto"
              effort="Requiere perfil técnico"
              earning="$15 a $100/h"
              desc="La mejor paga de todo el listado, pero no es para todos. Lee la guía antes de inscribirte para saber si tu perfil encaja. Si encaja, puede convertirse en algo mucho más serio que un ingreso extra."
              cta="Ver guías"
              href={`/${locale}/entrenamiento-ia-trabajo-remoto`}
            />
            <CategoryCard
              icon={WIFI_ICON}
              title="WiFi pasivo"
              effort="Instalar una vez y olvidar"
              earning="$5 a $50/mes"
              desc="Instálalas todas (Honeygain y Pawns.app) en todos los dispositivos que ya dejes encendidos. No hace falta elegir: se pueden usar las dos a la vez en el mismo equipo y se complementan bien."
              cta="Ver guías"
              href={`/${locale}/ingresos-pasivos-internet`}
            />
            <CategoryCard
              icon={PHOTO_ICON}
              title="Venta de fotos"
              effort="Solo si te atrae de verdad"
              earning="$10 a $50/mes"
              desc="Esta categoría solo tiene sentido si ya haces fotografía o diseño y disfrutas haciéndolo. No es una forma de ganarse la vida rápido. Es construir un catálogo que genera ingresos pasivos con el tiempo si ya tienes el hábito de crear."
              cta="Ver guías"
              href={`/${locale}/venta-de-fotos`}
            />
          </div>

          {/* Combinaciones */}
          <SectionTitle>Combinaciones según tu perfil</SectionTitle>
          <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-6">
            No existe la combinación perfecta universal. Aquí tienes puntos de partida según cómo es tu día:
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <ProfileCard
              title="Estudiante o con mucho tiempo libre"
              tags={['Encuestas', 'Juegos', 'WiFi pasivo']}
              lines={[
                'Attapoll + Swagbucks en el móvil para ratos muertos',
                'Una app de gaming (Freecash o Gemsloot) para descansos',
                'Honeygain + Pawns.app activos en el ordenador',
                'Prolific si tienes perfil académico y tiempo para estudios',
              ]}
            />
            <ProfileCard
              title="Trabajas desde casa (PC encendido todo el día)"
              tags={['WiFi pasivo', 'Estudios', 'Encuestas']}
              lines={[
                'Honeygain y Pawns.app corriendo en segundo plano siempre',
                'Vistazo rápido a Prolific al empezar el día',
                'Attapoll en el móvil para las pausas',
                'Considerar Outlier si tienes perfil técnico',
              ]}
            />
            <ProfileCard
              title="Gamer habitual"
              tags={['Juegos', 'WiFi pasivo', 'Encuestas']}
              lines={[
                'Una app de gaming (una sola, elige bien) entre partidas',
                'Honeygain + Pawns.app activos en el PC de juego',
                'Attapoll en el móvil para los descansos',
                'Sin más: el gaming ya es el foco, no añadas presión',
              ]}
            />
            <ProfileCard
              title="Perfil técnico (dev, matemáticas, redacción)"
              tags={['IA & Remoto', 'Estudios', 'WiFi pasivo']}
              lines={[
                'Outlier o Mercor como objetivo principal: la mejor paga',
                'Prolific y Respondent para mientras esperas proyectos',
                'WiFi pasivo en todos los dispositivos de trabajo',
                'Encuestas solo si sobra tiempo',
              ]}
            />
            <ProfileCard
              title="Solo quieres ingresos completamente pasivos"
              tags={['WiFi pasivo']}
              lines={[
                'Honeygain + Pawns.app en todos los dispositivos que ya usas',
                'Nada más. Instala, olvida y revisa el saldo una vez al mes',
                'Expectativas realistas: $10 a $30/mes con varios dispositivos',
                'Sin encuestas, sin tareas, sin nada activo',
              ]}
            />
            <ProfileCard
              title="Fotógrafo o creador visual"
              tags={['Fotos', 'WiFi pasivo']}
              lines={[
                'Shutterstock + Adobe Stock si ya tienes catálogo propio',
                'Subir contenido regularmente y dejarlo generar ingresos',
                'Honeygain + Pawns.app de fondo mientras trabajas',
                'No mezclar con encuestas o juegos: el foco es el catálogo',
              ]}
            />
          </div>

          {/* Lo que dice la comunidad */}
          <SectionTitle>Lo que dice la comunidad</SectionTitle>
          <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
            Recopilación de consejos reales de usuarios que llevan tiempo usando estas apps:
          </p>

          <CommunityQuote
            text="El truco es que ya tengo el PC encendido de todas formas. Honeygain y Pawns solo están ahí de fondo. Si tuviera que encender algo extra para ganar $10 al mes no lo haría."
            source="Usuario de r/Honeygain"
          />
          <CommunityQuote
            text="Prolific es la única app que me ha parecido que realmente vale el tiempo. La paga por hora es real y los estudios son interesantes. Le echo un vistazo cada mañana y ya."
            source="Usuario de r/beermoney"
          />
          <CommunityQuote
            text="Con las apps de juegos no intentes jugar varios títulos a la vez. Escoge uno, completa los hitos de ese y luego pasa al siguiente. Si no, acabas sin terminar nada."
            source="Usuario de r/Freecash"
          />
          <CommunityQuote
            text="Las encuestas funcionan mucho mejor si tienes el perfil rellenado al 100% desde el principio. Muchas veces no es mala suerte, es simplemente que el perfil está incompleto."
            source="Usuario de r/Attapoll"
          />
          <CommunityQuote
            text="Lo más importante es no obsesionarse con las ganancias diarias. Mira el saldo una vez a la semana como mucho. Si lo miras todos los días y ves poco, te agobias y lo dejas."
            source="Usuario de r/beermoney"
          />
          <CommunityQuote
            text="Si tienes varios dispositivos, instala las apps de ancho de banda en todos. Yo tengo el portátil, el PC de escritorio y el móvil. Se nota la diferencia comparado con un solo dispositivo."
            source="Usuario de r/passive_income"
          />
          <CommunityQuote
            text="Respondent tarda en dar proyectos pero cuando llegan pagan muy bien. Una sesión de 45 minutos me pagó más que una semana entera de encuestas. Hay que tener paciencia con el perfil."
            source="Usuario de r/beermoney"
          />
          <CommunityQuote
            text="Llevo dos años con Attapoll y sigue siendo lo más constante que tengo. Pequeño pero seguro. La clave es responder rápido cuando llegan las notificaciones porque las plazas se llenan."
            source="Usuario de r/Attapoll"
          />
          <CommunityQuote
            text="Outlier requiere un proceso de selección que puede frustrar al principio. Si no te cogen en un proyecto, sigue intentándolo con otros. Los perfiles técnicos suelen entrar antes."
            source="Usuario de r/outlier_ai"
          />
          <CommunityQuote
            text="Lo que me funcionó fue empezar solo con el WiFi pasivo el primer mes. Sin hacer nada más. Cuando vi que el dinero se acumulaba solo, me animé a probar las encuestas. Así es como se empieza."
            source="Usuario de r/passive_income"
          />

          <div className="mt-12 text-center">
            <Link
              href={`/${locale}`}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-sm transition-colors shadow-md shadow-emerald-500/25"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 12L12 4l9 8"/><path d="M5 10.5V20a1 1 0 001 1h4v-4h4v4h4a1 1 0 001-1v-9.5"/>
              </svg>
              Ver todos los métodos
            </Link>
          </div>

        </main>

        <FaqSection title="Preguntas frecuentes" faqs={faqsEs} />

        <Footer />
      </>
    );
  }

  /* ── ENGLISH ── */
  return (
    <>
      <main className="max-w-3xl mx-auto px-4 py-12 pb-20">

        <div className="mb-10">
          <p className="text-xs font-bold uppercase tracking-widest text-emerald-600 dark:text-emerald-400 mb-3">Getting started</p>
          <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 dark:text-gray-100 leading-tight mb-4">
            How to start without burning out
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-400 leading-relaxed">
            An honest guide on where to begin, what to combine, and how to fit these apps into your day without turning them into another chore.
          </p>
        </div>

        <SectionTitle>The most common mistake: installing everything on day one</SectionTitle>
        <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
          Most people who start with this do the same thing: they find a list of apps, install everything at once, and within a week they have not touched any of them — or they have already uninstalled the whole lot. It is too much at once, results take time to show up, and without understanding how each thing actually works, it is easy to get frustrated and give up.
        </p>
        <p className="mt-4 text-gray-700 dark:text-gray-300 leading-relaxed">
          The reality is that each category of apps works very differently, demands a different kind of attention, and fits better or worse into your routine depending on who you are. There is no perfect combination for everyone. What works is trying things out gradually, seeing what actually fits your life, and sticking with that.
        </p>

        <TipBox>
          The goal is not to maximize earnings from minute one. It is to find 2 or 3 things that genuinely fit into your day without you noticing, and let the money build up on its own over time.
        </TipBox>

        <SectionTitle>How to start, step by step</SectionTitle>

        <SubTitle>First 2 weeks: lay the passive foundation</SubTitle>
        <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
          The first thing to do is install the apps that require no daily action. These are the ones that demand the least time and are the best way to get a feel for how things work without any pressure.
        </p>
        <ul className="mt-3 space-y-2">
          {[
            'Install Honeygain and Pawns.app on the devices you already leave running.',
            'Turn on bandwidth sharing and do not touch them again.',
            'Install Attapoll on your phone. Turn on notifications and answer whatever surveys arrive during idle moments — queues, commutes, waiting rooms. Nothing more.',
          ].map((item, i) => (
            <li key={i} className="flex gap-2 text-sm text-gray-600 dark:text-gray-400">
              <span className="flex items-center justify-center w-5 h-5 rounded-full bg-emerald-100 dark:bg-emerald-900/40 text-emerald-600 dark:text-emerald-400 text-xs font-bold shrink-0 mt-0.5">{i + 1}</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <SubTitle>Weeks 3 and 4: explore at your own pace</SubTitle>
        <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
          With the base in place, you can start looking at the other categories — not to install everything, but to read each guide and figure out which ones actually match your profile and available time.
        </p>
        <ul className="mt-3 space-y-2">
          {[
            'Read the Prolific and Respondent guides. If your profile fits, open an account and check it daily. This is the category with the best time-to-money ratio.',
            'If you already spend time gaming, try one gaming app for the gaps between matches or during work and study breaks.',
            'If you have a technical background (coding, maths, advanced writing), read the Outlier or Mercor guide.',
          ].map((item, i) => (
            <li key={i} className="flex gap-2 text-sm text-gray-600 dark:text-gray-400">
              <span className="flex items-center justify-center w-5 h-5 rounded-full bg-emerald-100 dark:bg-emerald-900/40 text-emerald-600 dark:text-emerald-400 text-xs font-bold shrink-0 mt-0.5">{i + 1}</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <SubTitle>Month 2 onwards: improve what is already working</SubTitle>
        <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
          By now you know which apps you actually use and which ones you have dropped. Focus on the ones you kept and gradually get more out of them: complete your survey profile, enable Content Delivery on Honeygain if it is available in your country, or increase your activity on research studies if you are getting good projects. Do not add more things until you have settled into the ones you already have.
        </p>

        <WarningBox>
          If you have not opened an app in two weeks, it probably does not fit your routine. That is fine. Uninstall it and keep what you are actually using.
        </WarningBox>

        <SectionTitle>How each category fits into your day</SectionTitle>
        <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-6">
          Each type of app demands a very different level of attention. Understanding this is key to avoiding frustration and not overloading your time.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <CategoryCard
            icon={SURVEY_ICON}
            title="Mobile surveys"
            effort="Idle moments · 20 to 30 min/day"
            earning="$30 to $90/mo"
            desc="The best fit for everyday life. Keep 1 or 2 apps on your phone and answer surveys while waiting, commuting, or on any short break. No obsessing: if there are no surveys, there are no surveys."
            cta="View guides"
            href={`/${locale}/paid-surveys`}
          />
          <CategoryCard
            icon={GAMING_ICON}
            title="Gaming apps"
            effort="Only if you already play · 0 extra effort"
            earning="$30 to $90/mo"
            desc="Only worth it if you already spend time gaming. Use it during queue waits, work breaks, or study pauses. One app is more than enough — do not try to run several at once."
            cta="View guides"
            href={`/${locale}/gaming-rewards`}
          />
          <CategoryCard
            icon={RESEARCH_ICON}
            title="Research studies"
            effort="Daily glance · high hourly value"
            earning="$40 to $200/session"
            desc="A 2-minute daily check. When a matching study appears, the hourly rate is well above any survey. Read each guide to understand how to keep your account in good standing."
            cta="View guides"
            href={`/${locale}/research-studies`}
          />
          <CategoryCard
            icon={AI_ICON}
            title="AI & remote work"
            effort="Requires a technical profile"
            earning="$15 a $100/hr"
            desc="The best pay on the entire list, but not for everyone. Read the guide before signing up to check if your profile fits. If it does, this can become far more than a side income."
            cta="View guides"
            href={`/${locale}/ai-training-remote-work`}
          />
          <CategoryCard
            icon={WIFI_ICON}
            title="Passive WiFi"
            effort="Install once, forget it"
            earning="$5 to $50/mo"
            desc="Install all of them (Honeygain and Pawns.app) on every device you already leave on. No need to choose: both can run on the same machine at the same time and work well together."
            cta="View guides"
            href={`/${locale}/passive-internet-income`}
          />
          <CategoryCard
            icon={PHOTO_ICON}
            title="Selling photos"
            effort="Only if you genuinely enjoy it"
            earning="$10 to $50/mo"
            desc="This category only makes sense if you already do photography or design and enjoy doing it. It is not a way to make money fast. It is about building a catalogue that earns passively over time if you already have the habit of creating."
            cta="View guides"
            href={`/${locale}/selling-photos`}
          />
        </div>

        <SectionTitle>Combinations by profile</SectionTitle>
        <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-6">
          There is no universal perfect combination. Here are starting points based on how your day looks:
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <ProfileCard
            title="Student or lots of free time"
            tags={['Surveys', 'Gaming', 'Passive WiFi']}
            lines={[
              'Attapoll + Swagbucks on mobile for idle moments',
              'One gaming app (Freecash or Gemsloot) for breaks',
              'Honeygain + Pawns.app running on your computer',
              'Prolific if you have an academic profile and time for studies',
            ]}
          />
          <ProfileCard
            title="Work from home (PC on all day)"
            tags={['Passive WiFi', 'Studies', 'Surveys']}
            lines={[
              'Honeygain and Pawns.app always running in the background',
              'Quick Prolific check at the start of your day',
              'Attapoll on your phone for breaks',
              'Consider Outlier if you have a technical background',
            ]}
          />
          <ProfileCard
            title="Regular gamer"
            tags={['Gaming', 'Passive WiFi', 'Surveys']}
            lines={[
              'One gaming app (one only, choose well) between matches',
              'Honeygain + Pawns.app running on your gaming PC',
              'Attapoll on your phone for downtime',
              "Nothing more: gaming is already the focus, don't add pressure",
            ]}
          />
          <ProfileCard
            title="Technical profile (dev, maths, writing)"
            tags={['AI & Remote', 'Studies', 'Passive WiFi']}
            lines={[
              'Outlier or Mercor as the main goal: best pay available',
              'Prolific and Respondent while waiting for projects',
              'Passive WiFi on all work devices',
              'Surveys only if you have time to spare',
            ]}
          />
          <ProfileCard
            title="Only want fully passive income"
            tags={['Passive WiFi']}
            lines={[
              'Honeygain + Pawns.app on every device you already use',
              'Nothing else. Install, forget, check the balance once a month',
              'Realistic expectations: $10 to $30/mo with several devices',
              'No surveys, no tasks, nothing active required',
            ]}
          />
          <ProfileCard
            title="Photographer or visual creator"
            tags={['Photos', 'Passive WiFi']}
            lines={[
              'Shutterstock + Adobe Stock if you already have a portfolio',
              'Upload content regularly and let it generate passive income',
              'Honeygain + Pawns.app running in the background while you work',
              'Do not mix with surveys or games: the focus is the catalogue',
            ]}
          />
        </div>

        <SectionTitle>What the community says</SectionTitle>
        <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
          Real advice from users who have been doing this for a while:
        </p>

        <CommunityQuote
          text="The trick is that my PC is already on anyway. Honeygain and Pawns just sit there in the background. If I had to turn something on just to make $10 a month, I would not bother."
          source="r/Honeygain user"
        />
        <CommunityQuote
          text="Prolific is the only app I actually feel is worth my time. The hourly rate is real and the studies are interesting. I check it every morning and that is it."
          source="r/beermoney user"
        />
        <CommunityQuote
          text="With gaming apps do not try to juggle several titles at once. Pick one, complete the milestones for that one, then move on to the next. Otherwise you end up finishing nothing."
          source="r/Freecash user"
        />
        <CommunityQuote
          text="Surveys work much better when your profile is 100% complete from the start. A lot of the time it is not bad luck — it is just an incomplete profile."
          source="r/Attapoll user"
        />
        <CommunityQuote
          text="The most important thing is not to obsess over daily earnings. Check the balance once a week at most. If you check every day and see little, you get discouraged and quit."
          source="r/beermoney user"
        />
        <CommunityQuote
          text="If you have multiple devices, install the bandwidth apps on all of them. I have a laptop, a desktop, and my phone. The difference compared to a single device is noticeable."
          source="r/passive_income user"
        />
        <CommunityQuote
          text="Respondent takes a while to land projects but when they come they pay really well. One 45-minute session paid me more than a whole week of surveys. You just have to be patient with the profile."
          source="r/beermoney user"
        />
        <CommunityQuote
          text="I have been using Attapoll for two years and it is still the most consistent thing I have. Small but reliable. The key is responding fast when notifications come in because spots fill up quickly."
          source="r/Attapoll user"
        />
        <CommunityQuote
          text="Outlier has a selection process that can be frustrating at first. If you do not get into one project, keep applying for others. Technical profiles tend to get in faster."
          source="r/outlier_ai user"
        />
        <CommunityQuote
          text="What worked for me was starting with just the passive WiFi apps for the first month. Nothing else. When I saw the money building up on its own, I felt motivated to try surveys. That is how you ease into it."
          source="r/passive_income user"
        />

        <div className="mt-12 text-center">
          <Link
            href={`/${locale}`}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-sm transition-colors shadow-md shadow-emerald-500/25"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 12L12 4l9 8"/><path d="M5 10.5V20a1 1 0 001 1h4v-4h4v4h4a1 1 0 001-1v-9.5"/>
            </svg>
            View all methods
          </Link>
        </div>

      </main>

      <FaqSection title="Frequently asked questions" faqs={faqsEn} />

      <Footer />
    </>
  );
}
