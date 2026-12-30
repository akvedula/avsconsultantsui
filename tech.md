# Tech stack

Technical decisions for the AVS Consultants LLC website. Scope, content and launch steps are in [plan.md](plan.md).

Versions were checked against the npm registry on 2026-12-27. `package-lock.json` is the exact record.

## Decisions

| Area              | Choice                                            | Decided by |
| ----------------- | ------------------------------------------------- | ---------- |
| Framework         | React 19, React Router 8 (framework mode), Vite 8 | You        |
| Styling           | Tailwind CSS 4                                    | You        |
| Hosting           | S3 + CloudFront, defined with AWS CDK             | You        |
| Contact form      | After launch: Lambda + SES, messages not stored   | You        |
| Language          | TypeScript 7, strict mode                         | Default    |
| Runtime           | Node 24 LTS, pinned in `.nvmrc`                   | Default    |
| Package manager   | npm                                               | Default    |
| Lint and format   | Biome                                             | Default    |
| Unit tests        | Vitest                                            | Default    |
| Browser tests     | Playwright with axe                               | Default    |
| CI and deployment | GitHub Actions                                    | Default    |

## Why

- **Node 24:** React Router 8 needs Node 22.22 or later. Node 24 is an LTS release that also satisfies Vite, Vitest and CDK.
- **Biome instead of ESLint and Prettier:** `typescript-eslint` doesn't support TypeScript 7 yet (it requires below 6.1). Biome covers linting, formatting and basic accessibility rules in one tool.
- **Radix only when needed:** add a Radix component when native HTML can't provide accessible behavior. Prefer `<details>`, `<dialog>` and plain form elements.

## Rendering

`react-router.config.ts` sets `ssr: false` and `prerender: true`. The build writes an HTML file per page to `build/client`, and no server runs in production.

- Routes can't use `action` or `headers` exports, because nothing runs at request time.
- Loaders run at build time.
- The contact form posts to `/api/contact` with `fetch`.
- CloudFront must map `/about` to `/about/index.html`, apply the 301 redirects, and return a real 404 status for unknown URLs.

## Structure

```text
app/
  components/   shared UI
  content/      company details and services, as typed data
  routes/       one file per page
  app.css       Tailwind and design tokens
  root.tsx      document shell and error page
  routes.ts     route table
tests/          Playwright tests
infra/          AWS CDK
services/contact/   Lambda form handler (phase 4)
```

## Conventions

- Company facts live only in `app/content/`. Components never hard-code them.
- Unconfirmed facts are left out of the site and tracked in `plan.md`.
- Colors, fonts and spacing come from tokens in `app/app.css`.
- Use the `frontend-design` skill for visual work. It is Anthropic's, copied from `anthropics/skills` with its license.
- Every page sets its own title and meta description.

## Contact form

Until the AWS phase, email buttons open a chooser: Gmail, Outlook on the web, the device's mail app, or copying the address and message. A plain `mailto:` link does nothing for visitors with no mail app set up. The planned form works like this:

1. The browser posts JSON to `/api/contact`, on the same domain so CORS isn't needed.
2. CloudFront forwards it to API Gateway, which applies rate limits.
3. Lambda validates with Zod, checks the hidden spam field, and sends through SES.
4. The visitor's address goes in `Reply-To`. The sender is always our verified domain.

Message contents are never logged.

## AWS

Setup and domain switch steps are in [infra/README.md](infra/README.md).

- Private S3 bucket that only CloudFront can read.
- ACM certificate in `us-east-1`, as CloudFront requires.
- GitHub Actions gets short-lived credentials through OIDC. No AWS keys are stored.
- Hashed assets are cached for a year. HTML is revalidated on each request.

## Commands

| Command            | Does                                              |
| ------------------ | ------------------------------------------------- |
| `nvm use`          | Switch to the pinned Node version                 |
| `npm run dev`      | Start the local site                              |
| `npm run build`    | Build static files into `build/client`            |
| `npm run preview`  | Serve the built site locally                      |
| `npm run check`    | Lint, format check and type check                 |
| `npm test`         | Unit tests                                        |
| `npm run test:e2e` | Browser and accessibility tests against the build |

## Open technical questions

None of these block the site build. They are needed for phase 4.

1. Do you have an AWS account, and which region do you prefer? _Default: `us-east-1`._
2. Do you want a separate staging site? _Default: no, one production site plus local previews._
3. Which inbox receives form messages? _Default: avsconsultantsllc@gmail.com._
4. Do you want visitor analytics? _Default: none at launch, so no cookie banner is needed._
