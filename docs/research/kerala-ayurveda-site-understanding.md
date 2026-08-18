# Kerala Ayurveda Website — Structure & Build Reference

> **Purpose of this document:** A ground-truth understanding of how
> `keralaayurveda.com` is structured, built, and designed, assembled from a
> page-by-page walkthrough of the live site plus full-page screenshots. This is
> **context only** — it describes the *existing* website. It is not a plan or a
> spec for the new build. Use it to understand the domain, the page types, the
> recurring patterns, and the visual design language before a detailed build
> plan is written.
>
> Sections 1–10 cover **structure & build**. Section 11 covers the **visual
> design system** (colour, type, layout, components), derived from screenshots
> of the homepage, both collection pages, both product pages, About Us, and the
> Indiranagar clinic page.

---

## 1. What this website is

Kerala Ayurveda is the online presence of **Kerala Ayurveda Limited (KAL)**, an
Indian Ayurvedic company founded in 1945. The company is "full-spectrum": it
spans products, clinics, hospitals, wellness resorts, an academy, and research.
The website is the **retail + services front door** to that larger organization,
not a standalone D2C brand.

The site is not just a shop. It simultaneously serves three jobs:

1. **Sell products** (an e-commerce catalogue of ~200 Ayurvedic remedies).
2. **Tell the company/brand story** (heritage, philosophy, credibility).
3. **Generate leads for physical clinics** (book a doctor consultation).

Understanding that the site does all three is the single most important thing —
it explains why there are three very different page templates on one codebase.

---

## 2. Technical build (as observed)

- **Platform:** Shopify (confirmed by "Powered by Shopify" footer, `/cdn/shop/`
  asset paths, `/collections/` and `/products/` URL scheme, and Shopify
  metadata tags).
- **Structured data:** Product pages emit Open Graph product tags
  (`og:type: product`, `product:price:amount`, `product:price:currency: INR`),
  so price, title, and image are machine-readable.
- **Media:** Images served as `.webp`/`.png` from the Shopify CDN; product pages
  can include video.
- **Third-party widgets:** review/UGC tooling (e.g. a "whatmore.ai" reference),
  Google Tag Manager, Google Maps embeds on clinic pages.
- **Currency/locale:** INR, India-focused, with region/country handling in the
  account/login flow.
- **Custom commerce feature:** an **"Upload Prescription"** flow is built into
  the cart site-wide (upload PDF/JPG/PNG under 5MB). This exists because many
  Ayurvedic formulations are regulated medicines, not cosmetics.

---

## 3. Global elements (present on every page)

These wrap every page regardless of type:

- **Header / mega-menu** with the three shopping entry points (see §4) plus
  Clinics, Resorts, Hospitals, Academy.
- **Cart drawer** including the Upload Prescription module.
- **Footer**, which is effectively a site map and reveals the whole
  organization:
  - *Quick Links:* About, Clinics, Academy, Investors, Research & Development,
    Careers, Blogs, Editorial Team, Contact.
  - *Policies:* Terms, Privacy, Shipping & Delivery, Return/Cancellation, FAQs.
  - *Our Network (separate sites/sub-brands):* Ayurvedagram Bengaluru,
    Ayurvedagram Bali, The Health Village, Kerala Ayurveda India Academy,
    and Kerala Ayurveda USA (Store / Wellness / Academy).
  - Social links (Facebook, Twitter/X, Instagram, YouTube, LinkedIn).

---

## 4. Navigation model — three parallel taxonomies

The catalogue is browsable three different ways at once. This is central to the
site's information architecture:

1. **Shop by Concern** — health/need categories. ~19 of them, e.g. Pain Relief,
   Joint & Muscle, Women's Health, Immunity & General Wellness, Eye Care, Heart,
   Respiratory, Men's Health, Brain Health, Sleep Support, Stress Management,
   Skin Care, Hair Care, Oral Care, Liver Health, Diabetes Care, Detox & Gut
   Health, Weight Management, Child/Teen Care, Geriatric Care.
2. **Shop by Dosha** — the Ayurvedic constitution model: **Vata, Pitta, Kapha.**
   This ties directly to the brand's Tridosha philosophy (see §7).
3. **Shop by Preparation Type** — the traditional Ayurvedic dosage form:
   Thailam, Keram, Ghee/Ghritham, Arishtam, Asava, Lehyam, Choornam, Kwath,
   Tablets & Capsules, etc.

Plus **Self Care Bundles** — pre-built kits (Healthy Hair Kit for Men / Women,
Skincare Ritual Set, Immunity Support Kit, Flu & Infection Defense Combo,
Immuno Shield Pack).

> The same concern taxonomy also drives the clinic pages (§8), which is what
> makes the shop, the doshas, and the clinics feel like one connected system.

---

## 5. Page template A — Collection (category) page

**URL pattern:** `/collections/<slug>` (e.g. `/collections/hair-care`)

**Purpose:** browse a filtered set of products.

**Structure, top to bottom:**
- Banner image + category title + breadcrumb.
- **Filter/sort sidebar:** Sort (Featured, Best selling, Price low→high /
  high→low, A–Z), Price slider, "In stock only," and cross-navigation by
  Concern / Preparation Type / Dosha.
- **Product grid** — each card shows: star rating, image (hover swaps to a
  second image), product name, a one-line benefit, and price (sale + struck-
  through regular price where discounted).
- **Long-form SEO block below the grid** — a numbered write-up of the products
  with Key Benefits / Ingredients / Usage, a "why choose herbal X" section,
  guidance on choosing by type, and an **FAQ**. Mentions certifications
  (AYUSH standards, GMP, ISO).
- Global footer.

**Observed examples:**
- *Skin Care* — 14 products (mix of topical oils/creams/packs and internal
  tonics/tablets).
- *Hair Care* — 7 products (2 kits, 3 oils, 1 drinkable tonic, 1 medicated
  ghee).

---

## 6. Page template B — Product page

**URL pattern:** `/products/<slug>` (e.g. `/products/kumkumadi-oil`)

**Purpose:** convert a single product to cart.

**Structure, top to bottom:**
- **Media gallery** (multiple images, optionally video).
- **Title + star rating.**
- **Price block** — sale price, struck-through MRP, discount %, "inclusive of
  all taxes," delivery promise ("within 2–4 days," free delivery over ₹299).
- **Size selector** — one product can have multiple pack sizes at different
  prices (e.g. Kumkumadi 30 ml / 10 ml).
- **Add to Cart.**
- **Short description** with "Read More."
- **Three collapsible tabs (consistent across all products):**
  **Key Benefits**, **Ingredients** (often with sourcing/functional detail),
  **How to Use**.
- **Four trust badges:** 100% Natural · 80+ Years of Legacy ·
  Sustainable Sourcing · Scientifically Researched.
- **Product Information** — manufacturer address, customer-care phone/email.
- **Frequently Bought Together** carousel (cross-sell).
- **Reviews** section.
- **Product-specific FAQ.**
- Global footer (with Upload Prescription in the cart).

**Key insight — same template, content re-skinned by product type.** The
skeleton is identical for a cosmetic and a medicine; only the tab *content*
shifts:

| Aspect | Topical (e.g. Kumkumadi Thailam oil) | Ingestible (e.g. Bhringarajasava tonic) |
|---|---|---|
| "How to Use" tab | Application steps (apply, leave on, rinse) | **Dosage** (15–25 ml twice daily after meals), age-based amounts |
| Ingredients framing | Sourcing/sensory (Kashmir saffron, sandalwood) | Herbs by **function** in the formula + digestion/absorption logic |
| FAQ focus | Cosmetic (scent fading, chemical-free, results time) | **Safety/dosage** (side effects, age limits, pregnancy warning) |
| Sizes | Multiple pack sizes | Usually single pack size |
| Cautions | Minimal | Explicit warnings (e.g. not for pregnancy, dilute if acidic) |

Both product types flow through the identical cart + Upload Prescription
machinery.

---

## 7. Page template C — Brand/company page (About Us)

**URL pattern:** `/pages/<slug>` (e.g. `/pages/about-us-1`)

**Purpose:** establish heritage, credibility, and philosophy. Visual/editorial
rather than transactional (video header, historical photos, illustrations — no
price, no cart).

**Content blocks:**
- **About / heritage** — founded 1945 by Vaidyan KGK Panicker in Aluva, Kerala;
  80+ years; grown into a full-spectrum company (resorts, hospitals, clinics,
  academies, manufacturing); "over a million lives" across India and the US.
- **Legacy & growth timeline** — first pharmacy 1948, in-patient Panchakarma in
  the 1960s, decades of expansion; positions KAL as a large GMP-certified
  Ayurvedic manufacturer blending tradition with modern research.
- **Philosophy** — Ayurveda as a 5,000-year Vedic holistic system; the
  **Tridosha theory** (Vata, Pitta, Kapha); traditional diagnostics like
  **Nadi (pulse) examination.** *This is the conceptual backbone behind the
  "Shop by Dosha" navigation.*
- **Why Choose Us** — Heritage, Holistic Approach, Global Reach.

> Corporate context (from public records, for background): KAL is a BSE-listed
> company headquartered in Aluva/Ernakulam, a subsidiary of Katra Holdings,
> a few hundred employees, revenue on the order of ₹120 crore. The friendly
> Shopify storefront is the retail arm of a listed group.

---

## 8. Page template D — Clinic page (local lead-gen)

**URL pattern:** `/pages/<city>-<area>-clinic`
(e.g. `/pages/bengaluru-indiranagar-clinic`)

**Purpose:** get the visitor to **book a doctor consultation** — not to buy.
No price, no Add to Cart. Conversion = phone call or callback form.

**Structure:**
- Hero with clinic name + repeated CTAs: **Call Us** (direct clinic number) and
  **Request Doctor Consultation.**
- **Patient testimonials** tagged by condition, naming therapies
  (Abhyangam, Takradhara, Njavara Kizhi, Panchakarma, steam therapy, etc.).
- **Conditions We Support** — a specialty list that maps almost 1:1 onto the
  "Shop by Concern" product categories (skin/hair, gut, joints, diabetes/
  thyroid/BP, stress, PCOS/menopause, reproductive health, liver/kidney,
  sleep/lifestyle, respiratory/immunity).
- **Meet our Experts** — named doctors with credentials, experience, photos, and
  a per-doctor "Consult" button.
- **Get in touch** — embedded Google Map + a **consultation request form**
  (name, phone, health-concern dropdown mirroring the conditions list).
- "Not in Bengaluru?" cross-links to other cities + WhatsApp booking for online
  consultation.

**Scale of the clinic network (from the header/footer):** Bengaluru (6 areas),
Kerala (5), Maharashtra (3), Chennai (2), plus Hyderabad, Delhi, Amritsar, and
Singapore (2) — alongside resorts (Ayurvedagram Bengaluru & Bali, The Health
Village) and hospitals (Kasaragod, Vita).

---

## 9. The unifying pattern (the big takeaway)

- **One Shopify backbone, (at least) four page templates:**
  Collection · Product · Brand/Company · Clinic.
- **One shared concern taxonomy** (skin, gut, joints, diabetes, women's health,
  stress, …) threads through the store, the dosha model, *and* the clinics —
  which is what makes separate businesses (products vs. clinics) feel like one
  connected wellness system.
- **Content adapts to regulatory reality:** the same commerce shell sells both
  OTC cosmetics and prescription-grade medicines, which is why Upload
  Prescription is global and why product copy re-skins per dosage form.
- **Trust/heritage is a repeated motif** everywhere: "since 1945 / 80+ years,"
  GMP/AYUSH/ISO, sustainable sourcing, scientifically researched.

---

## 10. Coverage note (provenance of this document)

Directly reviewed live pages: Homepage; two Collection pages (Skin Care,
Hair Care); two Product pages (Kumkumadi Thailam — topical oil; Bhringarajasava
— ingestible tonic); About Us; and the Indiranagar Clinic page. Not directly
reviewed (exist in nav, not required for this understanding): Academy, R&D,
Investors, Careers, Blogs, individual resort/hospital pages, policy pages,
and the remaining collection/product/clinic pages (which follow the same
templates described above).

The **design system in Section 11** is derived from full-page screenshots of the
seven reviewed pages (homepage, both collection pages, both product pages, About
Us, Indiranagar clinic). Colour hex values there are read by eye from those
screenshots and flagged for confirmation against the live CSS.

---

## 11. Visual design system (from screenshots)

> Colours below are **approximate hex values read by eye** from screenshots,
> not extracted from the site's CSS. Treat them as a close starting palette to
> confirm against the real theme tokens (via browser dev-tools) before locking
> them into a design system.

### 11.1 Overall design character

Clean, airy, premium-natural. Lots of white space, generous padding, calm and
uncluttered. The feel is "modern wellness/apothecary" rather than traditional or
cluttered — it reads more like a contemporary D2C skincare brand than a legacy
pharma site, while still signalling heritage. Rounded corners, soft shadows,
botanical/organic shapes, and nature photography carry the "natural" message.

### 11.2 Colour palette

- **Primary deep green** (`~#1F4A34` / forest green) — the signature brand
  colour. Used for the footer background, primary buttons, price text, the
  selected size pill, headings accents, section dividers, and social icons.
- **Mid/accent green** (`~#3E7C4E`–`#4C9A5E`) — the sweeping organic "blob"
  shapes behind product images on cards and banners; secondary green fills.
- **Pale sage / mint background** (`~#EAF0E9` / `#EDF2EC`) — alternating section
  backgrounds (e.g. "Conditions We Support" band, "Frequently Bought Together"
  band, clinic hero lower area). Gives quiet separation without hard lines.
- **Warm cream / beige** (`~#F3E9D9` / `#F7EFE2`) — used in hero banners and
  some product-photo backgrounds; pairs with the green for a warm, earthy
  contrast (esp. the homepage hero and the "Glow that comes from Within" band).
- **Gold / mustard accent** (`~#C9A24B` / `#D8B15A`) — heritage cue. Appears in
  the "80+ years" badge, some banner headlines ("One Oil, Complete Win"), the
  big stat numbers on product banners ("23 / 18 / 13"), and the logo lockup.
- **Off-white / near-white** (`~#FFFFFF` / `#FCFCFA`) — main page background.
- **Body text** — dark warm grey/near-black (`~#2B2B2B`); secondary text a
  lighter grey.
- **Star-rating / small badges** — small green rounded chips (e.g. `4.7`),
  occasional red "Acidity Relief / Gas Relief" tags.

Overall: **green + cream + gold** is the core triad — green = natural/trust,
cream = warm/earthy, gold = heritage/premium.

### 11.3 Typography

- **Headings** use an elegant **serif** with a distinctive soft, calligraphic
  feel (e.g. "Experience Authentic Kerala Ayurveda", "Conditions We Support",
  "About Kerala Ayurveda", "Glow That Comes from Within"). This serif is a big
  part of the premium/heritage personality — confirm the exact family in
  dev-tools (looks like a humanist/old-style display serif).
- **Body / UI text** uses a clean **sans-serif** (product descriptions, nav,
  buttons, prices, form labels). Neutral and highly legible.
- **Hierarchy:** large serif section titles, centred, with lots of space above/
  below; sans-serif sub-copy beneath. Prices are sans-serif and bold.
- **Case:** section titles are Title Case, not all-caps. All-caps is reserved
  for small overlines/labels (e.g. "HOW TO USE", "ETHER / AIR / FIRE").

### 11.4 Logo

Wordmark "**kerala ayurveda**" (lowercase) with a small stylised leaf/lotus mark
above it. Renders in green on light backgrounds and in white/cream on the green
footer. Simple, botanical, understated.

### 11.5 Layout & grid

- **Max content width** is centred with wide side margins on desktop; sections
  breathe.
- **Product grids:** 4 columns on desktop (collection pages), collapsing down
  responsively. Carousels on the homepage show ~4 cards with prev/next arrows.
- **Section rhythm:** full-width alternating background bands (white → pale sage
  → cream) create vertical rhythm down long pages.
- **Header:** two-row on desktop — top row = logo (centred), search (left),
  account/cart + top-level links (Clinics, Resorts, Hospitals, Academy) on the
  right; second row = the shopping mega-menu entries (Shop by Concern, Shop by
  Doshas, Self Care Bundles). Sticky.
- **Footer:** deep-green full-width block, white text, four columns (logo +
  Quick Links + Policies + Our Network) with social icons row at the bottom.

### 11.6 Key components (visual treatment)

- **Product card:** white card, soft rounded corners, subtle shadow. Product
  photo often sits on a green organic "blob" or a marketing banner ("Ayurvedic
  oil for psoriasis and eczema"). Small green rating chip on the image, a
  share icon top-right, product name, one-line description, price (bold, with
  struck-through MRP if discounted), and a **green square "+" add button**
  bottom-right.
- **Buttons:** primary = solid deep-green, white text, slightly rounded (e.g.
  "Shop Now", "Request Doctor Consultation", "Consult", the "+" add buttons).
  Secondary = outlined/ghost (e.g. "Call: …", "View Profile").
- **Size selector (product page):** pill/segmented control; selected size is a
  filled deep-green pill, unselected is a light outline.
- **Trust badges:** four circular seals in a row (100% Natural, 80+ Years of
  Legacy [gold], Sustainable Sourcing, Scientifically Researched) — line-icon
  style inside a faint circle.
- **Collapsible tabs (Key Benefits / Ingredients / How to Use):** a horizontal
  tab bar; active tab is a filled deep-green block with white text, inactive
  tabs are light with dark text; content panel is bordered and light.
- **Collection hero banner:** wide image of herbs/mortar-and-pestle with a green
  organic shape overlaying the left, holding the big serif category title
  (e.g. "Hair Care", "Skin Care") and a row of sub-concern chips with small
  icons ("Hairfall and Dandruff", "Dullness and Dryness", "Scalp health").
- **Icon set:** thin single-line icons in green (leaf, apple, bone, droplet,
  moon, etc.) — used for concern categories and the "Conditions We Support"
  grid on clinic pages.

### 11.7 Imagery & art direction

- **Product photography:** clean studio shots, product bottle with its raw
  ingredients (herbs, coconut, almonds, saffron, lotus) styled around it on
  warm/cream or green backgrounds. Consistent and premium.
- **Lifestyle photography:** real people using products (woman brushing hair,
  woman applying face oil, person drinking a tonic) — warm, soft-focus,
  aspirational but natural, Indian models.
- **Marketing banners** inside product galleries: bold serif headline + a big
  numeric stat callout ("23 Beauty Enhancers / 18 Restorative Herbs / 13
  Renewing Botanicals") over a lifestyle image with a green organic shape.
- **Heritage/brand imagery:** black-and-white founder portrait (Vaidyan KGK
  Panicker), manufacturing/distillation shots, traditional Kerala architecture,
  the Kerala backwaters video ("Seed to Self"), group/community photos.
- **Illustration:** the Tridosha "AYURVEDA DOSHA" graphic — five coloured
  circular element icons (Ether/Air/Fire/Water/Earth) mapped to Vata/Pitta/
  Kapha, on a pale-yellow card. Soft, informational, slightly playful.
- **Organic "blob" shapes:** a recurring motif — asymmetric green rounded shapes
  behind products and section corners. A signature of the current design.

### 11.8 Tone of voice (microcopy)

Warm, reassuring, benefit-led, lightly editorial. Headlines are evocative and
human ("Glow That Comes from Within", "Nourish Your Hair With Herbal Brew",
"One Oil, Complete Win", "Restore Balance, Rejuvenate Naturally!"). Body copy
speaks to the reader's concern first, then to the remedy, and repeatedly leans
on heritage, "natural / chemical-free", and Ayurvedic authenticity.

### 11.9 Per-page design notes

- **Homepage** — warm cream hero with product + serif headline + green "Shop
  Now"; a "Trusted Banking Partners" strip; icon grid for Shop by Concern;
  product carousels with tabbed sub-filters; a featured **bundle builder**
  ("Healthy Hair Kit for Women" with per-item quantities and a green "Buy at"
  button); a "Story of Kerala Ayurveda" editorial block (founder + manufacturing
  + heritage); a full-width "Seed to Self" backwaters video; and a row of
  cross-links to Clinic / Resorts / Health Village. Cream + green + gold, most
  varied page.
- **Collection pages (Skin/Hair)** — banner hero with category title on a green
  blob; filter bar; 4-up product grid; a "Why Customer Love Us" set of
  video/testimonial thumbnails; then the long SEO write-up and FAQ; green
  footer. Both pages are visually identical in template.
- **Product pages (Kumkumadi/Bhringarajasava)** — left gallery / right buy-box;
  green price + size pills; the three-tab block; big lifestyle marketing banners;
  the four circular trust seals; Product Information; "Frequently Bought
  Together" carousel on a pale band; Reviews/FAQs tabs. Identical template across
  both products (confirms §6).
- **About Us** — video header; centred serif section titles with generous white
  space; text blocks paired with imagery; pale-sage band for the Tridosha
  illustration; a 2×2 image grid for "Why Choose Kerala Ayurveda"; three green
  pill cards (Heritage / Holistic Approach / Global Reach); green footer.
  Editorial, spacious, low-density.
- **Clinic page** — green photographic hero with an oval testimonial card + CTAs
  (Call / Request Doctor Consultation); pale-sage "Conditions We Support"
  icon-card grid (maps to concern taxonomy); "Real patient transformation
  stories" video thumbnails; "Meet our Experts" doctor cards in a carousel;
  "Get in touch" = Google Map + consultation form; a real clinic photo + intro
  paragraph. No commerce chrome (no price/cart) — clearly a lead-gen layout.

### 11.10 Design tokens still to confirm in dev-tools

For a faithful rebuild, verify against the live CSS (the values above are
eyeballed): exact hex values for the green/cream/gold palette; the heading serif
and body sans-serif font families and weights; the spacing scale; border-radius
values; shadow styles; and the responsive breakpoints. A browser session
(e.g. the Chrome extension) can read these computed styles directly.
