# TwoFold Digital

Website for TwoFold Digital, a South African studio that builds websites, apps and automation for businesses, starting with websites for guest houses, B&Bs and lodges.

Built with React, Vite, TypeScript and Tailwind CSS. Deployed on Vercel.

## Requirements

- Node.js 22.12 or later
- npm
- The Vercel CLI, to run the quote form locally: `npm install -g vercel`

## Getting started

```bash
npm install
npm run dev
```

The site runs at http://localhost:5173. `npm run dev` does not run the `/api` functions, so the quote form returns an error there. To test the form locally, use `vercel dev` instead (see below).

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the Vite dev server |
| `npm run build` | Type-checks, then builds to `dist/` |
| `npm run preview` | Serves the built `dist/` folder |
| `npm run typecheck` | Type-checks without building |

## Project structure

```
api/
  quote.ts           Vercel function that emails quote requests
public/
  favicon.svg
src/
  config/site.ts     Company name, country and contact email
  components/        One file per page section
  App.tsx            Puts the sections in order
  index.css          Tailwind import, colours and fonts
index.html           Page title and meta tags
```

## Changing the company name

1. Edit `name` in `src/config/site.ts`.
2. Edit the `<title>` and meta tags in `index.html`.
3. Edit the default sender name in `api/quote.ts` and `.env.example`.
4. Replace `public/favicon.svg`.

## Quote form

The form posts to `/api/quote`. The function checks the fields, drops spam caught by a hidden field, and sends the request to your inbox through [Resend](https://resend.com). The email's reply-to is set to the sender, so you can reply directly.

### Setup

1. Create a Resend account and an API key.
2. Copy `.env.example` to `.env.local` and fill in the values.
3. Add the same three variables in Vercel under Project > Settings > Environment Variables.

| Variable | Value |
| --- | --- |
| `RESEND_API_KEY` | Your Resend API key |
| `QUOTE_TO_EMAIL` | The address that receives quote requests |
| `QUOTE_FROM_EMAIL` | The sender address |

Until your domain is verified in Resend, keep `QUOTE_FROM_EMAIL` as `TwoFold Digital <onboarding@resend.dev>`. That address can only deliver to the email on your Resend account. After you buy the domain, verify it in Resend and change the sender to an address on it, such as `quotes@yourdomain.co.za`.

### Running the form locally

```bash
vercel link    # once, to connect this folder to the Vercel project
vercel dev
```

## Deploying

1. In Vercel, import the GitHub repo. `vercel.json` tells Vercel what to do: it runs `npm run build:site`, which compiles the Tailwind CSS into `landing/index.html` and copies the landing page (`landing/`) into `dist/`, the folder that goes live. The functions in `api/` (including `/api/mockup`, the mock-up form) deploy alongside it. The old React site in `src/` is no longer deployed; `npm run build:react` still builds it if you need it.
2. Add the environment variables listed above.
3. Every push to `main` deploys to production. Other branches and pull requests get a preview URL.

## Launch checklist

Do not launch until every item is done.

- [ ] Final company name in place (see "Changing the company name")
- [ ] Custom domain connected in Vercel
- [ ] Domain verified in Resend, and `QUOTE_FROM_EMAIL` uses it
- [ ] Final favicon
- [ ] Privacy policy page, written for POPIA, linked in the footer
- [ ] Terms and conditions page, linked in the footer
- [ ] No "Made with" badges or tags anywhere on the site
- [ ] Test quote sent from the live site and received
- [ ] Checked on a phone and a desktop browser
