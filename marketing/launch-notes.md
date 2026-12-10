# Launch notes: schema and pre-launch checklist

## Structured data (schema skill)

**What's on the page:** one JSON-LD `@graph` in the `<head>` of [landing/index.html](../landing/index.html):

- **ProfessionalService** (a LocalBusiness subtype, the right fit for a service business without a shopfront): name, URL, phone, email, town/province, `areaServed` (Rustenburg, Mogwase, Hartbeespoort, North West, South Africa), founders as `Person`, price range in ZAR, and the three packages as an `OfferCatalog`. Each package lists both prices (once-off and monthly, `unitCode: MON`).
- **WebSite**: site name for Google.

**Left out on purpose:**
- **FAQPage.** Google stopped showing FAQ rich results in May 2026. The FAQ on the page is still useful to readers and AI search, but adding FAQ markup won't get you anything in Google.
- **Review / AggregateRating.** There are no reviews yet, and marking up reviews you don't have breaks Google's rules. Add them only once real clients leave reviews, and only for reviews shown on the page.
- **Street address and geo coordinates.** If you work from home, don't publish your home address. Google accepts a LocalBusiness without a full street address, but it won't help much for Maps. **Your Google Business Profile matters far more than this markup for showing up on Maps.** Set one up for Project X itself as a "service-area business" with the address hidden, covering Rustenburg, Mogwase and Hartbeespoort.

**Before launch:**
- [ ] Replace `[yourdomain]`, phone, email, `[Town]`, `[Name 1]`, `[Name 2]`
- [ ] If the prices change on the page, change them in the JSON-LD too
- [ ] Run the live URL through the [Schema.org validator](https://validator.schema.org/) and Google's [Rich Results Test](https://search.google.com/test/rich-results)
- [ ] Once the Google Business Profile and social pages exist, add them as `"sameAs": ["https://...", ...]` on the ProfessionalService node

## Editing the page

`landing/index.html` has compiled Tailwind CSS inlined in it, so it works as one file with no CDN. After changing classes in the HTML, or `landing/tailwind.css`, run:

```bash
npm run build:landing
```

The name, WhatsApp number, email, town, founders and mock-up turnaround are in the `SITE` block near the top of `<body>`.

## What to prepare before launch

### Must have
- [ ] **Photos of the two of you.** Casual, outdoors, in daylight, looking at the camera. One of each person, plus one together. Not stock-looking. Phone photos are fine. Resize to about 600 px wide and under 60 KB each.
- [ ] **Your names, town and province** in the `SITE` settings block at the top of `landing/index.html`, and in the JSON-LD and privacy notice.
- [ ] **WhatsApp Business number.** A dedicated number (a cheap prepaid SIM is fine) on the WhatsApp Business app, with a business profile: name, short description, hours, website link, and a greeting message ("Thanks for getting in touch! [Name 1] or [Name 2] will reply within one working day."). Put it in `SITE.whatsapp` in international format (`2782...`).
- [ ] **Domain.** Register a .co.za for Project X (once the real name is decided). Point it at Vercel.
- [ ] **Business email** on that domain (for example hello@...). Verify the domain in Resend and set `QUOTE_FROM_EMAIL`.
- [ ] **Form set-up.** `RESEND_API_KEY`, `QUOTE_TO_EMAIL` and `QUOTE_FROM_EMAIL` in Vercel. Send a test mock-up request from your phone on mobile data, and check it arrives.
- [ ] **Privacy notice.** Fill in the placeholders in `landing/privacy.html`. Name the Information Officer, and register them with the Information Regulator.
- [ ] **Promises you can keep.** The page promises a WhatsApp reply within one working day, a mock-up within 3 working days (`SITE.mockupDays`) and a full site in 2 to 3 weeks. Change those numbers if they're not realistic for you two.

### Should have
- [ ] **Two demo sites**: one guest house and one self-catering place, with a made-up name and free-to-use photos, clearly labelled as demos. Uncomment the demo block in the founders section and link them there. They're your portfolio until you have clients.
- [ ] **A mock-up template** in Figma or code, so each free mock-up takes about an hour, not a day. If 20 owners ask in the first week, you need to keep the 3-day promise.
- [ ] **B-BBEE sworn affidavit** (EME), signed at a commissioner of oaths, ready to send when a client asks.
- [ ] **Simple agreement / quote template**: package, price, 50/50 payment terms, what "happy" sign-off means, domain in the client's name, 30-day cancellation and handover.
- [ ] **Your own Google Business Profile** as a service-area business.

### Later, as soon as you have them
- [ ] First 2 to 3 client sites, linked from the founders section (uncomment the testimonials block).
- [ ] Real testimonials in the owner's own words, with their permission, name, place and town.
- [ ] Real customer phrases in `.agents/product-marketing.md` under Customer Language.
- [ ] Simple analytics that don't need a cookie banner (for example Plausible, Umami, or Vercel Web Analytics), and an update to the privacy notice.
