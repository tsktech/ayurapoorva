# public/

**What's here:** files served exactly as they are, at the root of the site.
Nothing in this folder is processed, resized, renamed or optimised.

**Why it exists:** a few files must keep their exact name and path —
`favicon.svg`, `robots.txt`, `CNAME`. Everything else should not be here.

---

## public/ or src/assets/ — which one?

| Put it in | When |
|---|---|
| `src/assets/` | **Almost every image.** Photos, illustrations, anything shown inside a page. Astro converts these to WebP/AVIF, generates the right sizes, and adds width/height so the page does not jump while loading. |
| `public/` | Only when the exact filename and URL matter and no processing is wanted: `favicon.svg`, `robots.txt`, `CNAME`, a PDF someone links to directly, an Open Graph share image. |

**Default answer: `src/assets/`.** If an image sits in `public/`, it ships at
full original size to a phone on a mobile connection in India. That is the
single easiest way to make this site feel slow.

---

## What belongs here

```
public/
├── CLAUDE.md        this file
├── favicon.svg      browser tab icon
├── robots.txt       search engine instructions
├── og-default.jpg   fallback social share image (1200×630)
└── CNAME            ← ONLY when going live on the real domain
```

### `CNAME`

Do **not** create this yet. It tells GitHub Pages which custom domain to serve.
Adding it while the site is on the preview URL breaks the preview.

When going live it contains exactly one line, no protocol, no trailing slash:

```
ayurapoorva.com
```

See the root `CLAUDE.md` "Deploy" section for the full go-live checklist.

---

## Naming

Lower case, hyphens, describe the content.

- ✅ `abhyanga-oil-bowl.jpg`
- ❌ `IMG_2847.JPG`, `Screenshot 2026-08-18.png`, `final_v2 (1).jpg`

Spaces and capitals in filenames cause broken links on case-sensitive web
servers. Windows will not warn you, because Windows does not care. The server
does.

---

## Stock image credits

Every placeholder image on the site is free-licence stock, **downloaded into the
repo** rather than hotlinked, so the site never depends on someone else's host.

Log each one here when it is added, so real photos can replace them later
without anyone wondering where the placeholder came from.

| File | Source | Licence | Replace with |
|---|---|---|---|
| _(none yet — phase 3)_ | | | |

---

## Art direction for replacements

**Yes:** Kerala and South Indian context, herbs, oils, brass vessels, hands,
green plants, warm natural light, real texture.

**No:** white-robe spa clichés, hot-stone massage stock, mandalas, incense and
buddha statues, anything that looks like a Western day spa.

Every image needs meaningful `alt` text describing what is in it — or `alt=""`
if it is purely decorative. See `docs/brand-voice.md` §5.
