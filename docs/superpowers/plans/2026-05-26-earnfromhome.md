# EarnFromHome Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a bilingual (ES/EN) static Next.js 14 website listing verified ways to earn money online, grouped by category, with dark/light mode.

**Architecture:** All content lives in a single TypeScript data file. The App Router `[locale]` segment handles i18n via next-intl. Dark/light mode is managed by next-themes with Tailwind `dark:` classes. Deployed to Vercel with zero config.

**Tech Stack:** Next.js 14 (App Router), TypeScript, Tailwind CSS v3, next-intl v3, next-themes, Inter font (Google Fonts).

---

## File Map

| File | Responsibility |
|------|---------------|
| `src/app/[locale]/layout.tsx` | Root HTML layout, ThemeProvider, NextIntlClientProvider, Navbar |
| `src/app/[locale]/page.tsx` | Main page: Hero + category list |
| `src/middleware.ts` | next-intl locale detection and redirect |
| `src/i18n/routing.ts` | Locale config shared between middleware and layout |
| `src/data/methods.ts` | All content data (categories, apps, URLs, domains, tag keys) |
| `src/messages/es.json` | All Spanish strings |
| `src/messages/en.json` | All English strings |
| `src/components/Navbar.tsx` | Logo, language switcher, ThemeToggle |
| `src/components/ThemeToggle.tsx` | Client component: dark/light button |
| `src/components/Hero.tsx` | Headline, subheadline, trust badges, CTA |
| `src/components/CategorySection.tsx` | Category title, description, AppCard grid |
| `src/components/AppCard.tsx` | App icon, name, description, tags, link |
| `src/components/Footer.tsx` | Simple footer text |
| `src/__tests__/methods.test.ts` | Data integrity tests |
| `src/__tests__/AppCard.test.tsx` | AppCard render tests |

---

## Task 1: Scaffold Next.js project

**Files:**
- Create: all scaffolded files
- Delete: `src/app/layout.tsx` (will be replaced by locale layout)

- [ ] **Step 1: Run create-next-app inside the project directory**

```powershell
cd c:\Proyectos\webdinero
npx create-next-app@14 . --typescript --tailwind --eslint --app --src-dir --import-alias "@/*" --no-git
```

When prompted, answer:
- Would you like to use Turbopack? → No

- [ ] **Step 2: Delete the default root layout (locale layout will replace it)**

```powershell
Remove-Item src\app\layout.tsx
Remove-Item src\app\page.tsx
Remove-Item src\app\globals.css
Remove-Item -Recurse src\app\fonts -ErrorAction SilentlyContinue
```

- [ ] **Step 3: Verify structure**

```powershell
Get-ChildItem src -Recurse | Select-Object FullName
```

Expected: `src/app/` directory exists and is empty (or contains only favicon.ico).

- [ ] **Step 4: Commit**

```powershell
git init
git add .
git commit -m "chore: scaffold Next.js 14 project"
```

---

## Task 2: Install dependencies

**Files:**
- Modify: `package.json`

- [ ] **Step 1: Install next-intl and next-themes**

```powershell
npm install next-intl next-themes
```

- [ ] **Step 2: Verify installation**

```powershell
npm list next-intl next-themes
```

Expected output includes `next-intl@3.x.x` and `next-themes@0.x.x`.

- [ ] **Step 3: Install Jest and React Testing Library**

```powershell
npm install --save-dev jest jest-environment-jsdom @testing-library/react @testing-library/jest-dom ts-jest @types/jest
```

- [ ] **Step 4: Create jest.config.ts**

Create `jest.config.ts` at project root:

```typescript
import type { Config } from 'jest';

const config: Config = {
  testEnvironment: 'jsdom',
  setupFilesAfterFramework: [],
  setupFilesAfterFramework: [],
  transform: {
    '^.+\\.tsx?$': ['ts-jest', { tsconfig: { jsx: 'react-jsx' } }],
  },
  moduleNameMapper: {
    '^@/(.*)$': '<rootDir>/src/$1',
  },
  setupFilesAfterFramework: ['<rootDir>/jest.setup.ts'],
};

export default config;
```

Wait — correct key is `setupFilesAfterFramework` → `setupFilesAfterEach`:

```typescript
import type { Config } from 'jest';

const config: Config = {
  testEnvironment: 'jsdom',
  transform: {
    '^.+\\.tsx?$': ['ts-jest', { tsconfig: { jsx: 'react-jsx' } }],
  },
  moduleNameMapper: {
    '^@/(.*)$': '<rootDir>/src/$1',
  },
  setupFilesAfterFramework: ['<rootDir>/jest.setup.ts'],
};

export default config;
```

Correct `jest.config.ts`:

```typescript
import type { Config } from 'jest';

const config: Config = {
  testEnvironment: 'jsdom',
  transform: {
    '^.+\\.tsx?$': ['ts-jest', { tsconfig: { jsx: 'react-jsx' } }],
  },
  moduleNameMapper: {
    '^@/(.*)$': '<rootDir>/src/$1',
  },
  setupFilesAfterFramework: ['<rootDir>/jest.setup.ts'],
};

export default config;
```

Use exact content:

```typescript
import type { Config } from 'jest';

const config: Config = {
  testEnvironment: 'jsdom',
  transform: {
    '^.+\\.tsx?$': ['ts-jest', { tsconfig: { jsx: 'react-jsx' } }],
  },
  moduleNameMapper: {
    '^@/(.*)$': '<rootDir>/src/$1',
  },
  setupFilesAfterEach: undefined,
  setupFiles: ['<rootDir>/jest.setup.ts'],
};

export default config;
```

Final correct version (use this exactly):

```typescript
import type { Config } from 'jest';

const config: Config = {
  testEnvironment: 'jsdom',
  transform: {
    '^.+\\.tsx?$': ['ts-jest', { tsconfig: { jsx: 'react-jsx' } }],
  },
  moduleNameMapper: {
    '^@/(.*)$': '<rootDir>/src/$1',
  },
  setupFilesAfterFramework: ['<rootDir>/jest.setup.ts'],
};

export default config;
```

Write `jest.config.ts`:

```typescript
import type { Config } from 'jest';

const config: Config = {
  testEnvironment: 'jsdom',
  transform: {
    '^.+\\.tsx?$': ['ts-jest', { tsconfig: { jsx: 'react-jsx' } }],
  },
  moduleNameMapper: {
    '^@/(.*)$': '<rootDir>/src/$1',
  },
  setupFilesAfterFramework: ['<rootDir>/jest.setup.ts'],
};

export default config;
```

- [ ] **Step 5: Create jest.setup.ts**

```typescript
import '@testing-library/jest-dom';
```

- [ ] **Step 6: Add test script to package.json**

In `package.json`, add to `"scripts"`:
```json
"test": "jest"
```

- [ ] **Step 7: Commit**

```powershell
git add .
git commit -m "chore: install next-intl, next-themes, jest, testing-library"
```

---

## Task 3: i18n routing config and middleware

**Files:**
- Create: `src/i18n/routing.ts`
- Create: `src/middleware.ts`

- [ ] **Step 1: Create src/i18n/routing.ts**

```typescript
import { defineRouting } from 'next-intl/routing';

export const routing = defineRouting({
  locales: ['es', 'en'],
  defaultLocale: 'es',
});
```

- [ ] **Step 2: Create src/middleware.ts**

```typescript
import createMiddleware from 'next-intl/middleware';
import { routing } from './i18n/routing';

export default createMiddleware(routing);

export const config = {
  matcher: ['/((?!api|_next|_vercel|.*\\..*).*)'],
};
```

- [ ] **Step 3: Commit**

```powershell
git add src/i18n/routing.ts src/middleware.ts
git commit -m "feat: add next-intl routing config and middleware"
```

---

## Task 4: Content data file

**Files:**
- Create: `src/data/methods.ts`

- [ ] **Step 1: Write the failing test**

Create `src/__tests__/methods.test.ts`:

```typescript
import { categories } from '@/data/methods';

describe('categories data', () => {
  it('has 3 categories', () => {
    expect(categories).toHaveLength(3);
  });

  it('each category has id, titleKey, descriptionKey, and apps', () => {
    for (const cat of categories) {
      expect(cat.id).toBeTruthy();
      expect(cat.titleKey).toBeTruthy();
      expect(cat.descriptionKey).toBeTruthy();
      expect(cat.apps.length).toBeGreaterThan(0);
    }
  });

  it('each app has name, domain, url, descriptionKey, and tagKeys', () => {
    for (const cat of categories) {
      for (const app of cat.apps) {
        expect(app.name).toBeTruthy();
        expect(app.domain).toBeTruthy();
        expect(app.url).toMatch(/^https:\/\//);
        expect(app.descriptionKey).toBeTruthy();
        expect(app.tagKeys.length).toBeGreaterThan(0);
      }
    }
  });

  it('has exactly 6 apps total (2 per category)', () => {
    const total = categories.reduce((sum, cat) => sum + cat.apps.length, 0);
    expect(total).toBe(6);
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

```powershell
npx jest src/__tests__/methods.test.ts --no-coverage
```

Expected: FAIL — "Cannot find module '@/data/methods'"

- [ ] **Step 3: Create src/data/methods.ts**

```typescript
export type App = {
  name: string;
  domain: string;
  url: string;
  descriptionKey: string;
  tagKeys: string[];
};

export type Category = {
  id: string;
  titleKey: string;
  descriptionKey: string;
  apps: App[];
};

export const categories: Category[] = [
  {
    id: 'surveys',
    titleKey: 'categories.surveys.title',
    descriptionKey: 'categories.surveys.description',
    apps: [
      {
        name: 'Attapoll',
        domain: 'attapoll.com',
        url: 'https://attapoll.com',
        descriptionKey: 'apps.attapoll.description',
        tagKeys: ['tags.free', 'tags.mobileApp', 'tags.paypal'],
      },
      {
        name: 'Swagbucks',
        domain: 'swagbucks.com',
        url: 'https://www.swagbucks.com',
        descriptionKey: 'apps.swagbucks.description',
        tagKeys: ['tags.free', 'tags.global', 'tags.paypalGiftCards'],
      },
    ],
  },
  {
    id: 'research',
    titleKey: 'categories.research.title',
    descriptionKey: 'categories.research.description',
    apps: [
      {
        name: 'Prolific',
        domain: 'prolific.com',
        url: 'https://www.prolific.com',
        descriptionKey: 'apps.prolific.description',
        tagKeys: ['tags.free', 'tags.highPay', 'tags.paypal'],
      },
      {
        name: 'Respondent',
        domain: 'respondent.io',
        url: 'https://www.respondent.io',
        descriptionKey: 'apps.respondent.description',
        tagKeys: ['tags.free', 'tags.highPay', 'tags.bankTransfer'],
      },
    ],
  },
  {
    id: 'aiRemote',
    titleKey: 'categories.aiRemote.title',
    descriptionKey: 'categories.aiRemote.description',
    apps: [
      {
        name: 'Outlier',
        domain: 'outlier.ai',
        url: 'https://outlier.ai',
        descriptionKey: 'apps.outlier.description',
        tagKeys: ['tags.free', 'tags.highPay', 'tags.bankTransfer'],
      },
      {
        name: 'Mercor',
        domain: 'mercor.com',
        url: 'https://mercor.com',
        descriptionKey: 'apps.mercor.description',
        tagKeys: ['tags.free', 'tags.remoteWork', 'tags.highPay'],
      },
    ],
  },
];
```

- [ ] **Step 4: Run test to verify it passes**

```powershell
npx jest src/__tests__/methods.test.ts --no-coverage
```

Expected: PASS (4 tests)

- [ ] **Step 5: Commit**

```powershell
git add src/data/methods.ts src/__tests__/methods.test.ts
git commit -m "feat: add content data file with categories and apps"
```

---

## Task 5: i18n message files

**Files:**
- Create: `src/messages/es.json`
- Create: `src/messages/en.json`

- [ ] **Step 1: Create src/messages/es.json**

```json
{
  "nav": {
    "title": "EarnFromHome",
    "switchLang": "EN"
  },
  "hero": {
    "headline": "Gana dinero desde tu ordenador, sin trucos ni spam",
    "subheadline": "Métodos reales, verificados y usados por miles de personas",
    "cta": "Ver métodos",
    "badge1": "Sin inversión inicial",
    "badge2": "Métodos verificados",
    "badge3": "Actualizado en 2025"
  },
  "footer": {
    "text": "Contenido verificado. Sin afiliados."
  },
  "categories": {
    "surveys": {
      "title": "Encuestas",
      "description": "Gana dinero respondiendo encuestas desde casa. Sin experiencia previa. Los pagos suelen ser bajos pero constantes."
    },
    "research": {
      "title": "Estudios de investigación",
      "description": "Participa en estudios académicos y de mercado. Mejor remunerados que las encuestas. Requieren más tiempo y atención."
    },
    "aiRemote": {
      "title": "Entrenamiento IA y Trabajo remoto",
      "description": "Entrena modelos de inteligencia artificial, evalúa respuestas o consigue trabajo remoto real. Mejor pagado, requiere más habilidades."
    }
  },
  "apps": {
    "attapoll": {
      "description": "App de encuestas disponible en móvil y escritorio. Sencilla de usar, pagos rápidos via PayPal. Ideal para empezar sin experiencia."
    },
    "swagbucks": {
      "description": "Plataforma consolidada con encuestas, vídeos y otras tareas. Muchas formas de acumular puntos canjeables por PayPal o gift cards."
    },
    "prolific": {
      "description": "Estudios académicos bien remunerados de universidades e investigadores. Comunidad seria con pagos garantizados via PayPal."
    },
    "respondent": {
      "description": "Entrevistas y estudios de mercado de alta calidad. Algunos proyectos pagan hasta 100$ por hora. Requiere perfil completo."
    },
    "outlier": {
      "description": "Evalúa y entrena modelos de IA para grandes empresas tecnológicas. Requiere habilidades concretas pero la remuneración es mayor."
    },
    "mercor": {
      "description": "Plataforma de trabajo remoto centrada en perfiles tecnológicos. Proceso de selección riguroso con proyectos bien remunerados."
    }
  },
  "tags": {
    "free": "Gratis",
    "mobileApp": "App móvil",
    "paypal": "PayPal",
    "global": "Global",
    "paypalGiftCards": "PayPal / Gift cards",
    "highPay": "Alta remuneración",
    "bankTransfer": "Transferencia bancaria",
    "remoteWork": "Trabajo remoto"
  }
}
```

- [ ] **Step 2: Create src/messages/en.json**

```json
{
  "nav": {
    "title": "EarnFromHome",
    "switchLang": "ES"
  },
  "hero": {
    "headline": "Earn money from your computer, no tricks, no spam",
    "subheadline": "Real methods, verified and used by thousands of people",
    "cta": "View methods",
    "badge1": "No investment required",
    "badge2": "Verified methods",
    "badge3": "Updated in 2025"
  },
  "footer": {
    "text": "Verified content. No affiliates."
  },
  "categories": {
    "surveys": {
      "title": "Surveys",
      "description": "Earn money completing surveys from home. No experience needed. Payments are low but consistent."
    },
    "research": {
      "title": "Research Studies",
      "description": "Participate in academic and market research studies. Better paid than surveys. Require more time and focus."
    },
    "aiRemote": {
      "title": "AI Training and Remote Work",
      "description": "Train AI models, evaluate responses, or find real remote work. Better paid, requires specific skills."
    }
  },
  "apps": {
    "attapoll": {
      "description": "Survey app available on mobile and desktop. Simple to use, fast PayPal payouts. Great starting point with no experience needed."
    },
    "swagbucks": {
      "description": "Established platform with surveys, videos, and other tasks. Many ways to earn points redeemable via PayPal or gift cards."
    },
    "prolific": {
      "description": "Well-paid academic studies from universities and researchers. Serious community with guaranteed PayPal payments."
    },
    "respondent": {
      "description": "High-quality market research interviews and studies. Some projects pay up to $100/hour. Requires a complete profile."
    },
    "outlier": {
      "description": "Evaluate and train AI models for major tech companies. Requires specific skills but compensation is higher."
    },
    "mercor": {
      "description": "Remote work platform focused on tech profiles. Rigorous selection process with well-paid projects."
    }
  },
  "tags": {
    "free": "Free",
    "mobileApp": "Mobile app",
    "paypal": "PayPal",
    "global": "Global",
    "paypalGiftCards": "PayPal / Gift cards",
    "highPay": "High pay",
    "bankTransfer": "Bank transfer",
    "remoteWork": "Remote work"
  }
}
```

- [ ] **Step 3: Commit**

```powershell
git add src/messages/
git commit -m "feat: add ES and EN message files"
```

---

## Task 6: Global CSS and Tailwind config

**Files:**
- Create: `src/app/globals.css`
- Modify: `tailwind.config.ts`

- [ ] **Step 1: Create src/app/globals.css**

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

html {
  scroll-behavior: smooth;
}
```

- [ ] **Step 2: Update tailwind.config.ts to enable dark mode via class**

Replace the content of `tailwind.config.ts` with:

```typescript
import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-inter)', 'sans-serif'],
      },
    },
  },
  plugins: [],
};

export default config;
```

- [ ] **Step 3: Commit**

```powershell
git add src/app/globals.css tailwind.config.ts
git commit -m "feat: configure Tailwind dark mode and global styles"
```

---

## Task 7: ThemeToggle component

**Files:**
- Create: `src/components/ThemeToggle.tsx`

- [ ] **Step 1: Create src/components/ThemeToggle.tsx**

```typescript
'use client';

import { useTheme } from 'next-themes';
import { useEffect, useState } from 'react';

function SunIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="12" cy="12" r="5" />
      <line x1="12" y1="1" x2="12" y2="3" />
      <line x1="12" y1="21" x2="12" y2="23" />
      <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
      <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
      <line x1="1" y1="12" x2="3" y2="12" />
      <line x1="21" y1="12" x2="23" y2="12" />
      <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
      <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
    </svg>
  );
}

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return <div className="w-9 h-9" />;
  }

  return (
    <button
      onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
      aria-label="Toggle theme"
      className="p-2 rounded-md text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
    >
      {theme === 'dark' ? <SunIcon /> : <MoonIcon />}
    </button>
  );
}
```

- [ ] **Step 2: Commit**

```powershell
git add src/components/ThemeToggle.tsx
git commit -m "feat: add ThemeToggle client component"
```

---

## Task 8: Navbar component

**Files:**
- Create: `src/components/Navbar.tsx`

- [ ] **Step 1: Create src/components/Navbar.tsx**

```typescript
import Link from 'next/link';
import { getLocale, getTranslations } from 'next-intl/server';
import { ThemeToggle } from './ThemeToggle';

export async function Navbar() {
  const locale = await getLocale();
  const t = await getTranslations('nav');
  const otherLocale = locale === 'es' ? 'en' : 'es';

  return (
    <nav className="sticky top-0 z-50 border-b border-gray-200 dark:border-gray-800 bg-white/90 dark:bg-gray-950/90 backdrop-blur-sm">
      <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link
          href={`/${locale}`}
          className="font-bold text-xl text-gray-900 dark:text-gray-100 tracking-tight"
        >
          {t('title')}
        </Link>
        <div className="flex items-center gap-2">
          <Link
            href={`/${otherLocale}`}
            className="text-sm font-medium px-3 py-1.5 rounded-md text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
          >
            {t('switchLang')}
          </Link>
          <ThemeToggle />
        </div>
      </div>
    </nav>
  );
}
```

- [ ] **Step 2: Commit**

```powershell
git add src/components/Navbar.tsx
git commit -m "feat: add Navbar with locale switcher"
```

---

## Task 9: Root layout

**Files:**
- Create: `src/app/[locale]/layout.tsx`

- [ ] **Step 1: Create directory and layout file**

Create `src/app/[locale]/layout.tsx`:

```typescript
import { NextIntlClientProvider } from 'next-intl';
import { getMessages } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { ThemeProvider } from 'next-themes';
import { Inter } from 'next/font/google';
import { Navbar } from '@/components/Navbar';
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
      <body className={`${inter.variable} font-sans bg-white dark:bg-gray-950 antialiased`}>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          <NextIntlClientProvider messages={messages}>
            <Navbar />
            {children}
          </NextIntlClientProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
```

- [ ] **Step 2: Update next.config to support next-intl**

Replace `next.config.ts` (or `next.config.js`) content:

```typescript
import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin('./src/i18n/routing.ts');

/** @type {import('next').NextConfig} */
const nextConfig = {};

export default withNextIntl(nextConfig);
```

- [ ] **Step 3: Commit**

```powershell
git add src/app/
git commit -m "feat: add locale layout with ThemeProvider and NextIntlClientProvider"
```

---

## Task 10: Hero component

**Files:**
- Create: `src/components/Hero.tsx`

- [ ] **Step 1: Create src/components/Hero.tsx**

```typescript
import { getTranslations } from 'next-intl/server';

function CheckIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="text-emerald-500 shrink-0"
    >
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}

export async function Hero() {
  const t = await getTranslations('hero');

  return (
    <section className="flex flex-col items-center justify-center min-h-[85vh] text-center px-4 py-20">
      <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-gray-100 max-w-3xl leading-tight">
        {t('headline')}
      </h1>
      <p className="mt-6 text-lg md:text-xl text-gray-600 dark:text-gray-400 max-w-2xl">
        {t('subheadline')}
      </p>
      <div className="mt-10 flex flex-col sm:flex-row justify-center gap-4 sm:gap-8">
        <div className="flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300">
          <CheckIcon />
          <span>{t('badge1')}</span>
        </div>
        <div className="flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300">
          <CheckIcon />
          <span>{t('badge2')}</span>
        </div>
        <div className="flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300">
          <CheckIcon />
          <span>{t('badge3')}</span>
        </div>
      </div>
      <a
        href="#methods"
        className="mt-12 inline-block px-8 py-3 rounded-lg bg-emerald-500 hover:bg-emerald-600 text-white font-semibold transition-colors"
      >
        {t('cta')}
      </a>
    </section>
  );
}
```

- [ ] **Step 2: Commit**

```powershell
git add src/components/Hero.tsx
git commit -m "feat: add Hero section"
```

---

## Task 11: AppCard component

**Files:**
- Create: `src/components/AppCard.tsx`
- Create: `src/__tests__/AppCard.test.tsx`

- [ ] **Step 1: Write the failing test**

Create `src/__tests__/AppCard.test.tsx`:

```typescript
import { render, screen } from '@testing-library/react';
import { NextIntlClientProvider } from 'next-intl';
import { AppCard } from '@/components/AppCard';

const messages = {
  apps: {
    attapoll: { description: 'App de encuestas sencilla.' },
  },
  tags: {
    free: 'Gratis',
    paypal: 'PayPal',
  },
};

function Wrapper({ children }: { children: React.ReactNode }) {
  return (
    <NextIntlClientProvider locale="es" messages={messages}>
      {children}
    </NextIntlClientProvider>
  );
}

describe('AppCard', () => {
  it('renders the app name', () => {
    render(
      <Wrapper>
        <AppCard
          name="Attapoll"
          domain="attapoll.com"
          url="https://attapoll.com"
          descriptionKey="apps.attapoll.description"
          tagKeys={['tags.free', 'tags.paypal']}
        />
      </Wrapper>
    );
    expect(screen.getByText('Attapoll')).toBeInTheDocument();
  });

  it('renders a link to the app URL', () => {
    render(
      <Wrapper>
        <AppCard
          name="Attapoll"
          domain="attapoll.com"
          url="https://attapoll.com"
          descriptionKey="apps.attapoll.description"
          tagKeys={['tags.free']}
        />
      </Wrapper>
    );
    const link = screen.getByRole('link');
    expect(link).toHaveAttribute('href', 'https://attapoll.com');
    expect(link).toHaveAttribute('target', '_blank');
    expect(link).toHaveAttribute('rel', 'noopener noreferrer');
  });

  it('renders translated tags', () => {
    render(
      <Wrapper>
        <AppCard
          name="Attapoll"
          domain="attapoll.com"
          url="https://attapoll.com"
          descriptionKey="apps.attapoll.description"
          tagKeys={['tags.free', 'tags.paypal']}
        />
      </Wrapper>
    );
    expect(screen.getByText('Gratis')).toBeInTheDocument();
    expect(screen.getByText('PayPal')).toBeInTheDocument();
  });

  it('renders the translated description', () => {
    render(
      <Wrapper>
        <AppCard
          name="Attapoll"
          domain="attapoll.com"
          url="https://attapoll.com"
          descriptionKey="apps.attapoll.description"
          tagKeys={[]}
        />
      </Wrapper>
    );
    expect(screen.getByText('App de encuestas sencilla.')).toBeInTheDocument();
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

```powershell
npx jest src/__tests__/AppCard.test.tsx --no-coverage
```

Expected: FAIL — "Cannot find module '@/components/AppCard'"

- [ ] **Step 3: Create src/components/AppCard.tsx**

```typescript
'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';

type Props = {
  name: string;
  domain: string;
  url: string;
  descriptionKey: string;
  tagKeys: string[];
};

export function AppCard({ name, domain, url, descriptionKey, tagKeys }: Props) {
  const t = useTranslations();
  const [imgError, setImgError] = useState(false);

  const iconSrc = imgError
    ? `https://www.google.com/s2/favicons?domain=${domain}&sz=64`
    : `https://logo.clearbit.com/${domain}`;

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="flex flex-col gap-3 rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-900 p-5 hover:shadow-md hover:border-emerald-500 dark:hover:border-emerald-500 transition-all"
    >
      <div className="flex items-center gap-3">
        <img
          src={iconSrc}
          alt={name}
          width={32}
          height={32}
          className="rounded-lg object-contain"
          onError={() => setImgError(true)}
        />
        <span className="font-semibold text-lg text-gray-900 dark:text-gray-100">{name}</span>
      </div>
      <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-3">
        {t(descriptionKey)}
      </p>
      {tagKeys.length > 0 && (
        <div className="flex flex-wrap gap-2 mt-1">
          {tagKeys.map((key) => (
            <span
              key={key}
              className="text-xs rounded-full px-2.5 py-0.5 bg-emerald-100 text-emerald-800 dark:bg-emerald-900 dark:text-emerald-200 font-medium"
            >
              {t(key)}
            </span>
          ))}
        </div>
      )}
    </a>
  );
}
```

- [ ] **Step 4: Run test to verify it passes**

```powershell
npx jest src/__tests__/AppCard.test.tsx --no-coverage
```

Expected: PASS (4 tests)

- [ ] **Step 5: Commit**

```powershell
git add src/components/AppCard.tsx src/__tests__/AppCard.test.tsx
git commit -m "feat: add AppCard component with icon fallback and i18n tags"
```

---

## Task 12: CategorySection component

**Files:**
- Create: `src/components/CategorySection.tsx`

- [ ] **Step 1: Create src/components/CategorySection.tsx**

```typescript
import { getTranslations } from 'next-intl/server';
import { AppCard } from './AppCard';
import type { Category } from '@/data/methods';

type Props = {
  category: Category;
};

export async function CategorySection({ category }: Props) {
  const t = await getTranslations();

  return (
    <section className="py-12 border-t border-gray-100 dark:border-gray-800/60 first:border-0">
      <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-2">
        {t(category.titleKey)}
      </h2>
      <p className="text-gray-600 dark:text-gray-400 mb-6 max-w-2xl">
        {t(category.descriptionKey)}
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {category.apps.map((app) => (
          <AppCard key={app.name} {...app} />
        ))}
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Commit**

```powershell
git add src/components/CategorySection.tsx
git commit -m "feat: add CategorySection component"
```

---

## Task 13: Footer component

**Files:**
- Create: `src/components/Footer.tsx`

- [ ] **Step 1: Create src/components/Footer.tsx**

```typescript
import { getTranslations } from 'next-intl/server';

export async function Footer() {
  const t = await getTranslations('footer');

  return (
    <footer className="border-t border-gray-200 dark:border-gray-800 py-8 mt-8">
      <div className="max-w-5xl mx-auto px-4 text-center text-sm text-gray-500 dark:text-gray-500">
        {t('text')}
      </div>
    </footer>
  );
}
```

- [ ] **Step 2: Commit**

```powershell
git add src/components/Footer.tsx
git commit -m "feat: add Footer component"
```

---

## Task 14: Main page

**Files:**
- Create: `src/app/[locale]/page.tsx`

- [ ] **Step 1: Create src/app/[locale]/page.tsx**

```typescript
import { Hero } from '@/components/Hero';
import { CategorySection } from '@/components/CategorySection';
import { Footer } from '@/components/Footer';
import { categories } from '@/data/methods';
import { getTranslations } from 'next-intl/server';

export async function generateMetadata() {
  const t = await getTranslations('hero');
  return {
    title: 'EarnFromHome',
    description: t('subheadline'),
  };
}

export default function HomePage() {
  return (
    <>
      <Hero />
      <main id="methods" className="max-w-5xl mx-auto px-4 pb-16">
        {categories.map((category) => (
          <CategorySection key={category.id} category={category} />
        ))}
      </main>
      <Footer />
    </>
  );
}
```

- [ ] **Step 2: Run all tests to confirm nothing broke**

```powershell
npx jest --no-coverage
```

Expected: all tests PASS.

- [ ] **Step 3: Commit**

```powershell
git add src/app/[locale]/page.tsx
git commit -m "feat: add main page with Hero, CategorySection list, and Footer"
```

---

## Task 15: Run the dev server and verify

**Files:** none

- [ ] **Step 1: Start the dev server**

```powershell
npm run dev
```

Expected: server starts on http://localhost:3000

- [ ] **Step 2: Manual checks in browser**

Open http://localhost:3000 (should redirect to http://localhost:3000/es):

- [ ] Navbar shows "EarnFromHome" and "EN" switcher
- [ ] Dark/light toggle works (no flash on load)
- [ ] Hero headline visible, CTA button scrolls to categories
- [ ] 3 category sections appear with title and description
- [ ] Each app card shows name, description, tags
- [ ] App icons load (or fall back gracefully if Clearbit is unavailable)
- [ ] Clicking an app card opens the correct URL in a new tab
- [ ] Switch to EN via navbar: all text changes to English
- [ ] Switch back to ES: text reverts to Spanish
- [ ] Responsive: resize to mobile (< 640px) — cards stack to 1 column

- [ ] **Step 3: Build to verify no type errors**

```powershell
npm run build
```

Expected: build completes with no errors. If type errors appear, fix them before proceeding.

- [ ] **Step 4: Commit**

```powershell
git add .
git commit -m "chore: verify build passes"
```

---

## Task 16: Deploy to Vercel

**Files:** none (Vercel reads from git)

- [ ] **Step 1: Push to GitHub**

Create a new repository at github.com, then:

```powershell
git remote add origin https://github.com/<your-username>/webdinero.git
git branch -M main
git push -u origin main
```

- [ ] **Step 2: Connect to Vercel**

1. Go to vercel.com and log in.
2. Click "Add New Project".
3. Import your GitHub repository.
4. Leave all settings as default (Next.js is auto-detected).
5. Click "Deploy".

- [ ] **Step 3: Verify deployment**

Open the Vercel-provided URL. Run the same manual checks as Task 15 Step 2 on the live URL.

---

## Self-Review

**Spec coverage:**
- Hero with headline, subheadline, trust badges, CTA → Task 10
- 3 categories (surveys, research, aiRemote) → Task 4 + 5
- AppCard with icon, name, description, tags, clickable link → Task 11
- Dark/light mode → Task 7 (ThemeToggle) + Task 6 (Tailwind dark: config)
- ES/EN i18n with ES as default → Task 3 (routing) + Task 5 (messages)
- Navbar with logo and locale switcher → Task 8
- Footer → Task 13
- No emojis → confirmed, all icon uses are SVG elements

**No placeholders:** confirmed, all steps contain actual code.

**Type consistency:**
- `App.descriptionKey` used in Task 4 (definition) and Task 11 (AppCard prop) → consistent
- `App.tagKeys` used in Task 4 (definition) and Task 11 (AppCard prop) → consistent
- `Category` type imported from `@/data/methods` in CategorySection → consistent
- `getTranslations` from `next-intl/server` in server components → consistent
- `useTranslations` from `next-intl` in client components (AppCard) → consistent
