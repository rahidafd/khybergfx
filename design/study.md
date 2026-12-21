# Phase 0.2 Study

Date: 2026-12-21. Method: the REA MCP (`list_browser_targets`, `capture_web_screenshot`, `inspect_web_page`, `analyze_web_bundle`), run on a throwaway headless Chrome, plus a read-only computed-style probe over the same Chrome connection. Pages were measured at 1440 px desktop and 375 px mobile. The probe only read the pages: no clicks, no form submissions and no scrolling. Only the homepages were studied.

This file records **traits and principles**, not code, copy or images to reuse. The reference sites are for inspiration only.

---

## 1. Current site: khybergfx.vercel.app

**Stack:** one static HTML file, with no framework, no external scripts and no analytics. REA found 1 inline script and 0 network endpoints. All 0 `<img>` tags: the service images are CSS backgrounds from two PNG sheets (about 2.3 MB each). The logo is an 843×643 PNG embedded as base64, so the HTML weighs 186 KB.

**Section map (desktop, 7 sections, 4,750 px tall)**
| # | Section | Height | Background |
|---|---|---|---|
| 1 | Hero: "Printing and design, ordered from your phone." with a mockup of a bag, mug, card and flyer | 721 | brand red `#d71920` |
| 2 | Services: 11 cards with a hover image-shuffle | 1,685 | white |
| 3 | How it works: 4 steps | 514 | near-black `#1c1c1f` |
| 4 | Why us: 4 points | 469 | white |
| 5 | Order form, which sends to WhatsApp | 865 | dark maroon `#281d20` |
| 6 | Footer: contact, map, socials | 406 | `#101012` |

**Type**
- Montserrat 800 for headings: H1 57 px with −2.3 px tracking, H2 38 px. Poppins for body text. Great Vibes as a script accent.
- The most common text sizes are **12, 11, 9 and 10 px**. Body copy is 13–15 px. On mobile the service card text drops to 11 px. Too small to read comfortably on a phone.
- Both Montserrat and Poppins are on the pipeline's "never as the primary face" list.

**Palette:** red `#d71920` (hover `#a80f15`), WhatsApp green `#187e49`, warm near-blacks (`#201c1d`, `#222225`, `#281d20`) and white. The site already supports `prefers-color-scheme: dark`.

**Shape and depth:** radii of 6–20 px, applied inconsistently (7 different values). One diffuse shadow, `0 3px 14px rgba(33,28,29,.09)`, used on 33 elements, which gives the boxed-card look.

**Motion:** opacity and transform reveals (0.32 s and 0.5 s) on 22 elements, plus hover lifts. There are no keyframe animations. `prefers-reduced-motion` is respected well, with a global kill switch.

**What makes it look AI-made**
1. The hero art is a generated mockup: the logo pasted onto a bag, mug, business card and flyer, all on flat red.
2. Stacked decorative tropes: a pin-icon eyebrow ("Made in Peshawar. Made for you."), a script tagline, a tracked all-caps slogan under the hero art, and 5 `eyebrow` labels.
3. Every service image is an AI illustration. A small note even admits they are illustrative.
4. Headings break over lines in a fixed rhythm ("Tell us what / you need.", "Local people. / Personal attention.").

**Trust and conversion gaps**
- There is **no `tel:` link anywhere**. Five WhatsApp links, but nobody can tap to call.
- No prices, no reviews or rating, and no opening hours on the page.
- The JSON-LD is `ProfessionalService` with an OfferCatalog, but it has **no `openingHours`, `geo`, `url`, `logo` or `image`**, and there is no `og:image`. Shared links get no preview picture.
- The footer map is a Google Maps iframe with `loading="lazy"`. Correction to the plan: there **is** an embedded map. It still loads automatically, and the plan wants it to load only on tap.
- Hover-only content: the image shuffle starts on hover, but a visible image button covers touch and keyboard users. So this is a smaller problem than the plan assumed.

**Worth keeping (carry into the rebuild)**
- **The WhatsApp order form.** It validates name, phone (Pakistani and international patterns), quantity and a "needed by" date in Asia/Karachi time. It builds a "Assalam o Alaikum…" message, opens `wa.me/923329307788?text=…`, and says "Nothing is sent until you tap Send in WhatsApp." It also has a `<noscript>` fallback link. This logic is solid, so port it as-is.
- Its accessibility basics: a skip link, `aria-invalid` and `role=alert` errors, reduced-motion handling, a print stylesheet, and `env(safe-area-inset-*)` padding.
- The title, meta description, `lang="en-PK"` and the canonical tag.

---

## 2. printing.com.pk

**Stack:** WordPress with the Divi builder and the All in One SEO plugin. 20 scripts, no `prefers-reduced-motion` CSS, and a bounce animation on the floating buttons.

**Section map:** a grey radial-gradient hero with a centred H1 ("Printing Shop Online in Pakistan"), a long comma list of products, a **huge green phone button** and a product search box. Below that is a dashed-border "ONLINE PRINTING STORE" banner and a 3-column product-card grid with long product lists.

**Type and colour:** Open Sans 14 px in grey `#666` for almost all text (732 elements), with five other fonts mixed in (ABeeZee, Antic, Montserrat, Alata, Acme). Blue `#004c92` and amber `#e09900` as accents.

**Distinctive traits worth learning from**
- Contact is the hero: the phone number is the main button, and WhatsApp plus Call float bottom-right on every screen.
- A product search box in the hero suits a catalogue of 100+ items.
- Rich schema: `LocalBusiness`, `Organization`, `WebSite`, `BreadcrumbList`, `HowTo` and `Product`.
- Tiered prices with bulk breaks on product pages (from the earlier research).

**What to avoid**
- ⚠️ **The homepage carries hidden spam.** About 30 H2 headings about online casinos, in English, Norwegian and Danish, sit inside a box pushed 7,221 px off-screen (`left:-7221px`). This is a typical injected-SEO-spam pattern on a compromised or neglected WordPress site, and Google penalises it. Lesson for us: keep the stack small, with no unmaintained plugins, and keep watching Search Console.
- Six fonts, grey-on-grey body text, a dashed-border banner, keyword-stuffed meta description and headings.

---

## 3. customprint.pk

**Stack:** WordPress 7.1 with a custom theme and WooCommerce-style shop. Microsoft Clarity, Jetpack stats and Google Analytics. Note: the first visit hits a "Checking your browser" bot check. It cleared without interaction; I did not try to bypass anything.

**Section map:** 18 sections, 14,100 px tall at desktop. A bento hero (a dark photo card with an "industry" rail of tiles on the left) → shop by product → design it yourself → popular products and prices → shop what people are ordering → gifts by occasion → business print packs → packaging → "Which print method is used on what?" → "Delivery times across Pakistan" → "Why people print with us" → company orders → FAQ → a long SEO summary → a WhatsApp CTA → footer.

**Type and colour:** Bricolage Grotesque 700 for headings (H1 46 px, H2 34 px, tight tracking) and Figtree for body text (15–17 px). Ink `#141a26`, slate greys, a single cobalt accent `#0b4aa6`, and soft grey-blue section fills. Pill buttons (radius 999 px). Small 14–16 px radii on cards, with very light two-layer shadows.

**Distinctive traits worth learning from**
- **Three trust promises right under the hero buttons:** cash on delivery, proof before printing, no minimum on gifts. Short, concrete and checkmarked.
- **Proof-first promise.** A free proof on WhatsApp before anything prints. This maps directly onto Khyber Graphics' existing step 3, "Approve proof & price".
- **"Popular products and prices"** puts prices on the homepage.
- **Answer-engine style H2s** phrased as real questions or comparisons ("Which print method…?", "Ordering online vs visiting a local print shop", "Delivery times across Pakistan"). This is the AEO pattern the plan wants.
- The mobile hero keeps the headline, a 4-line explanation, two full-width buttons and the three promises in the first screen.

**What to avoid:** the 18 sections is far over our 6–9 budget for Home, so the long-form answers belong on service and blog pages instead. The H1 is 13 words, and the pipeline limit is 7. The schema covers only Organization and WebSite, with no LocalBusiness.

---

## 4. colourcrushco.com

**Stack:** Next.js (App Router `_next/static` chunks, 90 scripts, about 196k AST nodes), behind Cloudflare. Google Analytics. Strongest evidence that a small Pakistani print brand can run on our target stack.

**Section map:** a promo bar → a centred-logo header → a hero (a glass card over a full-bleed product photo) → featured gifts carousel → "What customers say" → seasonal banner → shop by gift type → category rows (mugs, magnets, keychains, pouches, bookmarks) → closing CTA → footer.

**Type and colour:** Cormorant Garamond 400 for display text (H1 55 px, H2 37–48 px, negative tracking) and DM Sans for UI and body text. The UI text is very small (9–11 px is the most common). A berry and blush palette: ink `#462332`, berry `#a34d72`, blush backgrounds `#fff7fa`. Pill buttons everywhere (202 elements with radius 9999 px). Soft berry-tinted shadows.

**Distinctive traits worth learning from**
- **Rating in the hero:** "★ 5.0 from 29 Google reviews · Cash on delivery" sits right under the buttons. Exact, sourced and small.
- **"See real product photos"** as a secondary button. They separate real photos from styled ones. That directly supports our rule that stock images are never "our work".
- **"From PKR 150"** price anchor in the hero line.
- Real product photography carries the whole page: every image is their own product.
- Every colour, including the shadows, is tinted from one brand hue, which makes the page feel unified.

**What to avoid:** tracked all-caps eyebrows and labels throughout (banned by the pipeline rules), body text at 9–11 px, `transition: all` on 170+ elements, fade-up on every section, and pills on everything.

---

## 5. Lessons for the Khyber Graphics redesign

**Do (take the trait, not the look)**
1. **Make contact the hero.** Put WhatsApp, a tap-to-call link and Directions in the first screen and in a sticky mobile bar. Today there is no `tel:` link at all.
2. **Put proof up front:** an exact, sourced Google rating line under the hero buttons, in Colourcrush style. Show it only once the rating is worth showing, and never include the owner's own review.
3. **Three concrete promises** under the hero, in customprint style. Candidates, each to confirm in Phase 1: "Proof on WhatsApp before we print", "Urdu and English composing", "Open daily 9 AM–9:30 PM".
4. **"Starting from" prices on Home**, with bulk breaks on the service pages.
5. **Question-style H2s with short direct answers** on the service and blog pages, not on Home.
6. **One brand hue drives every colour.** Khyber's red should tint the neutrals and the shadows, instead of mixing red with unrelated cool greys.
7. **Real-photo honesty:** label stock images as decorative, and leave marked slots ready for real shop photos.
8. **Full LocalBusiness schema:** opening hours, geo, URL, logo, image, price range and `sameAs`, plus an `og:image`. printing.com.pk shows how much schema the category supports.

**Don't**
1. Generated mockups, script taglines, eyebrows or tracked all-caps slogans.
2. Body text under 15 px or UI text under 13 px. Both references and our current site fail this on mobile.
3. More than 9 sections on Home, or a 13-word H1.
4. `transition: all`, a fade-up on every section, or bounce animations.
5. Plugin-heavy stacks that can be hacked, as printing.com.pk's hidden casino spam shows.

**Gap confirmed:** none of the three references serves Peshawar locally, offers online-apply help or explains Easypaisa. All three are Pakistan-wide e-commerce shops. Our angle is "a real shop in Sufaid Dheri you can walk into or WhatsApp", which none of them can claim.

---

## Evidence
REA Evidence IDs from this session, kept by the REA server for this investigation:
- Current site: inspect `ev_c7d99b91…`, bundle `ev_03d31e93…`
- printing.com.pk: bundle `ev_fa8fc738…`
- customprint.pk: bundle `ev_14aecb25…`
- colourcrushco.com: bundle `ev_1e1d7a0d…`

Screenshots stay outside the repo, because the competitor screenshots are their copyrighted pages. They are in this session's scratchpad (`shots/` and `probe/`). Re-run this study to regenerate them.
