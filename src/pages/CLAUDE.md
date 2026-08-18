# src/pages/

**What's here:** one file per URL. This is Astro's router.

**Why it exists:** the file name *is* the address. There is no route config file
to keep in sync, and no way for a page to exist without a URL.

---

## File name → URL

| File | URL |
|---|---|
| `index.astro` | `/` |
| `about.astro` | `/about/` |
| `contact.astro` | `/contact/` |
| `treatments/index.astro` | `/treatments/` |
| `treatments/[slug].astro` | `/treatments/abhyanga/`, `/treatments/shirodhara/`, … |
| `journal/index.astro` | `/journal/` |
| `journal/[slug].astro` | `/journal/<post>/` |
| `404.astro` | shown for any unknown URL |

`[slug].astro` is a **template**, not a page. It generates one page per markdown
file in the matching content collection, via `getStaticPaths()`.

---

## Homepage section order

Defined in `index.astro`. Changing the order means moving a component. The
current order and the reasoning behind it are in `docs/PRD.md` §4.1.

1. Hero
2. Trust strip
3. What we help with
4. Treatments preview
5. About Dr. Roopa Rao
6. Herbal products → Instagram
7. Testimonials
8. Contact CTA band

The important part: **social proof sits before the final call to action**, and
there is a CTA in the hero for people who already decided.

---

## Rules

**1. Pages compose, they do not implement.** A page file should read as a list
of components with props. If a page contains more than a few lines of raw
markup, that markup wants to be a component.

**2. Marketing copy lives in the page. Content lives in `src/content/`.**
A hero headline belongs in `index.astro`. A treatment description belongs in a
markdown file. The test: would a non-developer need to change it often, or would
there ever be many of them? Then it is content.

**3. Every page passes `title` and `description` to its layout.** Required.

**4. One `<h1>` per page.** The layout does not provide it — the page does.
Do not skip heading levels to get a smaller font. Restyle instead.

**5. Never hardcode an internal link starting with `/`.** The site currently
builds under a `base` path (`/ayurapoorva`), so `/about/` resolves to the wrong
place. Use Astro's base-aware URL helper. This is the single most common way to
break the deployed site — see the root `CLAUDE.md` "Deploy" section.

**6. Data loading happens in the frontmatter**, at the top, between the `---`
fences. It runs at build time. There is no client-side fetching on this site.

---

## Adding a page

1. Create the `.astro` file — the name becomes the URL.
2. Import a layout and pass `title` and `description`.
3. Build the page from components.
4. Add it to the nav in `src/components/Header.astro` **and** `Footer.astro` if it should be findable.
5. Check it at 375px and with the keyboard only.

A page that exists but is in no navigation is invisible. That is occasionally on
purpose, usually a mistake.
