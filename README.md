# ayurapoorva.com

Website for **Dr. Roopa Rao Ayurvedic Healing & Beauty Care**, a Kerala
Ayurvedic practice.

Static site. No server, no database, no accounts, no monthly cost.

**Status:** built and building clean. 16 pages, verified in a real browser at
375px and 1440px. Not yet pushed to GitHub, and the live `ayurapoorva.com`
domain is untouched — it still runs the old WordPress site.

---

## Where things are

Start with **[`CLAUDE.md`](CLAUDE.md)** — it is the routing map and answers
"I want to change X, which file do I open?"

| Document | What it is |
|---|---|
| [`CLAUDE.md`](CLAUDE.md) | **Start here.** Routing map, tech stack, deploy checklist |
| [`docs/PRD.md`](docs/PRD.md) | What we are building and why. Audit of the old site, scope, phases |
| [`docs/brand-voice.md`](docs/brand-voice.md) | How we write. Read before writing any copy |
| [`docs/design-tokens.md`](docs/design-tokens.md) | Every colour, size, space, shadow, breakpoint |
| [`docs/CONTENT-TODO.md`](docs/CONTENT-TODO.md) | Every unverified fact, as a checklist for handover |
| [`design-system/ayurapoorva/MASTER.md`](design-system/ayurapoorva/MASTER.md) | Generated design system, hand-corrected |
| [`docs/research/`](docs/research/) | Competitor teardown — context only, not a spec |

Each folder under `src/` has its own `CLAUDE.md` explaining what belongs there.

---

## Running it locally

Requires Node 20+. Verified on Node v24.15.0, npm 11.17.0.

```bash
npm install     # first time only
npm run dev     # http://localhost:4321
```

| Command | Does |
|---|---|
| `npm run dev` | Local preview, reloads as you edit |
| `npm run build` | Production build into `dist/` |
| `npm run preview` | Serve the production build — check this before pushing |

---

## Making common changes

| Change | File |
|---|---|
| Phone, WhatsApp, address, hours | `src/data/site.json` |
| Add a treatment | new `.md` in `src/content/treatments/` |
| Add a blog post | new `.md` in `src/content/journal/` |
| Brand colours or fonts | `src/styles/global.css` |
| Homepage section order | `src/pages/index.astro` |

---

## Stack

Astro 7 · Tailwind CSS 4 · markdown content collections · GitHub Pages.

Zero JavaScript ships by default. The small amount that does (mobile menu,
testimonial carousel, treatment filter, WhatsApp composer) is plain vanilla JS
under a 10KB budget. No React.

---

## Deploying

Push to `main`. GitHub Actions builds and publishes.

**The site currently publishes to a preview URL, not to `ayurapoorva.com`.**
The live domain still runs the old WordPress site and is untouched.

Going live is a deliberate, separate step — the checklist is in
[`CLAUDE.md`](CLAUDE.md) under "Deploy". Getting `astro.config.mjs` wrong there
makes every image and stylesheet 404, so follow it rather than improvising.

---

## Two things to know before contributing

**1. Facts live in one place.** Never type a phone number, address or email into
a component. Import it from `src/data/site.json`.

**2. Three things are never invented, even as placeholder copy:** a claim that a
treatment cures a named condition, a qualification or registration number, and a
named patient testimonial. Everything else can be realistic placeholder — mark
it `TODO:` and log it in [`docs/CONTENT-TODO.md`](docs/CONTENT-TODO.md).

The site this replaces has been serving a stranger's demo content — a US
address, a fake phone number and three instructors who do not exist — for five
years. Not repeating that is the whole point.
