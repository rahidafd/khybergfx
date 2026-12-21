# Plan: Khyber Graphics website redesign + blog + SEO/AEO (phased, Pro-plan sized)

## Context
Khyber Graphics (Shop #5, Mohallah Landi Kandi Bazar, Sufaid Dheri, Peshawar; WhatsApp 0332 9307788; open daily 9 AM–9:30 PM) has a one-page site at https://khybergfx.vercel.app/. The site has 11 service cards, 4 order steps, a "Why us" block and a WhatsApp order form.

**Problems with the current site:**
- Every image is an illustration or mockup, which is what makes it look AI-made.
- No prices, reviews, opening hours or embedded map.
- No Easypaisa section, no blog, English only.
- Some content only shows on hover, which doesn't work on phones.

**Goals (all four chosen by Rahid):**
- More WhatsApp orders.
- Rank on Google in Peshawar.
- Win online design clients across Pakistan.
- Build trust and get more reviews.

**Decisions made with Rahid:**
- Prices: show "starting from" prices.
- Language: English + Urdu toggle, with proper right-to-left layout for Urdu.
- Easypaisa: show it, with careful wording.
- Blog editor: Sanity Studio at `/admin`.
- Hosting: stay on Vercel's free plan for now.
- Photos: stock photos until real ones exist.

**Research findings that shape the plan:**
- **Google Maps:** 3.5★ from 4 reviews. One review is by "Rahid Afridi", the owner himself.
- **Competitors nearby:** Sky Vision 4.6★ (57 reviews), Decent Printing Press 4.5★ (17), Shinwari Advertisers 4.2★ (11).
- **Address mismatch:** the Facebook page shows a different address format from Google Maps.
- **No Peshawar competitor has a good website.** The best national patterns:
  - printing.com.pk: tiered mug prices with bulk breaks.
  - customprint.pk: "Nothing prints until you approve the proof".
  - Colourcrush: Google rating shown in the hero.
- **Gap:** no shop offering both online services and Easypaisa has a website, so that is an opening.
- **Easypaisa:** no logo rules exist for shops. The shop has **no agent or retailer account**, so the site uses no logo, no "authorized" or "agent" wording, an "independent shop, not a bank" disclaimer, a link to the official charges, and a warning that staff never ask for PIN/OTP. Rahid accepts the remaining risk; I strongly recommend he registers as a retailer.
- **Vercel free plan** is for non-commercial use only. Rahid accepts the risk, so the code stays portable (it can move to Cloudflare Pages later).
- **SEO/AEO method:** the claude-seo plugin (AgriciDaniel, MIT) and the Ahrefs "blog-pipeline" approach. FAQ rich results are gone and llms.txt matters little. What does matter:
  - LocalBusiness, Service, Article and Breadcrumb schema
  - question-style H2s, each with a 40–60 word answer under it
  - a real author, and the same name, address and phone everywhere
  - an active Google Business Profile

## How we work within Pro limits
- **One sub-phase = one fresh session.** Start each with `/clear`. Read `docs/PROGRESS.md` first, and update it and commit before stopping, so a session that hits the limit can resume cleanly.
- **Model:** Sonnet for routine build work. Opus only for 2.1 (design direction) and 6.1 (SEO strategy).
- **Subagents:** use them only for wide research. Take browser screenshots at 0.5 scale.
- **Estimate:** about 14 sessions over 1–2 weeks. Rahid answers questions at the gates marked 🗣.
- **Local path:** `C:\Users\Rahid Ullah\Projects\khybergfx` (git repo, cloned once Rahid gives GitHub and Vercel access).
- **Pipeline:** the global `website-redesign` skill (REA → Hallmark audit → direction → build with React Bits and Motion → slop gates).

## Phases

### Phase 0: Access and audit (1–2 sessions, after Rahid gives access)
- **0.1 Set up the project**
  - Clone the repo and link the Vercel project.
  - Run it locally and find out its current stack. If it's already Next.js, migrate in place; otherwise rebuild in Next.js and keep useful pieces such as the WhatsApp form logic.
  - Create the project `CLAUDE.md`, `docs/PROGRESS.md` and `docs/business-brief.md`.
- **0.2 Study.** In a new session, so the `rea` MCP is loaded, run `inspect_web_page`, `capture_web_screenshot` and `analyze_web_bundle` on the current site and on printing.com.pk, customprint.pk and colourcrushco.com. Save findings to `design/study.md`.
- **0.3 Audit.** Run `/hallmark audit`, `/design-slop`, `sloplint.mjs` and `anti-slop-gate.mjs` on the current code. Save a ranked punch list to `design/audit.md`.

### Phase 1: 🗣 Business drive and audit with Rahid (1 session, mostly questions)
- **Questionnaire → `docs/business-brief.md`:**
  - "Starting from" price and turnaround for each service.
  - Bulk price breaks for mugs, cards and flex.
  - Delivery areas and payment methods.
  - Which online-apply portals he handles (NTS, ETEA, KPPSC, FPSC, admissions, domicile…), his service fee vs the government fee, and the documents customers must bring.
  - Design packages for clients elsewhere in Pakistan.
  - Years in business, owner story, owner name and photo use.
  - Claims to avoid.
- **Business audit actions for Rahid (outside the site):**
  - Delete the self-written Google review.
  - Make the address identical on Google Maps, Facebook, Instagram and the site.
  - Fill in the whole Business Profile: services, products, photos weekly, and a description in English and Roman Urdu.
  - Get a review QR card and a WhatsApp review link to send after each order.
  - Apply for an Easypaisa retailer account.
  - Take shop and work photos when possible (shot list provided).
- **Output:** `docs/audit-business.md`, with decisions and owners.

### Phase 2: Design direction (1 session, Opus)
- **2.1 Direction.** Run deslop phases 0–2.
  - Strategy adjectives; OKLCH tokens that keep the brand red as the single accent on warm off-white.
  - Print-craft cues (registration marks, paper texture, stamp marks).
  - Urdu typography: Noto Nastaliq Urdu for headings, Noto Naskh Arabic for body text, line height ≥1.8.
  - Present 2 directions. 🗣 Rahid picks one, which is locked in `DESIGN.md`.

### Phase 3: Foundation (2 sessions)
- **3.1 Base**
  - Next.js App Router, Tailwind and `next-intl` (`/en`, `/ur`, `dir="rtl"`).
  - Shared layout and a sticky mobile bar (WhatsApp, Call, Directions).
  - SEO base: metadata, `sitemap.ts`, `robots.ts`, LocalBusiness JSON-LD with hours and coordinates (33.97826, 71.49041), and an `sameAs` list of the Google Business Profile, Facebook and Instagram.
- **3.2 Pages**
  - Home in this order: hero with an "Open now" line → rating strip → 3 pillars (Printing & Gifts / Online Apply & Forms / Easypaisa) → price list → work gallery → how to order → reviews → map → FAQ → blog teasers.
  - A services hub plus one page per service (with Service schema and a pre-filled WhatsApp message for each).
  - Also: Pricing, Online Apply (portals and document checklist), Design services (for clients across Pakistan), Easypaisa, About, Contact (map loads only when tapped), Reviews.

### Phase 4: Content and visuals (1–2 sessions)
- **4.1 Copy.** Real copy from the business brief, plus Urdu translations. 🗣 Rahid proofreads the Urdu.
- **4.2 Images.** Stock photos picked by hand from Pexels and Unsplash, downloaded into the repo as WebP, with a `credits.json` and a credits page. No runtime API calls.
  - Rule: stock photos are for decoration only, never presented as "our work". Slots are marked so real photos can replace them later.
  - One React Bits signature effect on Home; Motion only for micro-interactions; respect reduced-motion settings.
- **Easypaisa section** uses the agreed safe wording:
  - Help with transfers and bill payments, and official charges only (linked to Easypaisa's schedule).
  - "Our staff will never ask for your PIN or OTP".
  - Helpline 3737 / 042-111-003-737, and the State Bank's complaint portal (sunwai.sbp.org.pk).
  - "Khyber Graphics is an independent shop, not a bank."
  - No Easypaisa logo.
- **Reviews:** a hand-curated list of genuine Google reviews (first name, date, link to Google), with no self-reviews, a rating badge updated by hand, and a "Review us on Google" link.

### Phase 5: Blog and admin (2 sessions)
- **5.1 Sanity**
  - Create the project on the free plan and embed the Studio at `/admin`.
  - Schemas: `post`, `author`, `category`, `service` reference, FAQ items, SEO fields (meta title and description, OG image), `lang` (en / ur / roman-ur), `publishedAt` (a post shows only once that date has passed, which gives free scheduling).
  - 🗣 Rahid signs up for the Sanity account himself.
- **5.2 Blog pages**
  - Pages: `/blog`, `/blog/[slug]`, category pages.
  - Article and BreadcrumbList JSON-LD; author page.
  - A visible "last updated" date; related posts plus automatic links to the matching service page.
  - RSS feed and sitemap entries; a webhook so publishing in Sanity refreshes the site.

### Phase 6: SEO/AEO system (1–2 sessions)
- **6.1 Strategy (Opus)**
  - Install the claude-seo plugin, after reading its files first.
  - Feed it the business brief.
  - Build 5 topic clusters (printing, mugs and gifts, online apply/jobs, Easypaisa, design services), with question research from Google autocomplete, People Also Ask and YouTube autocomplete (including Roman Urdu).
- **6.2 Pipeline**
  - A project `blog-pipeline` skill: research → brief → draft (question-style H2s, a 40–60 word answer under each, Peshawar context) → saved as a **draft** in Sanity → 🗣 Rahid reviews and publishes.
  - Produce the first 10 post briefs and 3 drafts.
  - Set up Search Console (🗣 Rahid verifies the domain).

### Phase 7: Quality gate and launch (1 session)
- Hallmark `sloplint`, the `anti-slop-gate` and `contrast-gate`.
- Lighthouse mobile scores ≥90 for performance, SEO and accessibility.
- Rich Results Test and Schema Validator.
- Check every WhatsApp link, the Urdu right-to-left layout at 375 px, and the `/admin` publish flow from end to end.
- Vercel preview → 🗣 Rahid approves → production. The custom domain comes later.

### Phase 8: Ongoing
- A weekly SEO/AEO review as a scheduled task (Search Console data, refreshing posts that are slipping).
- 1–2 posts a week through the pipeline.
- Monthly Business Profile posts and review requests.

## Verification
- `npm run build` and `npm run lint` pass after each phase; a commit per sub-phase.
- Per page:
  - `node ~/.claude/skills/hallmark/scripts/sloplint.mjs <file>` and `anti-slop-gate.mjs` pass.
  - REA `compare_web_screenshots` shows the old vs new site.
- Chrome check at 375 px and 1440 px in English and Urdu: WhatsApp pre-filled messages open correctly; the map loads only when tapped.
- Blog: a test post created in `/admin` shows up on `/blog`, with valid Article schema; a draft with a future `publishedAt` stays hidden.
- Rich Results Test passes for LocalBusiness and Article; the sitemap lists every page and post.

## Accepted risks (Rahid's decisions)
- **Easypaisa without an agent account:** reduced by careful wording and no logo. Registering as a retailer is recommended.
- **Vercel free plan for a commercial site:** the code stays portable, so moving to Cloudflare Pages is a 1-session job.
