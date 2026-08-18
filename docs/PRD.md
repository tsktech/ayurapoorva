# PRD — ayurapoorva.com rebuild

**Product:** Marketing website for **Dr. Roopa Rao Ayurvedic Healing & Beauty Care** ("Ayurapoorva")
**Status:** Draft v1 — awaiting sign-off
**Date:** 2026-08-18
**Owner:** Srikanth Kamath (building on behalf of the practice)
**Related docs:** [Design system](../design-system/ayurapoorva/MASTER.md) · [Competitor research](research/kerala-ayurveda-site-understanding.md)

---

## 1. Why we are doing this

### 1.1 The current site is an unfinished demo

An audit of the live `www.ayurapoorva.com` on 2026-08-18 found a WordPress
"Yogi" theme (Blocksy starter site) installed in May 2021 and **never filled in**.
It is still serving the theme vendor's placeholder content:

| Live on the site today | Reality |
|---|---|
| Headline "Yoga Studio", "Many Styles of Yoga to Suit Everyone" | The practice is Ayurvedic healing & beauty care, not a yoga studio |
| Instructors "Amber Murphy", "Beatrice Carpenter", "Kathryn Patel" | Stock photos of people who do not work there |
| Address "304 North Cardinal St, Dorchester Center, MA 02124" | A US demo address |
| Footer phone "(+63) 555 1212", fax "(+63) 555 0100" | Philippines demo numbers |
| Footer email `hi@creativethemes.com` | The theme vendor's inbox |
| Pricing "$7 / $50 / $99" | Demo yoga class pricing in USD |
| 4 blog posts, 10 "classes" | All Lorem Ipsum |
| A raw shortcode `[blocksy_posts post_type="class" ...]` printing on the homepage | A broken template |
| Header logo | Loads from `startersites.io`, a third-party domain |

**Genuine assets found — the only things worth carrying over:**

- Brand name: **Dr. Roopa Rao Ayurvedic Healing & Beauty Care**
- Tagline: *"Harnessing Ancient Ayurvedic Wisdom for Holistic Health and Natural Beauty"*
- Phone: **+91 98958 41747**
- A real uploaded logo/favicon (`drroopa-site-logo`, uploaded Aug 2024)
- A related Instagram shop: **[@ayurapoorvasherbal](https://www.instagram.com/ayurapoorvasherbal/)** — Kasargod, Kerala. Sells soaps, face wash, gel, face packs, wax powder.

### 1.2 The cost of leaving it

Anyone who searches the practice and lands on the site sees a US yoga studio with
fake staff and a fake address. For a healthcare practitioner that is worse than
having no website: it reads as abandoned or fraudulent, and it buries the real
phone number under demo content.

### 1.3 What we are building

A small, fast, genuinely good-looking static website that presents the practice
honestly, drives enquiries to WhatsApp/phone, and points product interest at the
existing Instagram shop. It is built so that adding pages later means adding a
markdown file, not hiring a developer.

---

## 2. Goals and non-goals

### 2.1 Goals

| # | Goal | How we know it worked |
|---|---|---|
| G1 | Replace demo content with a truthful, professional presence | Zero Lorem Ipsum, zero fake people, zero fake addresses on the shipped site |
| G2 | Make enquiring effortless | WhatsApp / call CTA reachable within one tap from every screen |
| G3 | Look premium enough to prove the concept | Someone shown the demo says "this is a real business" without being told |
| G4 | Be editable by a non-developer | Adding a treatment = create one `.md` file. Changing the phone number = edit one line in one file |
| G5 | Cost nothing to run | Static hosting on GitHub Pages, no server, no database, no subscription |
| G6 | Be a template for future building | Blog, product catalogue, booking and multi-language can each be added without restructuring |

### 2.2 Non-goals (explicitly out of scope for v1)

- User accounts, login, or member areas
- Shopping cart, checkout, or online payment
- A CMS admin panel
- Automated Instagram feed sync (we link out; we do not scrape)
- Online appointment booking with calendar availability
- Multi-language (Malayalam/Kannada) — the structure will allow it, v1 ships English only
- Migrating or preserving any existing WordPress content (there is none worth keeping)

---

## 3. Users

| Persona | Arrives from | Wants | Primary action |
|---|---|---|---|
| **Local patient** (Kerala/Karnataka, 30–60) | Google search, word of mouth | "Is this real? Can she help my problem? How do I reach her?" | Tap WhatsApp or call |
| **Beauty / skincare customer** (25–45) | Instagram bio link | "What products are there? Are they legitimate?" | Tap through to Instagram shop or WhatsApp |
| **Remote / diaspora enquirer** | Search, family referral | "Can I get an online consultation?" | Fill contact intent, send WhatsApp |
| **Dr. Roopa Rao** (the owner) | Directly | To see her practice represented properly and to correct details | Send corrections to the maintainer |

Mobile-first is not a preference here — it is the dominant case. Assume the
majority of traffic is an Android phone on a mobile connection in India.

---

## 4. Scope — pages and sections

Five pages. No more. Each one earns its place.

### 4.1 Home (`/`)

Section order follows the "Hero → Problem → Solution → Social proof → CTA"
pattern recommended by the design skill, adapted for a healthcare practitioner.

1. **Hero** — practice name, the real tagline, one line of plain-English positioning, two buttons: *WhatsApp Dr. Roopa* (primary) and *See treatments* (secondary). Warm photographic background, sand-toned.
2. **Trust strip** — 3–4 compact facts (years of practice, qualification, location, consultations offered). `TODO` markers until confirmed.
3. **What we help with** — icon grid of concern areas (skin, hair, digestion, joints, women's health, stress/sleep). SVG line icons, no emoji.
4. **Treatments preview** — 3 cards pulled from the treatments collection, with a *View all* link.
5. **About Dr. Roopa Rao** — short bio block, portrait, credentials list, link to full About page.
6. **Herbal products** — a band that sends product interest to the Instagram shop. Not a catalogue. Three or four product-category tiles + one clear outbound button.
7. **Testimonials** — carousel with prev/next buttons, pause on hover/focus, disabled under `prefers-reduced-motion`. **Ships as an empty state or clearly marked placeholder until real, consented testimonials exist** (see §11).
8. **Contact CTA band** — phone, WhatsApp, clinic location, hours.

### 4.2 Treatments (`/treatments/` and `/treatments/<slug>/`)

- **Index:** filterable-by-concern grid of treatment cards. Filtering is plain client-side JS on a static list, no framework needed.
- **Detail:** one page per treatment, generated from a markdown file. Sections: what it is, who it helps, what happens in a session, duration, what to expect, and a WhatsApp CTA prefilled with the treatment name.

### 4.3 About (`/about/`)

Story of the practice, Dr. Roopa Rao's training and credentials, the philosophy
(dosha model explained in plain language), clinic photos, and a short "what to
expect on your first visit" block. This page carries the heritage and
credibility weight.

### 4.4 Contact (`/contact/`)

Address, embedded map, phone, WhatsApp, email, opening hours, and a
**structured enquiry composer** (see §7). Also the "not local?" path for online
consultation.

### 4.5 Journal (`/journal/`) — scaffolded, ships with 1–2 posts

The blog folder and template exist from day one so that publishing later is
"add a markdown file". Ships with one or two genuinely useful short articles
(for example: a seasonal routine, or oil-pulling basics) so the section is not
an empty shell.

---

## 5. Content model

All content is markdown with typed frontmatter, using **Astro content collections**
(schema-validated — a typo in a frontmatter field fails the build rather than
silently rendering blank).

```
src/content/
├── treatments/          one .md per treatment
│   frontmatter: title, slug, summary, concerns[], duration,
│                 goodFor[], whatHappens[], image, order, draft
├── doctors/             one .md per practitioner (v1: just Dr. Roopa Rao)
│   frontmatter: name, credentials[], yearsPractice, specialisms[],
│                 photo, bio
├── testimonials/        one .md per testimonial
│   frontmatter: quote, name, concern, consent (boolean), date
└── journal/             one .md per article
    frontmatter: title, description, date, tags[], image, draft
```

**Single source of truth for facts** — `src/data/site.json`:

```jsonc
{
  "name", "tagline", "phone", "whatsapp", "email",
  "address": { ... }, "hours": [ ... ],
  "social": { "instagram": "...", "facebook": null },
  "map": { "embedUrl": "..." }
}
```

Every component reads from this file. The phone number appears in roughly six
places on the site and exists in exactly one place in the repo. This is the
single most important structural decision for maintainability.

**`consent: true` gate on testimonials** — a testimonial without explicit
consent recorded in its frontmatter does not render. This is deliberate: real
patient quotes on a healthcare site carry a privacy obligation.

---

## 6. Design system

Generated with the `ui-ux-pro-max` skill, then hand-corrected. Full detail lives
in [`design-system/ayurapoorva/MASTER.md`](../design-system/ayurapoorva/MASTER.md).

### 6.1 Direction

**Style:** Soft UI Evolution — soft shadows, clear contrast, subtle depth.
**Dials:** Variance 4/10 (balanced, not experimental) · Motion 4/10 (standard) · Density 3/10 (spacious).
**Character:** calm, warm, credible. Premium-natural — not clinical, not mystical.

### 6.2 Colour

The generator proposed a pink/lavender spa palette (`#EC4899` / `#8B5CF6`).
**Rejected** — wrong for a Kerala Ayurvedic practice, and it reads as a nail
salon. Replaced with a hand-built **Kerala teal-green + warm sand + burnt
turmeric** palette:

| Role | Hex |
|---|---|
| Primary (deep Kerala teal-green) | `#0F4C41` |
| Secondary (mid teal) | `#2E7D6B` |
| Accent / CTA (burnt turmeric) | `#A55E12` |
| Background (warm sand-white) | `#FBF8F3` |
| Foreground | `#1C2B26` |
| Sand band | `#F1EDE4` |
| Sage band | `#E7EEE9` |
| Border | `#E2DED2` |

Every pair was **computed, not eyeballed**, and passes WCAG AA 4.5:1:
primary/white 9.86 · accent/white 4.99 · secondary/white 4.93 ·
foreground/background 13.93 · muted-foreground/background 5.66.

Deliberately distinct from keralaayurveda.com's forest-green + cream + gold
(see [research](research/kerala-ayurveda-site-understanding.md) §11.2). We take
the *category cues* — green means natural, warm neutral means earthy, a spice
tone means heritage — without copying a competitor's specific identity.

### 6.3 Typography

**Lora** (serif) for headings — warmth and heritage.
**Raleway** (sans) for body and UI — clean and highly legible.
Matched by the skill for the mood "calm, wellness, natural, organic".
Self-hosted via `@fontsource` rather than Google's CDN, so the site makes no
third-party font request (faster in India, and one less external dependency).

### 6.4 Motion

Standard tier: 300–450ms staggered reveals on scroll, 150–300ms hover
transitions. CSS-driven, no GSAP dependency for v1 — the animation budget here
is not large enough to justify a 40KB library.
**`prefers-reduced-motion: reduce` disables all of it and renders the final state.**

### 6.5 Anti-patterns to avoid (from the skill, plus ours)

- No neon or bright saturated colours
- No harsh or bouncy animation
- No dark mode in v1 (the palette is built light-first; dark can come later)
- No emoji used as icons — SVG only (Lucide set)
- No hover-only interactions (mobile-dominant audience)
- No stock photo of a woman in a white spa robe. Imagery must be plausibly Kerala.

---

## 7. The enquiry problem, and how we solve it

**Constraint:** GitHub Pages serves static files only. It has no backend. A
`<form>` with a `POST` has nowhere to send data. Building one anyway produces a
form that silently swallows every enquiry — the worst possible failure for a
lead-generation site.

**v1 solution — WhatsApp deep link.** The "form" is a small client-side
composer: the visitor picks their concern from a dropdown and optionally types a
message; the button builds a `https://wa.me/91XXXXXXXXXX?text=...` URL with the
message pre-filled and opens WhatsApp. Nothing is submitted, nothing is stored,
nothing can be lost.

Why this is the right call and not a compromise:

- It works the instant the site is live, with zero configuration and zero cost.
- WhatsApp is the default business channel in India. It is where the enquiry
  would end up anyway.
- The conversation lands in an inbox the practitioner already checks.
- There is no form-spam surface and no personal data at rest — relevant for
  health enquiries.

Supporting CTAs: a `tel:` link and a `mailto:` link, both driven from `site.json`.

**Upgrade path (documented in `CLAUDE.md`, not built in v1):** swapping in
Formspree or a Cloudflare Worker is a single-endpoint change in one component.
The form markup and validation are written now so the swap is genuinely one line.

---

## 8. Technical architecture

### 8.1 Stack

| Layer | Choice | Version verified 2026-08-18 | Why |
|---|---|---|---|
| Framework | **Astro** | 7.2.2 | Ships zero JS by default. Content collections make markdown a first-class data source. Best-in-class output for a content site. |
| Styling | **Tailwind CSS** | 4.3.3 via `@tailwindcss/vite` | Design tokens as CSS variables, utility classes in markup. **Note:** the old `@astrojs/tailwind` integration is deprecated — confirmed against current Astro docs. Install with `npx astro add tailwind`. |
| Icons | Lucide (inline SVG) | — | No icon-font request, no emoji |
| Fonts | `@fontsource/lora`, `@fontsource/raleway` | — | Self-hosted, no third-party request |
| Images | `astro:assets` `<Image />` / `<Picture />` | built in | Automatic WebP/AVIF, correct dimensions, no layout shift |
| Interactivity | Vanilla JS in `<script>` islands | — | Nav toggle, testimonial carousel, treatment filter, WhatsApp composer. Total JS budget under 10KB. No React. |
| Hosting | GitHub Pages via GitHub Actions | — | Free, versioned, and the deploy is a `git push` |
| Runtime | Node v24.15.0, npm 11.17.0 | verified locally | — |

**Why not React:** there is no application state here. Every page is content.
React would add roughly 45KB of runtime to render text that never changes, and
it would put the content inside `.jsx` files where a non-developer cannot safely
edit it. Astro can still mount React later for a genuinely interactive feature
(a booking widget, a dosha quiz) without rewriting anything.

### 8.2 Folder structure

```
ayurapoorva.com/
├── CLAUDE.md                     ← ROUTING MAP. Where everything is, what it does.
├── README.md                     ← How to run it, how to deploy it
├── .gitignore                    ← node_modules, dist, .astro (written BEFORE first install)
├── package.json
├── astro.config.mjs              ← site + base URL. THE deploy-critical file.
├── .github/workflows/deploy.yml  ← build and publish to GitHub Pages
├── public/
│   ├── CLAUDE.md                 ← what belongs here, naming rules, image credits
│   ├── favicon.svg
│   └── CNAME                     ← added only when the domain is flipped
├── src/
│   ├── data/
│   │   ├── site.json             ← ★ phone, WhatsApp, email, address, hours, social
│   │   └── CLAUDE.md
│   ├── content/
│   │   ├── treatments/  doctors/  testimonials/  journal/
│   │   └── CLAUDE.md             ← how to add an entry + BRAND VOICE rules
│   ├── content.config.ts         ← collection schemas
│   ├── components/
│   │   ├── Header, Footer, Hero, TreatmentCard, ConcernGrid,
│   │   │   TestimonialCarousel, WhatsAppCTA, EnquiryComposer, Section
│   │   └── CLAUDE.md
│   ├── layouts/
│   │   ├── BaseLayout.astro, PageLayout.astro, ArticleLayout.astro
│   │   └── CLAUDE.md
│   ├── pages/
│   │   ├── index, about, contact, treatments/[...], journal/[...]
│   │   └── CLAUDE.md
│   ├── styles/
│   │   ├── global.css            ← @import "tailwindcss" + design tokens
│   │   └── CLAUDE.md             ← ★ THE BRAND: palette, type, spacing, voice
│   └── assets/                   ← images processed by astro:assets
├── design-system/ayurapoorva/
│   └── MASTER.md                 ← generated design system, hand-corrected
└── docs/
    ├── PRD.md                    ← this file
    ├── CONTENT-TODO.md           ← every unverified fact, as a checklist
    └── research/
        └── kerala-ayurveda-site-understanding.md
```

### 8.3 The routing docs

**Root `CLAUDE.md` is a map, not a manual.** It answers exactly one question:
*"I want to change X — which file do I open?"* It is a table of paths, and it
does not duplicate what the sub-files say.

**Per-folder `CLAUDE.md` files** answer *"why does this folder exist, and what
are the rules inside it?"* Claude Code reads a subdirectory's `CLAUDE.md`
automatically when working in that directory, so this is genuine routing, not
decoration. `src/content/CLAUDE.md` and `src/styles/CLAUDE.md` carry the brand
voice and the visual rules respectively — they are the two that matter most.

### 8.4 Deployment — the decision that is expensive to reverse

Astro needs `site` and possibly `base` set correctly, and the two targets are
mutually exclusive:

| Target | Config | Notes |
|---|---|---|
| **v1: GitHub project page** | `site: 'https://tsktech.github.io'`, `base: '/ayurapoorva'` | Preview lands at `https://tsktech.github.io/ayurapoorva/`. No risk to the live domain. |
| **v2: custom domain** | `site: 'https://ayurapoorva.com'`, **no** `base`, plus `public/CNAME` | Flip when Dr. Roopa Rao approves. |

Getting this wrong makes every image and stylesheet 404 after deploy, which
looks like a broken build. All internal links must therefore go through Astro's
base-aware helpers, never hardcoded absolute paths. **This is called out
explicitly in `CLAUDE.md` as a one-line change with a checklist.**

Per the alignment decisions, v1 ships on the **preview URL**. The live domain is
untouched until the practitioner signs off.

---

## 9. Imagery

No photography of the actual practice exists yet. v1 uses free-licence stock
(Unsplash / Pexels) downloaded into the repo — not hotlinked, so the site never
depends on a third-party image host.

**Art direction rules:**

- Subject matter: Kerala / South Indian context, herbs, oils, brass vessels, hands, green plants, warm natural light.
- Avoid: white-robe spa clichés, hot-stone massage stock, mandala graphics, incense-and-buddha imagery.
- Treatment on page: warm sand or sage backgrounds, soft rounded corners, generous whitespace.
- Every image is processed by `astro:assets` → WebP/AVIF with explicit dimensions.
- Every image has meaningful `alt` text, or `alt=""` if purely decorative.
- Decorative botanical shapes are **inline SVG**, not images.

**Every stock image is recorded in `public/CLAUDE.md` with its source URL and
licence**, and flagged as replaceable — so real photos can be swapped in later
without anyone wondering where the placeholder came from.

---

## 10. Quality bar

These are pass/fail, checked before the build is called done.

| Area | Target |
|---|---|
| Accessibility | WCAG 2.2 AA. Contrast ≥4.5:1 (already computed). Visible focus rings. Full keyboard nav. Real `alt` text. Labelled form controls. Touch targets ≥44×44px with ≥8px spacing. |
| Motion | `prefers-reduced-motion: reduce` disables all non-essential animation. |
| Performance | Lighthouse ≥95 on mobile. CLS < 0.1. Total JS under 10KB. No render-blocking third-party requests. |
| Responsive | Verified at 375 / 768 / 1024 / 1440px. No horizontal scroll at any width. |
| SEO | Per-page title and description, canonical URL, Open Graph tags, sitemap, `robots.txt`, and `LocalBusiness` + `Person` JSON-LD structured data. |
| Honesty | No unverified claim ships without a visible `TODO` in the source. No fake person, no fake address, no invented credential. |

---

## 11. The placeholder-content rule

v1 ships with realistic placeholder copy so the site can be shown as a finished
demo. That creates one real risk: **plausible medical or credential claims that
nobody has verified.** The rule that manages it:

1. Every unverified fact is written into the markdown with a `TODO:` comment beside it in the source file.
2. `docs/CONTENT-TODO.md` lists every one of them as a checklist, so the handover to Dr. Roopa Rao is a single document.
3. **Three categories are never invented, even as placeholder:** specific medical claims about curing conditions, specific qualifications or registration numbers, and named patient testimonials. These ship as clearly marked empty states.
4. The unresolved `TODO` list is reviewed before the domain is flipped.

This keeps the demo convincing without putting words in a real doctor's mouth.

---

## 12. Delivery phases

| Phase | Contents | Status |
|---|---|---|
| **0 — Research & design** | Audit live site, competitor research, design system, this PRD | done |
| **1 — Foundation** | `git init`, `.gitignore`, Astro + Tailwind scaffold, design tokens, base layout, header/footer, `site.json`, all `CLAUDE.md` routing docs | next |
| **2 — Pages** | Home with all 8 sections, Treatments index + detail, About, Contact, Journal scaffold | next |
| **3 — Content & assets** | Stock imagery sourced and optimised, 5–6 placeholder treatments, 1 doctor entry, 2 journal posts, `CONTENT-TODO.md` | next |
| **4 — Polish & verify** | Accessibility pass, Lighthouse, responsive check at 4 widths, reduced-motion check | next |
| **5 — Deploy** | GitHub Actions workflow, publish to preview URL | next |
| **6 — Handover** | Show Dr. Roopa Rao, collect real content, resolve TODOs | after sign-off |
| **7 — Go live** | Flip `astro.config.mjs`, add `CNAME`, point DNS, retire WordPress | after sign-off |

Phases 1–5 are the work being requested now. Phases 6 and 7 need the practitioner.

---

## 13. Future building (where the template pays off)

Each of these is additive. None requires restructuring what phases 1–5 build.

- **Product catalogue** — a `products/` content collection reusing the treatment card component; the buy button still routes to Instagram or WhatsApp until real commerce is justified.
- **Real contact form** — swap the WhatsApp composer's target for a Formspree endpoint. One line.
- **Booking** — mount a React or Cal.com island on the contact page.
- **Malayalam / Kannada** — Astro i18n routing; the content collections already separate copy from layout.
- **Newsletter** — an embed block; the section slot already exists in the footer.
- **Real commerce** — at that point the honest answer is Shopify or Razorpay plus a backend, and this site becomes the storefront's marketing layer.

---

## 14. Open questions

Not blocking phases 1–5. Needed before go-live.

1. Dr. Roopa Rao's actual qualifications, registration, and years in practice.
2. The clinic's real address and opening hours (Kasargod, Kerala — to confirm).
3. Which WhatsApp number receives enquiries — is `+91 98958 41747` the right one?
4. ~~Confirm the relationship between the practice and the `@ayurapoorvasherbal` Instagram shop.~~ **Resolved 2026-08-18: it is Dr. Roopa Rao's own business.** The herbal products band is therefore a full homepage section (§4.1 item 6), not a footer link, and the products are presented as part of the same practice rather than as a third party.
5. Which treatments are actually offered, and are any of them regulated in a way that limits how they can be described online?
6. Does she want the Journal at all, or is Instagram her only publishing channel?
7. Photography — can we get real photos of her, the clinic, and the products?
8. Who controls the `ayurapoorva.com` DNS, and who is paying for the current WordPress hosting?

---

## 15. Sign-off

Approval of this PRD authorises phases 1–5: scaffold, build, content, polish,
and deploy to a **preview URL only**. Nothing touches the live `ayurapoorva.com`
domain, and nothing is announced publicly, until a separate explicit go-ahead.
