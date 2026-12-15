# TwoFold Digital

Website for TwoFold Digital, a South African studio that builds websites, apps and automation for businesses, starting with websites for guest houses, B&Bs and lodges.

A single static page (HTML + Tailwind CSS) with one serverless function for the free website demo form. Deployed on Vercel.

## Requirements

- Node.js 22.12 or later
- npm
- Python 3, for `npm run preview` (already on macOS)
- Optional: the Vercel CLI (`npm install -g vercel`), to test the form locally

## Project structure

```
site/                The website. Everything visitors see lives here.
  index.html         The landing page. The SITE settings block near the top
                     holds the name, WhatsApp numbers, founders and town.
  privacy.html       POPIA privacy notice
  tailwind.css       Colours, fonts and other styles (source)
  fonts/             Self-hosted fonts (SIL Open Font License)
  og-image.png       Link preview image (1200×630)
  apple-touch-icon.png
  robots.txt, sitemap.xml
api/
  mockup.ts          Vercel function: emails demo requests through Resend
scripts/
  build.mjs          Compiles the CSS into site/index.html, then copies site/ into dist/
marketing/           Copy, reviews and launch notes
.agents/             Product marketing context used by the marketing skills
vercel.json          Build settings, clean URLs and security headers
```

## Scripts

| Command | What it does |
| --- | --- |
| `npm run build` | Compiles the Tailwind CSS into `site/index.html` and copies the site into `dist/` |
| `npm run preview` | Builds, then serves `dist/` at http://127.0.0.1:4173 |
| `npm run typecheck` | Type-checks the form function in `api/` |

Run `npm run build` after changing any classes in the HTML or anything in `site/tailwind.css`. The compiled CSS is inlined between the `tw-start` and `tw-end` markers in `site/index.html`; don't edit it by hand.

## Changing details

- **Name, WhatsApp numbers, founders, town:** the `SITE` block in `site/index.html`, plus the JSON-LD in its `<head>` and `site/privacy.html`.
- **Web address:** the site currently uses `https://project-x-iota-three.vercel.app`. When it changes (new Vercel name or your own domain), search for it in `site/` and replace it everywhere: canonical, link preview tags, JSON-LD, `robots.txt`, `sitemap.xml`.
- **Colours and fonts:** the `@theme` block in `site/tailwind.css`.

## Demo form

The form posts to `/api/mockup`. The function checks the fields (including South African WhatsApp numbers), drops spam caught by a hidden field, and emails the request through [Resend](https://resend.com). It also works without JavaScript: it redirects back to `/?sent=1` or `/?error=1`.

| Variable | Value |
| --- | --- |
| `RESEND_API_KEY` | Your Resend API key |
| `QUOTE_TO_EMAIL` | The inbox that receives demo requests |
| `QUOTE_FROM_EMAIL` | The sender, e.g. `TwoFold Digital <onboarding@resend.dev>` |

Add them in Vercel under Project > Settings > Environment Variables. Until a domain is verified in Resend, keep the `onboarding@resend.dev` sender: it can only deliver to the email on your Resend account.

To test the form locally, copy `.env.example` to `.env.local`, fill it in, then:

```bash
vercel link    # once, to connect this folder to the Vercel project
vercel dev
```

## Deploying

`vercel.json` tells Vercel to run `npm run build` and serve `dist/`. The function in `api/` deploys alongside it. Every push to the production branch (`main`) goes live; other branches and pull requests get a preview URL.

The old React version of the site was removed. It's kept in git under the tag `react-site-archive`.

## Launch checklist

- [ ] Domain bought, connected in Vercel, and used everywhere in `site/`
- [ ] Resend variables set in Vercel
- [ ] Test demo request sent from the live site and received
- [ ] Both WhatsApp buttons tested on a phone
- [ ] Information Officer registered with the Information Regulator
- [ ] Sitemap submitted in Google Search Console
- [ ] Checked on a phone and a desktop browser
