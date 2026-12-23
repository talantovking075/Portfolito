# T1lantov Official

Portfolio and freelance inquiry site for Behruz Talantov, Full-Stack Developer.
English, Uzbek and Russian; dark and light themes; inquiries arrive in Telegram.

**Stack:** Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4, three.js, React Hook Form, Zod.
There is no database: an inquiry is validated, sent to Telegram and not stored.

## Run it locally

Needs Node.js 20.9 or newer.

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000.

| Command | What it does |
| --- | --- |
| `npm run dev` | Development server |
| `npm run build` / `npm start` | Production build / serve it |
| `npm test` | Inquiry validation, spam and Telegram delivery tests |
| `npm run typecheck` / `npm run lint` | Static checks |
| `npm run telegram:check` | Checks the bot token and finds your chat ID |

## Connect the Telegram bot

1. In Telegram, open **@BotFather**, send `/newbot` and follow the steps. It replies with a token.
2. Put the token in `.env.local` as `TELEGRAM_BOT_TOKEN`.
3. Open your new bot in Telegram and press **Start**. A bot cannot write to you first.
4. Run `npm run telegram:check`. It prints your chat ID.
5. Put that ID in `.env.local` as `TELEGRAM_ADMIN_CHAT_ID`.
6. Run `npm run telegram:check` again. A test message should arrive.

Never commit `.env.local` or share the token. If it leaks, send `/revoke` to @BotFather.
Until both values are set, the form tells visitors it is not connected and offers your Telegram link.

## Environment variables

| Name | Required | Purpose |
| --- | --- | --- |
| `TELEGRAM_BOT_TOKEN` | for the form | Bot token, server-side only |
| `TELEGRAM_ADMIN_CHAT_ID` | for the form | Chat that receives inquiries |
| `NEXT_PUBLIC_SITE_URL` | with a custom domain | Canonical URLs, sitemap, social images. On Vercel the production domain is used when empty |
| `TELEGRAM_API_BASE` | no | Self-hosted Bot API server or local testing |

## Deploy to Vercel

1. Push this repository to GitHub and import it at vercel.com/new. The defaults are correct.
2. Add the environment variables under **Settings → Environment Variables**.
3. Deploy, then send yourself one inquiry through the live form.

## Update the content

| To change | Edit |
| --- | --- |
| Name, email, phone, social links, GitHub, availability | `src/config/site.ts` |
| Projects: status, technologies, links, images, texts | `src/data/projects.ts` |
| Services | `src/data/services.ts` |
| Skills | `src/data/skills.ts` |
| All other text | `src/i18n/dictionaries/{en,uz,ru}.ts` |
| Colours, spacing, motion | `src/app/globals.css` |

**Add a GitHub link:** set `githubUsername` in `src/config/site.ts`. It appears everywhere.

**Publish a project:** in `src/data/projects.ts` set `status`, `technologies`, `githubUrl` and `liveUrl`. Buttons
appear only for links that exist. To use a real screenshot, put it in `public/projects/` and set
`image: { src: "/projects/name.webp", alt: { en, uz, ru } }`. It replaces the illustrated cover.

TypeScript reports an error if a translation is missing, so no language can fall behind.

## Structure

```
src/
  app/            routes, metadata, sitemap, robots, API endpoint
    [locale]/     pages for /en, /uz, /ru
    api/inquiry/  POST endpoint for the form
  sections/       page sections, mostly server components
  components/     reusable and interactive parts
    covers/       illustrated project covers
    three/        the 3D "1", loaded on demand
  config/         personal and contact information
  data/           projects, services, skills
  i18n/           languages and dictionaries
  hooks/ lib/     scroll progress, header state, validation schema, helpers
  server/         Telegram delivery, rate limiting, spam checks
  proxy.ts        sends "/" to the saved language, English by default
tests/            inquiry tests
scripts/          Telegram setup helper
```

## How inquiries are protected

The server validates everything again, checks the origin and body size, uses a hidden trap field and a minimum
fill time, blocks duplicates and limits each visitor to 3 inquiries per 10 minutes (40 per hour in total).
The limits live in memory, so on a serverless host they apply per running instance. For heavier traffic,
replace the class in `src/server/rate-limit.ts` with a Redis-backed one.

## Motion and 3D

The 3D numeral loads after the page is usable. Devices without a GPU, with data saver on, or that render it too
slowly keep the flat version. All motion respects the system's reduced-motion setting.

Fonts: Sofia Sans and Sofia Sans Extra Condensed (SIL Open Font License).
