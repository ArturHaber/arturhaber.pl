# arturhaber.pl

Personal portfolio / CV website. Next.js 16 (App Router, Cache Components), React 19, TypeScript, Tailwind CSS 4, GSAP.

## Requirements

- Node.js 20.9 or newer
- npm

## Getting started

```bash
cp .env.example .env.local
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

```bash
npm run dev           # development server
npm run build         # production build
npm run start         # run the production build
npm run lint          # ESLint
npm run typecheck     # route type generation + tsc (also covers ../api)
npm run format        # Prettier (app and ../api)
npm run format:check
```

## Environment variables

See `.env.example`.

| Variable               | Description                                                                    |
| ---------------------- | ------------------------------------------------------------------------------ |
| `NEXT_PUBLIC_SITE_URL` | Public URL used for canonical links, sitemap and Open Graph.                   |
| `RESEND_API_KEY`       | [Resend](https://resend.com) API key for the contact form.                     |
| `CONTACT_FROM_EMAIL`   | Sender address in a domain verified in Resend.                                 |
| `CONTACT_TO_EMAIL`     | Optional recipient. Defaults to the e-mail address from `api/data/contact.ts`. |

Without the Resend configuration `POST /api/contact` responds with `503` and the form asks the visitor to send an e-mail directly.

## Project structure

```
api/                         data layer, framework-agnostic (must not import from node_modules)
  data/*.ts                  site content in Polish and English
  types/*.ts                 data types, Locale, Localized<T>
  repositories/*.ts          resolve content for a given locale
  contact/                   contact form validation (shared by client and server) and Resend mailer
  http/response.ts           API envelope: { data } | { error: { status, title, detail, violations } }
app/
  proxy.ts                   Polish without prefix ("/", "/contact") is rewritten to /pl/*, English lives under /en
  app/[locale]/              pages (root layout, home, contact)
  app/api/*/route.ts         GET /api/{profile,skills,experience,projects,contact}?locale=pl|en, POST /api/contact
  _services/server/          cached data access ('use cache' + cacheLife + cacheTag)
  _services/client/          browser-side API calls
  _helpers/                  links, metadata, theme, fonts, GSAP setup, API response handling
  components/<feature>/      Page (async, loads data) → Detail (presentation) → components/*
  i18n/dictionaries/         UI strings in Polish and English
```

`api/` is imported through the `@api/*` alias. Turbopack resolves it because `turbopack.root` points to the repository root,
but packages from `node_modules` cannot be resolved from there, so anything Next.js-specific belongs in `app/`.

## Conventions

- **Server first.** Components are Server Components by default. Client Components are suffixed with `Client`
  (e.g. `ContactFormClient`) and used only for interactivity.
- **Data flow.** Server Components read data through `_services/server` directly, never via HTTP to the app's own API.
  Route handlers expose the same services to external consumers.
- **Content.** Edit texts in `api/data`. Entries marked `draft: true` are placeholders and are flagged in API responses.
- **Theme.** An inline script in `<head>` (`_helpers/theme.ts`) sets `data-theme` on `<html>` before the first paint
  (stored choice → system preference). The toggle only flips that attribute; icons and labels switch with the `dark:` variant.
- **Animations.** GSAP lives in `use*Animations` hooks (`useGSAP`, `gsap.matchMedia`, `ScrollTrigger.batch`).
  Elements with `js-reveal`, `js-reveal-line`, `js-hero-item` or `js-hero-rule` are pre-hidden in CSS only when
  JavaScript runs and the user has no `prefers-reduced-motion` preference. If GSAP does not start within 2.5 s, content is shown without animation.
- **Formatting.** Prettier: no semicolons, single quotes, trailing commas, print width 120.
