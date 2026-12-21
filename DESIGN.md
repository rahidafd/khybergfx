# DESIGN.md - Khyber Graphics

Locked on 2026-12-21. Rahid chose direction A ("Rate card") over B ("Shop signboard"). This file is the design source of truth: if the CSS or components drift from it, this file wins. Facts and prices come from `docs/business-brief.md`, never from here.

## Context (from discovery)

- Artifact type: local business marketing site (Home, service pages, pricing, contact) with a blog. Bilingual, English and Urdu.
- Positioning: utilitarian, local.
- Audience: people in and around Sufaid Dheri, Peshawar, on a phone, often on mobile data; plus design clients across Pakistan who order files on WhatsApp.
- Primary action: send a WhatsApp message (`wa.me/923329307788`). Secondary: call, get directions.
- Adjectives (Rahid, 2026-12-21): quick, honest, neighbourly.
- Visual word translations:
  - quick: the WhatsApp and Call buttons in the first screen and in a sticky bar; short pages; no animation in the way.
  - honest: prices in a ruled rate list with numbers aligned right; real facts instead of slogans; stock photos labelled and never shown as our work.
  - neighbourly: plain spoken copy, the shop's address and hours near the top, Urdu given equal care.
- Aesthetic essence: exact, plain, printed.
- Single-minded proposition: a real shop that tells you the price before you ask.
- References: admire customprint.pk (three concrete promises under the hero, proof-first), colourcrushco.com (sourced rating line, "From PKR" anchor). Avoid printing.com.pk (six fonts, grey on grey, keyword stuffing) and the current site's generated mockups. See `design/study.md`.
- Mode: both (light first) | Density: balanced
- Constraints: Next.js App Router, Tailwind, `next-intl` with `/en` and `/ur` (`dir="rtl"`); portable off Vercel; WCAG 2.2 AA; Lighthouse mobile 90+; every rule in `design/audit.md` and the pipeline's conflict rulings.

## Aesthetic

- Direction: **Rate card.** Borrowed from the documents a Pakistani print shop actually produces: the printed rate list on the counter, the carbon order book with ruled columns (item, quantity, rate), and the rubber stamp that marks a proof approved.
- Defining trait: information sits on ruled lines, not in boxes. Sections are separated by rules and space; prices align right in tabular figures; there are almost no cards.
- Signature move: **the red rubber stamp** on the rate card, reading "Proof on WhatsApp before we print". It is the only rotated, stamped element on the site, and it appears once per page at most.
- Supporting cues (small, never decorative noise): a registration mark (circle and crosshair, 1px, red) at most once per screen as a section marker; a 2px ink rule on top of every rate card, like the head of a printed form.

## Typography

- Display: **Archivo**, width 112 (semi-expanded), weight 800 | Google Fonts | OFL. Variable, so only the `wdth` and `wght` axes used are loaded.
- Body: **Public Sans**, 400 and 600 | Google Fonts | OFL. Tabular figures (`font-variant-numeric: tabular-nums`) on every price and quantity.
- Urdu headings: **Noto Nastaliq Urdu**, 600 | Google Fonts | OFL.
- Urdu body: **Noto Naskh Arabic**, 400 and 600 | Google Fonts | OFL. (Nastaliq is too tall and slow to read at body size on phones; Naskh is the plan's choice for text.)
- No mono, no script face. Labels, captions, nav and table heads use the body face, a step smaller, sentence case, no letter-spacing.
- Scale: ratio 1.25 (major third), base 16px. Fluid between 375px and 1280px.

| Step | Size | Line height | Use |
|------|------|-------------|-----|
| display | clamp(31px, 3.4vw + 18px, 61px) | 1.05 | hero headline, one per page |
| h2 | clamp(25px, 1.6vw + 19px, 39px) | 1.12 | section heading |
| h3 | 20px | 1.25 | item title, rate-card group |
| lead | 18px | 1.55 | hero sentence, intro paragraph |
| body | 16px | 1.6 | text, buttons, form fields |
| small | 14px | 1.5 | labels, captions, fine print (never smaller) |

- Urdu: headings set at 0.85 of the English size with line height 1.9; body 17px with line height 1.9. Never letter-space Urdu, never force line breaks in it.
- Weights: Archivo 800 only; Public Sans 400 and 600; Urdu 400 and 600. Headings are one weight and one colour.
- Measure: 60 to 72 characters. `text-wrap: balance` on headings, no `<br>` in headings.
- Display tracking: -0.01em on display and h2 (Archivo is wide); none elsewhere.

## Color

- Strategy: one hue family. Khyber red is the only saturated colour; the neutrals are paper and ink taken from the same hue so the page reads as red ink on paper stock. This is not the indigo default and not cream-by-reflex: the paper is almost white (chroma 0.008) and exists because the brand is a print shop.
- Distribution: about 70 paper and surface, 25 ink, 5 red. Red is spent on the primary button, the stamp, registration marks, links and price emphasis. Never a red section background.
- Palette (role -> OKLCH | hex):
  - bg (paper): oklch(0.975 0.008 75) | #faf6f1
  - surface (rate card, form, sticky bar): oklch(0.995 0.004 75) | #fffdfa
  - fg (ink): oklch(0.235 0.025 25) | #291918 (15.7:1 on paper)
  - muted: oklch(0.47 0.025 30) | #685653 (6.4:1 on paper; also the input border colour)
  - border (rules): oklch(0.88 0.012 60) | #ded6d0 (hairline separators only, never the only edge of a control)
  - accent (Khyber red): oklch(0.561 0.218 27) | #d71920 (4.8:1 on paper; large text, icons, marks, button fill)
  - accent-fg (text on red): surface #fffdfa (5.1:1)
  - accent-ink (red text and links at body size): oklch(0.47 0.19 27) | #ac0311 (7.0:1)
  - success: oklch(0.5 0.12 155) | #0b7643 (5.6:1)
  - warning: oklch(0.55 0.12 70) | #9d6300 (4.6:1)
  - error: accent-ink #ac0311, always with an icon and a written message, so it never relies on colour.
- Dark mode overrides:
  - bg: oklch(0.18 0.012 30) | #17100e
  - surface: oklch(0.22 0.014 30) | #211817; raised (sticky bar, menus): oklch(0.26 0.016 30) | #2b211f
  - fg: oklch(0.95 0.01 75) | #f2eee7 (16.3:1)
  - muted: oklch(0.74 0.02 60) | #b5a89f (8.1:1)
  - border: oklch(0.32 0.015 30) | #3a302e
  - accent: oklch(0.68 0.17 27) | #ef675c (6.1:1), with dark ink #17100e as the text on red buttons
  - accent-ink: oklch(0.74 0.14 27) | #f6857a
  - success #65c98c, warning #e9b452

## Spacing, radius, shadow

- Spacing base 4px. Scale: 4, 8, 12, 16, 24, 32, 48, 64, 96. Tight inside a group (8 to 16), generous between sections (64 to 96 desktop, 48 to 64 phone).
- Radius: two values. 4px on controls, inputs and the stamp; 8px on images. Rate cards and the form have square corners, like paper.
- Shadow approach: **defined edge, no shadows.** Edges come from rules and the paper/surface step. The one exception is focus, which is a ring, not a shadow.

## Layout and composition

- Grid: 12 columns, container max 1200px centred, gutters 24px desktop and 16px on phones (20px from 400px up). At 1920 the margins grow, the measure does not.
- Spacing rhythm: as above; one column gap (24px) for every multi-column section.
- Signature layout move: **prices as a ruled rate list, not a card grid.** Services are grouped under three plain headings (Printing and gifts, Online apply and forms, Easypaisa) and listed as lines: name left, "from Rs …" right, a hairline between. The stamp sits on the edge of the Home rate card.
- Home order (from the plan, 6 to 9 sections): hero with "Open now" line, rating line (only when worth showing), the three groups, rate card, work gallery (marked photo slots), how to order (the real four steps), reviews (real only), map (loads on tap), blog teasers. Sections may merge to stay within 9.
- Hero: headline of 7 words or fewer, one sentence of 12 words or fewer, WhatsApp (primary) and Call (secondary). All visible at 1280×800 and at 375×812 without scrolling. No hero illustration; the hero's right side on desktop carries the rate card itself.
- Phones: a sticky bottom bar with three equal actions, WhatsApp, Call, Directions (56px tall, surface, top hairline, safe-area padding). The page gets bottom padding of the bar's height. No floating WhatsApp bubble.
- Density: balanced | Scanning: F-pattern | Responsive: mobile-first, breakpoints 400, 768, 1024, 1280.
- RTL: layout mirrors with logical properties (`margin-inline`, `padding-inline-start`, `inset-inline`). In Urdu, prices still read left-to-right inside their cells (`dir="ltr"` on the figure, `unicode-bidi: isolate`).

## Components and states

- Every control has eight states: default, hover, focus-visible, active, disabled, loading, error, selected (where it applies).
- Buttons: primary filled red (one style site-wide, the WhatsApp action); secondary 1px ink outline (Call); tertiary text link in accent-ink (Directions, "Open in Google Maps"). Minimum 44×44px. Hover darkens the fill one step; active moves down 1px; loading keeps the width and swaps the label for "Opening WhatsApp" with a spinner. No arrows glued to labels.
- Rate card: surface background, 2px ink rule on top, rows separated by hairlines, item name left, price right in tabular figures, optional note line in muted small text. A row is a link to its service page; the whole row is the target.
- Inputs: visible label above every field (never placeholder-as-label), 16px text, 1px muted border, 4px radius, 48px tall. Validation on blur and submit, errors written under the field with an icon, `aria-invalid` and `role="alert"` (ported from the current form). Input text is kept on error.
- Order form: keep the current WhatsApp logic and wording ("Nothing is sent until you tap Send in WhatsApp"), restyled as an order docket: fields on ruled lines, the submit as the primary button.
- Tables (prices on service pages): text left, numbers right in tabular figures, hairline rows, no zebra stripes.
- Overlays: only the mobile menu (a full-height sheet from the inline-end side, focus trapped and returned). No modals, no popups.
- Empty, loading, error: missing price shows "Ask for a price on WhatsApp"; map shows a static placeholder with "Show map" until tapped; a failed map load shows the address and the Google Maps link.
- Focus ring: 2px solid accent, 2px offset, shown instantly on `:focus-visible`, on every interactive element.

## Motion

- Durations: instant 0, fast 120ms, normal 200ms, slow 280ms.
- Easing: `--ease-out: cubic-bezier(0.2, 0, 0, 1)`; nothing else on UI.
- What animates: transform and opacity only, hover and press feedback, the mobile menu sheet. Never `transition: all`; never width, height, top or left.
- Signature motion (the one orchestrated moment per page): the stamp lands once when the rate card first enters view, from scale 1.08 and opacity 0 to rest, 240ms ease-out. It is visible by default; the animation only runs when JavaScript adds a class. Reduced motion: no animation, the stamp is simply there.
- No scroll reveals on sections, no parallax, no bounce, no autoplay.

## Iconography

- Set: Tabler Icons (outline), 24px grid, 1.75px stroke, round caps and joins. Used only for actions (WhatsApp, call, map pin, clock) and form states, never as decorative tiles above headings. Brand marks (WhatsApp, Facebook, Instagram) use Tabler's brand glyphs at the same stroke.

## Imagery and illustration

- Mode: photography. Stock (Pexels, Unsplash) now, real shop and work photos later.
- Rules: natural light, true colour, no filters or red overlays; 4:3 and 3:2 crops; 8px radius; downloaded into the repo as WebP at the displayed size, with `credits.json` and a credits page. Every photo sits in a slot marked with `data-slot` so a real photo can replace it.
- Honesty: stock photos are decoration. They never sit under a "Our work" heading, never carry a caption implying the shop made the item, and the gallery stays hidden until real work photos exist.
- Avoid: generated mockups (the current site's hero), AI illustrations, people pointing at laptops, isometric 3D, the logo pasted onto product mockups.
- Text over images: not used. Text sits on paper beside or below the image.

## Dark mode

- Designed, not inverted: warm near-black paper, warm off-white ink, elevation by lightness (bg 0.18, surface 0.22, raised 0.26), a lighter and slightly desaturated red. Follows `prefers-color-scheme`; no toggle in the first release.

## Accessibility

- Contrast: AA verified for every text and control pair above in both modes (computed 2026-12-21).
- Focus: visible ring on every interactive element; skip link kept from the current site.
- Keyboard: fully operable; the mobile menu traps and returns focus.
- Targets: 44×44px minimum.
- Color independence: errors and states always have an icon and words.
- Reduced motion: honoured globally, as on the current site.
- Language: `lang="en-PK"` and `lang="ur"` with `dir="rtl"` per route; Urdu inside English pages is wrapped with `lang` and `dir`.

## Tokens (source of truth)

```css
:root {
  --font-display: "Archivo", "Arial Narrow", sans-serif;
  --font-body: "Public Sans", "Segoe UI", sans-serif;
  --font-ur-display: "Noto Nastaliq Urdu", "Noto Naskh Arabic", serif;
  --font-ur-body: "Noto Naskh Arabic", "Noto Sans Arabic", serif;
  --display-wdth: 112;
  --fw-display: 800;
  --fw-regular: 400;
  --fw-strong: 600;

  --text-display: clamp(1.9375rem, 3.4vw + 1.125rem, 3.8125rem);
  --text-h2: clamp(1.5625rem, 1.6vw + 1.1875rem, 2.4375rem);
  --text-h3: 1.25rem;
  --text-lead: 1.125rem;
  --text-body: 1rem;
  --text-small: 0.875rem;
  --leading-display: 1.05;
  --leading-h2: 1.12;
  --leading-h3: 1.25;
  --leading-body: 1.6;
  --leading-ur: 1.9;
  --tracking-display: -0.01em;

  --space-1: 4px; --space-2: 8px; --space-3: 12px; --space-4: 16px; --space-5: 24px;
  --space-6: 32px; --space-7: 48px; --space-8: 64px; --space-9: 96px;
  --gutter: 16px;
  --container: 1200px;
  --radius-control: 4px;
  --radius-image: 8px;
  --rule: 1px;
  --rule-head: 2px;
  --bar-height: 56px;

  --color-bg: oklch(0.975 0.008 75);
  --color-surface: oklch(0.995 0.004 75);
  --color-raised: oklch(0.995 0.004 75);
  --color-fg: oklch(0.235 0.025 25);
  --color-muted: oklch(0.47 0.025 30);
  --color-border: oklch(0.88 0.012 60);
  --color-accent: oklch(0.561 0.218 27);
  --color-accent-fg: oklch(0.995 0.004 75);
  --color-accent-ink: oklch(0.47 0.19 27);
  --color-success: oklch(0.5 0.12 155);
  --color-warning: oklch(0.55 0.12 70);
  --color-error: oklch(0.47 0.19 27);
  --focus-ring: 2px solid var(--color-accent);

  --dur-fast: 120ms;
  --dur-normal: 200ms;
  --dur-slow: 280ms;
  --ease-out: cubic-bezier(0.2, 0, 0, 1);
}
@media (min-width: 400px) { :root { --gutter: 20px; } }
@media (min-width: 1024px) { :root { --gutter: 24px; } }
@media (prefers-color-scheme: dark) {
  :root {
    --color-bg: oklch(0.18 0.012 30);
    --color-surface: oklch(0.22 0.014 30);
    --color-raised: oklch(0.26 0.016 30);
    --color-fg: oklch(0.95 0.01 75);
    --color-muted: oklch(0.74 0.02 60);
    --color-border: oklch(0.32 0.015 30);
    --color-accent: oklch(0.68 0.17 27);
    --color-accent-fg: oklch(0.18 0.012 30);
    --color-accent-ink: oklch(0.74 0.14 27);
    --color-success: oklch(0.76 0.13 155);
    --color-warning: oklch(0.8 0.13 80);
    --color-error: oklch(0.74 0.14 27);
  }
}
```

- Adapter: Tailwind v4 `@theme` in Phase 3, generated from this block (names kept: `--color-*`, `--font-*`, `--text-*`). Hex fallbacks are in the Color section for tools that need them.

## Cards and surfaces

- Almost no cards. The rate card and the order form are the only surfaces: surface colour, square corners, a 2px ink rule on top, no border on the sides, no shadow. Nothing nests inside them except rows and fields.

## Slop audit

- Date: 2026-12-21 | Result: direction passes on paper; the build is audited in Phase 7.
- Checked against the pipeline rulings and Hallmark's Floor: no banned primary font (Archivo, Public Sans); no indigo or purple; no pure black or white; red is one accent, not a section fill; no eyebrows, tracked capitals or script taglines; no card grid for services; no hairline-plus-shadow; radius 8px or less; motion limited to one stamp moment, transform and opacity only, reduced-motion safe; body 16px, nothing under 14px; no generated imagery.
- Bare-structure check: stripped of colour and type, Home is a hero beside a price list, then grouped service lines and a docket form. That differs from the category default (hero, card grid, testimonials, CTA band).
- Risks to watch in the build: the stamp becoming a repeated decoration (allowed once per page); registration marks multiplying; the rate card turning into boxed cards on mobile.

## Changelog

- 2026-12-21: created. Discovery from `docs/business-brief.md`, `design/study.md` and `design/audit.md`; adjectives chosen by Rahid; direction A "Rate card" chosen by Rahid over B "Shop signboard".
