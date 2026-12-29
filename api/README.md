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
