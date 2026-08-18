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

All nine live in `src/assets/photos/` (not here), because they are processed by
`astro:assets`. Downloaded 2026-08-18 under the **Unsplash Licence** — free for
commercial use, no attribution required. Credit is recorded anyway so the
originals can be traced.

| File | Photographer | Source | Used on |
|---|---|---|---|
| `pouring-oil-mortar.jpg` | Katherine Hanlon | [unsplash mod2s3-qFOc](https://unsplash.com/photos/mod2s3-qFOc) | Homepage hero |
| `grinding-mortar-pestle.jpg` | Katherine Hanlon | [unsplash bd_fCZhy_W8](https://unsplash.com/photos/bd_fCZhy_W8) | Ayurvedic Consultation |
| `amber-oil-bottle.jpg` | Christin Hume | [unsplash 0MoF-Fe0w0A](https://unsplash.com/photos/0MoF-Fe0w0A) | Abhyanga |
| `herbal-bowls-table.jpg` | Agnieszka Stankiewicz | [unsplash obMdrL5pFWI](https://unsplash.com/photos/obMdrL5pFWI) | Shirodhara |
| `green-leaf.jpg` | Bankim Desai | [unsplash 8N1eixz3M7c](https://unsplash.com/photos/8N1eixz3M7c) | Takradhara |
| `herb-bowls-assorted.jpg` | Chelsea Shapouri | [unsplash kEF2XCBE4TY](https://unsplash.com/photos/kEF2XCBE4TY) | Njavara Kizhi |
| `arm-green-leaves.jpg` | Annie Spratt | [unsplash JLpDkdcuceI](https://unsplash.com/photos/JLpDkdcuceI) | Hair Care Programme |
| `herbal-powder-bowl.jpg` | Nathan Dumlao | [unsplash zp72-rffT9g](https://unsplash.com/photos/zp72-rffT9g) | Mukha Lepam |
| `spice-powders-spoons.jpg` | Calum Lewis | [unsplash vA1L1jRTM70](https://unsplash.com/photos/vA1L1jRTM70) | Herbal Products band |

**Every one of these is a placeholder.** None of them shows Dr. Rao, her
clinic, or her actual products. They are chosen to be honest about that: no
photo implies a person, a room, or a product that does not exist. Replace them
as real photography arrives, and delete the row when you do.

The Dr. Rao portrait on the About page is deliberately **not** a stock photo of
a stranger — it is an inline SVG placeholder marked "Photograph to come".

---

## Art direction for replacements

**Yes:** Kerala and South Indian context, herbs, oils, brass vessels, hands,
green plants, warm natural light, real texture.

**No:** white-robe spa clichés, hot-stone massage stock, mandalas, incense and
buddha statues, anything that looks like a Western day spa.

Every image needs meaningful `alt` text describing what is in it — or `alt=""`
if it is purely decorative. See `docs/brand-voice.md` §5.
