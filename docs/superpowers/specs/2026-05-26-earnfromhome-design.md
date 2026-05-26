# EarnFromHome — Design Spec
Date: 2026-05-26

## Overview

A bilingual (ES primary / EN secondary) static website listing verified ways to earn money online from a computer, grouped by category. The goal is to transmit trust and legitimacy immediately — no spam feel, no emojis, no hype. Built with Next.js 14 (App Router), TypeScript, Tailwind CSS, next-themes, and next-intl. Deployed to Vercel.

---

## Architecture

### Approach
Static site with all content hardcoded in a single TypeScript data file (`src/data/methods.ts`). No database, no CMS, no external API calls at runtime (except favicon loading via Clearbit/Google Favicon API in the browser). The site is generated statically at build time.

### Tech Stack
- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS v3
- **Dark/light mode:** `next-themes` with Tailwind `dark:` classes
- **i18n:** `next-intl` with `[locale]` dynamic segment
- **Deployment:** Vercel (zero config)

### File Structure
```
src/
├── app/
│   ├── [locale]/
│   │   ├── layout.tsx        # root layout with ThemeProvider and NextIntlClientProvider
│   │   └── page.tsx          # main page, renders Hero + CategorySection list
├── components/
│   ├── Navbar.tsx            # logo, language switcher (ES/EN), dark/light toggle
│   ├── Hero.tsx              # headline, subtitle, trust badges, CTA button
│   ├── CategorySection.tsx   # one block per category (title, description, AppCard grid)
│   └── AppCard.tsx           # app icon, name, description, tags, full-card link
├── data/
│   └── methods.ts            # all content: categories[], each with apps[]
├── messages/
│   ├── es.json               # Spanish strings (UI labels, hero text, descriptions)
│   └── en.json               # English strings
└── middleware.ts             # next-intl locale detection/redirect
```

---

## Content

### Brand name
**EarnFromHome** (used in navbar logo and page title/meta)

### Hero section
- **Headline (ES):** "Gana dinero desde tu ordenador, sin trucos ni spam"
- **Headline (EN):** "Earn money from your computer, no tricks, no spam"
- **Subheadline (ES):** "Métodos reales, verificados y usados por miles de personas"
- **Subheadline (EN):** "Real methods, verified and used by thousands of people"
- **Trust indicators (3 items, icon SVG + text, no emojis):**
  - "Sin inversión inicial" / "No investment required"
  - "Métodos verificados" / "Verified methods"
  - "Actualizado en 2025" / "Updated in 2025"
- **CTA button:** "Ver métodos" / "View methods" — smooth scroll to categories

### Categories and apps

#### 1. Encuestas / Surveys
- **Description (ES):** "Gana dinero respondiendo encuestas desde casa. Sin experiencia previa. Los pagos suelen ser bajos pero constantes."
- **Description (EN):** "Earn money by completing surveys from home. No experience needed. Payments are low but consistent."
- **Apps:**
  - **Attapoll** — attapoll.com — Tags: Gratis, App móvil, PayPal
  - **Swagbucks** — swagbucks.com — Tags: Gratis, Global, PayPal / Gift cards

#### 2. Estudios de investigación / Research Studies
- **Description (ES):** "Participa en estudios académicos y de mercado. Mejor remunerados que las encuestas. Requieren más tiempo y atención."
- **Description (EN):** "Participate in academic and market research studies. Better paid than surveys. Require more time and attention."
- **Apps:**
  - **Prolific** — prolific.com — Tags: Gratis, Alta remuneración, PayPal
  - **Respondent** — respondent.io — Tags: Gratis, Alta remuneración, Transferencia bancaria

#### 3. Entrenamiento IA & Trabajo remoto / AI Training & Remote Work
- **Description (ES):** "Entrena modelos de inteligencia artificial, evalúa respuestas o consigue trabajo remoto real. Mejor pagado, requiere más habilidades."
- **Description (EN):** "Train AI models, evaluate responses, or find real remote work. Better paid, requires more skills."
- **Apps:**
  - **Outlier** — outlier.ai — Tags: Gratis, Alta remuneración, Transferencia bancaria
  - **Mercor** — mercor.com — Tags: Gratis, Trabajo remoto, Alta remuneración

### App data shape (methods.ts)
```ts
type App = {
  name: string;
  url: string;          // official URL
  descriptionKey: string; // i18n key for description
  tags: string[];       // displayed as small badges
};

type Category = {
  id: string;
  titleKey: string;
  descriptionKey: string;
  apps: App[];
};
```

Icon loading: `https://logo.clearbit.com/{domain}` with fallback to `https://www.google.com/s2/favicons?domain={domain}&sz=64`.

---

## Visual Design

### Colors
- **Accent:** Emerald green `#10b981` (Tailwind `emerald-500`)
- **Light mode:** background `white`, text `gray-900`, cards `gray-50` with border `gray-200`
- **Dark mode:** background `gray-950`, text `gray-100`, cards `gray-900` with border `gray-800`

### Typography
- **Font:** Inter (Google Fonts)
- **Headline:** `text-4xl font-bold` (desktop), `text-2xl` (mobile)
- **Body:** `text-base` / `text-sm` for descriptions

### No emojis
No emojis anywhere in the UI — neither in text, buttons, badges, nor metadata. SVG icons only where visual indicators are needed (e.g., trust badges, dark/light toggle).

### Layout (top to bottom)
1. **Navbar** — logo left, language switcher + dark/light toggle right
2. **Hero** — centered, full viewport height on desktop
3. **Category sections** — stacked vertically, each with title + description + app grid (2 cols desktop, 1 col mobile)
4. **Footer** — minimal: "Contenido verificado. Sin afiliados." / "Verified content. No affiliates."

### AppCard
- Full card is a clickable `<a>` tag (opens in new tab, `rel="noopener noreferrer"`)
- Icon: 32×32px, rounded-lg, loaded from Clearbit with fallback
- Name: `font-semibold text-lg`
- Description: `text-sm text-gray-600 dark:text-gray-400`, max 3 lines
- Tags: small `rounded-full` badges in `emerald-100 text-emerald-800` (light) / `emerald-900 text-emerald-200` (dark)
- Hover: `hover:shadow-md hover:border-emerald-500 transition-all`

---

## i18n

- Default locale: `es`
- Supported locales: `es`, `en`
- Language switcher in navbar switches locale via URL prefix (`/es/`, `/en/`)
- App descriptions are stored as i18n keys in `es.json` / `en.json`
- UI labels (navbar, hero, footer, tag names) are also in message files
- Tag values (e.g. "Gratis", "Alta remuneración") are i18n keys, not hardcoded strings

---

## Non-goals

- No user authentication
- No database
- No newsletter / email capture
- No affiliate tracking links (clean, trustworthy appearance)
- No blog or CMS
- No server-side rendering (pure static export)
