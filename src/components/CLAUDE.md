# src/components/

**What's here:** the reusable pieces the pages are built from. One `.astro` file
per component.

**Why it exists:** so a change to the card design happens once, not in five
pages. And so each page file stays short enough to read in one screen.

---

## The components

| Component | Does |
|---|---|
| `Header.astro` | Sticky top bar. Logo, nav, phone. Mobile menu toggle. |
| `Footer.astro` | Deep-green block. Contact details, nav, Instagram link. Reads `site.json`. |
| `Section.astro` | Wraps a page section. Handles the alternating band background and vertical rhythm. **Use this instead of hand-rolling `<section>` padding.** |
| `Hero.astro` | Homepage hero. Headline, sub-copy, two CTAs, background image. |
| `ConcernGrid.astro` | "What we help with" — icon + label tiles. |
| `TreatmentCard.astro` | One treatment as a card. Used on the homepage and the treatments index. |
| `TreatmentFilter.astro` | Client-side concern filter on the treatments index. |
| `DoctorBio.astro` | Practitioner block — portrait, name, credentials, bio. |
| `TestimonialCarousel.astro` | Quotes. Prev/next buttons, pauses on hover and focus, off under reduced motion. Renders nothing if there are no consented testimonials. |
| `ProductsBand.astro` | Homepage section for her herbal products. Sends interest to the Instagram shop. Not a catalogue. |
| `WhatsAppCTA.astro` | The primary call-to-action button. Takes an optional prefilled message. |
| `EnquiryComposer.astro` | The contact "form". Builds a WhatsApp deep link. See below. |
| `Icon.astro` | Renders a Lucide SVG by name. |
| `Seo.astro` | Per-page title, description, canonical, Open Graph, JSON-LD. |

---

## Rules

**1. No facts inside components.** No phone number, no address, no email, no
opening hours. Import from `src/data/site.json`. See `src/data/CLAUDE.md`.

**2. No raw hex codes.** Use the `--color-*` variables or the Tailwind classes
mapped to them. A component containing `#0F4C41` is a bug — it means rebranding
requires a find-and-replace.

**3. Props in, markup out.** A component should not reach out and fetch its own
content. The page passes it what it needs. The one exception is `site.json`,
which is genuinely global.

**4. Accessibility is part of the component, not a later pass.**
- Icon-only button → `aria-label`
- Decorative icon → `aria-hidden="true"`
- Interactive element → visible `:focus-visible` ring, ≥44×44px
- Image → real `alt`, or `alt=""` if decorative
- Never a `<div onclick>`. Use `<a>` or `<button>`.

**5. Keep JavaScript tiny.** Interactivity goes in a plain `<script>` at the
bottom of the component. Total site JS budget is **under 10KB**. If something
seems to need a framework, it probably needs a simpler design instead.

**6. Every component works at 375px.** Check the narrow case first.

---

## Section backgrounds

`Section.astro` takes a `bg` prop: `"base"` (default), `"sand"`, or `"sage"`.

Bands alternate down the page to create vertical rhythm:
`base → sand → base → sage → base`. **Never two identical bands in a row** —
the boundary disappears and the page reads as one long slab.

---

## `EnquiryComposer` — read this before changing it

There is no backend. GitHub Pages cannot receive a form POST. So this component
does **not** submit anything.

The visitor picks a concern and optionally types a message. The button builds:

```
https://wa.me/<site.whatsapp>?text=<encodeURIComponent(message)>
```

and opens it. Nothing is stored, nothing is transmitted to us, nothing can be
silently lost.

**To upgrade to a real form later:** replace the URL builder with a `fetch` POST
to a Formspree endpoint, and add a success and an error state. The markup,
labels and validation already exist for it. Do not remove the WhatsApp button
when you do — it converts better than a form in this market.

---

## Adding a component

1. Check nothing here already does it. Two components that nearly do the same thing is how a design system rots.
2. Create `PascalCase.astro`.
3. Type its props with a TypeScript interface at the top.
4. Use design tokens for every value.
5. Test it at 375px and with the keyboard only.
6. Add a row to the table above.
