# src/styles/ — THE BRAND

**What's here:** `global.css`. Every brand decision, as CSS variables, in one file.

**Why it exists:** this is the file you change to rebrand the site. Colours,
fonts, spacing, shadows, radii and motion are all defined here as `--color-*`,
`--font-*`, `--space-*` and so on. Components reference the variables and never
the values.

**Change a value here and the whole site changes.** That only stays true if
nobody writes a raw hex code into a component.

**Full reference with every value and the reasoning:** `docs/design-tokens.md`.
**Generated design system it came from:** `design-system/ayurapoorva/MASTER.md`.

---

## The brand in short

**Character:** calm, warm, credible. A knowledgeable practitioner, not a spa
brochure and not a hospital.

**Style:** Soft UI Evolution — soft shadows, clear contrast, subtle depth.
Spacious (density 3/10). Standard motion (4/10). Balanced, not experimental
(variance 4/10).

**Palette:** Kerala teal-green + warm sand + burnt turmeric.

| | Hex | |
|---|---|---|
| Primary | `#0F4C41` | deep teal-green — buttons, footer, links, focus |
| Secondary | `#2E7D6B` | mid teal — icons, decorative shapes |
| Accent | `#A55E12` | burnt turmeric — **CTAs only** |
| Background | `#FBF8F3` | warm sand-white |
| Foreground | `#1C2B26` | body text |
| Sand band | `#F1EDE4` | alternating section |
| Sage band | `#E7EEE9` | alternating section |
| Border | `#E2DED2` | hairlines |

**Type:** Lora (serif) for headings, Raleway (sans) for body and UI.
Self-hosted via `@fontsource`. No Google CDN request.

---

## Why this palette and not the obvious one

The competitor teardown in `docs/research/` describes keralaayurveda.com's
forest-green + cream + gold. That combination works, and copying it would be
easy — and would make this practice look like a smaller imitation of a listed
company.

So we take the **category cues** without the specific identity:
green means natural, a warm neutral means earthy, a spice tone means heritage.
Then we shift the green towards teal and the gold towards burnt turmeric. The
result reads as the same family of brand without being the same brand.

The generated design system originally proposed pink and lavender (`#EC4899` /
`#8B5CF6`) — a beauty-spa palette. It was rejected. That decision is recorded in
`MASTER.md` so nobody "fixes" it back.

---

## The gold rule

Heritage gold (`#D8B15A` and anything near it) **fails contrast on every light
background**. It is below 4.5:1 and unreadable for a lot of people.

Do not use gold for text. Decorative fill only, or not at all. Burnt turmeric
`#A55E12` is the readable substitute and it already scores 4.99.

---

## Rules

**1. No raw hex codes outside this file.** A hex in a component means the
rebrand is now a find-and-replace across the repo.

**2. Every new colour gets its contrast computed before it is used.** Not
eyeballed. Every ratio in `docs/design-tokens.md` §1.2 was calculated.

**3. Turmeric is scarce.** It marks the action you want taken. More than about
two accent elements on a screen and it stops meaning anything.

**4. Bands alternate.** `base → sand → base → sage → base`. Never two identical
backgrounds touching — the seam vanishes and the page becomes one slab.

**5. Animate `transform` and `opacity` only.** Never `width`, `height`, `top` or
`left`.

**6. `prefers-reduced-motion: reduce` is handled globally in this file.** Do not
write per-component motion that escapes it.

**7. Light mode only, for now.** The palette is built light-first. Dark mode
later means adding a second variable block here — not repainting components.
That only works if rule 1 holds.

---

## Structure of `global.css`

```css
@import "tailwindcss";          /* Tailwind 4 — via @tailwindcss/vite */

@theme {
  /* design tokens as CSS variables — colours, fonts, spacing,
     radii, shadows, motion. Tailwind 4 reads these and generates
     utility classes from them automatically. */
}

/* base element styles: body, headings, links, focus-visible */
/* reduced-motion block */
```

**Tailwind 4 note:** the old `@astrojs/tailwind` integration is deprecated.
This project uses the `@tailwindcss/vite` plugin, installed with
`npx astro add tailwind`. There is no `tailwind.config.js` — tokens are declared
in the `@theme` block above.

---

## The trap in `@theme` — read before adding a token

**Do not add `--spacing-xs/sm/md/lg/xl` keys to `@theme`.** It looks harmless
and it silently breaks the layout.

Tailwind 4 resolves `max-w-*`, `w-*` and `h-*` against the **spacing** namespace
when a matching t-shirt key exists. So declaring `--spacing-xl: 3rem` rewrote:

```css
.max-w-xl { max-width: var(--spacing-xl) }   /* 3rem, was 36rem */
```

Every prose column on the site collapsed to 48px wide and body text wrapped one
word per line. **`astro check` reported 0 errors, 0 warnings the entire time.**
It was found by screenshotting the page and grepping the compiled CSS.

Named spacing now lives under `:root` as `--space-*`. Markup uses Tailwind's
numeric scale (`p-6`, `gap-8`, `py-24`).

**The general rule:** before adding a token to `@theme`, check whether the name
collides with a built-in Tailwind scale. Then build and grep `dist/_astro/*.css`
to confirm the utility resolves to what you expect:

```bash
grep -oE '\.max-w-xl\{[^}]*\}' dist/_astro/*.css
```

A clean build is not evidence the tokens are right.
