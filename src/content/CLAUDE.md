# src/content/

**What's here:** all the words on the site that are not page furniture. Written
as markdown files, one file per thing.

**Why it exists:** adding a treatment should be "create a file", not "edit a
component". Content lives here so a non-developer can change it without ever
opening code, and so the same card component can render 5 treatments or 50.

**Read `docs/brand-voice.md` before writing any copy in this folder.** It is not
optional — it is what stops the site sounding like every other wellness brand.

---

## Folders

| Folder | One file per… | Renders on |
|---|---|---|
| `treatments/` | treatment offered | `/treatments/` and `/treatments/<slug>/` |
| `doctors/` | practitioner | About page, and the homepage bio block |
| `testimonials/` | patient quote | Homepage carousel — **only if `consent: true`** |
| `journal/` | article | `/journal/` and `/journal/<slug>/` |

---

## How to add a treatment

1. Copy an existing file in `treatments/`.
2. Rename it. **The file name becomes the URL.** `abhyanga.md` → `/treatments/abhyanga/`. Lower case, hyphens, no spaces, no capitals.
3. Fill in the frontmatter (the block between the `---` lines).
4. Write the body following the order in `docs/brand-voice.md` §5.
5. Run `npm run dev` and look at it.

```markdown
---
title: Abhyanga
summary: A full-body massage using warm, herb-infused oil.
concerns: [stress, sleep, joints, skin]
duration: 60 minutes
goodFor:
  - Stiffness and everyday aches
  - Poor sleep
  - Dry skin
image: ../../assets/treatments/abhyanga.jpg
order: 1
draft: false
---

A full-body massage using warm, herb-infused oil.

## Who it helps

...
```

---

## Frontmatter is validated

The allowed fields for each folder are defined in `src/content.config.ts`.
A misspelt field or a missing required one **fails the build with a clear
error**. That is deliberate — it is better than the field silently rendering as
a blank space on the live site.

If you need a new field, add it to the schema first.

## Field notes

| Field | Notes |
|---|---|
| `concerns` | Must come from the fixed list in `content.config.ts`. This is what the treatment filter uses, so a typo silently drops the treatment out of the filter. |
| `order` | Lower numbers come first. Use gaps (10, 20, 30) so you can insert later. |
| `draft: true` | Hides it from the live build. Use it for work in progress. |
| `image` | A path into `src/assets/`, **not** `public/`. Images in `src/assets/` are optimised at build time. |
| `consent` | Testimonials only. See below. |

---

## Testimonials need consent

A testimonial file with `consent: false` or no `consent` field **does not
render**. This is enforced in code, not by convention.

Real patient quotes on a healthcare site carry a privacy obligation. Someone
describing their skin condition by name has to have actually agreed to it being
published.

**Do not write placeholder testimonials with invented names.** That is one of
the three things this project never invents (see `docs/brand-voice.md` §3.5).
Until real consented quotes exist, the carousel ships as an empty state, and
that is fine.

---

## Placeholder copy and TODOs

Realistic placeholder copy is expected right now — the site has to look finished
to be worth showing.

But mark every unverified fact:

```markdown
Dr. Rao has practised for over 20 years.
<!-- TODO: confirm years in practice -->
```

and add a line to `docs/CONTENT-TODO.md`. That file is the handover checklist.

**Never invent:** a claim that a treatment cures a named condition, a
qualification or registration number, or a named patient testimonial.

---

## Reading content in a page

Always `getCollection()`. Never `Astro.glob()` — it is untyped and unvalidated.

```astro
---
import { getCollection } from 'astro:content';

const treatments = (await getCollection('treatments'))
  .filter(t => !t.data.draft)
  .sort((a, b) => a.data.order - b.data.order);
---
```
