# Progress

Update this file and commit before ending every session.

## Status
| Sub-phase | State | Notes |
|---|---|---|
| 0.1 Set up the project | Done | Branch `phase-0/setup`. Notes files written, GitHub push works, Vercel linked. |
| 0.2 Study (REA) | Done | `design/study.md`: current site + printing.com.pk, customprint.pk, colourcrushco.com. |
| 0.3 Audit | Done | `design/audit.md`: 22-item ranked punch list (2 Critical, 7 Major, 7 Moderate, 6 Minor). |
| 1 Business brief with Rahid | Done | Branch `phase-1/brief`. `docs/business-brief.md` filled in; `docs/audit-business.md` lists Rahid's outside-the-site actions. Small open items below. |
| 2 Design direction | Done | Branch `phase-2/direction`. `DESIGN.md` locked: direction A "Rate card". |
| 3–8 | Not started | See the plan. |

## Findings from 0.1 (2026-12-21)
- **Stack:** one static HTML file (`khyber-graphics.html`, 352 lines, about 186 KB with the logo inlined as base64). No framework, no `package.json`, no build step. So the plan's "rebuild in Next.js" path applies, not a migration.
- **Sections on the current page:** hero, 11 services (flyers and brochures, letterhead and business cards, posters, mugs, document printing, ID cards, panaflex, CV, composing, online apply, digital marketing), 4 order steps, "Why us" (4 points), WhatsApp order form, "Find our shop".
- **Worth keeping:** the WhatsApp form logic, the service list, the title and meta description wording, the canonical tag, and the reduced-motion handling.
- **Images:** two AI-generated sheets of about 2.3 MB each. They should be replaced (they are what makes the site look AI-made).
- **Git:** commits are authored as Rahid Ullah. The earlier history already uses the same identity.

## Next steps
1. ~~Link Vercel.~~ Done on 2026-12-21: linked to `rahidullahafd111-5255s-projects/khybergfx` (`.vercel/` and `.env.local` are gitignored and stay local).
2. ~~Rahid: approve the first push to GitHub.~~ Done on 2026-12-21: branch `phase-0/setup` is pushed and GitHub sign-in is saved. If the browser sign-in fails again, use `git -c credential.gitHubAuthModes=device -c credential.guiPrompt=false push`, which prints the device code in the terminal.
3. ~~Start 0.2.~~ Done on 2026-12-21. See `design/study.md`.
4. ~~Start 0.3 (Audit).~~ Done on 2026-12-21. See `design/audit.md`.
5. ~~Phase 1.~~ Done on 2026-12-21. Open items for Rahid (non-blocking): prices for flyers, letterhead and posters; confirm panaflex per square foot; the Google Business Profile link. See `docs/audit-business.md`.
6. Before Phase 7: ask Rahid whether to install `puppeteer-core` so Hallmark's `sloplint --render` tier can run.
7. ~~Phase 2.~~ Done on 2026-12-21. See `DESIGN.md`.
8. Phase 3.1 (foundation, Sonnet) in a fresh session: Next.js App Router, Tailwind v4 tokens from `DESIGN.md`, `next-intl` with `/en` and `/ur`, shared layout, sticky mobile bar, SEO base. Ask before migrating the live site.

## Findings from 0.2 (2026-12-21)
- The current site has **no `tel:` link**, and its schema lacks `openingHours`, `geo`, `url`, `logo` and `image`. There is no `og:image`.
- The current site **does** embed a Google map in the footer (lazy iframe). The plan said it didn't. The rebuild should load the map only on tap.
- Most text on the current site is 9–12 px.
- printing.com.pk carries hidden casino spam (a hacked WordPress). Keep our stack plugin-free.
- colourcrushco.com runs on Next.js, which confirms the target stack works for this market.

## Findings from 0.3 (2026-12-21)
- **Tools:** sloplint gave 15 FAIL, 144 REFLEX and 13 WARN; anti-slop-gate gave 13 violations. Hallmark's `--render` tier did not run (`puppeteer-core` is not installed), so Browser pane screenshots at 1280 and 375 px stood in.
- **Critical:** most text is 9 to 12 px (6 px at the smallest), and the phone number opens WhatsApp because there is no `tel:` link.
- **Major:** generated imagery, no prices, hours or reviews, script taglines and tracked capitals, banned fonts, 4.6 MB of image sheets plus a map that loads with the page, schema gaps, and 717 words with 11 equal cards.
- **Verdict:** only a full redesign settles it, which matches the Phase 3 rebuild.
- The address on the site ("Shop# 5 … 25001, Pakistan") differs from the brief. Settle it in Phase 1.
- The linter record is in `.hallmark/` (gitignored). The rebuild can check it kept every link and field with `sloplint --kept`.

## Findings from Phase 1 (2026-12-21)
- **Decisions:** address with postcode 25001; no owner name or photo on the site (blog author is Khyber Graphics); pickup at the shop plus digital files, no delivery; cash on collection, Easypaisa / JazzCash and bank transfer.
- **Prices:** collected for 9 services and 2 design packages. Flyers, letterhead and posters have none yet.
- **Shop opened** February 2020. Rahid's reason people choose it: fast, quality work on time, and privacy.
- **Copy rule:** never promise same day. Write "usually ready the same day".
- Online apply covers 8 portal types, with a Rs 500 service fee plus the official fee.

## Findings from Phase 2 (2026-12-21)
- **Adjectives** (Rahid): quick, honest, neighbourly. Essence: exact, plain, printed.
- **Direction A "Rate card"** chosen over B "Shop signboard": ruled price lists instead of cards, prices right-aligned in tabular figures, square-cornered paper surfaces.
- **Signature:** one red rubber stamp per page, "Proof on WhatsApp before we print", which lands once (240 ms) when the rate card enters view.
- **Type:** Archivo 800 at width 112 for headings, Public Sans for text, Noto Nastaliq Urdu and Noto Naskh Arabic for Urdu. Body 16 px; nothing under 14 px.
- **Colour:** Khyber red `oklch(0.561 0.218 27)` as the only accent on paper `oklch(0.975 0.008 75)` and red-tinted ink. Every pair passes AA in light and dark mode.
- **Phones:** sticky WhatsApp / Call / Directions bar replaces the floating bubble.
