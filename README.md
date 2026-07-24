# Haram Shahzad Cheema — Portfolio

Next.js site with a real backend: a contact form that emails you, a
projects list backed by a database, and click/view tracking for your
social links.

## Before you deploy — update your real domain

`app/layout.tsx`, `app/sitemap.ts`, and `app/robots.ts` currently use
`https://haramshahzadcheema.com` as a placeholder. Once you know your real
domain (e.g. your `.vercel.app` URL or a custom domain), search-and-replace
that placeholder in those three files.

## What's protecting the site

- **Security headers** (`next.config.ts`) — CSP, HSTS, X-Frame-Options,
  and friends, applied to every response.
- **Rate limiting** (`lib/rate-limit.ts`) — caps contact form submissions,
  link-click pings, and page-view pings per IP. It's in-memory (resets on
  cold start), which is the right trade-off for a personal site; swap in
  Upstash Redis later if this ever needs to survive a real bot swarm.
- **Server-side validation** (Zod) on every API route — nothing trusts
  what the browser sends.
- **SEO** — sitemap.xml, robots.txt, OpenGraph/Twitter card metadata, and
  Person structured data (JSON-LD) for richer search results.

## What's here

- `app/page.tsx` + `components/` — the site itself (design ported 1:1 from the original)
- `app/api/contact` — contact form → stores in DB + emails you
- `app/api/projects` — GET list of projects (used by the Work section) / POST to add a new one
- `app/api/track-click` — logs + emails you when GitHub/LinkedIn/Twitter is clicked
- `app/api/track-view` — logs a page view; GET returns the total count (admin-only)
- `db/schema.sql` — run this once against your database to create the tables

## 1. Create a database (Neon, free tier)

1. Go to https://neon.tech and sign up (you can use your GitHub account).
2. Create a new project — any name/region is fine.
3. On the project dashboard, copy the **connection string** (starts with `postgres://...`).
4. Run the schema against it. Easiest way: in the Neon dashboard, open the
   **SQL Editor**, paste the contents of `db/schema.sql`, and run it.
   (Alternatively, from your machine: `psql "<connection string>" -f db/schema.sql`.)

## 2. Create an email sender (Resend, free tier)

1. Go to https://resend.com and sign up.
2. Go to **API Keys** → create one → copy it (starts with `re_`).
3. For now you can send from Resend's shared address
   `onboarding@resend.dev` — no domain setup needed to get started.
   (Later, if you want emails to come from your own domain, verify it
   under **Domains** in Resend and update `CONTACT_FROM_EMAIL`.)

## 3. Add your real social links

Open `components/Contact.tsx` and replace the placeholder URLs at the top:

```ts
const SOCIAL_LINKS = [
  { name: "GitHub", href: "https://github.com/YOUR_USERNAME" },
  { name: "LinkedIn", href: "https://linkedin.com/in/YOUR_HANDLE" },
  { name: "Twitter", href: "https://twitter.com/YOUR_HANDLE" },
];
```

## 4. Push to GitHub

```bash
git add -A
git commit -m "Initial commit"
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
git push -u origin main
```

## 5. Deploy on Vercel

1. Go to https://vercel.com, sign in with GitHub, click **Add New → Project**,
   and import this repo.
2. Before the first deploy, add these **Environment Variables** (Project Settings → Environment Variables):

   | Key | Value |
   |---|---|
   | `POSTGRES_URL` | the Neon connection string from step 1 |
   | `RESEND_API_KEY` | the Resend key from step 2 |
   | `CONTACT_NOTIFY_EMAIL` | `haramgotnochill@gmail.com` (or wherever you want messages sent) |
   | `CONTACT_FROM_EMAIL` | `Portfolio Site <onboarding@resend.dev>` |
   | `ADMIN_API_TOKEN` | any long random string you make up — keep it secret |

3. Click **Deploy**. That's it — Vercel builds and hosts it, and every
   push to `main` redeploys automatically.

## Adding a new project later

Projects live in the database, not in code, so you can add one without a
new deploy:

```bash
curl -X POST https://your-site.vercel.app/api/projects \
  -H "Authorization: Bearer YOUR_ADMIN_API_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "imgId": "proj-new-thing",
    "imageUrl": "https://link-to-a-screenshot.png",
    "href": "https://github.com/you/new-thing",
    "name": "New Thing",
    "tagline": "A one-line summary.",
    "paragraphs": ["A longer description of what it does and why."],
    "stack": ["Next.js", "Postgres"]
  }'
```

## Checking total page views

```bash
curl https://your-site.vercel.app/api/track-view \
  -H "Authorization: Bearer YOUR_ADMIN_API_TOKEN"
```

## Local development

```bash
npm install
cp .env.example .env.local   # then fill in real values
npm run dev
```
