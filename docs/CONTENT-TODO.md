# Content TODO — the handover checklist

Every fact on the site that has **not** been confirmed with Dr. Roopa Rao.

**How this works:** placeholder copy is written so the site looks finished and
can be shown as a demo. Each unverified fact gets a `TODO:` comment in the
source file **and** a line here. This file is the single document to walk
through with her.

**Nothing on this list may go live on the real domain unresolved.**

---

## Legend

- `[ ]` not confirmed — placeholder or empty on the site now
- `[x]` confirmed with Dr. Roopa Rao, real value in place

---

## 1. Contact details — `src/data/site.json`

- [x] Practice name — *Dr. Roopa Rao Ayurvedic Healing & Beauty Care* (from the existing site)
- [x] Tagline — *Harnessing Ancient Ayurvedic Wisdom for Holistic Health and Natural Beauty* (from the existing site)
- [ ] **Phone `+91 98958 41747`** — taken from the current site header. Confirm it is current and correct.
- [ ] **Is that the same number for WhatsApp?** Many practices use a separate business number.
- [ ] Email address — none found anywhere. Does she have one for enquiries?
- [ ] Clinic street address — the current site shows a US demo address. The Instagram says Kasargod, Kerala.
- [ ] City and pincode
- [ ] Opening hours, per day
- [ ] Does she do online or phone consultations for people outside Kerala?
- [ ] Google Maps embed link for the contact page

## 2. About Dr. Roopa Rao — `src/content/doctors/`

**None of this is invented. It ships blank or marked until confirmed.**

- [ ] Full qualification (BAMS? MD Ayurveda? something else?)
- [ ] Where she trained
- [ ] Registration or council number, if she wants it published
- [ ] Years in practice
- [ ] Areas she specialises in
- [ ] Her own words on why she practises — one or two sentences, in her voice
- [ ] A photograph of her

## 3. Treatments — `src/content/treatments/`

Placeholder treatments are written from general Kerala Ayurveda practice. They
are plausible, not confirmed.

- [ ] **Which treatments does she actually offer?** Remove any she does not.
- [ ] Correct name for each (and the local/Malayalam name if she prefers it)
- [ ] Real duration of each session
- [ ] What actually happens in a session — the placeholder describes the general method
- [ ] Any treatment that is multi-day or needs preparation
- [ ] **Are any of these regulated in a way that limits how they can be described online?** This matters — see section 6.
- [ ] Prices, or confirm that prices stay off the site and are discussed on WhatsApp

## 4. Products and Instagram

- [x] **Is `@ayurapoorvasherbal` her business, or a relative's?** — **Hers.** Confirmed 2026-08-18. So the products band is a full homepage section, and products are written as part of the practice, not as a third party.
- [ ] Product categories to feature (Instagram mentions soaps, face wash, gel, face packs, wax powder)
- [ ] How do people actually buy — WhatsApp order? Instagram DM? In person?
- [ ] Product photos

## 5. Testimonials — `src/content/testimonials/`

**Ships as an empty state. No invented quotes, no invented names.**

- [ ] Are there real patients willing to be quoted?
- [ ] **Written consent from each one** — required before anything publishes. The `consent: true` field is enforced in code.
- [ ] How much detail each person is comfortable showing (full name? first name? condition named or not?)

## 6. Compliance — needs a real answer before go-live

- [ ] Does anything on the site read as a medical claim under Indian advertising rules for AYUSH practitioners?
- [ ] Is a disclaimer needed ("this is not a substitute for medical advice")?
- [ ] Is a privacy note needed? The site collects nothing and stores nothing, but it does open WhatsApp.
- [ ] Should her registration number be displayed?

## 7. Photography

**All nine photos on the site are free-licence Unsplash stock**, sitting in
`src/assets/photos/` and credited in `public/CLAUDE.md`. None of them shows Dr.
Rao, her clinic, or her actual products — they were chosen so that no image
implies a person, room or product that does not exist. The About-page portrait
is a marked SVG placeholder, not a photo of a stranger.

- [ ] Photo of Dr. Roopa Rao
- [ ] Photos of the clinic — outside and treatment room
- [ ] Photos of real oils, herbs, products in use
- [ ] Logo as a vector file (SVG) if one exists — the current site only has a small raster favicon

## 8. Site decisions

- [ ] Does she want a Journal/blog, or is Instagram her only publishing channel?
- [ ] Should the site be in English only, or is Malayalam or Kannada needed?
- [ ] Who controls the `ayurapoorva.com` DNS?
- [ ] Who is paying for the current WordPress hosting, and can it be cancelled after the switch?
- [ ] **Her approval to replace the current site.**

---

## Before flipping the domain

- [ ] Every box above is `[x]` or consciously dropped
- [ ] `grep -r "TODO" src/` returns nothing unexpected
- [ ] No Lorem Ipsum, no invented person, no invented address anywhere
- [ ] Dr. Roopa Rao has seen the preview and approved it
