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
        <script dangerouslySetInnerHTML={{ __html: `(function(s){s.dataset.zone='11105550',s.src='https://nap5k.com/tag.min.js'})([document.documentElement, document.body].filter(Boolean).pop().appendChild(document.createElement('script')))` }} />
        <script src="https://5gvci.com/act/files/tag.min.js?z=11105770" data-cfasync="false" async />
        <script dangerouslySetInnerHTML={{ __html: `(function(s){s.dataset.zone='11105808',s.src='https://nap5k.com/tag.min.js'})([document.documentElement, document.body].filter(Boolean).pop().appendChild(document.createElement('script')))` }} />
        <script dangerouslySetInnerHTML={{ __html: `(function(s){s.dataset.zone='11105812',s.src='https://n6wxm.com/vignette.min.js'})([document.documentElement, document.body].filter(Boolean).pop().appendChild(document.createElement('script')))` }} />
      </head>
      <body className={`${inter.variable} font-sans bg-white dark:bg-gray-950 antialiased`}>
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
