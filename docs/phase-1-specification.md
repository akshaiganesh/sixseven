# SIX7 Sneaker Store — Phase 1: Design Direction & Project Specification

**Project:** SIX7 Sneaker Store  
**Phase:** 1 — Research, Design Analysis & Project Planning  
**Status:** Specification Draft (Pending Review — No Code Implemented)  
**Target Stack (Planned for Phase 2+):** Next.js (App Router), TypeScript, React, Tailwind CSS, Motion, Supabase (future backend), Ubuntu VPS

---

## 1. Reference Analysis & Lessons Learned

This specification is grounded in the supplied workspace assets and external reference:

1. **SIX7 Logo / Square Avatar:** `847762167_18104130875214092_8919458878569049827_n.jpg` (`150x150` JPEG).
2. **Landing-Page Hero Reference (16:9 Widescreen):** `bb2ac88a-c7a5-46ac-9ee6-52bab0d81bab.png` (`1672x941` PNG) — red-and-black cinematic motion silhouette with central white `SIX7` wordmark.
3. **Landing-Page Hero Reference (9:16 Vertical / Mobile):** `86feac99-27b7-417a-b9e5-ad384e0549cf.png` (`941x1672` PNG) — portrait crop of the same red-and-black cinematic `SIX7` visual for mobile viewports.
4. **Catalogue Screenshot:** `/home/akshai/Pictures/Screenshots/Screenshot From 2026-12-08 20-28-55.png` (`1920x1080` PNG of `streetsoleboutique.com/shoes/basketball-shoes`).
5. **Live Website Reference:** `https://www.streetsoleboutique.com/` (inspected across desktop `~1440px` and mobile `390x844` viewports).

### 1.1 Observations from the Supplied SIX7 Logo

- **Wordmark Structure:** Bold, forward-slanted geometric uppercase lettering reading `SIX7`, with tight tracking and an angled terminal on the numeral `7` matching the diagonal stroke of `X`.
- **Sampled Palette Values:** Deep vivid crimson red background (`#E10502` average; `#AE0202` in shaded regions to `#F60805` in highlights), near-black silhouette (`#060000`), and crisp white wordmark (`#F7F4F0` sampled due to JPEG compression; intended `#FFFFFF`).
- **Asset Limitation:** The current file is a `150x150` low-resolution social avatar with a motion-blurred background. It cannot be used directly for crisp header navigation, favicons, or print/OG graphics. Clean vector/high-resolution exports are required from the store owner before build.

### 1.2 Observations from StreetSole Boutique (Screenshot & Live Site)

**Patterns to Adopt for SIX7:**
- **Image-First Product Cards:** Large square/near-square product containers on a neutral light-gray background (`#F4F4F1`) over a pure white page canvas (`#FFFFFF`), keeping all visual focus on sneaker silhouettes and colourways.
- **4-Column Desktop Catalogue Grid:** Observed on the `1920x1080` screenshot alongside a persistent left filter sidebar.
- **Restrained Card Metadata:** Minimal typography beneath each image (brand/category + price on one line, product title below, collection/model line beneath).
- **Minimal Top Navigation:** Uncluttered header with core navigation links, centered/anchored brand mark, and search access.
- **Persistent Left Filter Panel:** Fixed-width left sidebar containing search, brand checkboxes with counts, model/sub-brand filtering, and price range inputs.
- **Direct WhatsApp Conversion:** Zero cart/checkout friction in v1; product detail pages route buyers directly to WhatsApp with product context.

**Patterns to Avoid or Improve for SIX7:**
- **Missing Size Filtering & Size Selection:** StreetSole lacks a size filter in its catalogue sidebar and has no size selector on its product detail pages. SIX7 requires both a catalogue size filter and an interactive size selector (plus size-enquiry fallback) on every product page.
- **Single-Image Product Detail Frame:** StreetSole displays a single sneaker image wrapped in decorative border text (`A CLOSER LOOK` / `STREETSOLE SELECTED`). SIX7 will replace this with a clean multi-angle product gallery on a flat `#F4F4F1` surface with zero decorative frame copy.
- **Inconsistent Cutout Backgrounds & Title Casing:** In the supplied StreetSole screenshot, card 3 (`Nike kobe 3 protro warning label`) shows a visible darker rectangular cutout edge inside `#F4F4F1`, and product titles mix casing (`Ja 3 zombie` vs. `Nike Ja 3 Mink Brown`). SIX7 will enforce uniform transparent/matched backgrounds and consistent title casing.
- **Banned UI Elements Present on Reference:** StreetSole uses eyebrow kickers (`THE STREETSOLE COLLECTION`, `THE NAMES BEHIND YOUR NEXT PAIR`), pill buttons, blurred backdrops (`backdrop-filter`) on mobile filter sheets, and oversized sheet corner radii. SIX7 eliminates all of these to comply with strict visual restraint.

---

## 2. Design Direction & Visual Principles

- **Product:** A sneaker retail store featuring a browsable, filterable product catalogue and direct WhatsApp ordering.
- **Character:** Minimal, premium, confident, and sneaker-focused.
- **World:** A refined sneaker boutique where authentic product photography takes absolute priority over decorative UI.
- **Moments:** Discovering new sneakers on the homepage, browsing curated collections, filtering and comparing pairs in the catalogue, inspecting angles and sizes on a product page, and initiating a pre-filled WhatsApp order enquiry.
- **Signature:** SIX7's distinctive red, black, and white visual identity anchored by the original slanted `SIX7` wordmark.

### Core Visual Principles

1. **Photography Over Chrome:** Product images sit on quiet neutral surfaces (`#F4F4F1`) with `1px` structural hairlines rather than drop shadows, gradients, or floating cards.
2. **One Bright Element Per Screen:** SIX7 Red (`#E10502`) is reserved for the single highest-priority focal accent or primary call to action visible in a viewport. Navigation, filters, cards, and secondary controls remain monochrome black, white, and neutral gray.
3. **Zero Decorative Noise:** No eyebrow labels above headings, no glassmorphism, no surface gradients, no emoji icons, and no fabricated social proof.
4. **Speed & Clarity First:** Instant visual scanning, tabular prices, predictable grid alignment, and fast transitions that never delay browsing.

---

## 3. Brand Colour Palette

All colours are solid HEX values. Surface gradients and translucent frosted panels are prohibited.

| Token Name | CSS Variable | HEX | Role & Usage | Verified Contrast |
|---|---|---|---|---|
| **Background Primary** | `--color-bg` | `#FFFFFF` | Main page canvas, header, filter sidebar | — |
| **Surface Neutral** | `--color-surface` | `#F4F4F1` | Product image containers, gallery stage | `17.97:1` with `#0A0A0A` |
| **Surface Subtle** | `--color-surface-subtle` | `#F7F7F5` | Hover row states, subtle table/accordion fill | — |
| **Ink Primary** | `--color-ink` | `#0A0A0A` | Primary headings, product titles, prices, dark buttons | `19.80:1` on `#FFFFFF` |
| **Ink Secondary** | `--color-ink-muted` | `#525252` | Body copy, descriptions, filter labels, sub-brands | `7.81:1` on `#FFFFFF` |
| **Ink Tertiary** | `--color-ink-subtle` | `#737373` | Secondary metadata, counts, input placeholders | `4.74:1` on `#FFFFFF` |
| **Brand Red (Primary Accent)** | `--color-accent` | `#E10502` | Sampled from SIX7 logo. Primary focal CTA, active brand highlight | `4.97:1` on `#FFFFFF` / with `#FFFFFF` text |
| **Brand Red Hover** | `--color-accent-hover` | `#C80402` | Hover and pressed state for `--color-accent` buttons | `6.04:1` on `#FFFFFF` / with `#FFFFFF` text |
| **Dark Surface** | `--color-dark` | `#0A0A0A` | Footer background, high-contrast brand band, secondary solid buttons | `19.80:1` with `#FFFFFF` |
| **Dark Surface Muted Ink** | `--color-dark-muted` | `#A3A3A3` | Secondary footer links and legal text on `#0A0A0A` | `7.85:1` on `#0A0A0A` |
| **Border Default** | `--color-border` | `#E5E5E5` | `1px` structural dividers, sidebar edge, accordion lines | — |
| **Border Strong** | `--color-border-strong` | `#D4D4D4` | Form input borders, size chip borders | — |
| **Focus Ring** | `--color-ring` | `#0A0A0A` | `2px` solid keyboard focus outline (`2px` offset) | `19.80:1` on `#FFFFFF` |
| **Status Available** | `--color-status-in` | `#15803D` | Text-only or subtle icon stock indicator ("In stock") | `5.13:1` on `#FFFFFF` |
| **Status Out of Stock** | `--color-status-out` | `#737373` | Disabled/sold-out size state (muted, struck-through) | `4.74:1` on `#FFFFFF` |

### Red Accent Governance

- Do **not** apply `#E10502` to every button, border, badge, and link simultaneously.
- On the **Homepage**, `#E10502` appears at most once per viewport (e.g., primary hero CTA or dedicated WhatsApp ordering CTA), while secondary buttons use solid `#0A0A0A` or `1px` outlined `#0A0A0A`.
- On the **Catalogue**, keep the entire grid monochrome (`#FFFFFF`, `#F4F4F1`, `#0A0A0A`, `#525252`) so sneaker colourways stand out without competing against red UI chrome. Use `#0A0A0A` for active filter checkboxes/indicators, reserving `#E10502` sparingly for a single clear action (e.g., active WhatsApp enquiry bar or explicit "New" indicator only if needed).
- On the **Product Detail Page**, `#E10502` is used cleanly for the primary `Order on WhatsApp` CTA (or `#0A0A0A` primary with `#E10502` reserved for selected state / primary action — keep to one bright focal element per screen).

---

## 4. Typography Recommendations

### 4.1 Brand Wordmark vs. UI Typeface

- **Logo Wordmark:** Preserve the supplied `SIX7` graphic wordmark strictly as an artwork asset (SVG/PNG). Do **not** recreate or substitute it with a web font.
- **Interface & Editorial Typeface:** Use a single clean geometric/neo-grotesque sans-serif family across the entire site: **`Inter`** (loaded via `next/font/google`, weights `400`, `500`, `600`, `700`), with system fallback `ui-sans-serif, system-ui, -apple-system, sans-serif`.
- **Numeric Alignment:** Apply `font-variant-numeric: tabular-nums` (`tabular-nums` in Tailwind) to all prices, filter counts, and size labels so columns and price lists align cleanly.

### 4.2 Type Scale (Desktop / Mobile)

| Token | Role | Font Size (Desktop / Mobile) | Line Height | Weight | Tracking |
|---|---|---|---|---|---|
| `--text-display` | Hero H1 | `48px` / `32px` | `1.08` | `700` | `-0.025em` |
| `--text-h1` | Page Title (Catalogue / PDP) | `32px` / `26px` | `1.15` | `600` | `-0.02em` |
| `--text-h2` | Section Headings | `24px` / `20px` | `1.20` | `600` | `-0.015em` |
| `--text-h3` | Subheadings / Collection Titles | `18px` / `16px` | `1.30` | `600` | `-0.01em` |
| `--text-body` | Standard Body / Descriptions | `15px` / `15px` | `1.55` | `400` | `0em` |
| `--text-card-title` | Product Card Title | `14px` / `14px` | `1.35` | `500` | `-0.005em` |
| `--text-meta` | Brand Label, Price, Nav Links | `13px` / `13px` | `1.40` | `500` | `0em` (uppercase brand tags: `+0.04em`) |
| `--text-caption` | Sub-labels, Filter Counts, Helper | `12px` / `12px` | `1.40` | `400` | `0em` |

### 4.3 Copy & Formatting Rules

- **Title Normalization:** Normalize product titles to consistent Title Case (e.g., `Nike Air Zoom GT Cut 4 Preheat`), avoiding mixed lowercase slugs.
- **No Eyebrow Labels:** Never place `<small>` uppercase kicker labels above hero or section headings.
- **Tone & Banned Language:** Keep copy direct, factual, and sneaker-focused. Never use exclamation marks (`!`), fake metrics, or the words `supercharge`, `seamless`, `unlock`, or `magic`.

---

## 5. Spacing & Component Design Tokens

### 5.1 Spacing System (4px Base Rhythm)

| Token | Value | Primary Usage |
|---|---|---|
| `--space-1` | `4px` | Tight inline icon/text gaps, micro padding |
| `--space-2` | `8px` | Card text row spacing, size chip grid gap |
| `--space-3` | `12px` | Input internal vertical padding, compact list gaps |
| `--space-4` | `16px` | Standard element spacing, mobile page gutter, grid gap (mobile) |
| `--space-5` | `20px` | Card-to-card horizontal gap (desktop catalogue) |
| `--space-6` | `24px` | Sidebar padding, card-to-card vertical row gap, container gutter (tablet) |
| `--space-8` | `32px` | Desktop container gutter, subsection spacing |
| `--space-12` | `48px` | Between content blocks |
| `--space-16` | `64px` | Standard vertical rhythm between homepage sections |
| `--space-20` | `80px` | Major section separation on desktop |

### 5.2 Layout, Radius & Border Tokens

- **Max Content Width:** `1440px` centered (`margin-inline: auto`), with `32px` horizontal padding on desktop, `24px` on tablet, `16px` on mobile.
- **Border Radii (Restrained):**
  - `--radius-none`: `0px` — Product image tiles (`#F4F4F1`) and full-bleed / edge-aligned structural blocks.
  - `--radius-sm`: `4px` — Form inputs, checkboxes, size selector tiles, filter chips, pagination boxes.
  - `--radius-md`: `6px` — Primary and secondary buttons, modal/drawer close buttons.
  - `--radius-lg`: `8px` — Maximum allowed radius anywhere (used only for the top edge of the mobile filter bottom sheet or dialog container). Pill buttons (`9999px`) and `16px–24px+` radii are prohibited.
- **Borders:** `1px solid var(--color-border)` (`#E5E5E5`) for structural dividers and `1px solid var(--color-border-strong)` (`#D4D4D4`) for interactive inputs and size buttons.
- **Elevation:** Flat surfaces by default. Use `1px` solid borders instead of shadows. Where a dropdown or mobile sheet requires separation over scrolled content, cap shadow at `0 2px 8px rgba(10, 10, 10, 0.08)` with a solid `#FFFFFF` background.

### 5.3 Component States

| Component | Default | Hover | Focus-Visible | Active / Selected | Disabled / Unavailable |
|---|---|---|---|---|---|
| **Primary CTA (Red)** | Bg `#E10502`, Text `#FFFFFF` | Bg `#C80402` | `2px solid #0A0A0A`, `2px` offset | Bg `#B00302` | Bg `#E5E5E5`, Text `#737373`, `cursor-not-allowed` |
| **Primary CTA (Dark)** | Bg `#0A0A0A`, Text `#FFFFFF` | Bg `#262626` | `2px solid #0A0A0A`, `2px` offset | Bg `#000000` | Bg `#E5E5E5`, Text `#737373` |
| **Secondary Outline Button** | Bg `#FFFFFF`, Border `1px solid #0A0A0A`, Text `#0A0A0A` | Bg `#F7F7F5` | `2px solid #0A0A0A`, `2px` offset | Bg `#E5E5E5` | Border `#E5E5E5`, Text `#737373` |
| **Text Input / Search** | Bg `#FFFFFF`, Border `1px solid #D4D4D4`, Text `#0A0A0A` | Border `#A3A3A3` | `outline: 2px solid #0A0A0A`, `outline-offset: 0` | Border `#0A0A0A` | Bg `#F7F7F5`, Text `#737373` |
| **Size Selector Tile** | Bg `#FFFFFF`, Border `1px solid #D4D4D4`, Text `#0A0A0A` | Border `#0A0A0A` | `2px solid #0A0A0A`, `2px` offset | Bg `#0A0A0A`, Text `#FFFFFF`, Border `#0A0A0A` | Bg `#F7F7F5`, Border `#E5E5E5`, Text `#A3A3A3`, diagonal strike or `line-through` |
| **Product Card** | Image tile `#F4F4F1`, no card border | Image opacity `0.95` or subtle `#EBEBE6` tile shift + title underline (no scale) | `2px solid #0A0A0A` outline around card link | — | Out-of-stock text label beneath metadata |

---

## 6. Sitemap & Page Hierarchy

```text
/                         Homepage (Image-led 16:9 hero, discovery, collections, new arrivals, WhatsApp CTA)
├── /sneakers             Full Product Catalogue (Filter sidebar + 4-col grid + search + sort + pagination)
├── /collections/[slug]   Filtered Collection View (Shares catalogue template pre-filtered by collection)
├── /sneakers/[slug]      Product Detail Page (Gallery, size selection/enquiry, WhatsApp CTA, specs, related)
├── /about                Store Story & Authenticity / Sizing Guide
├── /contact              Direct Contact, WhatsApp Ordering Guide & Store Location/Hours
└── /policies             Shipping, QC Verification & Returns/Exchanges Policy (or split /shipping, /returns)
```

*Deferred Beyond Version 1 (Out of Scope for Phase 1 & Initial Static Build):*
- Supabase database integration, inventory management admin panel, user accounts, wishlists, and online payment gateway checkout.

---

## 7. Homepage Section Breakdown

1. **Minimal Header Navigation (`64px` desktop height, sticky, solid `#FFFFFF`, `1px` bottom border `#E5E5E5`):**
   - **Left:** Primary links (`Sneakers`, `Collections`, `New Arrivals`).
   - **Center:** Original `SIX7` logo artwork (`Link` to `/`).
   - **Right:** Secondary links (`About`, `Contact`) + inline `Search` trigger (`Lucide Search` `18px` icon + label on desktop, icon-only on mobile) opening a focused search bar or routing to `/sneakers?q=`.
   - Keep navigation single-row; no promotional ticker badges or decorative status dots.

2. **Hero Section (Wide `16:9` Image-Led Container):**
   - **Source Assets:**
     - **Desktop & Tablet (`16:9`):** `bb2ac88a-c7a5-46ac-9ee6-52bab0d81bab.png` (`1672x941` PNG).
     - **Mobile (`9:16` / portrait):** `86feac99-27b7-417a-b9e5-ad384e0549cf.png` (`941x1672` PNG), cropped/positioned cleanly to preserve the central `SIX7` wordmark and sneaker silhouette.
   - **Visual Treatment:** Full-width `16:9` cinematic red-and-black frame (`max-height: 760px` on ultrawide viewports so the discovery section remains one scroll away). The central white `SIX7` wordmark baked into the artwork serves as the sole focal centerpiece—do **not** place competing H1 display text, eyebrow labels, or floating badges over the wordmark.
   - **Restrained CTA (`SHOP SNEAKERS`):** Position a single, understated rectangular `SHOP SNEAKERS` button (`6px` radius, `13px` medium/semibold uppercase `+0.06em` tracking) in the lower-center safe zone beneath the wordmark (solid `#0A0A0A` with `#FFFFFF` text and subtle `1px solid rgba(255,255,255,0.2)` edge, or crisp `#FFFFFF` solid with `#0A0A0A` text) linking to `/sneakers`. Because the hero image itself is saturated crimson red (`#E10502`), using a monochrome `#0A0A0A` or `#FFFFFF` CTA ensures it does not compete visually with the central `SIX7` wordmark.

3. **Sneaker Discovery Section (Category / Silhouette Entry Strip):**
   - **Heading:** `Browse by Category` + `View All` link (`/sneakers`).
   - **Layout:** 4-column horizontal grid on desktop (`2` columns on mobile) showcasing primary store categories (e.g., `Basketball`, `Lifestyle`, `Running`, `Classics` — exact categories confirmed by store inventory).
   - **Card Style:** Neutral `#F4F4F1` image container (`4:3` or `1:1`) with clean category title and real item count (only rendered once real inventory data exists; omitted until then).

4. **Featured Collections:**
   - **Heading:** `Featured Collections` (left-aligned, no eyebrow).
   - **Layout:** 2-column or 3-column structured editorial grid (depending on number of curated collections supplied by owner; avoid an arbitrary 3-card feature/pricing grid aesthetic by keeping photography large and copy limited to collection title + 1-line descriptor + `Explore Collection` link to `/collections/[slug]`).

5. **New Arrivals:**
   - **Heading:** `New Arrivals` + `Shop New Arrivals` link (`/sneakers?sort=newest`).
   - **Layout:** 4-column product grid matching the exact catalogue card component (`#F4F4F1` image box, brand/category + price, normalized product title, model/collection subtitle) displaying the latest 4 or 8 pairs.

6. **WhatsApp Ordering Call-to-Action Band:**
   - **Visual Treatment:** High-contrast solid `#0A0A0A` or `#F4F4F1` full-width contained band (`1px` border if light).
   - **Content:**
     - **Heading:** `Order Directly on WhatsApp`
     - **Body Copy:** Direct explanation of the 3-step flow: choose your pair and size, tap the WhatsApp button, and confirm availability and delivery with the SIX7 team.
     - **CTA:** Single `#E10502` button `Message Us on WhatsApp` (using the owner-supplied WhatsApp number once configured; disabled/hidden or routed to `/contact` until supplied).

7. **Store Information & Footer (`#0A0A0A` solid background, `#FFFFFF` / `#A3A3A3` text):**
   - **Top Grid (4 columns on desktop, stacked on mobile):**
     - **Col 1 — Brand:** `SIX7` logo mark (white/red version on dark), concise store description, city/region (once supplied).
     - **Col 2 — Catalogue:** `All Sneakers`, `New Arrivals`, `Collections` (actual collection links).
     - **Col 3 — Store Info:** `About SIX7`, `Sizing & Ordering`, `Shipping & Returns`, `Contact`.
     - **Col 4 — Connect:** Direct WhatsApp link, Instagram/social handles, store hours/email (strictly owner-supplied).
   - **Bottom Bar (`1px` top border `#262626`):** Copyright notice (`SIX7`), legal links (`Privacy Policy`, `Terms`), and `Back to top` button.

---

## 8. Product Catalogue Layout Specification (`/sneakers`)

Inspired directly by the supplied StreetSole basketball shoes screenshot while resolving its functional gaps.

### 8.1 Page Header

- Simple breadcrumb (`Home / Sneakers` or `Home / Collections / <Collection Name>`).
- **H1 Heading:** `All Sneakers` (or active collection/category name) — no eyebrow label.
- **Toolbar Row:** Active product count (`Showing 1–24 of <total> pairs`) on the left, active filter chips (when filters are selected) + `Clear all`, and `Sort by` `<select>` dropdown on the right (`Featured`, `Newest`, `Price: Low to High`, `Price: High to Low`).

### 8.2 Two-Zone Desktop Layout

- **Left Filter Sidebar (`256px` fixed width, solid `#FFFFFF`, `1px solid #E5E5E5` right border, `24px` right padding):**
  1. **Header:** `Filters` + active filter count + `Clear all` button (when >= 1 filter active).
  2. **Search Input (`Find your pair`):** Text input with `Lucide Search` (`16px`) icon searching across brand, model, product name, and colourway. Supports URL query sync (`?q=`).
  3. **Brands (Collapsible):** Checkbox list of available brands with right-aligned item counts (`tabular-nums`) and an inline brand search input when brand count exceeds 8.
  4. **Category (Collapsible):** Checkbox list of footwear categories (e.g., `Basketball`, `Lifestyle`, `Running`, `Skate` — driven by actual store inventory).
  5. **Size (Collapsible — Critical Improvement over Reference):** Clean multi-select grid of available sizes (`UK 6` through `UK 12` or store's chosen sizing standard: UK/US/EU). Each size renders as a compact `4px`-radius rectangular button (`1px solid #D4D4D4`, solid `#0A0A0A` fill when selected).
  6. **Price Range (Collapsible):** `From` and `To` numeric inputs using the store's currency prefix, plus optional quick-range radio/button presets once actual price tiers are confirmed.
  7. **Availability (Optional Collapsible):** `All pairs` / `In stock only` toggle.

- **Main Product Grid (Flexible remaining width, `24px` left gutter):**
  - **4 columns** on desktop (`>= 1280px`), `20px` horizontal gap, `32px` vertical row gap.
  - **Pagination:** Clean numbered pagination at the bottom (`24` products per page) with `Previous`, page numbers, and `Next` controls.

### 8.3 Product Card Anatomy (Catalogue & Grids)

Every product card is a clean `<Link>` wrapper with zero outer box border or drop shadow:

1. **Image Container:**
   - Aspect ratio: `1:1` (or `4:5` — commit to `1:1` across all cards to match the StreetSole screenshot proportions).
   - Background: Solid `#F4F4F1`.
   - Padding: `16px`–`24px` internal breathing room so sneaker profiles never touch the edges.
   - Image handling: `object-contain` centered sneaker cutout or studio shot on matched `#F4F4F1` / transparent PNG so zero inner box seams appear.
   - Corner affordance (optional, matching reference): Subtle `32px` square or `6px`-radius `#FFFFFF` action indicator (`Lucide ArrowUpRight` `16px`) in the bottom-right corner (`12px` inset), monochrome `#0A0A0A`.
2. **Metadata Block (`12px` top margin, `4px` vertical stack):**
   - **Row 1 (Flex, space-between):** Left = Brand or Category (`12px`, `#525252`, uppercase, `+0.04em` tracking); Right = Actual Price (`13px`, `#0A0A0A`, `font-weight: 600`, `tabular-nums`).
   - **Row 2:** Product Name (`14px`, `#0A0A0A`, `font-weight: 500`, max 2 lines with clean truncation if needed).
   - **Row 3:** Collection or Model sub-label (`12px`, `#737373`).

### 8.4 Empty & Zero-Results States

- If active filters or search yield zero products, display a quiet centered block inside the grid area: concise message (`No sneakers match your current filters.`), active filter summary, and a single `Reset Filters` outline button.

---

## 9. Product Detail Page Specification (`/sneakers/[slug]`)

### 9.1 Above-the-Fold Split Layout (Desktop: 12-column grid, 7 cols Gallery / 5 cols Details)

1. **Breadcrumb:** `Home / Sneakers / <Brand> / <Product Name>`.
2. **Left Column — Product Gallery:**
   - Primary image stage on `#F4F4F1` (`1:1` aspect ratio, `0px` radius, `object-contain`).
   - Horizontal thumbnail strip beneath the main image (`4`–`6` thumbnails on `#F4F4F1`, `1px solid #0A0A0A` border on the active thumbnail, `1px solid #E5E5E5` on inactive thumbnails).
   - Keyboard arrow navigation and click-to-switch main image; simple crossfade opacity transition (`150ms`).
3. **Right Column — Product Info & WhatsApp Ordering:**
   - **Top Row:** Brand & Category text link (`#525252`, uppercase, `12px`) on left; clean `Share` button (`Lucide Share2` `16px`, copies URL + subtle feedback) on right.
   - **Title (H1):** Full normalized sneaker name (`28px`–`32px`, `#0A0A0A`, `font-weight: 600`).
   - **Price:** Actual retail price (`20px`, `#0A0A0A`, `font-weight: 600`, `tabular-nums`) + tax/shipping note supplied by store owner (e.g., `Prices inclusive of taxes` only if verified by owner).
   - **Size Selector (Required for Customer Journey):**
     - Header row: `Select Size` (with store's active size system label, e.g., `UK` / `US` / `EU`) on left; optional `Size Guide` modal trigger on right.
     - Grid of size buttons (`4px` radius, `44px` minimum tap target height).
     - Clicking a size marks it selected (`#0A0A0A` fill, `#FFFFFF` text).
     - Below size grid: Subtle option/button `Size not listed? Ask on WhatsApp` so customers can still enquire even if their exact size is not pre-listed or is out of stock.
   - **Contextual WhatsApp CTA (Primary Action):**
     - Full-width rectangular button (`6px` radius, `48px` height) in `SIX7 Red` (`#E10502`, hover `#C80402`), white text + clean monochrome WhatsApp SVG glyph (`18px`).
     - Label: `Order on WhatsApp` (or `Enquire on WhatsApp` when no size is selected / user clicks size-enquiry).
     - **Message Template Logic:**
       - Constructed dynamically with `encodeURIComponent(...)` targeting `https://wa.me/${WHATSAPP_NUMBER}?text=...` (where `WHATSAPP_NUMBER` is supplied later via config/env, never hardcoded or invented).
       - When a size is selected:
         `Hello SIX7, I would like to order:` + product name + selected size + listed price + product page URL.
       - When no size is selected (or user triggers general enquiry):
         `Hello SIX7, I would like to check size availability for:` + product name + listed price + product page URL.
     - Concise helper line beneath CTA (`13px`, `#525252`): `Opens WhatsApp with this sneaker and your selected size pre-filled so our team can confirm availability and delivery.`
   - **Store Assurances (2-item factual strip, no icons unless functional `16px` monochrome):**
     - Strictly populated with verified owner policies (e.g., delivery coverage, QC photos/videos before dispatch, payment methods accepted via WhatsApp).

### 9.2 Below-the-Fold Details & Related Products

- **Accordions (`1px solid #E5E5E5` dividers, crisp `+`/`−` toggle):**
  1. `Product Details` (expanded by default: SKU/style code if available, colourway, materials, fit notes).
  2. `Shipping & Delivery` (verified timelines and coverage from store owner).
  3. `Authenticity & Returns` (verified store return/exchange/QC policy).
- **Related Sneakers Section:**
  - Heading: `More from <Brand>` (or `Similar Pairs`) + `View All` link.
  - 4-column desktop grid (`2` columns on mobile) using the identical `ProductCard` component.

---

## 10. Responsive Behaviour (Desktop, Tablet, Mobile)

| Viewport | Breakpoint | Header Navigation | Catalogue Grid & Filter UI | PDP Layout |
|---|---|---|---|---|
| **Desktop** | `>= 1280px` (`xl`) | Single-row 3-zone header: links left, `SIX7` logo center, info + Search right | `256px` fixed left sidebar + **4-column** product grid (`20px` gap) | 12-col split (7 cols gallery + 5 cols sticky details) |
| **Laptop / Small Desktop** | `1024px – 1279px` (`lg`) | Same single-row header with tightened link gaps (`20px`) | `240px` fixed left sidebar + **3-column** product grid (`16px` gap) | 12-col split (6 cols gallery + 6 cols details) |
| **Tablet** | `640px – 1023px` (`sm`–`md`) | `SIX7` logo left/center + `Search` & `Menu` button opening solid slide-over drawer | Sidebar collapses; top toolbar shows `Filters` button (opens solid left slide-over drawer, `0px`–`6px` radius) + **3-column** (or **2-column** `< 768px`) grid | Stacked single-column (Gallery on top, details & WhatsApp CTA below) |
| **Mobile** | `< 640px` | `SIX7` logo left + icon `Search` & `Menu` buttons right (`56px` bar height) | **2-column** product grid (`12px` gap). Sticky bottom solid bar (`#FFFFFF`, `1px` top border) with `Filter` (with active count) and `Sort` buttons. `Filter` opens a solid `#FFFFFF` bottom sheet (`8px` top corner radius max, `1px` top border, dark opaque scrim `rgba(10,10,10,0.45)` — **no backdrop-blur**) | Full-bleed square gallery + horizontal thumbnails, stacked size grid (4 cols), sticky bottom or inline full-width `Order on WhatsApp` CTA |

---

## 11. Proposed Reusable Component Inventory

Blueprint for Phase 2 (`src/components/`):

### Layout & Navigation
- `SiteHeader` — Sticky solid white header with responsive mobile menu trigger and search modal/input trigger.
- `BrandLogo` — Renders the official `SIX7` wordmark SVG cleanly in light/dark contexts without altering proportions.
- `MobileNavDrawer` — Accessible slide-over navigation drawer (`Escape` to close, focus trap, solid `#FFFFFF` surface).
- `SiteFooter` — 4-column store footer on solid `#0A0A0A` with legal row and back-to-top anchor.
- `Container` — Standardized `1440px` max-width wrapper with responsive `16px`/`24px`/`32px` padding.

### Homepage Modules
- `HeroBanner` — `16:9` responsive image-led hero container with H1, concise message, and primary CTA.
- `CategoryDiscoveryGrid` — 4-column category tile grid (`#F4F4F1` tiles) linking to pre-filtered `/sneakers` URLs.
- `FeaturedCollections` — Structured collection grid linking to `/collections/[slug]`.
- `WhatsAppCtaBand` — Dedicated homepage ordering callout linking to WhatsApp or `/contact`.

### Catalogue & Filtering
- `CatalogueShell` — Coordinates URL search params, sidebar state, sort state, and mobile filter sheet.
- `FilterSidebar` — Desktop left-hand filter column (`Search`, `Brands`, `Category`, `Size`, `Price`, `Availability`).
- `MobileFilterSheet` — Solid bottom sheet / drawer with sticky `Apply Filters` and `Clear All` footer actions.
- `FilterAccordion` — Reusable collapsible filter section with active count indicator.
- `SizeFilterGrid` — Multi-select size toggle buttons for the catalogue sidebar.
- `ProductGrid` — Responsive 2 / 3 / 4-column product grid with empty-state handling.
- `ProductCard` — Reusable neutral-background product card (`#F4F4F1` image container, price, normalized title, brand/collection).
- `Pagination` — Numbered page navigation with accessible `aria-current="page"` state.

### Product Detail & Conversion
- `ProductGallery` — Primary `#F4F4F1` image viewer + interactive thumbnail selector + keyboard support.
- `SizeSelector` — Interactive size button grid with selected, available, and unavailable states + "Ask about another size" trigger.
- `WhatsAppOrderButton` — Contextual CTA that constructs the pre-filled `wa.me` enquiry URL from product name, slug/URL, price, and selected size (with graceful fallback if no WhatsApp number is configured yet).
- `DetailAccordion` — Expandable product specification and store policy sections.
- `SizeGuideDialog` — Clean modal/dialog displaying UK/US/EU/CM conversion table (once owner confirms sizing chart).

---

## 12. Proposed Animation & Interaction Guidelines

Using **Motion** (`motion/react`) selectively so browsing speed is never compromised:

1. **Permitted Subtle Transitions (`120ms–200ms`, `cubic-bezier(0.22, 1, 0.36, 1)` or standard `ease-out`):**
   - **Image Crossfade:** `150ms` opacity fade when switching thumbnails in `ProductGallery`.
   - **Filter Accordion & PDP Accordion:** Smooth height/opacity reveal (`180ms`) for expanding/collapsing filter groups and product details.
   - **Mobile Nav Drawer & Filter Sheet:** Fast `200ms` slide transition (`translateY` / `translateX`) paired with a simple `150ms` dark overlay fade.
   - **Button & Link Hovers:** Pure CSS colour/background transitions (`120ms ease`) — instant tactile response with zero layout shift.

2. **Prohibited Motion Patterns (Strict Enforcement):**
   - **No hover `scale()` or `translateX()`** on product cards or navigation links.
   - **No bouncy or spring physics** (`type: "spring"` with overshoot/bounce).
   - **No blocking entrance animations** on product grids or initial page load (products must render immediately for fast catalogue scanning).
   - **No scroll-jacking, parallax, or continuous auto-scrolling marquees** that distract from product imagery.
   - **Reduced Motion Compliance:** Wrap Motion usage in `<MotionConfig reducedMotion="user">` so users with `prefers-reduced-motion: reduce` receive instantaneous state updates.

---

## 13. Assets & Information Still Needed from Store Owner

Before Phase 2 (implementation) begins, the following assets and business details must be supplied by the store owner:

| Category | Item Needed | Why Required | Current Status |
|---|---|---|---|
| **Brand Assets** | Vector `SIX7` logo (`.svg` + transparent `.png` in white, black, and red variants) + favicon source | Currently only a `150x150` JPEG avatar with a motion background exists | **Missing / Low-Res Only** |
| **Hero Photography** | `16:9` widescreen (`bb2ac88a-c7a5-46ac-9ee6-52bab0d81bab.png`, `1672x941`) and `9:16` mobile (`86feac99-27b7-417a-b9e5-ad384e0549cf.png`, `941x1672`) | Supplied in workspace root; ready for Phase 2 hero implementation | **Supplied** |
| **Product Catalogue Data** | Complete sneaker inventory: product names, brands, categories, collections, SKUs, actual prices, currency, available sizes per pair, and stock status | Required to populate catalogue, filters, and PDP without placeholder data | **Missing** |
| **Product Photography** | Multi-angle sneaker photos per SKU (consistent lighting, transparent PNGs or uniform `#F4F4F1` background) | Prevents mismatched cutout seams and supports multi-angle PDP gallery | **Missing** |
| **WhatsApp Business Number** | Official WhatsApp phone number (with country code) for order enquiries | Required for `wa.me` contextual order links; must not be invented | **Missing** |
| **Sizing Standard & Chart** | Primary size system (`UK`, `US`, or `EU`) + exact size conversion table for the size guide | Needed for catalogue size filter and PDP size selector | **Unconfirmed** |
| **Store Details & Copy** | Store bio/story, physical location (if any), operating hours, email address, and social links (e.g., Instagram URL) | Needed for `/about`, `/contact`, and footer columns | **Missing** |
| **Policies & Payment Info** | Shipping timelines, shipping fee rules, payment methods accepted via WhatsApp (UPI/bank transfer/COD), QC photo/video policy, and return/exchange rules | Needed for PDP assurances, policy accordions, and legal/policy pages | **Missing** |
| **Collection Structure** | Exact list of launch collections and sneaker categories | Needed to wire homepage discovery tiles and `/collections/[slug]` routes | **Unconfirmed** |
| **Domain & VPS Details** | Production domain name, Ubuntu VPS access/specs, SSL/reverse-proxy preference (e.g., Nginx/Caddy) | Needed for Phase 3/deployment configuration | **Missing** |
