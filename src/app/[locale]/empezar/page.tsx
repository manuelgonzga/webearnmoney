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
      ? 'Guía práctica y honesta para combinar más de 20 métodos de ingresos extra sin saturarte. Encuestas, juegos, freelance, cashback, ahorro e inversión y más. Por dónde empezar según tu perfil.'
      : 'A practical and honest guide to combining 20+ extra income methods without burning out. Surveys, gaming, freelance, cashback, savings, investing, and more. Where to start based on your profile.',
    alternates: {
      canonical: `${SITE_URL}/${locale}/empezar`,
      languages: { 'x-default': `${SITE_URL}/es/empezar`, es: `${SITE_URL}/es/empezar`, en: `${SITE_URL}/en/empezar` },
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
  icon, title, effort, desc, cta, href,
}: {
  icon: React.ReactNode; title: string; effort: string; desc: string; cta: string; href: string;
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
const MICROTASKS_ICON = <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><rect x="8" y="2" width="8" height="4" rx="1"/><line x1="9" y1="12" x2="15" y2="12"/><line x1="9" y1="16" x2="13" y2="16"/></svg>;
const LANGUAGES_ICON = <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><text x="12" y="18" textAnchor="middle" fontSize="18" fontFamily="system-ui, sans-serif">文</text></svg>;
const CASHBACK_ICON = <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="M15 9l-6 6"/><circle cx="9.5" cy="9.5" r="1.5" fill="currentColor" stroke="none"/><circle cx="14.5" cy="14.5" r="1.5" fill="currentColor" stroke="none"/></svg>;
const FREELANCE_ICON = <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/></svg>;
const FINTECH_ICON = <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/></svg>;
const WEBTESTING_ICON = <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8"/><path d="M12 17v4"/><path d="M9 10l2 2 4-4"/></svg>;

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

function LayerBadge({ label, color }: { label: string; color: 'green' | 'blue' | 'purple' }) {
  const styles = {
    green: 'bg-emerald-100 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-400 border-emerald-200 dark:border-emerald-800',
    blue: 'bg-blue-100 dark:bg-blue-900/40 text-blue-700 dark:text-blue-400 border-blue-200 dark:border-blue-800',
    purple: 'bg-purple-100 dark:bg-purple-900/40 text-purple-700 dark:text-purple-400 border-purple-200 dark:border-purple-800',
  };
  return (
    <span className={`text-xs font-bold px-2.5 py-1 rounded-full border ${styles[color]}`}>{label}</span>
  );
}

/* ── Page ── */

export default async function StartGuidePage() {
  const locale = await getLocale();
  const isEs = locale === 'es';

  if (isEs) {
    return (
      <>
        <div className="max-w-3xl mx-auto px-4 pt-8 pb-0">
          <a
            href={`/${locale}`}
            className="inline-flex items-center gap-2 text-sm font-medium text-gray-500 dark:text-gray-400 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="15 18 9 12 15 6" />
            </svg>
            Volver al inicio
          </a>
        </div>
        <main className="max-w-3xl mx-auto px-4 py-12 pb-20">

          {/* Hero */}
          <div className="mb-10">
            <p className="text-xs font-bold uppercase tracking-widest text-emerald-600 dark:text-emerald-400 mb-3">Guía de inicio</p>
            <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 dark:text-gray-100 leading-tight mb-4">
              Cómo empezar sin agobiarte
            </h1>
            <p className="text-lg text-gray-600 dark:text-gray-400 leading-relaxed">
              Una guía honesta sobre por dónde empezar, qué combinar y cómo encajar estos métodos en tu día a día según tu perfil. Sin instalar todo el primer día, sin expectativas infladas.
            </p>
          </div>

          {/* Intro */}
          <SectionTitle>El error más común: instalarlo todo el primer día</SectionTitle>
          <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
            La mayoría de la gente que empieza con esto hace lo mismo: ve una lista larga de apps y métodos, instala todo de golpe y al cabo de una semana no ha tocado ninguno. Es demasiado a la vez. Los resultados tardan en aparecer, hay demasiadas interfaces que aprender y sin haber entendido bien cómo funciona cada cosa es muy fácil frustrarse y dejarlo.
          </p>
          <p className="mt-4 text-gray-700 dark:text-gray-300 leading-relaxed">
            Cada categoría funciona de forma completamente distinta, pide un tipo de atención diferente y encaja mejor o peor en tu rutina dependiendo de quién seas y cómo sea tu día. No hay una combinación perfecta universal. Lo que hay es un orden lógico para ir probando cosas sin saturarte.
          </p>

          <TipBox>
            El objetivo no es estar en todo. Es encontrar 3 o 4 cosas que encajen de verdad en tu vida sin que lo notes, y dejar que el dinero se acumule solo con el tiempo.
          </TipBox>

          {/* Las tres capas */}
          <SectionTitle>Las tres capas de ingresos</SectionTitle>
          <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-6">
            La mejor forma de entender estos métodos es organizarlos por el nivel de esfuerzo que piden. Hay tres capas muy distintas:
          </p>

          <div className="space-y-4">
            <div className="rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-5">
              <div className="flex items-center gap-3 mb-2">
                <LayerBadge label="Capa 1 · Completamente pasivo" color="green" />
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                Métodos que funcionan solos o que aprovechan tiempo que ya pierdes sin hacer nada. <strong className="text-gray-700 dark:text-gray-300">WiFi compartido</strong> (Honeygain, Pawns.app), <strong className="text-gray-700 dark:text-gray-300">cashback en compras</strong> (TopCashback, iGraal), <strong className="text-gray-700 dark:text-gray-300">cripto con staking</strong> (Binance, Coinbase) y <strong className="text-gray-700 dark:text-gray-300">encuestas en ratos libres</strong> (Attapoll, Swagbucks) — mientras vas en el metro, ves una serie o esperas en cualquier sitio. Son los primeros que hay que activar.
              </p>
            </div>
            <div className="rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-5">
              <div className="flex items-center gap-3 mb-2">
                <LayerBadge label="Capa 2 · Activo ligero" color="blue" />
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                Métodos que requieren pequeñas acciones con un mínimo de atención, sin compromisos de tiempo fijos. <strong className="text-gray-700 dark:text-gray-300">Microtareas</strong> (Clickworker, SproutGigs), <strong className="text-gray-700 dark:text-gray-300">juegos</strong> (Gemsloot, Freecash), <strong className="text-gray-700 dark:text-gray-300">estudios de investigación</strong> (Prolific, Respondent) y <strong className="text-gray-700 dark:text-gray-300">tester web</strong> (UserTesting, Test IO). Los haces cuando tienes un rato y los dejas cuando no.
              </p>
            </div>
            <div className="rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-5">
              <div className="flex items-center gap-3 mb-2">
                <LayerBadge label="Capa 3 · Habilidades específicas" color="purple" />
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                Métodos que requieren habilidades concretas o dedicación real, pero que tienen el mayor potencial de ingresos. <strong className="text-gray-700 dark:text-gray-300">Entrenamiento de IA</strong>, <strong className="text-gray-700 dark:text-gray-300">clases de idiomas</strong>, <strong className="text-gray-700 dark:text-gray-300">freelance</strong> y <strong className="text-gray-700 dark:text-gray-300">venta de fotos</strong>. No son para todos, pero quien encaja puede ganar muy por encima del resto.
              </p>
            </div>
          </div>

          {/* Fases */}
          <SectionTitle>Cómo empezar paso a paso</SectionTitle>

          <SubTitle>Semana 1: activa la capa pasiva</SubTitle>
          <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
            Empieza solo con lo que no requiere ninguna acción diaria. Es lo que menos tiempo pide y lo que mejor sirve para entender el funcionamiento general sin agobios.
          </p>
          <ul className="mt-3 space-y-2">
            {[
              'Instala Honeygain y Pawns.app en todos los dispositivos que ya tienes encendidos habitualmente. PC, portátil, móvil. Deja el reparto de ancho de banda activo y no vuelvas a tocarlas.',
              'Instala la extensión de TopCashback o iGraal en el navegador. Tarda dos minutos y a partir de ahí te avisará sola cada vez que entres en una tienda con cashback disponible.',
              'Si tienes cripto o quieres empezar a invertir en ella, considera abrir una cuenta en Binance o Coinbase para activar el staking y generar rendimiento variable según el activo desde el primer día.',
            ].map((item, i) => (
              <li key={i} className="flex gap-2 text-sm text-gray-600 dark:text-gray-400">
                <span className="flex items-center justify-center w-5 h-5 rounded-full bg-emerald-100 dark:bg-emerald-900/40 text-emerald-600 dark:text-emerald-400 text-xs font-bold shrink-0 mt-0.5">{i + 1}</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <SubTitle>Semanas 2 y 3: añade una capa activa ligera</SubTitle>
          <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
            Con la base pasiva funcionando, ya puedes añadir algo que requiera un mínimo de acción. Elige solo una cosa según lo que más te encaje.
          </p>
          <ul className="mt-3 space-y-2">
            {[
              'Instala Attapoll en el móvil y activa las notificaciones. Responde encuestas en ratos muertos: cola del super, transporte, esperas. Sin más.',
              'Si ya pasas tiempo jugando, prueba Gemsloot o Freecash para los ratos entre partida y partida.',
              'Si quieres algo con más variedad de tareas, regístrate en Clickworker o SproutGigs y dedica 20 minutos al día cuando tengas tiempo.',
            ].map((item, i) => (
              <li key={i} className="flex gap-2 text-sm text-gray-600 dark:text-gray-400">
                <span className="flex items-center justify-center w-5 h-5 rounded-full bg-emerald-100 dark:bg-emerald-900/40 text-emerald-600 dark:text-emerald-400 text-xs font-bold shrink-0 mt-0.5">{i + 1}</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <SubTitle>Mes 2: explora la capa de habilidades</SubTitle>
          <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
            Con la base pasiva y alguna actividad ligera ya en marcha, es el momento de leer las guías de los métodos más avanzados y ver cuáles encajan con tu perfil. No todos son para todos, pero quien encaja puede cambiar el orden de magnitud de sus ingresos.
          </p>
          <ul className="mt-3 space-y-2">
            {[
              'Si hablas un idioma con nivel avanzado, lee la guía de Preply. Con un perfil bien trabajado y las primeras valoraciones, dar clases puede convertirse en el método más rentable de toda la lista.',
              'Si tienes perfil técnico (programación, matemáticas, redacción avanzada), lee la guía de Outlier o Mercor. La paga por hora es notablemente superior a cualquier otra categoría.',
              'Si tienes habilidades digitales (diseño, código, marketing, redacción), considera abrir un perfil en Fiverr o Upwork. Los primeros clientes tardan en llegar pero la curva de ingresos no tiene techo.',
              'Si te interesa la investigación, activa una cuenta en Prolific y Respondent. Un vistazo diario de 2 minutos es suficiente para no perder las oportunidades cuando aparecen.',
              'Si eres observador y te gusta dar opiniones detalladas, prueba UserTesting: supera el test de práctica y empieza a recibir tests de webs reales a $10 cada uno. Si quieres ir más lejos, Test IO paga más por encontrar bugs de forma sistemática.',
            ].map((item, i) => (
              <li key={i} className="flex gap-2 text-sm text-gray-600 dark:text-gray-400">
                <span className="flex items-center justify-center w-5 h-5 rounded-full bg-emerald-100 dark:bg-emerald-900/40 text-emerald-600 dark:text-emerald-400 text-xs font-bold shrink-0 mt-0.5">{i + 1}</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <SubTitle>Mes 3 en adelante: optimiza lo que ya funciona</SubTitle>
          <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
            A estas alturas ya sabes qué has mantenido y qué has abandonado. Céntrate solo en lo que sí usas: completa el perfil de encuestas, sube el precio en Preply si tienes valoraciones, activa Content Delivery en Honeygain si está disponible en tu país, o sube el ritmo en los estudios si estás recibiendo buenos proyectos. No añadas más métodos sin haber consolidado los anteriores.
          </p>

          <WarningBox>
            Si llevas dos semanas sin abrir algo, probablemente no encaja con tu rutina. No pasa nada. Desinstálalo y quédate con lo que sí usas. Tres métodos bien usados generan más que diez a medias.
          </WarningBox>

          {/* Categorías */}
          <SectionTitle>Cómo encaja cada categoría en tu día</SectionTitle>
          <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-6">
            Cada tipo de método pide un nivel de atención muy diferente. Entender esto es clave para no frustrarse ni sobrecargar tu tiempo.
          </p>

          <p className="text-xs font-bold uppercase tracking-widest text-emerald-600 dark:text-emerald-400 mb-3">Capa 1 · Completamente pasivo</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
            <CategoryCard
              icon={WIFI_ICON}
              title="WiFi pasivo"
              effort="Instalar una vez y olvidar"
              desc="Instálalas en todos los dispositivos que ya dejes encendidos. Honeygain y Pawns.app se pueden usar a la vez en el mismo equipo. No hace falta elegir."
              cta="Ver guías"
              href={`/${locale}/ingresos-pasivos-internet`}
            />
            <CategoryCard
              icon={CASHBACK_ICON}
              title="Cashback en compras"
              effort="Extensión instalada · 0 esfuerzo"
              desc="Instala la extensión del navegador una vez y ya está. Te avisará sola cuando entres en una tienda con cashback. El dinero vuelve automáticamente después de cada compra."
              cta="Ver guías"
              href={`/${locale}/cashback-compras`}
            />
            <CategoryCard
              icon={FINTECH_ICON}
              title="Ahorro remunerado"
              effort="Abrir cuenta una vez · pasivo total"
              desc="Si tienes cripto o quieres invertir en ella, activa el staking en Binance o Coinbase y genera rendimiento desde el primer día sin hacer nada más."
              cta="Ver guías"
              href={`/${locale}/ahorro-e-inversion`}
            />
            <CategoryCard
              icon={SURVEY_ICON}
              title="Encuestas en ratos libres"
              effort="Metro, series, esperas · sin esfuerzo real"
              desc="Instala la app y responde cuando el móvil ya está en tu mano sin hacer nada: en el metro, viendo una serie, esperando en cualquier sitio. Sin agenda, sin obligación: si no hay encuestas, no hay encuestas."
              cta="Ver guías"
              href={`/${locale}/encuestas-remuneradas`}
            />
          </div>

          <p className="text-xs font-bold uppercase tracking-widest text-blue-600 dark:text-blue-400 mb-3">Capa 2 · Activo ligero</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
            <CategoryCard
              icon={MICROTASKS_ICON}
              title="Microtareas online"
              effort="Cuando tengas un rato · flexible"
              desc="Tareas cortas y variadas: clasificar imágenes, transcribir audio, hacer búsquedas. Clickworker paga mejor pero requiere evaluación; SproutGigs es más accesible para empezar."
              cta="Ver guías"
              href={`/${locale}/microtareas-online`}
            />
            <CategoryCard
              icon={GAMING_ICON}
              title="Apps de juegos"
              effort="Solo si ya juegas · 0 esfuerzo extra"
              desc="Solo merece la pena si ya pasas tiempo jugando. Úsala para ratos entre partidas o descansos. Con una sola app tienes suficiente: no intentes completar varias a la vez."
              cta="Ver guías"
              href={`/${locale}/ganar-jugando`}
            />
            <CategoryCard
              icon={RESEARCH_ICON}
              title="Estudios de investigación"
              effort="Vistazo diario · alta rentabilidad/hora"
              desc="2 minutos de vistazo al día. Cuando aparece un estudio que encaja, la paga por hora es muy superior a cualquier encuesta. Requiere perfil completo y paciencia."
              cta="Ver guías"
              href={`/${locale}/estudios-de-investigacion`}
            />
            <CategoryCard
              icon={WEBTESTING_ICON}
              title="Tester web"
              effort="Por sesión · sin horario fijo"
              desc="Navega webs y apps como usuario real y narra lo que piensas en voz alta. UserTesting paga $10 por test de 20 minutos. Test IO paga por bugs encontrados y tiene más potencial para quien se implica."
              cta="Ver guías"
              href={`/${locale}/pruebas-de-usabilidad`}
            />
          </div>

          <p className="text-xs font-bold uppercase tracking-widest text-purple-600 dark:text-purple-400 mb-3">Capa 3 · Habilidades específicas</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
            <CategoryCard
              icon={AI_ICON}
              title="IA y trabajo remoto"
              effort="Requiere perfil técnico"
              desc="La mejor paga de todo el listado, pero no es para todos. Lee la guía antes de inscribirte. Si tu perfil encaja, puede convertirse en algo mucho más serio que un ingreso extra."
              cta="Ver guías"
              href={`/${locale}/entrenamiento-ia-trabajo-remoto`}
            />
            <CategoryCard
              icon={LANGUAGES_ICON}
              title="Clases de idiomas"
              effort="Requiere nivel avanzado en un idioma"
              desc="Si dominas un idioma puedes cobrar por enseñarlo desde casa. Preply tiene más volumen de alumnos; iTalki te da más control sobre tus tarifas. Las primeras valoraciones son el punto de inflexión."
              cta="Ver guías"
              href={`/${locale}/clases-de-idiomas`}
            />
            <CategoryCard
              icon={FREELANCE_ICON}
              title="Trabajo freelance"
              effort="Requiere habilidades digitales"
              desc="Diseño, código, redacción, marketing, traducción. Fiverr para servicios concretos con precio fijo; Upwork para proyectos más grandes y clientes recurrentes. Sin techo de ingresos."
              cta="Ver guías"
              href={`/${locale}/trabajo-freelance`}
            />
            <CategoryCard
              icon={PHOTO_ICON}
              title="Venta de fotos"
              effort="Solo si ya creas contenido visual"
              desc="Solo tiene sentido si ya haces fotografía o diseño. No es para hacerse rico rápido. Es construir un catálogo que genera ingresos pasivos con el tiempo si ya tienes el hábito de crear."
              cta="Ver guías"
              href={`/${locale}/venta-de-fotos`}
            />
          </div>

          {/* Combinaciones */}
          <SectionTitle>Combinaciones según tu perfil</SectionTitle>
          <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-6">
            No existe la combinación perfecta universal. Aquí tienes puntos de partida concretos según cómo es tu día:
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <ProfileCard
              title="Quieres lo más pasivo posible"
              tags={['WiFi pasivo', 'Cashback', 'Cripto']}
              lines={[
                'Honeygain + Pawns.app en todos los dispositivos',
                'Extensión de TopCashback o iGraal en el navegador',
                'Cuenta en Coinbase para hacer staking y generar rendimiento con tu cripto',
                'Nada más. Instala, olvida y revisa una vez al mes',
              ]}
            />
            <ProfileCard
              title="Estudiante o con mucho tiempo libre"
              tags={['Encuestas', 'Microtareas', 'Juegos', 'WiFi pasivo']}
              lines={[
                'Attapoll + Swagbucks en el móvil para ratos muertos',
                'Clickworker o SproutGigs para cuando tengas más rato',
                'Una app de gaming (Freecash o Gemsloot) para descansos',
                'Honeygain + Pawns.app + Cashback activos de fondo',
              ]}
            />
            <ProfileCard
              title="Trabajas desde casa (PC encendido todo el día)"
              tags={['WiFi pasivo', 'Estudios', 'Encuestas', 'Cashback']}
              lines={[
                'Honeygain y Pawns.app corriendo en segundo plano siempre',
                'Extensión de cashback instalada en el navegador de trabajo',
                'Vistazo rápido a Prolific al empezar el día',
                'Attapoll en el móvil para las pausas',
              ]}
            />
            <ProfileCard
              title="Gamer habitual"
              tags={['Juegos', 'WiFi pasivo', 'Encuestas']}
              lines={[
                'Una app de gaming (una sola) entre partidas',
                'Honeygain + Pawns.app activos en el PC de juego',
                'Attapoll en el móvil para los descansos',
                'Sin más: el gaming ya es el foco, no añadas presión',
              ]}
            />
            <ProfileCard
              title="Hablas un idioma con nivel avanzado"
              tags={['Idiomas', 'WiFi pasivo', 'Cashback']}
              lines={[
                'Preply como objetivo principal: crea el perfil, graba el vídeo',
                'Empieza con tarifa baja para conseguir las primeras valoraciones',
                'iTalki como plataforma complementaria para más alumnos',
                'WiFi pasivo y cashback de fondo como base pasiva',
              ]}
            />
            <ProfileCard
              title="Perfil técnico (dev, matemáticas, redacción)"
              tags={['IA & Remoto', 'Freelance', 'Estudios']}
              lines={[
                'Outlier o Mercor como objetivo principal: la mejor paga',
                'Prolific y Respondent para mientras esperas proyectos',
                'Upwork para proyectos freelance si quieres más control',
                'WiFi pasivo y cashback de fondo, siempre',
              ]}
            />
            <ProfileCard
              title="Tienes habilidades creativas o digitales"
              tags={['Freelance', 'Fotos', 'Cashback']}
              lines={[
                'Fiverr para lanzar gigs concretos y construir reputación rápido',
                'Upwork para proyectos de mayor envergadura cuando tengas valoraciones',
                'Shutterstock + Adobe Stock si ya tienes catálogo visual propio',
                'Cashback y WiFi pasivo como capa base sin esfuerzo',
              ]}
            />
            <ProfileCard
              title="Quieres que tu dinero también trabaje"
              tags={['Cripto', 'Cashback', 'WiFi pasivo']}
              lines={[
                'Coinbase para empezar con cripto: simple, regulado y con staking sin complicaciones',
                'Binance para maximizar rendimientos: más de 350 activos y staking con mayor variedad',
                'TopCashback o iGraal para recuperar parte de lo que ya gastas',
                'Honeygain + Pawns.app para el mínimo ingreso activo posible',
              ]}
            />
            <ProfileCard
              title="Eres observador y te fijas en los detalles"
              tags={['Tester web', 'Encuestas', 'WiFi pasivo']}
              lines={[
                'UserTesting como punto de entrada: supera el test de práctica y ya empiezas a recibir tests',
                'Test IO para cuando quieras más ingresos: busca bugs de forma sistemática y cobra por los válidos',
                'Attapoll en el móvil para complementar con encuestas en ratos muertos',
                'WiFi pasivo y cashback de fondo como base sin esfuerzo',
              ]}
            />
          </div>

          {/* Lo que dice la comunidad */}
          <SectionTitle>Lo que dice la comunidad</SectionTitle>
          <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
            Recopilación de consejos reales de usuarios que llevan tiempo usando estos métodos:
          </p>

          <CommunityQuote
            text="El truco es que ya tengo el PC encendido de todas formas. Honeygain y Pawns solo están ahí de fondo. Si tuviera que encender algo extra para ganar $10 al mes no lo haría."
            source="Usuario de r/Honeygain"
          />
          <CommunityQuote
            text="Lo más importante es no obsesionarse con las ganancias diarias. Mira el saldo una vez a la semana como mucho. Si lo miras todos los días y ves poco, te agobias y lo dejas."
            source="Usuario de r/beermoney"
          />
          <CommunityQuote
            text="Prolific es la única app que me ha parecido que realmente vale el tiempo. La paga por hora es real y los estudios son interesantes. Le echo un vistazo cada mañana y ya."
            source="Usuario de r/beermoney"
          />
          <CommunityQuote
            text="El vídeo de presentación en Preply lo es todo. Tardé una tarde en grabarlo bien y en la primera semana ya tenía tres alumnos. Sin vídeo estás invisible."
            source="Usuario de r/languagelearning"
          />
          <CommunityQuote
            text="Con las apps de juegos no intentes completar varios títulos a la vez. Escoge uno, completa los hitos de ese y luego pasa al siguiente. Si no, acabas sin terminar nada."
            source="Usuario de r/Freecash"
          />
          <CommunityQuote
            text="Clickworker requiere pasar las evaluaciones con calma al principio. Los que se precipitan y bajan la puntuación de calidad se quedan sin tareas disponibles. Lo primero es la puntuación, no la velocidad."
            source="Usuario de r/WorkOnline"
          />
          <CommunityQuote
            text="Las encuestas funcionan mucho mejor si tienes el perfil rellenado al 100% desde el principio. Muchas veces no es mala suerte, es simplemente que el perfil está incompleto."
            source="Usuario de r/Attapoll"
          />
          <CommunityQuote
            text="En Fiverr los primeros pedidos son lentos pero cuando tienes diez valoraciones de cinco estrellas la cosa cambia completamente. Hay que aguantar el precio bajo esas primeras semanas."
            source="Usuario de r/freelance"
          />
          <CommunityQuote
            text="Respondent tarda en dar proyectos pero cuando llegan pagan muy bien. Una sesión de 45 minutos me pagó más que una semana entera de encuestas. Hay que tener paciencia con el perfil."
            source="Usuario de r/beermoney"
          />
          <CommunityQuote
            text="Si tienes varios dispositivos, instala las apps de ancho de banda en todos. Yo tengo el portátil, el PC de escritorio y el móvil. Se nota la diferencia comparado con un solo dispositivo."
            source="Usuario de r/passive_income"
          />
          <CommunityQuote
            text="Empecé con Coinbase porque la interfaz es muy sencilla. Luego abrí Binance para aprovechar mejor el staking. Los dos juntos son la combinación perfecta para generar rendimiento con cripto sin complicaciones."
            source="Usuario de r/SpainFinance"
          />
          <CommunityQuote
            text="Lo que me funcionó fue empezar solo con el WiFi pasivo el primer mes. Sin hacer nada más. Cuando vi que el dinero se acumulaba solo, me animé a probar las encuestas. Así es como se empieza."
            source="Usuario de r/passive_income"
          />
          <CommunityQuote
            text="UserTesting me sorprendió. El test de práctica es fácil si hablas con naturalidad mientras navegas. Desde entonces hago 3 o 4 tests a la semana cuando me avisan. Son 20 minutos y $10 cada vez."
            source="Usuario de r/beermoney"
          />
          <CommunityQuote
            text="Test IO requiere más paciencia que UserTesting pero los meses buenos triplico lo que gano con encuestas. La clave es aprender a documentar bien los bugs desde el principio."
            source="Usuario de r/WorkOnline"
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
      <div className="max-w-3xl mx-auto px-4 pt-8 pb-0">
        <a
          href={`/${locale}`}
          className="inline-flex items-center gap-2 text-sm font-medium text-gray-500 dark:text-gray-400 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="15 18 9 12 15 6" />
          </svg>
          Back to home
        </a>
      </div>
      <main className="max-w-3xl mx-auto px-4 py-12 pb-20">

        <div className="mb-10">
          <p className="text-xs font-bold uppercase tracking-widest text-emerald-600 dark:text-emerald-400 mb-3">Getting started</p>
          <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 dark:text-gray-100 leading-tight mb-4">
            How to start without burning out
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-400 leading-relaxed">
            An honest guide on where to begin, what to combine, and how to fit these methods into your daily life based on your profile. Without installing everything on day one, without inflated expectations.
          </p>
        </div>

        <SectionTitle>The most common mistake: installing everything on day one</SectionTitle>
        <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
          Most people who start with this do the same thing: they find a long list of apps and methods, install everything at once, and within a week they have not touched any of them. It is too much at once. Results take time to show up, there are too many interfaces to learn, and without understanding how each thing actually works it is very easy to get frustrated and quit.
        </p>
        <p className="mt-4 text-gray-700 dark:text-gray-300 leading-relaxed">
          Each category works in a completely different way, demands a different kind of attention, and fits better or worse into your routine depending on who you are and how your day looks. There is no universally perfect combination. What there is, is a logical order for trying things without overwhelming yourself.
        </p>

        <TipBox>
          The goal is not to be in everything. It is to find 3 or 4 things that genuinely fit into your life without you noticing, and let the money build up on its own over time.
        </TipBox>

        <SectionTitle>The three income layers</SectionTitle>
        <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-6">
          The best way to understand these methods is to organise them by the level of effort they require. There are three very distinct layers:
        </p>

        <div className="space-y-4">
          <div className="rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-5">
            <div className="flex items-center gap-3 mb-2">
              <LayerBadge label="Layer 1 · Fully passive" color="green" />
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
              Methods that run on their own or make use of time you were already wasting. <strong className="text-gray-700 dark:text-gray-300">Bandwidth sharing</strong> (Honeygain, Pawns.app), <strong className="text-gray-700 dark:text-gray-300">cashback on purchases</strong> (TopCashback, iGraal), <strong className="text-gray-700 dark:text-gray-300">crypto staking</strong> (Binance, Coinbase), and <strong className="text-gray-700 dark:text-gray-300">surveys during idle moments</strong> (Attapoll, Swagbucks) — on the commute, watching a series, waiting anywhere. These are the first ones to activate.
            </p>
          </div>
          <div className="rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-5">
            <div className="flex items-center gap-3 mb-2">
              <LayerBadge label="Layer 2 · Light active" color="blue" />
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
              Methods that require small actions with a minimum of attention, and no fixed time commitment. <strong className="text-gray-700 dark:text-gray-300">Microtasks</strong> (Clickworker, SproutGigs), <strong className="text-gray-700 dark:text-gray-300">gaming</strong> (Gemsloot, Freecash), <strong className="text-gray-700 dark:text-gray-300">research studies</strong> (Prolific, Respondent), and <strong className="text-gray-700 dark:text-gray-300">web testing</strong> (UserTesting, Test IO). You do them when you have a moment and skip them when you do not.
            </p>
          </div>
          <div className="rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-5">
            <div className="flex items-center gap-3 mb-2">
              <LayerBadge label="Layer 3 · Specific skills" color="purple" />
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
              Methods that require specific skills or real commitment, but that carry the highest earning potential. <strong className="text-gray-700 dark:text-gray-300">AI training</strong>, <strong className="text-gray-700 dark:text-gray-300">language tutoring</strong>, <strong className="text-gray-700 dark:text-gray-300">freelance work</strong>, and <strong className="text-gray-700 dark:text-gray-300">selling photos</strong>. Not for everyone, but those who fit can earn well above the rest.
            </p>
          </div>
        </div>

        <SectionTitle>How to start, step by step</SectionTitle>

        <SubTitle>Week 1: activate the passive layer</SubTitle>
        <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
          Start only with what requires no daily action. These are the least demanding and the best way to understand how things work without any pressure.
        </p>
        <ul className="mt-3 space-y-2">
          {[
            'Install Honeygain and Pawns.app on every device you already leave running — desktop, laptop, phone. Turn on bandwidth sharing and do not touch them again.',
            'Install the TopCashback or iGraal browser extension. It takes two minutes, and from that point it will alert you automatically whenever you visit a store with available cashback.',
            'If you have crypto or want to start investing in it, consider opening a Binance or Coinbase account to activate staking and generate variable returns depending on the asset from day one.',
          ].map((item, i) => (
            <li key={i} className="flex gap-2 text-sm text-gray-600 dark:text-gray-400">
              <span className="flex items-center justify-center w-5 h-5 rounded-full bg-emerald-100 dark:bg-emerald-900/40 text-emerald-600 dark:text-emerald-400 text-xs font-bold shrink-0 mt-0.5">{i + 1}</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <SubTitle>Weeks 2 and 3: add a light active layer</SubTitle>
        <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
          With the passive base running, you can add something that requires a minimum of action. Pick just one based on what fits you best.
        </p>
        <ul className="mt-3 space-y-2">
          {[
            'Install Attapoll on your phone and turn on notifications. Answer surveys during idle moments — queues, commutes, waiting rooms. Nothing more.',
            'If you already spend time gaming, try Gemsloot or Freecash during the gaps between matches.',
            'If you want more variety in tasks, sign up for Clickworker or SproutGigs and spend 20 minutes a day when you have time.',
          ].map((item, i) => (
            <li key={i} className="flex gap-2 text-sm text-gray-600 dark:text-gray-400">
              <span className="flex items-center justify-center w-5 h-5 rounded-full bg-emerald-100 dark:bg-emerald-900/40 text-emerald-600 dark:text-emerald-400 text-xs font-bold shrink-0 mt-0.5">{i + 1}</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <SubTitle>Month 2: explore the skills layer</SubTitle>
        <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
          With the passive base and some light activity already going, it is time to read the guides for the more advanced methods and see which ones fit your profile. Not all of them are for everyone, but whoever fits can change the scale of their income entirely.
        </p>
        <ul className="mt-3 space-y-2">
          {[
            'If you speak a language at an advanced level, read the Preply guide. With a well-crafted profile and the first reviews, tutoring can become the most profitable method on the entire list.',
            'If you have a technical background (coding, maths, advanced writing), read the Outlier or Mercor guide. The hourly rate is noticeably above any other category.',
            'If you have digital skills (design, code, marketing, writing), consider opening a profile on Fiverr or Upwork. The first clients take a while to come, but the income curve has no ceiling.',
            'If research interests you, activate an account on Prolific and Respondent. A 2-minute daily check is enough to catch opportunities when they come up.',
            'If you are observant and like giving detailed feedback, try UserTesting: pass the practice test and start receiving real website tests at $10 each. If you want to go further, Test IO pays more for finding bugs systematically.',
          ].map((item, i) => (
            <li key={i} className="flex gap-2 text-sm text-gray-600 dark:text-gray-400">
              <span className="flex items-center justify-center w-5 h-5 rounded-full bg-emerald-100 dark:bg-emerald-900/40 text-emerald-600 dark:text-emerald-400 text-xs font-bold shrink-0 mt-0.5">{i + 1}</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <SubTitle>Month 3 onwards: improve what is already working</SubTitle>
        <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
          By now you know what you have kept and what you have dropped. Focus only on what you actually use: complete your survey profile, raise your Preply rate if you have reviews, enable Content Delivery on Honeygain if available in your country, or increase your activity on research studies if you are getting good projects. Do not add more methods until you have settled into the ones you have.
        </p>

        <WarningBox>
          If you have not opened something in two weeks, it probably does not fit your routine. That is fine. Uninstall it and keep what you are actually using. Three methods used well generate more than ten used halfway.
        </WarningBox>

        <SectionTitle>How each category fits into your day</SectionTitle>
        <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-6">
          Each type of method demands a very different level of attention. Understanding this is key to avoiding frustration and not overloading your time.
        </p>

        <p className="text-xs font-bold uppercase tracking-widest text-emerald-600 dark:text-emerald-400 mb-3">Layer 1 · Fully passive</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
          <CategoryCard
            icon={WIFI_ICON}
            title="Passive WiFi"
            effort="Install once, forget it"
            desc="Install on every device you already leave running. Honeygain and Pawns.app can run simultaneously on the same machine. No need to choose between them."
            cta="View guides"
            href={`/${locale}/passive-internet-income`}
          />
          <CategoryCard
            icon={CASHBACK_ICON}
            title="Cashback shopping"
            effort="Extension installed · zero effort"
            desc="Install the browser extension once and you are done. It alerts you automatically when you visit a store with cashback. Money comes back automatically after every purchase."
            cta="View guides"
            href={`/${locale}/cashback-shopping`}
          />
          <CategoryCard
            icon={FINTECH_ICON}
            title="Paid savings"
            effort="Open account once · fully passive"
            desc="If you have crypto or want to invest in it, activate staking on Binance or Coinbase and earn yield from day one with nothing else to do."
            cta="View guides"
            href={`/${locale}/savings-and-investing`}
          />
          <CategoryCard
            icon={SURVEY_ICON}
            title="Surveys during idle time"
            effort="Commute, series, waiting · no real effort"
            desc="Install the app and answer when your phone is already in your hand with nothing to do: on the commute, watching a series, waiting anywhere. No schedule, no obligation — if there are no surveys, there are no surveys."
            cta="View guides"
            href={`/${locale}/paid-surveys`}
          />
        </div>

        <p className="text-xs font-bold uppercase tracking-widest text-blue-600 dark:text-blue-400 mb-3">Layer 2 · Light active</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
          <CategoryCard
            icon={MICROTASKS_ICON}
            title="Online microtasks"
            effort="Whenever you have time · flexible"
            desc="Short varied tasks: sorting images, transcribing audio, web lookups. Clickworker pays better but requires an assessment; SproutGigs is more accessible to start with."
            cta="View guides"
            href={`/${locale}/online-microtasks`}
          />
          <CategoryCard
            icon={GAMING_ICON}
            title="Gaming apps"
            effort="Only if you already play · zero extra effort"
            desc="Only worth it if you already spend time gaming. Use it between matches or during breaks. One app is enough — do not try to run several at once."
            cta="View guides"
            href={`/${locale}/gaming-rewards`}
          />
          <CategoryCard
            icon={RESEARCH_ICON}
            title="Research studies"
            effort="Daily glance · high hourly value"
            desc="A 2-minute daily check. When a matching study comes up, the hourly rate is well above any survey. Requires a complete profile and patience."
            cta="View guides"
            href={`/${locale}/research-studies`}
          />
          <CategoryCard
            icon={WEBTESTING_ICON}
            title="Web testing"
            effort="Per session · no fixed schedule"
            desc="Browse websites and apps as a real user and narrate your thoughts out loud. UserTesting pays $10 per 20-minute test. Test IO pays per bug found and has higher potential for those who go deep."
            cta="View guides"
            href={`/${locale}/usability-testing`}
          />
        </div>

        <p className="text-xs font-bold uppercase tracking-widest text-purple-600 dark:text-purple-400 mb-3">Layer 3 · Specific skills</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
          <CategoryCard
            icon={AI_ICON}
            title="AI & remote work"
            effort="Requires a technical profile"
            desc="The best pay on the entire list, but not for everyone. Read the guide before signing up. If your profile fits, this can become far more than side income."
            cta="View guides"
            href={`/${locale}/ai-training-remote-work`}
          />
          <CategoryCard
            icon={LANGUAGES_ICON}
            title="Language tutoring"
            effort="Requires advanced level in a language"
            desc="If you speak a language well you can charge to teach it from home. Preply has more student volume; iTalki gives more control over your rates. First reviews are the turning point."
            cta="View guides"
            href={`/${locale}/language-tutoring`}
          />
          <CategoryCard
            icon={FREELANCE_ICON}
            title="Freelance work"
            effort="Requires digital skills"
            desc="Design, code, writing, marketing, translation. Fiverr for specific packaged services; Upwork for larger projects and recurring clients. No income ceiling."
            cta="View guides"
            href={`/${locale}/freelance-work`}
          />
          <CategoryCard
            icon={PHOTO_ICON}
            title="Selling photos"
            effort="Only if you already create visual content"
            desc="Only makes sense if you already do photography or design and enjoy it. Not a way to make money fast. It is about building a catalogue that earns passively if you already have the creative habit."
            cta="View guides"
            href={`/${locale}/selling-photos`}
          />
        </div>

        <SectionTitle>Combinations by profile</SectionTitle>
        <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-6">
          There is no universal perfect combination. Here are concrete starting points based on how your day looks:
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <ProfileCard
            title="Want the most passive setup possible"
            tags={['Passive WiFi', 'Cashback', 'Crypto']}
            lines={[
              'Honeygain + Pawns.app on every device you already use',
              'TopCashback or iGraal extension in your browser',
              'Coinbase account to stake crypto and generate yield on your holdings',
              'Nothing else. Install, forget, check the balance once a month',
            ]}
          />
          <ProfileCard
            title="Student or lots of free time"
            tags={['Surveys', 'Microtasks', 'Gaming', 'Passive WiFi']}
            lines={[
              'Attapoll + Swagbucks on mobile for idle moments',
              'Clickworker or SproutGigs when you have more time',
              'One gaming app (Freecash or Gemsloot) for breaks',
              'Honeygain + Pawns.app + cashback running in the background',
            ]}
          />
          <ProfileCard
            title="Work from home (PC on all day)"
            tags={['Passive WiFi', 'Studies', 'Surveys', 'Cashback']}
            lines={[
              'Honeygain and Pawns.app always running in the background',
              'Cashback extension installed in your work browser',
              'Quick Prolific check at the start of your day',
              'Attapoll on your phone for breaks',
            ]}
          />
          <ProfileCard
            title="Regular gamer"
            tags={['Gaming', 'Passive WiFi', 'Surveys']}
            lines={[
              'One gaming app (one only, choose well) between matches',
              'Honeygain + Pawns.app running on your gaming PC',
              'Attapoll on your phone for downtime',
              "Gaming is already the focus — don't add pressure",
            ]}
          />
          <ProfileCard
            title="Speak a language at an advanced level"
            tags={['Languages', 'Passive WiFi', 'Cashback']}
            lines={[
              'Preply as the main goal: build the profile, record the video',
              'Start with a lower rate to get the first reviews quickly',
              'iTalki as a complementary platform for more students',
              'Passive WiFi and cashback as the background base',
            ]}
          />
          <ProfileCard
            title="Technical profile (dev, maths, writing)"
            tags={['AI & Remote', 'Freelance', 'Studies']}
            lines={[
              'Outlier or Mercor as the main goal: best pay available',
              'Prolific and Respondent while waiting for projects',
              'Upwork for freelance projects if you want more control',
              'Passive WiFi and cashback in the background, always',
            ]}
          />
          <ProfileCard
            title="Have creative or digital skills"
            tags={['Freelance', 'Photos', 'Cashback']}
            lines={[
              'Fiverr to launch specific gigs and build reputation fast',
              'Upwork for larger projects once you have reviews',
              'Shutterstock + Adobe Stock if you already have a visual portfolio',
              'Cashback and passive WiFi as the effortless base layer',
            ]}
          />
          <ProfileCard
            title="Want your money working too"
            tags={['Crypto', 'Cashback', 'Passive WiFi']}
            lines={[
              'Coinbase to start with crypto: simple, regulated, and staking without complexity',
              'Binance to maximise returns: 350+ assets and staking with greater variety',
              'TopCashback or iGraal to recover part of what you already spend',
              'Honeygain + Pawns.app for the minimum active income possible',
            ]}
          />
          <ProfileCard
            title="You are observant and detail-oriented"
            tags={['Web testing', 'Surveys', 'Passive WiFi']}
            lines={[
              'UserTesting as the entry point: pass the practice test and start receiving tests straight away',
              'Test IO for higher earnings: find bugs systematically and get paid per valid report',
              'Attapoll on your phone to complement with surveys during idle moments',
              'Passive WiFi and cashback running in the background as the effortless base',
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
          text="The most important thing is not to obsess over daily earnings. Check the balance once a week at most. If you check every day and see little, you get discouraged and quit."
          source="r/beermoney user"
        />
        <CommunityQuote
          text="Prolific is the only app I actually feel is worth my time. The hourly rate is real and the studies are interesting. I check it every morning and that is it."
          source="r/beermoney user"
        />
        <CommunityQuote
          text="The intro video on Preply is everything. I spent one afternoon recording it properly and had three students in the first week. Without a video you are invisible."
          source="r/languagelearning user"
        />
        <CommunityQuote
          text="With gaming apps do not try to juggle several titles at once. Pick one, complete the milestones for that one, then move on to the next. Otherwise you end up finishing nothing."
          source="r/Freecash user"
        />
        <CommunityQuote
          text="Clickworker requires going through the assessments carefully at the start. People who rush and drop their quality score end up with no tasks available. Score first, speed second."
          source="r/WorkOnline user"
        />
        <CommunityQuote
          text="Surveys work much better when your profile is 100% complete from the start. A lot of the time it is not bad luck — it is just an incomplete profile."
          source="r/Attapoll user"
        />
        <CommunityQuote
          text="On Fiverr the first orders are slow, but once you have ten five-star reviews things change completely. You have to hold the low price through those first few weeks."
          source="r/freelance user"
        />
        <CommunityQuote
          text="Respondent takes a while to land projects but when they come they pay really well. One 45-minute session paid me more than a whole week of surveys. You just have to be patient with the profile."
          source="r/beermoney user"
        />
        <CommunityQuote
          text="I started with Coinbase because the interface is very simple. Then I opened Binance to get better staking rates. Both together are the perfect combination to generate crypto yield without any complexity."
          source="r/EuropeFIRE user"
        />
        <CommunityQuote
          text="What worked for me was starting with just the passive WiFi apps for the first month. Nothing else. When I saw the money building up on its own, I felt motivated to try surveys. That is how you ease into it."
          source="r/passive_income user"
        />
        <CommunityQuote
          text="UserTesting surprised me. The practice test is easy if you talk naturally while browsing. I now do 3 or 4 tests a week whenever I get a notification. Twenty minutes and $10 each time."
          source="r/beermoney user"
        />
        <CommunityQuote
          text="Test IO takes more patience than UserTesting but in good months I triple what I make from surveys. The key is learning to document bugs properly from the start."
          source="r/WorkOnline user"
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
