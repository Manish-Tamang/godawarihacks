<p align="center">
  <img src="./public/logo-godawari-hacks-nobg.png" alt="Godawari Hacks logo" width="120">
</p>

<h1 align="center">Godawari Hacks</h1>

<p align="center">
  The website and registration portal for <strong>Godawari Hacks</strong>, a 24-hour high school hackathon<br>
  at Sushma Godawari College, Itahari, Nepal.
</p>

<p align="center">
  <a href="https://hack.godawari.edu.np"><img alt="Website" src="https://img.shields.io/badge/hack.godawari.edu.np-084750?style=flat-square&logo=googlechrome&logoColor=white"></a>
  <img alt="Next.js" src="https://img.shields.io/badge/Next.js_16-000000?style=flat-square&logo=nextdotjs&logoColor=white">
  <img alt="React" src="https://img.shields.io/badge/React_19-149ECA?style=flat-square&logo=react&logoColor=white">
  <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript_5-3178C6?style=flat-square&logo=typescript&logoColor=white">
  <img alt="Sanity" src="https://img.shields.io/badge/Sanity_5-F03E2F?style=flat-square&logo=sanity&logoColor=white">
  <img alt="Tailwind CSS" src="https://img.shields.io/badge/Tailwind_CSS_3-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white">
  <br>
  <img alt="Framer Motion" src="https://img.shields.io/badge/Framer_Motion-0055FF?style=flat-square&logo=framer&logoColor=white">
  <img alt="Nodemailer" src="https://img.shields.io/badge/Nodemailer-22B573?style=flat-square&logo=maildotru&logoColor=white">
  <img alt="Cloudflare Turnstile" src="https://img.shields.io/badge/Turnstile-F38020?style=flat-square&logo=cloudflare&logoColor=white">
  <img alt="pnpm" src="https://img.shields.io/badge/pnpm-F69220?style=flat-square&logo=pnpm&logoColor=white">
  <img alt="Vercel" src="https://img.shields.io/badge/Vercel-000000?style=flat-square&logo=vercel&logoColor=white">
</p>

<p align="center">
  <img src="./public/preview.webp" alt="Godawari Hacks website preview" width="860">
</p>

## Contents

- [Features](#features)
- [Stack](#stack)
- [Getting started](#getting-started)
- [Project structure](#project-structure)
- [Content model](#content-model)
- [Registrations](#registrations)
- [Archive](#archive)
- [Migrations](#migrations)
- [SEO](#seo)
- [Deployment](#deployment)
- [Known issues](#known-issues)

## Features

- **Homepage**: hero, about, college video, schedule, prizes, sponsors and an Instagram feed, all edited in Sanity
- **Team registration** at `/register`, with Turnstile captcha, payment proof and per-member ID uploads
- **Status emails**: team members get an email when their registration is approved or rejected
- **Photo archive** at `/archive`: a masonry grid with a keyboard-navigable lightbox
- **Blog**, rules, about, contact and participant review pages
- **Embedded Sanity Studio** at `/studio`
- **SEO**: per-page metadata, JSON-LD, sitemap, robots and `llms.txt`

## Stack

| Layer | Choice |
| --- | --- |
| Framework | [Next.js 16](https://nextjs.org) (App Router), React 19, TypeScript |
| Content | [Sanity 5](https://www.sanity.io), with the Studio embedded at `/studio` |
| Styling | Tailwind CSS 3; Inter, Satoshi and Geist Mono |
| Motion | Framer Motion |
| Mail | Nodemailer over Gmail SMTP |
| Captcha | Cloudflare Turnstile |
| Analytics | Vercel Analytics |
| Hosting | Vercel |

## Getting started

You need Node 20+ and pnpm.

```bash
pnpm install
cp .env.example .env
pnpm dev
```

The site runs at <http://localhost:3000>, and the Studio at <http://localhost:3000/studio>.

| Script | What it does |
| --- | --- |
| `pnpm dev` | Starts the dev server |
| `pnpm build` | Builds for production |
| `pnpm start` | Serves the production build |
| `pnpm lint` | Runs ESLint |

### Environment variables

| Variable | Required | Used for |
| --- | --- | --- |
| `NEXT_PUBLIC_SANITY_PROJECT_ID` | Yes, at build time | Sanity project ID. It is inlined into the client bundle. |
| `NEXT_PUBLIC_SANITY_DATASET` | No | Sanity dataset. Defaults to `production`. |
| `SANITY_WRITE_TOKEN` | Yes | Server-side writes: registrations and migration scripts |
| `SANITY_WEBHOOK_SECRET` | Yes | Verifies the registration-status webhook |
| `NEXT_PUBLIC_CLOUDFLARE_TURNSTILE_SITE_KEY` | Yes | Renders the captcha widget |
| `CLOUDFLARE_TURNSTILE_SECRET_KEY` | Yes | Verifies captcha tokens on the server |
| `SMTP_USER` / `SMTP_PASSWORD` | Yes | Sends outgoing mail (Gmail app password) |
| `NEXT_PUBLIC_PROJECTID` | No | Feedback Fish project for the feedback button |

## Project structure

```text
app/
├── page.tsx            Homepage, composed from Sanity sections
├── about/  blog/  rules/  contact/  archive/
├── register/           Team registration form
├── review/             Participant reviews, shown as sticky notes
├── studio/             Embedded Sanity Studio
├── api/
│   ├── register/       Registration intake: uploads files, then writes to Sanity
│   ├── contact/        Contact form
│   └── sanity/         Webhook that sends registration status emails
├── components/         Shared UI (components/ui/ holds the primitives)
├── not-found.tsx       404 page
├── sitemap.ts  robots.ts  llms.txt
└── layout.tsx          Fonts, metadata defaults and Organization JSON-LD

sanity/
├── schemaTypes/
│   ├── documents/      blogPost, teamRegistration, archivePhoto, sponsor, …
│   ├── singletons/     homePage, aboutPage, rulesPage, siteSettings
│   └── objects/        Embedded types (objects/home/ holds homepage sections)
├── lib/                Client, queries, image helpers, seasons
├── migrations/         One-time data imports
└── structure.ts        Studio sidebar layout

scripts/                Photo curation tooling for the archive
```

## Content model

All content is edited in the Studio at `/studio`. Singletons (`homePage`, `aboutPage`, `rulesPage`, `siteSettings`) hold page content. Documents (`blogPost`, `sponsor`, `teamMember`, `scheduleEvent`, `archivePhoto`, …) hold anything that repeats.

Documents are grouped by **season**, which is a plain year string. [`sanity/lib/seasons.ts`](sanity/lib/seasons.ts) is the single source of truth:

```ts
export const SEASONS = ['2027', '2026'] as const
export const CURRENT_SEASON = '2027'
```

To open a new season, bump `CURRENT_SEASON` and add the year to `SEASONS`. The schema options, the Studio structure and registration intake all follow it.

## Registrations

1. A team submits the form at `/register`.
2. `/api/register` verifies the Turnstile token. It then uploads the payment screenshot and each member's ID document to Sanity.
3. Only after every upload succeeds does it create one `teamRegistration` document with the members embedded. A failed upload therefore can't leave a half-populated registration.
4. Organisers review the teams in the Studio under **Registrations → Season → Pending / Approved / …**
5. Changing a registration's `status` fires a webhook, which emails every member of the team.

Set up the webhook at [sanity.io/manage](https://www.sanity.io/manage) → API → Webhooks:

| Field | Value |
| --- | --- |
| URL | `https://<domain>/api/sanity/registration-status` |
| Trigger | Update · POST |
| Filter | `_type == "teamRegistration" && delta::changedAny(status)` |
| Projection | `{teamName, status, "members": members[]{fullName, email}}` |
| Secret | Must match `SANITY_WEBHOOK_SECRET` |

> [!WARNING]
> **Uploaded ID documents are publicly reachable.** Sanity serves assets from its CDN even when the dataset is private. A private dataset only stops people from discovering the URLs, so anyone holding a URL can fetch the file. Treat registrant documents accordingly.

## Archive

`/archive` renders the `archivePhoto` documents for a season as a masonry grid, with a lightbox you can drive with `←`, `→` and `Esc`.

The 2026 set was curated from 294 raw photos down to 156:

1. `scripts/make-thumbs.mjs` downscales the originals for review.
2. `scripts/dedupe-scan.mjs` groups near-duplicates by dHash, leaving 165 scenes.
3. `scripts/pick-representatives.mjs` keeps the sharpest frame in each group.
4. Every remaining photo was reviewed by eye, and 9 more were dropped.

The final set, with alt text and captions, is committed at [`sanity/migrations/data/archive-2026-photos.json`](sanity/migrations/data/archive-2026-photos.json), so the import can be reproduced.

## Migrations

The scripts live in `sanity/migrations/`. Each one is a dry run by default and only writes when you pass `--commit`:

```bash
npx tsx --env-file=.env sanity/migrations/import-archive-photos.ts            # dry run
npx tsx --env-file=.env sanity/migrations/import-archive-photos.ts --commit   # write
```

| Script | Purpose |
| --- | --- |
| `import-archive-photos.ts` | Imports the curated event photos as `archivePhoto` documents. Re-runs skip photos already imported. |
| `import-press-mentions.ts` | Adds news coverage to the About page's "Featured in" list |
| `move-sections-into-homepage.ts` | Folds standalone section documents into `homePage` |

## SEO

- Every page sets its own `title`, `description` and `canonical`. The root layout sets only `metadataBase` and the defaults.
  - **Don't put a canonical in the root layout.** Every page inherits it, so they would all look like duplicates of the homepage.
- JSON-LD:
  - `Organization` on every page
  - `Event` on the homepage
  - `Blog` and `BlogPosting` on the blog index and posts
  - `ImageGallery` on the archive
- `app/sitemap.ts` lists the static routes plus every blog post.
- `app/robots.ts` blocks `/studio` and `/api`.
- Decorative images use `alt=""` so that screen readers skip them.

## Deployment

Vercel deploys every push to `main`. Add the environment variables to every Vercel environment before deploying. `NEXT_PUBLIC_SANITY_PROJECT_ID` in particular must be present at build time, or the build fails.

After you change the schema, deploy it so that Sanity's hosted tools and API validation see the new fields:

```bash
npx sanity schema deploy
```

## Known issues

- **Dark mode never activates.** Tailwind uses `darkMode: "class"`, but nothing adds that class to the document, so every `dark:` utility is inert.
- `pnpm lint` reports a few existing `react-hooks` errors. One is a `setState` inside an effect in `app/register/page.tsx`.

---

<p align="center">Made for <strong>Godawari Hacks</strong> by <a href="https://github.com/Manish-Tamang">Manish Gole Tamang</a></p>
