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
| 3.2 Pages | Done | Branch `phase-3/pages` (from `phase-3/foundation`). Home, services hub and 10 service pages, Prices, Online apply, Design, Easypaisa, About, Contact, Reviews, all in English and Urdu. |
| 4.2 Images | Done | Branch `phase-4/images` (from `phase-3/pages`). 12 Pexels stock photos in marked slots, plus a credits page. |
| 4.1 Copy | Waiting on Rahid | Urdu proofreading. English copy is already from the brief. |
| 5.1 Blog and admin | Built, waiting on Rahid | Branch `phase-5/blog` (from `phase-4/images`). Sanity schemas, embedded Studio at `/admin`, blog pages, RSS, sitemap, webhook. Needs a Sanity project: see `docs/sanity-setup.md`. |
| 6.1 SEO strategy | Done, needs Rahid's answers | Branch `phase-6/seo` (from `phase-5/blog`). Five topic clusters in `docs/seo/topic-clusters.md`; raw research in `docs/seo/research-2026-12-22.md`. |
| Launch | LIVE (2026-12-22) | `main` fast-forwarded to 5fe66b3 and deployed to production by CLI (`vercel deploy --prod`), aliased to https://khybergfx.vercel.app. Rahid approved. Rollback: the old page is deployment `khybergfx-4f2fj3t9u` (promote it in Vercel). |
| 7 Quality gate | Done except 3 items | Branch `phase-7/quality` (from `phase-6/seo`). Gates, Lighthouse, link, schema and Urdu 375 px checks run; fixes committed. Open: `/admin` publish flow (needs Sanity), Rich Results Test and canonical re-check (need a public URL), Rahid's approval, production deploy. |
| 4 (rest), 5.2+, 6.2, 8 | Not started | See the plan. |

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
9. ~~Phase 3.2.~~ Done on 2026-12-22. See "Findings from 3.2". Original brief: the full Home (replace the placeholder in `src/app/[locale]/page.tsx`), services hub and service pages, Pricing, Online Apply, Design services, Easypaisa, About, Contact, Reviews. Port the WhatsApp order form from `khyber-graphics.html`. Add each page to `src/app/sitemap.ts` and give it `pageAlternates()` metadata. The nav already links to `/services`, `/prices`, `/online-apply`, `/easypaisa` and `/contact`, which 404 until then.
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

## Findings from 3.2 (2026-12-22)
- **Pages (all `/en` and `/ur`, in `sitemap.ts` with `pageAlternates()`):** Home; `/services` hub (4 groups); `/services/[slug]` for flyers-brochures, business-cards, letterhead, posters, mugs, document-printing, id-cards, panaflex, cv-resume, composing (Service JSON-LD, pre-filled WhatsApp message each); `/prices`; `/online-apply`; `/design`; `/easypaisa`; `/about`; `/contact`; `/reviews`. Online apply and design also carry Service JSON-LD. Easypaisa has none on purpose.
- **Home (6 sections):** hero with the client-side "Open now" line (Asia/Karachi, 9 AM to 9:30 PM; the server paints the plain hours) and four most-asked prices beside it → the three groups → rate card with the one stamp (lands once, 240 ms, only when JS runs and motion is allowed) → how to order (the 4 real steps; step 4 is pickup or files, no delivery) → map that loads only on tap → order docket. Rating line, work gallery, reviews and blog teasers are left out until real content exists.
- **Data:** services, options and prices are in `src/lib/services.ts` (numbers, from the brief); all text is in `messages/*.json` under `Services.items.<slug>`. Missing prices show "Ask for a price on WhatsApp" (flyers, letterhead, posters). Turnaround lines say "Usually ready…", never "same day".
- **Order docket:** `OrderForm` is the port of the old form (same validation and wording, `aria-invalid`, `role="alert"`, "Nothing is sent until you tap Send in WhatsApp"). The message the shop receives is always in English; the page around it is localized. Used on Home and Contact.
- **Reviews page:** no reviews or rating shown. Its button goes to Google Maps until `googleReviewUrl` in `src/lib/business.ts` is set (the direct "write a review" link is still TBD).
- **SEO:** `pageMetadata()` (`src/lib/page-meta.ts`) sets title, description, canonical, hreflang, Open Graph and Twitter per page. Next replaces the layout's `openGraph` whole, so the share image is repeated from `public/brand/share.png` (a copy of the generated one).
- **Footer:** now also lists Design, About and Reviews. The header nav is unchanged.
- **Gates:** `npm run build` and `npm run lint` pass. sloplint: 0 FAIL, 0 WARN (2 dismissed 41, noted in `globals.css`). anti-slop-gate: PASS. contrast-gate: PASS on 30 pairs (8 added for the status dots, form error and input border). No dashes in page copy.
- **Checked in the Browser pane** at 1280 and 375 px, English and Urdu, light and dark: Home, Prices, a service page, Online apply, Easypaisa and Contact (form validation and the WhatsApp URL checked in the page; map loads on tap). No horizontal overflow at 375 px. Not every page was viewed in both languages and both widths; the rest were rendered by the build only.
- **Dev note:** `/services/[slug]` wraps its `params` read in `<Suspense>` to satisfy the dev-time instant-navigation check; the build prerenders every slug in full anyway.

### Open items for Rahid (non-blocking)
- **Urdu (Phase 4.1):** all new Urdu in `messages/ur.json` is unchecked by a native reader. Things to look at: "از" before prices, "Rs 1,800" kept in Latin figures, "ریٹ کارڈ", "نمونہ" for "proof", the Easypaisa page wording, and the Urdu WhatsApp messages.
- **Panaflex** is shown as "per square foot" (brief: confirm). **Document printing** shows all three prices "per page"; the brief says "Rs 15 for both sides" without a unit, so confirm.
- **Easypaisa charges link** goes to `https://www.easypaisa.com.pk` (the home page). Swap it for the exact charges page once confirmed (`easypaisa.site` in `src/lib/business.ts`).
- **Google review link:** set `googleReviewUrl` in `src/lib/business.ts` when Rahid has it; also add the Business Profile to `sameAs`.
- **"Why people choose us" copy** on About restates Rahid's words (fast, quality, on time, private). Check the tone.
- Not pushed and not deployed. Ask before pushing the branch or running `npx vercel deploy` for a preview.

## Findings from 4.2 (2026-12-22)
- **Photos:** 12 free stock photos from Pexels, chosen by hand, cropped to 4:3 and saved as WebP at 960×720 (2 to 22 KB each, about 140 KB in total) in `public/images/stock/<name>.webp`. They sit on the 10 service pages, Online apply and Design, beside the heading from 768 px and below it on phones. Home, Prices, About, Contact and the rest have none: the rate card leads, and nothing sits under an "our work" heading.
- **Honesty rules kept:** empty `alt` (decoration), no captions, no text over images, no photo of a person's face, and `/credits` says plainly they are stock and not our work. Each photo sits in a `data-slot="photo-<name>"` box (`src/components/Photo.tsx`). To swap in a real photo, replace the file and its entry in `src/lib/credits.json`.
- **Credits:** `src/lib/credits.json` (photographer, Pexels page, license) feeds the new `/en/credits` and `/ur/credits` pages, linked from the footer and the sitemap. Pexels does not require credit, but the plan asked for it.
- **Portable:** images use `next/image` with `unoptimized`, so no image service is needed (Cloudflare Pages works). No runtime API calls.
- **Cropping note:** four photos are tall originals (posters, ID cards, letterhead, document printing); the crops were checked on a contact sheet. Posters and Online apply needed a hand-set crop.
- **Not done:** the plan's "one React Bits signature effect on Home" is skipped on purpose. `DESIGN.md` makes the stamp the one signature moment, and a second effect would break its "one orchestrated moment per page" rule. Say if you want one anyway.
- **Gates:** build, lint, sloplint (0 FAIL) and anti-slop-gate pass. Browser pane: Mug printing at 1280 px, Online apply in Urdu at 375 px, Credits at 375 px.
- **Rahid:** Say if any photo feels wrong for a service (the ID card photo shows event lanyards with blurred sample text; the flyers photo shows "Conference program" brochures). Real photos of the shop and work replace these when you have them.

## Findings from 5.1 (2026-12-22)
- **Built with placeholders, as agreed.** Nothing calls Sanity until `NEXT_PUBLIC_SANITY_PROJECT_ID` is set. Until then `/en/blog` and `/ur/blog` show a "no articles yet" message with a WhatsApp button, `/admin` shows setup steps, and the sitemap and RSS feed list no posts. A Sanity outage does the same instead of breaking the site.
- **Rahid's to do:** follow `docs/sanity-setup.md` (create the free project, set three env vars, add CORS origins, add the publish webhook). Then I test it end to end with a real post.
- **Stack:** Sanity 7.1 and next-sanity 13.5 (peer-compatible with Next 16 and React 19). Studio is client-only at `/admin` with its own root layout (`src/app/admin/`); the proxy skips `/admin`; `robots.txt` already disallows it. Portable: no Vercel-only APIs. `.env.example` lists the variables (`.gitignore` now keeps it).
- **Content model** (`src/sanity/schemaTypes/index.ts`): post (title, slug, language, publish date, updated date, excerpt, author, topics, related service, rich body with images and links, FAQ items, search and sharing fields), author, category (English and Urdu titles).
- **Languages:** each post has one language. English and Roman Urdu posts live under `/en/blog`, Urdu-script posts under `/ur/blog`. A post exists in one language only, so it has no hreflang pair; the language switch on an article goes to the other blog index (`LocaleSwitch.tsx`). A wrong-language or unknown slug renders the 404 page with `noindex`, but the HTTP status is 200 (how streamed pages behave with Cache Components).
- **Scheduling:** a post shows once `publishedAt` has passed. Reads are cached under one tag for an hour; the webhook (`/api/revalidate`, signature checked) clears it on publish.
- **SEO:** Article, BreadcrumbList and FAQPage JSON-LD on posts; canonical; Open Graph article tags; RSS at `/blog/feed.xml`; posts, topics and the blog index in `sitemap.xml`; blog link in the footer.
- **Cache Components note:** `generateStaticParams` must return at least one param, so with no content the topic, author and article routes prerender a `_none` placeholder that 404s.
- **Checked:** build, lint, sloplint (0 FAIL), anti-slop-gate, contrast-gate pass. With temporary fixtures (removed, never committed) I viewed the blog index, an English article and an Urdu article at 375 px (no overflow, RTL fine) and confirmed 200s for index, article, topic, RSS, sitemap and `/admin`. Not tested: the real Studio, real Sanity queries, the webhook, image blocks. These need the project.
- **Not done (later phases):** a "From the blog" strip on Home (strings exist in `messages`, `Blog.homeTitle`), blog posts themselves (Phase 5.2), Roman Urdu hreflang tag.

## Findings from 6.1 (2026-12-22)
- **Deliverables:** `docs/seo/topic-clusters.md` (five clusters with hub pages, question lists tagged by source, language, links and rules) and `docs/seo/research-2026-12-22.md` (cleaned raw suggestions and SERP notes). No site code changed.
- **Research done:** Google and YouTube autocomplete for Pakistan (161 queries, 881 suggestions, English and Roman Urdu), 15 Urdu-script queries, 5 web searches. **Not captured:** search volumes, difficulty and "People also ask" (the search tool does not return PAA). Questions are tagged `autocomplete`, `youtube` or `inferred`. Search Console after launch is the real measure.
- **Main findings:** no Peshawar shop has a website that ranks for printing or mug queries; online apply is the biggest opportunity (official portals and national guides rank, nobody writes "what to bring"); people type Roman Urdu ("kaise", "ka tarika"), while Urdu-script autocomplete is almost empty; Easypaisa is high demand but risky (so no PIN reset, no account help, no quoted charges).
- **Priority order:** A Online apply, B Printing, C Mugs, D Easypaisa (careful), E Design. Posts are 400 to 800 words, evergreen, no dates or fees.
- **claude-seo plugin:** cloned to a scratch folder, read (install scripts, hooks, cluster and plan skills, privacy file, hosts). No telemetry, no hidden hosts, hooks are protective. **Not installed**: it adds a Python hook on every file read and write and about 20 packages, needs Python 3.11 to 3.14 (this machine has 3.12.0rc3), and its live-data features have nothing to read until Search Console has data. I used its method by hand. Plan: install only the markdown skills in Phase 8, no hooks, after asking Rahid.
- **Rahid's to do (blocks the matching posts):** confirm panaflex per square foot; the unit for document printing Rs 10, 15 and 30; what really happens to customers' CNICs and documents (for the "is it safe" post); whether the shop charges anything on top of Easypaisa's official charge and the exact charges page URL; the language mix (English plus Roman Urdu for how-tos, Urdu script for a short list); the Google Business Profile link.
- **Next (6.2):** the `blog-pipeline` skill, the first 10 post briefs and 3 drafts saved as drafts in Sanity (needs the Sanity project), and Search Console setup (Rahid verifies the domain).

## Findings from 7 (2026-12-22)
**Gates (final code):** `npm run build` and `npm run lint` pass; sloplint 0 FAIL, 0 WARN (2 dismissed, as before); anti-slop-gate PASS (38 files); contrast-gate PASS (30 pairs); no dashes in the messages.

**Lighthouse 13.9.1, mobile, against the production build on localhost** (installed in a scratch folder, not in the project; Rahid approved the download):

| Page | Perf | A11y | Best practices | SEO |
|---|---|---|---|---|
| /en | 98 | 100 | 100 | 92 |
| /en/prices | 99 | 100 | 100 | 92 |
| /ur (3 runs) | 91 to 96 | 100 | 100 | 92 |
| /ur/services/mugs | 93 | 100 | 100 | 92 |
| /ur/contact | 99 | 100 | 100 | 92 |
| /ur/blog | 98 | 100 | 100 | 92 |
Earlier run of 8 pages: perf 85 to 99. The one 85 (Urdu home) was noise plus a heavy first load; repeat runs gave 91 to 96. Urdu pages are the slowest (total blocking time 250 to 370 ms, driven by Nastaliq text layout); still above 90 but the one to watch. LCP 0.8 to 1.1 s, CLS 0 to 0.02.
- **SEO 92 is a local-test artifact.** The only failing audit is `canonical`: Lighthouse sees the canonical (`https://khybergfx.vercel.app/...`) differ from `http://localhost:3100/...`. It should read 100 on the real domain. **Re-check after the production deploy.**

**Fixed in this phase**
- Page titles over 70 characters (online apply, design, Easypaisa, both languages) shortened to about 60 to 64; descriptions over 160 trimmed (online apply, Easypaisa, Prices, both languages as needed); Credits description lengthened.
- Contact page description now uses the exact agreed address string (`..., Peshawar 25001, Pakistan`).
- Accessibility: the language switch and the footer WhatsApp link now include their visible text in the accessible name (label-in-name); Prices group headings no longer skip a heading level (h4 became h3).
- Security headers added in `next.config.ts` (portable, not Vercel-only): `X-Content-Type-Options`, `Referrer-Policy`, `X-Frame-Options: SAMEORIGIN`, `Permissions-Policy`. No Content-Security-Policy yet: Next inlines scripts and the Studio needs its own, so it is a separate, tested step.
- 404 wording: "The link may be old or mistyped."

**Checked, no problems**
- Crawl of all 47 URLs (sitemap plus extras): 45 return 200, bad addresses return 404; every page has one h1, a canonical that matches its address, hreflang pairs, an og:image, no images without alt, `lang` `en-PK` or `ur-PK`, `dir=rtl` on every Urdu page, unique titles and descriptions, no broken internal links.
- 72 WhatsApp links: all go to `wa.me/923329307788` with correct encoding (prefilled message text decodes; the 4 bare links on Home and Contact carry no text on purpose); every `tel:` link is the shop number or the Easypaisa helpline (3737, 042-111-003-737). The form's generated link was tested in 3.2.
- Phone `0332 9307788` and address printed consistently on every page.
- JSON-LD: 66 blocks parse; LocalBusiness (name, address, geo, hours, phone, sameAs) and Service on the service pages. Blog Article, BreadcrumbList and FAQPage markup was seen only on sample posts.
- Urdu at 375 px: all 21 Urdu pages, no horizontal overflow, `dir=rtl`.
- `robots.txt` blocks `/admin`; `/admin` and wrong-language posts are `noindex`.

**Not done, and why**
- **Rich Results Test and Schema.org Validator:** they need a public URL. The preview is behind Vercel login. Run them on the production URL after launch (or on a public preview).
- **`/admin` publish flow end to end:** needs the Sanity project (docs/sanity-setup.md).
- **Unmatched addresses (for example `/en/nope`) return 404 but their server HTML is an empty shell;** the styled 404 appears once JavaScript runs. This is how Next 16 handles them with the language folder as the root layout. I tried the experimental `global-not-found` file; it changed nothing, so I removed it. Search engines that render JavaScript see the page; the status is 404 either way.
- **Wrong-language or unknown blog slugs** render the 404 page with `noindex` but status 200 (streamed pages with Cache Components), noted in 5.1.
- **Real-user performance:** Lighthouse is a lab run on this machine. Check Search Console or PageSpeed Insights after launch.

**Before production (Rahid)**
1. Sanity project, so the publish flow can be tested.
2. Urdu proofreading (4.1) and the open facts (panaflex unit, document printing unit, Easypaisa charges page URL, Google review link and Business Profile, About tone).
3. Approve the preview, then I deploy to production (not done, and not done without Rahid's yes). The custom domain comes later: change `SITE_URL` in `src/lib/business.ts` and the Sanity CORS and webhook addresses together.

## Launch (2026-12-22)
- **Live at https://khybergfx.vercel.app/** (redirects to `/en`; Urdu at `/ur`). Public checks: `/en`, `/ur`, prices, service, blog, sitemap, robots, feed and an image return 200; a bad address returns 404; security headers are present; canonical is the live address.
- **Lighthouse on the live site (mobile):** `/en` perf 93, a11y 100, best practices 100, **SEO 100** (the canonical issue was a localhost artifact, as expected). `/ur` perf **83** (LCP 2.6 s, TBT 160 ms), a11y 100, bp 100, SEO 100.
- **Follow-up, Urdu speed:** the Urdu pages are under the 90 target on a cold load from the live host. Likely cause: the large Nastaliq font and its layout. Options: subset or swap the display face for Naskh on mobile, preload the one weight used above the fold, or test `font-display: optional`. Re-measure with PageSpeed Insights.
- **Production is deployed from the CLI, not from GitHub** (the Vercel project is not connected to the repo). Pushing to `main` does not redeploy; run the deploy command.
- **Still open:** Rich Results Test and Schema.org Validator on the live URLs (Rahid or me with a public tool), Sanity project and the `/admin` flow, Urdu proofreading, the open facts, Search Console, Easypaisa retailer registration, the custom domain.

## Urdu speed pass (2026-12-22, not yet deployed)
- **Cause (from the live Lighthouse trace):** Urdu pages load about 400 KB of fonts (Nastaliq 161 KB, Naskh about 125 KB, Archivo 88 KB, Public Sans 26 KB). They arrive after the first paint and re-draw the page when they swap in, which cost Speed Index 9.2 s and a CLS of 0.02. Everything also competes with the 10 KB stylesheet that blocks the first paint (9 script chunks, 2 preloaded fonts, link prefetches).
- **Change:** `src/app/fonts.ts`: Nastaliq and Naskh use `display: "optional"` (no late swap; the font still downloads and is cached, so repeat visits use it). `globals.css`: the Urdu stacks now fall back to the system Urdu fonts (Geeza Pro, Segoe UI, Tahoma, then serif) so the first view looks right.
- **Design trade-off (Rahid to accept):** a first visit over a slow link shows the system Urdu font; later visits show Noto Nastaliq Urdu headings and Noto Naskh Arabic body, as in DESIGN.md. English is untouched.
- **Tried and dropped:** pinning Archivo to weight 800 to shrink it. `next/font` allows the width axis only with the variable weight, so the wide headings would be lost.
- **Measurement caveat:** local Lighthouse swings from 91 to 100 with machine load and does not reproduce the live 83. The real check is a Lighthouse run on the live URL after deploy. Target: Urdu performance 90 or more. If it is still short, next options are fewer link prefetches on first load and subsetting the Nastaliq font.
