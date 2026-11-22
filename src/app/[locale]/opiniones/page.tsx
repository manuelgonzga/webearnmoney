import { getTranslations } from 'next-intl/server';
import type { Metadata } from 'next';
import { Footer } from '@/components/Footer';
import { ReviewAvatar } from '@/components/ReviewAvatar';
import { ReviewsIndex, type IndexApp, type IndexSnippet } from '@/components/ReviewsIndex';
import { getNeutralDescription, hasReviewPage } from '@/data/appReviews';
import { categories } from '@/data/methods';
import { canarina } from '@/lib/fonts';
import { jsonLd } from '@/lib/jsonLd';
import { plusCount } from '@/lib/plusCount';
import { defaultOgImage } from '@/lib/seo';
import { AVATAR_KEYS } from '@/lib/reviewAvatars';
import { getReviewIndexData } from '@/lib/reviews';
import { translateComments } from '@/lib/reviewTranslate';

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://extraearnings.co';

// Las cifras y opiniones nuevas aparecen sin redesplegar: se regenera cada 5 minutos.
export const revalidate = 300;

export function generateStaticParams() {
  return [{ locale: 'es' }, { locale: 'en' }];
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const isEs = locale === 'es';
  const title = isEs ? 'Buscador de opiniones de apps de ingresos extra | Gami' : 'Reviews search for extra income apps | Gami';
  const description = isEs
    ? 'Busca opiniones reales de apps de ingresos extra: estrellas y comentarios de quien las ha probado, con el correo verificado. Encuentra tu app y opina.'
    : 'Search real reviews of extra income apps: ratings and comments from people who tried them, with a verified email. Find your app and add yours.';
  const pageUrl = `${SITE_URL}/${locale}/opiniones`;
  return {
    title,
    description,
    alternates: {
      canonical: pageUrl,
      languages: {
        'x-default': `${SITE_URL}/en/opiniones`,
        es: `${SITE_URL}/es/opiniones`,
        en: `${SITE_URL}/en/opiniones`,
      },
    },
    openGraph: {
      type: 'website',
      url: pageUrl,
      title,
      description,
      siteName: 'Gami · ExtraEarnings',
      locale: isEs ? 'es_ES' : 'en_US',
      images: [defaultOgImage(locale)],
    },
    twitter: { card: 'summary_large_image', title, description, images: [defaultOgImage(locale).url] },
    robots: { index: true, follow: true },
  };
}

// Colocación del collage de avatares: cada uno con su altura y giro, para que no parezca una rejilla.
const COLLAGE: { key: (typeof AVATAR_KEYS)[number]; offset: string; rotate: string }[] = [
  { key: 'sun', offset: 'mt-0', rotate: '-rotate-6' },
  { key: 'clover', offset: 'mt-10', rotate: 'rotate-3' },
  { key: 'ant', offset: 'mt-2', rotate: '-rotate-3' },
  { key: 'moon', offset: 'mt-14', rotate: 'rotate-6' },
  { key: 'sprout', offset: 'mt-6', rotate: 'rotate-2' },
  { key: 'flame', offset: 'mt-0', rotate: '-rotate-6' },
  { key: 'compass', offset: 'mt-12', rotate: 'rotate-3' },
  { key: 'shield', offset: 'mt-4', rotate: '-rotate-3' },
];

export default async function ReviewsIndexPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: rawLocale } = await params;
  const locale = rawLocale === 'en' ? 'en' : 'es';
  const isEs = locale === 'es';
  const t = await getTranslations({ locale });
  const { summaries, recent, people } = await getReviewIndexData();

  const totalApps = categories.reduce((n, c) => n + c.apps.length, 0);
  const apps: IndexApp[] = categories.flatMap((category) =>
    category.apps
      .filter((app) => hasReviewPage(app.slug))
      .map((app) => {
        const summary = summaries[app.slug];
        return {
          slug: app.slug,
          name: app.name,
          domain: app.iconDomain ?? app.domain,
          iconUrl: app.iconUrl,
          categoryId: category.id,
          categoryTitle: t(category.titleKey as never),
          description: getNeutralDescription(app.slug, locale),
          href: `/${locale}/opiniones/${app.slug}`,
          count: summary?.count ?? 0,
          average: summary?.average ?? 0,
        };
      }),
  );
  const nameBySlug = Object.fromEntries(apps.map((a) => [a.slug, a]));

  const usable = recent.filter((r) => r.comment && nameBySlug[r.app_slug]?.href);
  // En inglés se traducen automáticamente las 30 más recientes escritas en español.
  const withTranslation = isEs
    ? usable.map((r) => ({ ...r, commentTranslated: null as string | null }))
    : await translateComments(usable, 30);

  const snippets: IndexSnippet[] = withTranslation
    .map((r) => ({
      id: r.id,
      appSlug: r.app_slug,
      appName: nameBySlug[r.app_slug].name,
      href: nameBySlug[r.app_slug].href!,
      rating: r.rating,
      name: r.name,
      comment: r.commentTranslated ?? r.comment!,
      original: r.commentTranslated ? r.comment! : undefined,
      translated: Boolean(r.commentTranslated),
      avatar: r.avatar,
    }));

  const totalReviews = Object.values(summaries).reduce((n, s) => n + s.count, 0);

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: isEs ? 'Inicio' : 'Home', item: `${SITE_URL}/${locale}` },
      { '@type': 'ListItem', position: 2, name: isEs ? 'Opiniones' : 'Reviews', item: `${SITE_URL}/${locale}/opiniones` },
    ],
  };

  const itemListSchema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: isEs ? 'Opiniones de apps de ingresos extra' : 'Extra income app reviews',
    url: `${SITE_URL}/${locale}/opiniones`,
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: apps.map((app, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: `${app.name} ${isEs ? 'opiniones' : 'reviews'}`,
        url: `${SITE_URL}${app.href}`,
      })),
    },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(itemListSchema) }} />

      <ReviewsIndex
        apps={apps}
        snippets={snippets}
        locale={locale}
        bannerTitle={
          <>
            <p className="mb-4 inline-flex items-center gap-2 border border-emerald-500/40 bg-emerald-500/10 px-3 py-1 text-xs font-bold uppercase tracking-widest text-emerald-300">
              <span aria-hidden>★</span> {isEs ? 'Opiniones de usuarios' : 'User reviews'}
            </p>
            <h1 className={`${canarina.className} text-4xl leading-[1.05] text-gray-100 sm:text-5xl lg:text-6xl`}>
              {isEs ? (
                <>
                  Opiniones de apps de ingresos extra:{' '}
                  <span className="text-emerald-400">lo que dice quien ya las ha probado</span>
                </>
              ) : (
                <>
                  Extra income app reviews:{' '}
                  <span className="text-emerald-400">what people who tried them say</span>
                </>
              )}
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-gray-300">
              {isEs
                ? 'Estrellas y comentarios de personas reales, con el correo verificado. Busca una app o una palabra y mira qué cuentan.'
                : 'Ratings and comments from real people, with a verified email. Search an app or a word and see what they say.'}
            </p>
          </>
        }
        bannerStats={
          <div className="mt-9 flex flex-wrap items-baseline gap-x-10 gap-y-3">
            <p className={`${canarina.className} text-4xl leading-none text-gray-100 sm:text-5xl`}>
              {plusCount(totalApps)}{' '}
              <span className="text-2xl text-emerald-400 sm:text-3xl">{isEs ? 'apps analizadas' : 'apps reviewed'}</span>
            </p>
            {totalReviews > 0 && (
              <p className={`${canarina.className} text-4xl leading-none text-gray-100 sm:text-5xl`}>
                {plusCount(totalReviews)}{' '}
                <span className="text-2xl text-emerald-400 sm:text-3xl">
                  {isEs ? (totalReviews === 1 ? 'opinión' : 'opiniones') : totalReviews === 1 ? 'review' : 'reviews'}
                </span>
              </p>
            )}
          </div>
        }
        bannerCommunity={
          <div className="border-l-2 border-emerald-500/60 pl-4">
            <p className="text-sm leading-relaxed text-gray-300">
              <strong className="text-gray-100">{isEs ? 'Esto lo hacemos entre todos.' : 'We build this together.'}</strong>{' '}
              {totalReviews > 0 ? (
                <>
                  <span className={`${canarina.className} text-2xl leading-none text-emerald-400`}>{totalReviews}</span>{' '}
                  {isEs
                    ? `${totalReviews === 1 ? 'persona ya ha contado' : 'personas ya han contado'} su experiencia.`
                    : `${totalReviews === 1 ? 'person has' : 'people have'} already shared their experience.`}
                </>
              ) : isEs ? (
                'Sé de las primeras personas en contar la tuya.'
              ) : (
                'Be among the first to share yours.'
              )}{' '}
              {isEs
                ? 'Cada opinión ayuda a que la próxima persona decida mejor.'
                : 'Every review helps the next person decide better.'}
            </p>
            {people.length > 0 && (
              <div className="mt-3 flex flex-wrap items-center gap-2">
                <span className="text-xs text-gray-400">{isEs ? 'Últimas opiniones de' : 'Latest reviews from'}</span>
                {people.slice(0, 3).map((person, i) => (
                  <span
                    key={i}
                    className="max-w-[10rem] truncate border border-gray-700 bg-gray-900/70 px-2.5 py-1 text-xs font-semibold text-gray-100"
                  >
                    {person.name}
                  </span>
                ))}
              </div>
            )}
          </div>
        }
        intro={
          <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-8" aria-labelledby="como-funciona">
            <div className="max-w-3xl border-t border-gray-800 pt-10">
              <h2 id="como-funciona" className="mb-3 text-2xl font-bold text-gray-100">
                {isEs ? 'Cómo se verifican las opiniones' : 'How reviews are verified'}
              </h2>
              <p className="mb-6 leading-relaxed text-gray-400">
                {isEs
                  ? 'Una opinión solo se publica si pasa por todos estos controles. Ninguno es perfecto, pero juntos hacen mucho más difícil falsear una valoración.'
                  : 'A review is only published if it passes all of these checks. None is perfect, but together they make faking a rating much harder.'}
              </p>
              <ul className="space-y-4">
                {(isEs
                  ? [
                      ['Correo confirmado.', 'Quien opina recibe un enlace en su correo y, hasta que lo pulsa, su opinión no cuenta. Se rechazan los correos temporales más habituales.'],
                      ['Una opinión por persona y app.', 'Cada correo solo puede opinar una vez sobre la misma app, aunque cambie el nombre o escriba el correo de otra forma.'],
                      ['Límite por conexión.', 'Se limita cuántas opiniones se pueden enviar desde la misma conexión en un día, para frenar las valoraciones en cadena.'],
                      ['Filtros antispam.', 'Se descartan los envíos automáticos y los comentarios con enlaces.'],
                      ['Compromiso de honestidad.', 'Para enviar, hay que confirmar que la opinión es justa y refleja la experiencia real, no un enfado puntual ni expectativas que nunca se prometieron.'],
                      ['Revisión manual antes de publicar.', 'Reviso cada opinión yo mismo. Solo elimino spam e insultos, nunca las críticas: una valoración negativa justa tiene el mismo sitio que una positiva.'],
                      ['Nadie puede pagar por cambiar una opinión.', 'Ninguna empresa puede pagar para modificar, ocultar o quitar una opinión, tampoco las apps con las que colaboro. Una opinión solo se retira si es spam o contiene insultos.'],
                      ['Tu privacidad.', 'No se guarda tu correo ni tu IP, solo huellas irreversibles que sirven para aplicar estos controles. Puedes editar o borrar tu opinión cuando quieras desde el enlace personal que te llega por correo.'],
                    ]
                  : [
                      ['Confirmed email.', 'Reviewers get a link by email and, until they click it, their review does not count. The most common temporary emails are rejected.'],
                      ['One review per person and app.', 'Each email can only review the same app once, even if the name is changed or the email is written in a different way.'],
                      ['Limit per connection.', 'The number of reviews that can be sent from the same connection in a day is limited, to stop chain ratings.'],
                      ['Spam filters.', 'Automated submissions and comments containing links are discarded.'],
                      ['Honesty commitment.', 'To submit, you must confirm that the review is fair and reflects your real experience, not a one-off annoyance or expectations that were never promised.'],
                      ['Manual review before publishing.', 'I read every review myself. I only remove spam and insults, never criticism: a fair negative rating has the same place as a positive one.'],
                      ['Nobody can pay to change a review.', 'No company can pay to edit, hide or remove a review, including the apps I partner with. A review is only taken down if it is spam or contains insults.'],
                      ['Your privacy.', 'Your email and IP are not stored, only irreversible fingerprints used to apply these checks. You can edit or delete your review any time from the personal link you get by email.'],
                    ]
                ).map(([title, text]) => (
                  <li key={title} className="flex gap-3">
                    <span aria-hidden className="mt-1 shrink-0 font-bold text-emerald-400">✓</span>
                    <p className="leading-relaxed text-gray-400">
                      <strong className="text-gray-200">{title}</strong> {text}
                    </p>
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-xs leading-relaxed text-gray-500">
                {isEs
                  ? 'Confirmar el correo comprueba que existe y es de quien opina; no demuestra que la persona haya usado la app. '
                  : 'Confirming the email checks that it exists and belongs to the reviewer; it does not prove the person has used the app. '}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-gray-500">
                {isEs ? (
                  <>
                    ¿Ves una opinión que te parezca sospechosa? Escríbeme desde la página de{' '}
                    <a href={`/${locale}/contact`} className="font-medium text-emerald-400 underline-offset-2 hover:underline">
                      contacto
                    </a>{' '}
                    y la reviso.
                  </>
                ) : (
                  <>
                    See a review that looks suspicious? Write to me from the{' '}
                    <a href={`/${locale}/contact`} className="font-medium text-emerald-400 underline-offset-2 hover:underline">
                      contact
                    </a>{' '}
                    page and I will check it.
                  </>
                )}
              </p>
            </div>
          </section>
        }
        bannerArt={
          <div className="relative mx-auto grid max-w-md grid-cols-4 gap-4">
            {COLLAGE.map(({ key, offset, rotate }) => (
              <div key={key} className={`${offset} ${rotate} self-start border-2 border-gray-950 shadow-[0_8px_24px_rgba(0,0,0,0.5)]`}>
                <ReviewAvatar avatar={key} name="" className="aspect-square h-auto w-full" />
              </div>
            ))}
          </div>
        }
      />

      <Footer />
    </>
  );
}
