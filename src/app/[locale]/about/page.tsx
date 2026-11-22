import { Footer } from '@/components/Footer';
import { getLocale } from 'next-intl/server';
import Link from 'next/link';
import type { Metadata } from 'next';
import { canarina } from '@/lib/fonts';
import { socialMeta } from '@/lib/seo';

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://extraearnings.co';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const isEs = locale === 'es';
  const title = isEs ? 'Sobre esta web · ExtraEarnings' : 'About this site · ExtraEarnings';
  const description = isEs
    ? 'Quién está detrás de ExtraEarnings.co, por qué creé este sitio y cómo verifico cada plataforma antes de recomendarla.'
    : 'Who is behind ExtraEarnings.co, why I built this site, and how I verify each platform before recommending it.';
  return {
    title,
    description,
    ...socialMeta({ title, description, url: `${SITE_URL}/${locale}/about`, locale }),
    alternates: {
      canonical: `${SITE_URL}/${locale}/about`,
      languages: {
        'x-default': `${SITE_URL}/en/about`,
        es: `${SITE_URL}/es/about`,
        en: `${SITE_URL}/en/about`,
      },
    },
    robots: { index: true, follow: true },
  };
}

export default async function AboutPage() {
  const locale = await getLocale();
  const isEs = locale === 'es';

  if (isEs) {
    return (
      <>
        <main className="max-w-2xl mx-auto px-4 pt-8 pb-20">
          <Link
            href={`/${locale}`}
            className="inline-flex items-center gap-2 text-sm font-medium text-gray-500 dark:text-gray-400 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors mb-10"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="15 18 9 12 15 6" />
            </svg>
            Volver al inicio
          </Link>

          <h1 className={`${canarina.className} text-3xl text-gray-900 dark:text-gray-100 mb-2`}>Sobre esta web</h1>
          <p className="text-sm text-emerald-600 dark:text-emerald-400 font-medium mb-10">ExtraEarnings.co · Gami</p>

          <section className="mb-10">
            <h2 className="text-lg font-bold text-gray-900 dark:text-gray-100 mb-3">Quién soy</h2>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
              Llevo probando plataformas de ingresos online desde 2021, primero por curiosidad y después con un poco más de método. He pasado por encuestas, estudios de investigación, entrenamiento de modelos de IA, plataformas de gaming y varias cosas más. La mayoría no merecen el tiempo. Un puñado sí.
            </p>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
              No me dedico a esto a tiempo completo ni pretendo haberme retirado con ingresos pasivos. Tengo un trabajo normal y uso estas plataformas para generar un extra real, sin expectativas infladas. Eso es exactamente lo que refleja este sitio.
            </p>
          </section>

          <section className="mb-10">
            <h2 className="text-lg font-bold text-gray-900 dark:text-gray-100 mb-3">Por qué existe esta web</h2>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
              Cuando empecé a buscar información sobre cómo ganar dinero online, lo que encontré eran listas de 50 o 100 apps generadas sin criterio, con titulares del tipo &ldquo;gana $500 al día desde casa&rdquo; que no tenían ninguna base real.
            </p>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
              Este sitio es lo que me hubiera gustado encontrar entonces: solo plataformas que yo mismo he probado, con una guía honesta de cómo funciona cada una en la práctica, cuánto se puede ganar de verdad y qué esperar desde el primer día.
            </p>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
              No aparece ninguna plataforma que no haya usado. Las guías incluyen pros, contras y el consejo real que marca la diferencia, no el genérico. Si algo no me ha parecido honesto o fiable, no está en el sitio.
            </p>
          </section>

          <section className="mb-10">
            <h2 className="text-lg font-bold text-gray-900 dark:text-gray-100 mb-3">Cómo se sostiene el proyecto</h2>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
              Algunos enlaces de esta web son de afiliado. Si te registras a través de ellos, en muchos casos recibes un bonus de bienvenida y yo una pequeña comisión, sin coste extra para ti. Es la forma en que el sitio se sostiene.
            </p>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
              Eso no cambia lo que recomiendo: solo incluyo plataformas que he usado y que me parecen honestas. Si una plataforma tiene afiliado pero no me parece fiable, no la recomiendo. Si me parece útil pero no tiene programa de afiliados, también la incluyo.
            </p>
          </section>

          <section className="mb-10 p-5 rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-900">
            <h2 className="text-lg font-bold text-gray-900 dark:text-gray-100 mb-3">Contacto</h2>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
              Si tienes alguna pregunta, quieres sugerir una plataforma o has encontrado algún error, escríbeme directamente.
            </p>
            <p className="mb-4 text-sm text-gray-500 dark:text-gray-400 leading-relaxed">
              Titular del sitio: Gami, persona física que lo opera de forma independiente. Más información sobre tus datos en la{' '}
              <Link href={`/${locale}/privacy`} className="underline-offset-2 hover:underline">política de privacidad</Link>.
            </p>
            <a
              href="mailto:contactomglezg@gmail.com"
              className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-600 dark:text-emerald-400 hover:underline"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                <polyline points="22,6 12,13 2,6" />
              </svg>
              contactomglezg@gmail.com
            </a>
            <p className="mt-3 text-sm">
              <Link href={`/${locale}/contact`} className="font-semibold text-emerald-600 dark:text-emerald-400 hover:underline">
                O usa el formulario de contacto →
              </Link>
            </p>
          </section>
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <main className="max-w-2xl mx-auto px-4 pt-8 pb-20">
        <Link
          href={`/${locale}`}
          className="inline-flex items-center gap-2 text-sm font-medium text-gray-500 dark:text-gray-400 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors mb-10"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="15 18 9 12 15 6" />
          </svg>
          Back to home
        </Link>

        <h1 className={`${canarina.className} text-3xl text-gray-900 dark:text-gray-100 mb-2`}>About this site</h1>
        <p className="text-sm text-emerald-600 dark:text-emerald-400 font-medium mb-10">ExtraEarnings.co · Gami</p>

        <section className="mb-10">
          <h2 className="text-lg font-bold text-gray-900 dark:text-gray-100 mb-3">Who I am</h2>
          <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
            I have been testing online income platforms since 2021, first out of curiosity and then with a bit more method. I have gone through surveys, research studies, AI model training, gaming platforms, and several other things. Most are not worth the time. A handful genuinely are.
          </p>
          <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
            I do not do this full time and I am not claiming to have retired on passive income. I have a regular job and use these platforms to generate a real extra income, without inflated expectations. That is exactly what this site reflects.
          </p>
        </section>

        <section className="mb-10">
          <h2 className="text-lg font-bold text-gray-900 dark:text-gray-100 mb-3">Why this site exists</h2>
          <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
            When I started looking for information on how to earn money online, what I found were lists of 50 or 100 apps generated without any real criteria, with headlines like &ldquo;earn $500 a day from home&rdquo; that had no basis in reality.
          </p>
          <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
            This site is what I would have wanted to find back then: only platforms I have personally used, with an honest guide on how each one actually works in practice, how much you can realistically earn, and what to expect from day one.
          </p>
          <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
            No platform appears here that I have not used myself. The guides include pros, cons, and the real tip that makes a difference — not the generic one. If something did not seem honest or reliable to me, it is not on the site.
          </p>
        </section>

        <section className="mb-10">
          <h2 className="text-lg font-bold text-gray-900 dark:text-gray-100 mb-3">How this project is funded</h2>
          <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
            Some links on this site are affiliate links. If you sign up through them, in many cases you receive a welcome bonus and I receive a small commission, at no extra cost to you. That is how the site sustains itself.
          </p>
          <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
            That does not change what I recommend: I only include platforms I have used and that I consider honest. If a platform has an affiliate program but does not seem reliable to me, I do not recommend it. If it seems useful but has no affiliate program, I include it anyway.
          </p>
        </section>

        <section className="mb-10 p-5 rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-900">
          <h2 className="text-lg font-bold text-gray-900 dark:text-gray-100 mb-3">Contact</h2>
          <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
            If you have a question, want to suggest a platform, or found an error, write to me directly.
          </p>
          <p className="mb-4 text-sm text-gray-500 dark:text-gray-400 leading-relaxed">
            Site owner: Gami, an individual who operates it independently. More about your data in the{' '}
            <Link href={`/${locale}/privacy`} className="underline-offset-2 hover:underline">privacy policy</Link>.
          </p>
          <a
            href="mailto:contactomglezg@gmail.com"
            className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-600 dark:text-emerald-400 hover:underline"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
              <polyline points="22,6 12,13 2,6" />
            </svg>
            contactomglezg@gmail.com
          </a>
          <p className="mt-3 text-sm">
            <Link href={`/${locale}/contact`} className="font-semibold text-emerald-600 dark:text-emerald-400 hover:underline">
              Or use the contact form →
            </Link>
          </p>
        </section>
      </main>
      <Footer />
    </>
  );
}
