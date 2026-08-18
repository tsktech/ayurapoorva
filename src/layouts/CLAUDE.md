# src/layouts/

**What's here:** the page shells. Everything that wraps around a page's content.

**Why it exists:** `<head>`, fonts, the header and the footer are identical on
every page. They are defined once here so a page file contains only what makes
that page different.

---

## The layouts

| Layout | Wraps | Gives you |
|---|---|---|
| `BaseLayout.astro` | everything | `<html>`, `<head>`, meta tags, font loading, global CSS, skip link, `Header`, `Footer`. **Every page ends up inside this.** |
| `PageLayout.astro` | standard pages | `BaseLayout` + a page title block + a constrained content column. Used by About and Contact. |
| `ArticleLayout.astro` | one treatment or one journal post | `PageLayout` + prose typography, date/meta line, and a WhatsApp CTA at the end. |

The homepage uses `BaseLayout` directly, because its sections are full-bleed
bands rather than a single content column.

---

## Rules

**1. `BaseLayout` owns the `<head>`.** Nothing else writes meta tags directly.
Pass title and description down as props; `Seo.astro` renders them.

**2. Every page must have a title and a description.** They are required props,
not optional. A page without them ships with a blank Google result.

**3. Skip link first.** The first focusable element in `<body>` is a
"Skip to content" link pointing at `#main`. It is visually hidden until focused.
Keyboard users need it because the header nav comes before the content.

**4. One `<main id="main">` per page.** Layouts provide it. Pages must not add
their own.

**5. Fonts load here, once.** `@fontsource` imports live in `BaseLayout`.
Self-hosted — no request to Google's CDN. Do not add a `<link>` to an external
font host anywhere.

**6. No content in layouts.** No headlines, no marketing copy. If you are
tempted to put a sentence in a layout, it belongs in the page or in
`src/content/`.

---

## Prop shape

```astro
---
interface Props {
  title: string;          // required — becomes <title> and og:title
  description: string;    // required — becomes meta description and og:description
  image?: string;         // optional social share image
  noindex?: boolean;      // for anything not meant to be found
}
---
```

---

## Nesting

```
BaseLayout
└── PageLayout
    └── ArticleLayout
```

Each one wraps the one above it and passes `title`/`description` up. Do not
skip a level and re-implement what a parent already does.
