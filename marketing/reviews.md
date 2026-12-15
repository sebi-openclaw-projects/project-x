# Reviews of the landing page copy

Both reviews below have already been applied to [landing-copy.md](landing-copy.md) and the HTML page.

## 1. Psychology check (marketing-psychology)

**The audience:** owners who are careful with money and have been let down before. They decide on trust in people, not on brand. So the persuasion should lower risk and show who we are. Pressure tactics would backfire, because they look like the "web guy" again.

| # | Where | Principle | Finding | Change made |
|---|---|---|---|---|
| 1 | "Most places pick this" tag on Get Booked | Bandwagon / social proof | **Not honest.** We have no clients, so nobody has picked anything yet. | Now reads "Our pick for most places". This keeps the default effect without making up a crowd. |
| 2 | "R5,500 = commission on R36,700 of bookings" | Mental accounting, anchoring | The maths is right (R5,500 ÷ 15%), but read alone it suggests the site *will* bring in R36,700 of bookings. | Made it conditional: "If your site brings in R36,700 of direct bookings, the commission you didn't pay covers the build." Same for the monthly line. |
| 3 | "Around 15%" commission | Loss aversion, framing | Booking.com in SA is commonly about 15%. Airbnb fees vary by fee set-up and can be much lower for the host. Stating 15% for both overstates the loss for some owners. | The problem section talks about "a booking site" and uses Booking.com in the example. Small print added: "Commission rates vary. Check your own contract." |
| 4 | "they book through a booking site or pick somewhere else" | Availability heuristic | Presented as fact, but we have no data on what guests do. | Softened to "they have to go through a booking site, or they may pick somewhere else." |
| 5 | Founders' story | Liking, unity, pratfall effect | Strong, and the right lever for this audience. Missing: admitting we're new. Owners will notice there are no reviews anyway, so saying it first builds trust. | Added: "We're new, so we don't have a wall of reviews yet. That's why you see your homepage before you pay anything." |
| 6 | "plenty of owners told us about a web guy" | Authority / anecdote | We don't know this was said to us. | Changed to "If you've been let down by a 'web guy' who disappeared, we understand." |
| 7 | Free mock-up | Reciprocity, endowment effect, zero-price effect | Good and honest. Seeing their own name and photos on a homepage makes the site feel like theirs before they buy. The risk is that it feels like a trap. | Kept "you don't owe us anything". In the HTML, the button under the form says no payment details are asked for. |
| 8 | Guarantee, 50/50 payment | Regret aversion | The right guarantee for this audience, and one we can keep. | No change. Put it next to the pricing as well as in its own section (see CRO). |
| 9 | Scarcity / urgency | Scarcity | None used. Good, so keep it that way. Fake "only 3 spots left" would hurt trust with this audience. | None. Only add a capacity limit if it's real (for example, "We take on 4 new places a month"). |
| 10 | B-BBEE line | Authority | Light, in the founders' section and footer. Right weight for guest-house owners. | No change. |
| 11 | Package order | Anchoring, good-better-best | Three tiers with a highlighted middle is honest choice architecture: the cheapest one is a real option for small places, not a decoy. | Kept the natural order (Found, Booked, House) on all screens, so the cheapest price isn't hidden. |

**Verdict:** honest and suited to the audience once the five changes above were made. The page relies on reciprocity (free mock-up), liking (founders), and lower risk (guarantee, ownership) rather than urgency or crowd proof. That's the right mix while there are no clients yet.

---

## 2. CRO review (cro)

**Page type:** landing page that's also the homepage for now. **Goal:** free mock-up requests (form or WhatsApp). **Traffic:** mostly a WhatsApp link opened on a phone, often on mobile data, from someone who has never heard of us.

That last point shapes everything. Visitors arrive cold, on a small screen, already in WhatsApp. The biggest risks are: they don't trust us, the page is slow, or the next step takes too much typing.

### Quick wins (applied)

| # | Change | Why |
|---|---|---|
| 1 | **WhatsApp button pre-fills a message:** "Hi, I'd like a free homepage mock-up for my place." | The visitor came from WhatsApp. One tap and one send is the shortest path to a lead. |
| 2 | **No navigation menu.** The header has only the logo and a small "Free mock-up" button. | A landing page with one goal shouldn't have exits. |
| 3 | **Sticky bottom bar on mobile** (after the hero): "Get free mock-up" + WhatsApp icon. | The CTA is always one thumb away on a long page. |
| 4 | **Form fields:** visible labels, `type="tel"` with `inputmode="tel"` for WhatsApp, autocomplete on name, a list of towns to pick from, all fields large enough to tap. Four fields, nothing optional to skip. | Each field is needed to make the mock-up. The phone keypad and suggestions cut typing on mobile. |
| 5 | **Microcopy under the form button:** "Free. No payment details. We'll WhatsApp you within one working day." | Answers "what happens next?" and "will this cost me?" at the moment of doubt. |
| 6 | **Reassurance under the pricing CTA:** "See your mock-up first. Pay 50% to start, the rest when you're happy." | Takes the guarantee to where the price anxiety happens. |
| 7 | **Secondary CTA "Book a 15-minute call"** opens WhatsApp with "I'd like to book a 15-minute call", styled as a text link. | Works without a calendar tool, and stays visually below the main CTA. |
| 8 | **Real success and error states on the form.** It posts to a new `/api/mockup` endpoint; on error it offers WhatsApp instead. | A form that silently fails loses the lead. |

### High-impact changes (applied)

| # | Change | Why |
|---|---|---|
| 9 | **Founder trust strip in the hero:** two face photos + "Junior Velapi and Tlotlo Sebeela, two developers from Pretoria and Johannesburg. You'll talk to us directly." | Trust is the main objection, and there's no social proof yet. Faces above the fold are the strongest honest signal we have. |
| 10 | **Moved "Why us" (founders) before pricing.** New order: hero, problem, what you get, how it works, founders, pricing, guarantee, FAQ, final CTA. | People who don't trust the seller judge the price as risk. Meeting the founders first makes R5,500 read as an investment with people they know. |
| 11 | **"What's in your mock-up" line next to the form:** "Your name, your photos and your rooms on a real homepage design, sent to your WhatsApp as a picture." | Makes the free offer concrete. A vague "free consultation" converts worse than a specific thing. |
| 12 | **Speed budget:** Tailwind compiled and inlined (27 KB of CSS, no CDN script that builds styles in the browser), no web fonts, no images in the hero apart from an HTML/CSS phone mock-up, founders' photos lazy-loaded and kept under 60 KB each. | Visitors are on mobile data. |

### Not applied (needs you)

- **Real photos of you two** replace the initials placeholders. It's the biggest trust fix left.
- **Demo sites** (one guest house, one self-catering) to link from the founders section.

### Test ideas (once there's traffic)

Run these one at a time, and only once you get enough visits to read the result (see the ab-testing skill). Until then, count mock-up requests per 100 visits.

1. Headline A ("Take bookings directly and keep the commission") vs C ("Your guest house online, with bookings coming in on WhatsApp").
2. WhatsApp as the main button vs the form as the main button.
3. Showing full prices vs "from R3,500" with prices on request.
4. Founder strip in the hero vs no strip.

### CTA alternatives

| Option | Copy | Rationale |
|---|---|---|
| **A (used)** | Get your free homepage mock-up | Names the exact thing, and "free" up front. Slightly long for a mobile button, so it shortens to "Get free mock-up" in the sticky bar. |
| B | See my place online, free | First person, focuses on the picture of their own place. Good test against A. |
| C | Show me my homepage | Shortest, curious, but hides "free". |
