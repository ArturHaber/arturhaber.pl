# API

Read-only JSON API serving the portfolio content stored in `content/*.yaml`. PHP 8.2+, only dependency: `symfony/yaml`.

```bash
composer install
php -S 127.0.0.1:8000 -t public
```

| Endpoint                         | Content file                |
| -------------------------------- | --------------------------- |
| `GET /api/profile?locale=pl\|en` | `content/profile.yaml`      |
| `GET /api/skills?locale=pl\|en`  | `content/skills.yaml`       |
| `GET /api/experience?locale=...` | `content/experience.yaml`   |
| `GET /api/employers?locale=...`  | `content/experience.yaml` (company names only) |
| `GET /api/contact?locale=...`    | `content/contact.yaml`      |

`POST /api/contact` takes `{ name, email, message, locale, website }` (`website` is a honeypot), validates it and sends two
e-mails through `symfony/mailer`: the message to the owner and a confirmation to the sender. Mail settings are read from
`api/.env` (copy `.env.example`): `MAILER_DSN`, `MAIL_FROM_ADDRESS`, `MAIL_FROM_NAME`, `MAIL_TO_ADDRESS`. Responses: `200`, `422` with
`violations`, `503` when the mailer is not configured, `502` when delivery fails.

`locale` defaults to `pl`; an unsupported value gives `400`. Responses use the envelope
`{ "data": ... }` or `{ "error": { "status", "title", "detail", "violations" } }`.
Translatable values in YAML are maps keyed by locale (`pl:` / `en:`), the API returns the selected one.
Items marked `draft: true` are placeholders. Quote `startDate`/`endDate` values in YAML.

In production point the web server's document root at `public/` and route all requests to `index.php`.

## Deployment (OVH shared hosting)

Layout on the server (everything except `public/` stays outside the web root):

```
api-arturhaber/          <- FTP directory (OVH_FTP_DIR, e.g. /www/api-arturhaber/)
  public/                <- document root of the api.arturhaber.pl subdomain
  src/  content/  vendor/
  .env                   <- created once by hand, never uploaded by CI
```

1. In the OVH panel add the `api.arturhaber.pl` multisite and point its root folder to `api-arturhaber/public`.
   `public/.ovhconfig` selects PHP 8.3; `public/.htaccess` routes every request to `index.php`.
2. Create `api-arturhaber/.env` on the server from `.env.example` (`MAILER_DSN`, `RECAPTCHA_SECRET_KEY`, ...).
3. Add the repository secrets `OVH_FTP_USER`, `OVH_FTP_PASSWORD` and `OVH_FTP_DIR` (the OVH shared FTP does not
   support FTPS, so the workflow uploads with rsync over SSH to `ssh.cluster030.hosting.ovh.net`).
4. A push to `main` that touches `api/` runs `.github/workflows/deploy-api.yml`: it installs the Composer
   dependencies without dev packages and uploads `api/` with rsync over SSH, skipping every `.env` file.
5. In Vercel set `API_URL=https://api.arturhaber.pl`.
