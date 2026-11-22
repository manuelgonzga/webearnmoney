import { NextIntlClientProvider } from 'next-intl';
import { getMessages } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { ThemeProvider } from 'next-themes';
import { Inter } from 'next/font/google';
import { Navbar } from '@/components/Navbar';
import { QuizModal } from '@/components/QuizModal';
import { NewsletterBubble } from '@/components/NewsletterBubble';
import { ReferralNudge } from '@/components/ReferralNudge';
import { ScrollIllustrations } from '@/components/ScrollIllustrations';
import { AntTrail } from '@/components/AntTrail';
import { routing } from '@/i18n/routing';
import { jsonLd } from '@/lib/jsonLd';
import type { Metadata } from 'next';
import '@/app/globals.css';

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://extraearnings.co';

// Sin metadataBase, Next no puede convertir en absolutas las URLs de las
// imágenes de Open Graph / Twitter que generan los opengraph-image.
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
};

// Entidad del sitio para todas las páginas (logo y perfiles sociales).
const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'Gami · ExtraEarnings',
  alternateName: 'ExtraEarnings',
  url: SITE_URL,
  logo: `${SITE_URL}/logo.png`,
  sameAs: ['https://www.youtube.com/@extraearningsco'],
};

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!routing.locales.includes(locale as 'es' | 'en')) {
    notFound();
  }

  const messages = await getMessages();

  return (
    <html lang={locale} suppressHydrationWarning>
      <head>
        {/* CookieYes – Consent Mode defaults (must run BEFORE the CMP script).
            El sitio ya no sirve publicidad; las claves ad_* se dejan declaradas
            y en 'denied' porque el CMP las espera y así no puede concederlas. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
// EU/EEA regions — todo denegado por defecto (cumple GDPR)
gtag('consent', 'default', {
  'ad_storage': 'denied',
  'ad_user_data': 'denied',
  'ad_personalization': 'denied',
  'analytics_storage': 'denied',
  'regions': [
    'AT','BE','BG','CY','CZ','DE','DK','EE','ES','FI','FR','GB','GR',
    'HR','HU','IE','IS','IT','LI','LT','LU','LV','MT','NL','NO','PL',
    'PT','RO','SE','SI','SK','CH'
  ]
});
// Resto del mundo — analytics permitido, anuncios denegados
gtag('consent', 'default', {
  'ad_storage': 'denied',
  'ad_user_data': 'denied',
  'ad_personalization': 'denied',
  'analytics_storage': 'granted'
});`,
          }}
        />
        {/* Google tag (gtag.js) */}
        <script async src="https://www.googletagmanager.com/gtag/js?id=G-ZET0QTRY44" />
        <script
          dangerouslySetInnerHTML={{
            __html: `
gtag('js', new Date());
gtag('config', 'G-ZET0QTRY44');`,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLd(organizationSchema) }}
        />
        {/* CookieYes Banner Script */}
        <script id="cookieyes" type="text/javascript" async src="https://cdn-cookieyes.com/client_data/24ea447f7a2493f805292af0a9787f5b/script.js" />
      </head>
      <body className={`${inter.variable} font-sans bg-white dark:bg-gray-950 antialiased relative`}>
        <ThemeProvider attribute="class" defaultTheme="dark" forcedTheme="dark" disableTransitionOnChange>
          <NextIntlClientProvider messages={messages}>
            <AntTrail />
            <ScrollIllustrations />
            <Navbar />
            <QuizModal />
            {children}
            <NewsletterBubble />
            <ReferralNudge />
          </NextIntlClientProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
