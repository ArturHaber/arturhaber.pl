# arturhaber.pl

Personal portfolio / CV website. Next.js 16 (App Router, Cache Components), React 19, TypeScript, Tailwind CSS 4, GSAP.

## Requirements

- Node.js 20.9 or newer
- npm

## Getting started

The site needs the PHP API (`../api`) running, because pages read their content from it at render **and build** time.

```bash
# 1. API (PHP 8.2+, Composer)
cd api
composer install
php -S 127.0.0.1:8000 -t public

# 2. Front end (second terminal)
cd app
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
npm run typecheck     # route type generation + tsc
npm run format        # Prettier
npm run format:check
```

## Environment variables

See `.env.example`.

| Variable               | Description                                                                                                        |
| ---------------------- | ------------------------------------------------------------------------------------------------------------------ |
| `NEXT_PUBLIC_SITE_URL` | Public URL used for canonical links, sitemap and Open Graph.                                                       |
| `API_URL`              | Base URL of the PHP API (server-side). Required in production, defaults to `http://127.0.0.1:8000` in development. |

The contact form posts to `POST /api/contact` (Next.js), which forwards it to the PHP API. The API validates the message,
e-mails it to you and sends a confirmation to the sender. Configure SMTP in `api/.env` (see `api/.env.example`:
`MAILER_DSN`, `MAIL_FROM_ADDRESS`, `MAIL_FROM_NAME`, `MAIL_TO_ADDRESS`). Without `MAILER_DSN` the endpoint responds with `503`
and the form asks the visitor to write directly.

## Project structure

```
api/                         PHP 8.2+ read-only JSON API (symfony/yaml), see api/README.md
  content/*.yaml             site content in Polish and English
  public/index.php           front controller: GET /api/{profile,skills,experience,contact}?locale=pl|en
  src/                       Kernel, repositories (one per endpoint), YAML loader, JSON envelope
app/
  public/                    static assets
  src/
    proxy.ts                 Polish without prefix ("/", "/kontakt") is rewritten to /pl/*, English lives under /en
    app/[locale]/            pages (root layout, home, contact)
    app/api/contact/         POST /api/contact (proxy to the PHP API)
    _services/server/        cached calls to the PHP API ('use cache' + cacheLife + cacheTag)
    _services/client/        browser-side API calls
    _helpers/                links, metadata, theme, fonts, GSAP, fetchApi, validation, API response handling
    types/                   shapes of the API responses
    components/design-system Typography, Button, Tag, Section
    components/home/         Page → Detail → components/<section>/<Section>Server → <Section>Client
    components/contact/      contact page and form
    components/layout/       header, footer, theme and language switchers, Lenis
    i18n/dictionaries/       UI strings in Polish and English
```

## Conventions

- **Server → Client.** Every home section has a `*Server` component that fetches data (`_services/server`) and maps it,
  and a `*Client` component that renders it and owns GSAP animations. Raw API shapes are not passed down the tree.
- **Data flow.** Content lives in `api/content/*.yaml`, is served by the PHP API and read by cached server services.
  Because of `cacheComponents`, `npm run build` calls the API, so it has to be running (and `API_URL` set) during the build.
- **Content.** Edit texts in `api/content/*.yaml`. Entries marked `draft: true` are placeholders and are flagged in API responses.
  Projects/portfolio works are intentionally not part of the site.
- **Employer names.** Company names are not part of the server-rendered HTML: `/api/experience` omits them and the browser
  fetches them from `/api/employers` (`EmployerClient`). That route is disallowed in `robots.txt` and sent with `X-Robots-Tag: noindex`,
  so the site does not rank for those names. Do not put company names in texts, metadata or position ids.
- **Smooth scroll.** Lenis (`components/layout/LenisClient.tsx`) is driven by the GSAP ticker and is not started under `prefers-reduced-motion`.
- **Theme.** An inline script in `<head>` (`_helpers/theme.ts`) sets `data-theme` on `<html>` before the first paint
  (stored choice → system preference). The toggle only flips that attribute; icons and labels switch with the `dark:` variant.
- **Animations.** GSAP lives in `use*Animations` hooks (`useGSAP`, `gsap.matchMedia`, `ScrollTrigger.batch`).
  Elements with `js-reveal`, `js-reveal-line`, `js-hero-item` or `js-hero-rule` are pre-hidden in CSS only when
  JavaScript runs and the user has no `prefers-reduced-motion` preference. If GSAP does not start within 2.5 s, content is shown without animation.
- **Formatting.** Prettier: no semicolons, single quotes, trailing commas, print width 120.
