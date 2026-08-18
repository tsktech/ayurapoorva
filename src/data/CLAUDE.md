# src/data/

**What's here:** `site.json` — the single source of truth for every fact about the practice.

**Why it exists:** the phone number appears in the header, the hero, the contact
band, the footer, the WhatsApp composer and the structured data. That is six
copies. Six copies means one of them is eventually wrong, and on a healthcare
site the wrong number is a lost patient. So the number exists **once**, here,
and every component reads it.

---

## The rule

**Never type a phone number, WhatsApp number, email, address, opening hour, or
social link into a component or a page.** Import it from `site.json`.

If you find yourself typing `+91` anywhere outside this folder, stop.

---

## Shape of `site.json`

```jsonc
{
  "name":        "Dr. Roopa Rao Ayurvedic Healing & Beauty Care",
  "shortName":   "Ayurapoorva",
  "tagline":     "Harnessing Ancient Ayurvedic Wisdom for Holistic Health and Natural Beauty",

  "phone":       "+91 98958 41747",   // display form, with spaces
  "phoneHref":   "+919895841747",     // dial form, for tel: — no spaces, no brackets
  "whatsapp":    "919895841747",      // wa.me form — country code, NO plus sign
  "email":       null,                // TODO: confirm

  "address": {
    "line1":   null,                  // TODO: confirm
    "city":    "Kasargod",            // TODO: confirm
    "state":   "Kerala",
    "pincode": null,                  // TODO: confirm
    "country": "India"
  },

  "hours": [                          // TODO: confirm all
    { "days": "Monday – Saturday", "open": "09:00", "close": "18:00" },
    { "days": "Sunday",            "open": null,    "close": null, "closed": true }
  ],

  "social": {
    // Confirmed 2026-08-18: the Instagram shop is Dr. Roopa Rao's own business,
    // not a third party. It is her product channel, so it gets a homepage band.
    "instagram": "https://www.instagram.com/ayurapoorvasherbal/",
    "facebook":  null,
    "youtube":   null
  },

  "map": { "embedUrl": null }         // TODO: Google Maps embed URL
}
```

---

## Field rules

**The three phone fields are different on purpose. Do not merge them.**

| Field | Format | Used by |
|---|---|---|
| `phone` | `+91 98958 41747` | What a human reads on screen |
| `phoneHref` | `+919895841747` | `tel:` links. Spaces and brackets break dialling on some Android phones. |
| `whatsapp` | `919895841747` | `wa.me/` URLs. **No `+`** — wa.me rejects it. |

**`null` means "not confirmed yet", not "empty".** Components must handle a
`null` by hiding that element, never by rendering a blank line or the word
"null". Every `null` in this file must also have a matching line in
`docs/CONTENT-TODO.md`.

**Never put a fake value here to make the layout look finished.** A placeholder
address is exactly the mistake the old WordPress site made — it still shows a
Massachusetts address and a Philippines phone number. If the fact is unknown,
leave `null` and let the component hide the block.

---

## Using it

```astro
---
import site from '../data/site.json';
---
<a href={`tel:${site.phoneHref}`}>{site.phone}</a>
<a href={`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(msg)}`}>WhatsApp</a>

{site.email && <a href={`mailto:${site.email}`}>{site.email}</a>}
```

Note the `&&` guard on the optional field. Do that for every nullable value.

---

## Changing the phone number

Edit `phone`, `phoneHref` and `whatsapp` here. All three. Nothing else.
The whole site updates on the next build.
