# Arjun's Portfolio

A dark editorial portfolio built with Next.js App Router, Tailwind CSS, Motion,
shadcn-style UI primitives, and Resend.

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Update portfolio content

Personal details, projects, experience, social links, and technology lists live
in [`lib/content.ts`](./lib/content.ts). The current profile photo and resume
are stored in `public/` and referenced from that content file.

## Enable the contact form

Copy `.env.example` to `.env.local`, then add:

```bash
RESEND_API_KEY=re_xxxxxxxxx
CONTACT_TO_EMAIL=arjun22august@gmail.com
CONTACT_FROM_EMAIL=Portfolio <hello@your-verified-domain.com>
```

Resend requires a verified sending domain for production. Until configured, the
form fails gracefully and invites visitors to email directly.

## GitHub contributions

The contribution calendar displays real daily public contribution counts for
the username configured in `lib/content.ts`. It works immediately through a
cached public feed.

For the most reliable production setup, add a read-only GitHub personal access
token to `.env.local` and Vercel:

```bash
GITHUB_TOKEN=github_pat_xxxxxxxxx
```

The token is only used server-side to query GitHub's GraphQL API and is never
sent to the browser.

Set `NEXT_PUBLIC_SITE_URL` to the final Vercel/custom domain so social previews
resolve to the deployed portfolio:

```bash
NEXT_PUBLIC_SITE_URL=https://your-domain.com
```

## Deploy

Import the repository into Vercel, configure the three environment variables,
and deploy. The project is already configured for the Next.js App Router.
