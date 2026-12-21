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
| 3.1 Foundation | Done | Branch `phase-3/foundation`. Next.js 16.5 app beside the old page; `/en` and `/ur` build as static pages. |
| 3.2 Pages | Next | See the plan. |
| 4–8 | Not started | See the plan. |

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
8. ~~Phase 3.1.~~ Done on 2026-12-21. See "Findings from 3.1".
9. Phase 3.2 (pages, Sonnet) in a fresh session: the full Home (replace the placeholder in `src/app/[locale]/page.tsx`), services hub and service pages, Pricing, Online Apply, Design services, Easypaisa, About, Contact, Reviews. Port the WhatsApp order form from `khyber-graphics.html`. Add each page to `src/app/sitemap.ts` and give it `pageAlternates()` metadata. The nav already links to `/services`, `/prices`, `/online-apply`, `/easypaisa` and `/contact`, which 404 until then.
10. Before production: ask Rahid before switching the live site. The Vercel project is **not connected to GitHub** (deploys come from the CLI), and its settings say framework "Other" with output `.`, which is how the old page is served. `vercel.json` on this branch overrides both (`nextjs`, `.next`), so any deploy from this branch builds the Next.js app. Previews: `npx vercel deploy` (never `--prod` without Rahid's yes). Previews sit behind Vercel's login (Deployment Protection); check them with `npx vercel curl /en --deployment <url>`.
    - 2026-12-21 preview of 3.1: https://khybergfx-cyp68pnud-rahidullahafd111-5255s-projects.vercel.app (Ready; production unchanged).
11. Rahid (Phase 4.1): proofread the Urdu in `messages/ur.json`. It was written in 3.1 for the menu, footer and action bar and has not been checked by a native reader.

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

## Findings from 3.1 (2026-12-21)
- **Versions:** Next.js 16.5.3 (Turbopack, `cacheComponents` and `partialPrefetching` on, from `create-next-app`), React 19.3, Tailwind 4.3, next-intl 4.17, Tabler icons. This Next.js differs from older docs: read `node_modules/next/dist/docs/` first (see `AGENTS.md`). `middleware.ts` is now `src/proxy.ts`.
- **Locale:** the root layout is `src/app/[locale]/layout.tsx`. `src/i18n/request.ts` reads the locale from `next/root-params` (next-intl's `requestLocale` is deprecated), so pages stay static with no `setRequestLocale`. `/` redirects to `/en` or `/ur` from the browser language.
- **Tokens:** `src/app/globals.css` carries the `DESIGN.md` tokens in Tailwind `@theme` (Tailwind's own palette and fonts are switched off). Urdu swaps the role fonts and sizes under `:root:lang(ur)`. Latin text inside Urdu pages (address, phone) is marked `lang="en"` and keeps Public Sans.
- **Facts:** name, address, phone, hours, coordinates and profiles live in `src/lib/business.ts`. The footer prints the address in English on both languages so it matches Google.
- **Chrome:** header (logo, nav from 1024 px, language switch, phone from 1280 px, WhatsApp from 768 px), an end-side menu sheet below 1024 px (focus trapped, Escape closes and returns focus, mirrors in Urdu), the bottom WhatsApp / Call / Directions bar below 768 px, and a footer with visit, talk and follow columns.
- **SEO:** per-page canonical and hreflang (`src/lib/seo.ts`), LocalBusiness JSON-LD with hours, geo, `hasMap`, payment and `sameAs` (no rating yet), `sitemap.xml` with language alternates, `robots.txt` (blocks `/admin`), and a 1200×630 share image cut from the logo. `NEXT_PUBLIC_SITE_URL` overrides the default `https://khybergfx.vercel.app`.
- **Gates:** `npm run build` and `npm run lint` pass. sloplint: 0 FAIL, 0 WARN (gate 41 dismissed: accent-ink never sits on the accent fill). anti-slop-gate: PASS. contrast-gate: PASS on 22 pairs, light and dark (`design/contrast-pairs.json`).
- **Checked in the Browser pane** at 1280, 1024 and 375 px, light and dark, English and Urdu. The pane slows CSS transitions, so the menu sheet looked half-open in screenshots; its end state is correct.
- **Not done:** the Google Business Profile link (still TBD in the brief) is not in `sameAs`. Urdu fonts are not preloaded (`preload: false`), so Urdu pages swap fonts on first load; revisit in Phase 7 if Lighthouse flags it.
- **Local dev:** `npm install`, then `npm run dev` and open `http://localhost:3000`. The old page still opens with `python -m http.server 8000`.
