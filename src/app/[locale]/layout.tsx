import { NextIntlClientProvider } from 'next-intl';
import { getMessages } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { ThemeProvider } from 'next-themes';
import { Inter } from 'next/font/google';
import Script from 'next/script';
import { Navbar } from '@/components/Navbar';
import { ReferralNudge } from '@/components/ReferralNudge';
import { routing } from '@/i18n/routing';
import '@/app/globals.css';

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
        {/* Google Tag Manager */}
        <Script
          id="gtm-script"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{
            __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','GTM-MJBFBJJ6');`,
          }}
        />
        {/* CookieYes – Consent Mode defaults (must run BEFORE the CMP script) */}
        <Script
          id="cookieyes-consent-defaults"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{
            __html: `
window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
// Default denied for EU/EEA regions (GDPR)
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
// Default denied for all other regions
gtag('consent', 'default', {
  'ad_storage': 'denied',
  'ad_user_data': 'denied',
  'ad_personalization': 'denied',
  'analytics_storage': 'denied'
});`,
          }}
        />
        {/* CookieYes Banner Script */}
        <Script
          id="cookieyes-banner"
          strategy="beforeInteractive"
          src="https://cdn-cookieyes.com/client_data/5cfe4f28d3b2e213a2c75d46/script.js"
        />
        {/* Legacy push-ad tag */}
        <script src="https://5gvci.com/act/files/tag.min.js?z=11105770" data-cfasync="false" async />
      </head>
      <body className={`${inter.variable} font-sans bg-white dark:bg-gray-950 antialiased`}>
        {/* Google Tag Manager (noscript) */}
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-MJBFBJJ6"
            height="0"
            width="0"
            style={{ display: 'none', visibility: 'hidden' }}
          />
        </noscript>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          <NextIntlClientProvider messages={messages}>
            {/* Ambient background blobs — only visible in desktop margins */}
            <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
              <div className="animate-blob absolute -top-32 -left-32 w-[480px] h-[480px] rounded-full bg-emerald-300/20 dark:bg-emerald-500/10 blur-3xl" />
              <div className="animate-blob animation-delay-2000 absolute top-1/3 -right-40 w-[420px] h-[420px] rounded-full bg-teal-300/15 dark:bg-teal-500/8 blur-3xl" />
              <div className="animate-blob animation-delay-4000 absolute -bottom-40 left-1/4 w-[500px] h-[500px] rounded-full bg-emerald-200/20 dark:bg-emerald-600/8 blur-3xl" />
            </div>
            <Navbar />
            {children}
            <ReferralNudge />
          </NextIntlClientProvider>
        </ThemeProvider>
        <Script
          async
          src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${process.env.NEXT_PUBLIC_ADSENSE_ID}`}
          crossOrigin="anonymous"
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}
