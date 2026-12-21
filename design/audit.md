# Phase 0.3 Audit

Date: 2026-12-21. Target: `khyber-graphics.html` (the live page, 352 lines). This file is a report only. Nothing on the site was changed.

## Method
| Tool | How it ran | Result |
|---|---|---|
| Hallmark `audit` | `sloplint.mjs khyber-graphics.html --genre editorial --before`, then the judged gates read from screenshots | 15 FAIL (Floor), 144 REFLEX, 13 WARN |
| `anti-slop-gate.mjs` (superdesign) | on `khyber-graphics.html` | FAIL, 13 violations (11 pure white, 2 em dashes) |
| `design-slop` | manual scan of the source and the rendered page against its symptom catalog | merged into the list below |
| Screenshots | Browser pane at 1280×800 (dark scheme) and 375×812 (light scheme), plus a computed-style probe | used for the judged gates |

**Not run:** Hallmark's `--render` tier needs `puppeteer-core`, which is not installed. The pipeline says to ask before installing it, so the Browser pane screenshots stand in for it. The rebuild in Phase 7 should run `--render` once it is installed.

The linter record is in `.hallmark/before.txt` and `.hallmark/before.json` (10 links, 6 form fields, 21 script hooks). Git ignores the records in `.hallmark/` (only its `.gitignore` is committed), so re-run the command above to regenerate it. The Phase 3 rebuild can check against it with `--kept`.

Genre: Hallmark found no stamp, so I inferred **editorial** (a consumer local shop).

## The read (Hallmark's four lines)
1. **What it is for:** people in and around Sufaid Dheri who need something printed, composed or applied for. The one action is a WhatsApp message.
2. **What works and stays:** the WhatsApp order form and its validation, the 4-step "how to order" sequence, the honest "Nothing is sent until you tap Send in WhatsApp" line, real dark-mode support, reduced-motion handling, and a hero whose headline, sentence and both buttons fit at 1280×800.
3. **What reads as generated:** the logo pasted onto a generated bag, mug and cards; 24 AI service illustrations; a script tagline over every section; tracked capital labels; Montserrat plus Poppins.
4. **What is broken:** most text is 9 to 12 px, there is no way to tap to call (the phone number opens WhatsApp), and there are no prices, hours or reviews on the page.

**Lightest depth that settles it:** a **full** redesign. A polish could fix the type sizes, tokens and labels, but the imagery, the card grid and the missing trust content need new composition and new content. That matches the plan: Phase 3 rebuilds in Next.js.

---

## Ranked punch list

Severity follows design-slop (Critical, Major, Moderate, Minor). The **Gate** column cites the Hallmark gate number or the tool that found it. **Phase** says where the fix lands in `docs/PLAN.md`.

| # | Severity | Finding | Gate / source | Phase |
|---|---|---|---|---|
| 1 | Critical | Text far too small to read on a phone | design-slop typography, probe | 2, 3 |
| 2 | Critical | The phone number opens WhatsApp; no `tel:` link anywhere | design-slop UX, probe | 3.1 |
| 3 | Major | Generated mockups and AI illustrations carry every picture | design-slop imagery, plan | 4.2 |
| 4 | Major | No prices, hours, rating or reviews on the page | design-slop proof, study | 1, 3.2 |
| 5 | Major | Stacked decorative tropes: script taglines, tracked capital labels | Floor 9 (67), anti-slop | 2, 3 |
| 6 | Major | Fonts on the banned list, and not tokenised | Floor 1 (48), pipeline rules | 2 |
| 7 | Major | Page weight: 4.6 MB of image sheets, base64 logo, map iframe on load | design-slop performance, study | 3, 4.2 |
| 8 | Major | Schema and sharing gaps (no hours, geo, logo, `og:image`) | study, plan SEO | 3.1 |
| 9 | Major | Too many words and 11 equal cards (card soup) | WARN 58, WARN 3 | 3.2 |
| 10 | Moderate | Floating WhatsApp button covers content | design-slop responsive | 3.1 |
| 11 | Moderate | Tap targets under 44 px | design-slop accessibility, probe | 3 |
| 12 | Moderate | No design system: 124 off-scale spacings, 5 column gaps, 7 radii | REFLEX 24b, WARN F15 | 2 |
| 13 | Moderate | Pure white and untinted neutrals | REFLEX 7b, anti-slop pure-bw | 2 |
| 14 | Moderate | Card surfaces: hairline plus soft shadow; whole card lifts on hover | WARN F24, design-slop surfaces | 3 |
| 15 | Moderate | Address differs from the business brief | CLAUDE.md content rules | 1 |
| 16 | Moderate | A service image is hidden until the script runs | Floor 7 (62) | 3 |
| 17 | Minor | Arrows glued to link text | Floor 10 (63) | 3 |
| 18 | Minor | Headings broken by `<br>`; no `text-wrap: balance` | WARN F3, design-slop typography | 3 |
| 19 | Minor | No `overflow-x: clip` on `html` and `body` | Floor 4 (34) | 3 |
| 20 | Minor | No `:active` or `:disabled` states | REFLEX 26b | 3 |
| 21 | Minor | Template footer line and an em dash in the logo label | WARN 19, anti-slop em-dash | 3 |
| 22 | Minor | Card-picker note tells phone users to hover | design-slop interaction | 3 |

---

## Details

### 1. [Critical] Text far too small to read on a phone
- **Evidence:** a computed-style count of every visible text node at 1280 px: 20 at 9 px, 16 at 10 px, 26 at 11 px, 27 at 12 px, against 15 at 15 px. The 650 px media query (line 39) shrinks things further: service card text 12 px, step text 11 px, form labels 10 px, field errors 10 px, the trust strip 9 px, "Order this" 9 px, the hero location 8 px, the logo caption 6 px. Buttons are 12 px (11 px on mobile).
- **Impact:** the main audience reads on a phone, often outdoors. Labels and errors on the order form, the one place that makes money, are the hardest to read. It also fails WCAG 1.4.4 in practice.
- **Fix:** a type scale with body at 16 px or more and no UI text under 14 px (13 px only for fine print). Urdu needs more, per the plan (line height 1.8 or more).
- **Verify:** at 375 px, no visible text under 14 px except legal fine print; zoom to 200% without loss.

### 2. [Critical] The phone number opens WhatsApp; there is no `tel:` link
- **Evidence:** `document.querySelectorAll('a[href^="tel:"]')` returns 0. The footer number "0332 9307788" (line 256) is a `wa.me` link, so tapping a phone number opens WhatsApp instead of the dialler.
- **Impact:** people who would rather call, or who don't use WhatsApp, cannot. A number that does something other than call misleads users. It also works against the first goal (more orders).
- **Fix:** a sticky mobile bar with three actions (WhatsApp, Call, Directions), as planned in 3.1. The visible number becomes a `tel:+923329307788` link, and WhatsApp keeps its own clearly labelled button.
- **Verify:** at 375 px, the number opens the dialler; WhatsApp opens WhatsApp.

### 3. [Major] Generated mockups and AI illustrations carry every picture
- **Evidence:** the hero art (lines 136–200) is an SVG mockup of the logo pasted onto a paper bag, mug, business cards and a brochure on flat red. The 11 service cards use 24 frames cut from two AI sheets (`assets/services/services-a.png`, `services-b.png`, line 52). Every alt text starts "Illustrative…" (lines 138, 210–218) and a 10 px note (line 223) admits it.
- **Impact:** this is the main reason the site looks AI-made (study, section 1). It shows nothing the shop has actually made, so it proves nothing. The disclosure is honest but too small to notice.
- **Fix:** remove the mockup and the AI sheets. Use hand-picked stock photos as decoration only, in marked slots for real shop and work photos (plan 4.2), and lean on the shop's real facts: address, hours, services, prices. Never label stock as "our work" (CLAUDE.md).
- **Verify:** no generated image on the page; every stock image has a credit and a `data-slot` ready for a real photo.

### 4. [Major] No prices, hours, rating or reviews on the page
- **Evidence:** the visible text has no price, no opening hours ("daily, 9 AM–9:30 PM" is in the brief but not on the page) and no rating. The "Why us" block (from line 231) makes four general claims with no evidence.
- **Impact:** the reference sites show prices on Home and a sourced rating under the hero (study, section 5). Without them a visitor cannot judge cost or trust, and has to message just to ask.
- **Fix:** Phase 1 collects "starting from" prices and hours. Home gets an "Open now" line, a price list and a rating strip, but only once the rating is worth showing and never with the owner's own review. No made-up reviews or counts.
- **Verify:** every price and claim on the page traces to `docs/business-brief.md`.

### 5. [Major] Stacked decorative tropes
- **Evidence:** Great Vibes script taglines above the hero and four sections (lines 131, 208, 227, 231, 235: "Your ideas, beautifully printed.", "A little ink. A lot of possibilities." …). Tracked capital labels fail Hallmark Floor 9 six times: `.eyebrow` (line 237, 10 px, 0.2 em), `.hero-location` "Made in Peshawar. Made for you." (line 130, 9 px), the capital caption "DESIGN IT. PRINT IT. MAKE IT YOURS." (line 200), `.service-image-count` "01 / 02" (line 64), the form-card eyebrow (line 34).
- **Impact:** each one is a recognised AI tell, and together they add words without information. The script face also hurts legibility.
- **Fix:** no eyebrows, no script taglines, no tracked capitals. A plain, specific heading does the job (pipeline conflict rulings).
- **Verify:** sloplint shows no 67 or 54 findings; no script face on the page.

### 6. [Major] Fonts on the banned list, and not tokenised
- **Evidence:** Montserrat for headings and UI, Poppins for body, Great Vibes for accents (line 18). Both Montserrat and Poppins are on the pipeline's "never the primary face" list. `font-family` is written as a literal six times (Floor 1, gate 48, line 28), and the SVG art has inline colour literals (lines 162, 171, 185, 196).
- **Impact:** the fonts read as a template default; literals make a theme change a find-and-replace job.
- **Fix:** pick faces in Phase 2 (plus Noto Nastaliq Urdu and Noto Naskh Arabic for Urdu), each through a token at `:root`.
- **Verify:** sloplint shows no 48 findings; no banned face is primary.

### 7. [Major] Page weight
- **Evidence:** two PNG sheets of about 2.3 MB each; the logo as a base64 PNG (line 21) makes the HTML 186 KB; the Google Maps iframe (line 257) loads with the page, even though it is `loading="lazy"`.
- **Impact:** slow first load on mobile data in Peshawar, and the map pulls in Google scripts and cookies before anyone asks for it.
- **Fix:** WebP images at the size they are shown, the logo as an SVG or a small file, and the map replaced by a static picture plus "Open in Google Maps" until tapped (plan 3.2).
- **Verify:** Lighthouse mobile performance 90 or more (Phase 7); no request to Google Maps before a tap.

### 8. [Major] Schema and sharing gaps
- **Evidence:** the JSON-LD (line 22) is `ProfessionalService` with no `openingHours`, `geo`, `url`, `logo` or `image`. The Open Graph tags (lines 12–16) have no `og:image`.
- **Impact:** weaker local search results, and shared links on WhatsApp and Facebook show no picture.
- **Fix:** full `LocalBusiness` JSON-LD with hours, coordinates (33.97826, 71.49041), logo, image, price range and `sameAs`, plus an `og:image` (plan 3.1).
- **Verify:** Rich Results Test passes for LocalBusiness.

### 9. [Major] Too many words and 11 equal cards
- **Evidence:** 717 visible words (Hallmark budget 450, WARN 58); the hero paragraph runs 20 words (line 133, limit 12). The services grid is 11 identical cards, each an image, icon tile, title, sentence and link (WARN 3 on lines 38 and 43); on a 375 px phone they are two columns of about 160 px.
- **Impact:** nothing stands out, so a visitor can't see which services matter most or what they cost. The phone layout is cramped.
- **Fix:** Home groups the services into three pillars (Printing & Gifts / Online Apply & Forms / Easypaisa) with a price list; each service gets its own page (plan 3.2).
- **Verify:** sloplint shows no 58 finding; Home has 6 to 9 sections.

### 10. [Moderate] Floating WhatsApp button covers content
- **Evidence:** `.float-wa` (line 260), 54 px, fixed bottom-right. At 1280 px it covers "Back to top" in the footer; at 375 px it sits over the service cards' "Order this" links.
- **Impact:** hides links and duplicates the WhatsApp button already in the header.
- **Fix:** replace it with the sticky bottom bar from item 2, and pad the page bottom by the bar's height.
- **Verify:** at 375 px, scroll to the footer: nothing is covered.

### 11. [Moderate] Tap targets under 44 px
- **Evidence (375 px):** header WhatsApp 40×39, menu 39×39, footer phone link 17 px tall, "Tell us what you have in mind." 14 px tall, "Back to top" 58×30.
- **Impact:** easy to miss on a phone, especially the menu.
- **Fix:** 44×44 minimum on every control.
- **Verify:** a probe of all links and buttons at 375 px finds none under 44 px.

### 12. [Moderate] No design system
- **Evidence:** 124 spacing values off a 4 px scale (REFLEX 24b, e.g. `.button` padding 13px 21px), 5 different column gaps (40, 100, 32, 90 and 60 px, WARN F15) and 7 different radii (study).
- **Impact:** small inconsistencies everywhere, and every change is a one-off.
- **Fix:** one spacing scale, one column gap, one radius per nesting level, locked in `DESIGN.md` in Phase 2.
- **Verify:** sloplint shows no 24b or F15 findings.

### 13. [Moderate] Pure white and untinted neutrals
- **Evidence:** `--white` is `#fff` and is used 18 times (REFLEX 7b); anti-slop-gate flags `#fff` on lines 26, 52 and in the hero SVG. Near-blacks drift between `#201c1d`, `#222225` and `#281d20`.
- **Fix:** take every neutral from the brand red's hue (study, lesson 6): a warm off-white and a red-tinted ink, as OKLCH tokens.
- **Verify:** anti-slop-gate shows no pure-bw findings.

### 14. [Moderate] Card surfaces
- **Evidence:** `.form-card` has a 1 px border plus a wide soft shadow (WARN F24, line 34). `.service-card:hover` lifts the whole card and turns its border red, but the card is not a link; only "Order this" inside it is.
- **Impact:** the boxed-card look the study calls out, and hover feedback that promises a click the card doesn't have.
- **Fix:** choose one: a defined edge or a shadow. Make the whole card a link or drop the card hover.
- **Verify:** sloplint shows no F24; hover only on things that click.

### 15. [Moderate] Address differs from the business brief
- **Evidence:** the footer and JSON-LD say "Shop# 5, Mohallah Landi Kandi Bazar, Sufaid Dheri, Peshawar, 25001, Pakistan". The brief says "Shop #5, Mohallah Landi Kandi Bazar, Sufaid Dheri, Peshawar", with no postcode.
- **Impact:** local search rewards the same name, address and phone everywhere, and the brief already notes a Facebook mismatch.
- **Fix:** Rahid picks one format in Phase 1 (including whether 25001 is the right postcode); it is then used everywhere.
- **Verify:** the address string is identical on the site, the schema, Google Maps and Facebook.

### 16. [Moderate] A service image is hidden until the script runs
- **Evidence:** `.service-frame--b` (line 59) and `[data-frame="1"] .service-frame--a` (line 60) are `opacity: 0` at rest (Floor 7, gate 62).
- **Impact:** small in practice, because frame A shows without scripting, but the rule is that content is visible with scripting off.
- **Fix:** no image shuffle in the rebuild; if any reveal stays, scope the hidden state under a class the script adds.
- **Verify:** with JavaScript off, every image and text block is visible.

### 17. [Minor] Arrows glued to link text
- **Evidence:** "Place an order →", "Order this →", "Send order on WhatsApp →" and "Back to top ↑" (Floor 10, gate 63; judged from screenshots).
- **Fix:** let the label carry the meaning; drop the arrows.

### 18. [Minor] Headings broken by `<br>`
- **Evidence:** "Local people.`<br>`Personal attention.", "Tell us what`<br>`you need.", "Printing & design services`<br>`in Peshawar." (study, section 1). No `text-wrap: balance` on any heading (WARN F3).
- **Fix:** no forced breaks; `text-wrap: balance` on headings, which also behaves in Urdu.

### 19. [Minor] No `overflow-x: clip` on `html` and `body`
- **Evidence:** Floor 4, gate 34. No horizontal scroll was measured at 375 px, so this is a rule failure without a visible bug today.
- **Fix:** add it in the rebuild's base CSS.

### 20. [Minor] No `:active` or `:disabled` states
- **Evidence:** REFLEX 26b. Hover and focus exist; pressed and disabled do not.
- **Fix:** all eight control states in the rebuild.

### 21. [Minor] Template footer line and an em dash
- **Evidence:** "All rights reserved" (line 258, WARN 19). The logo's `aria-label` reads "Khyber Graphics — design and printing house" (lines 119 and 255), which a screen reader speaks.
- **Fix:** cut the stock line unless Rahid wants it; no em dashes in copy.

### 22. [Minor] Card-picker note tells phone users to hover
- **Evidence:** "Illustrative service images. Hover a card or use its image button to explore." (line 223, 10 px).
- **Fix:** goes away with item 3.

---

## Checked and dismissed
- **WARN 41 "dark surface sets no text colour"** on `.service-card` and `.form-card`: the screenshots show the text is readable in both schemes, because the colour is inherited from the theme. Not a defect.
- **WARN 41 `--pink` close to `--bg`:** `--pink` is only an icon-tile background, never text. Not a defect, though it disappears with item 9.
- **WARN 49 "Chat directly on WhatsApp" without `nowrap`:** it doesn't wrap at 375 px. Note only.
- **Pure white inside the hero SVG** (anti-slop lines 140–197): real, but the whole mockup goes with item 3.
- **Thick border with radius** (design-slop hard check): only the skip link (2 px, a focus aid) and the floating button's 3 px ring, which is a floating circle, not a card. No card fails.
- **Steps numbered 01 to 04:** a real sequence, so the numbers are allowed.
- **Hero fold (Floor 12):** passes. Headline, sentence and both buttons are visible at 1280×800.

## Keep for the rebuild
- The WhatsApp form logic and validation (study, section 1), including the `<noscript>` link.
- The skip link, `aria-invalid` with `role="alert"` errors, the reduced-motion kill switch, the print stylesheet and the safe-area padding.
- Dark-mode support, now through proper tokens.
- The 4-step order sequence, with "Approve proof & price" as the proof-first promise.
- Title, meta description, `lang="en-PK"` and the canonical tag.
