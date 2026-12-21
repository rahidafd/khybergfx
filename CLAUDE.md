# Khyber Graphics website

Website for Khyber Graphics, a printing and design shop in Sufaid Dheri, Peshawar. Live at https://khybergfx.vercel.app/.

## Start of every session
1. Read `docs/PROGRESS.md` to see which sub-phase is next.
2. Read `docs/business-brief.md` before writing any copy, prices or claims.
3. Work on one sub-phase only. Before stopping, update `docs/PROGRESS.md` and commit.

The full plan is in `docs/PLAN.md` (a copy of `~/.claude/plans/bonjour-yeah-hey-claude-breezy-wirth-of-b1910be2-b8a0-443e-bd1d-58127e6d63d3.md`).

## Commits
- Author every commit as `Rahid Ullah <rahidullahafd111@gmail.com>`. The repo-local git config already sets this.
- Don't add `Co-Authored-By: Claude` or other Claude attribution lines to commits or PRs.
- Work on a branch per phase (for example `phase-0/setup`), not straight on `main`.

## Rebuild in progress (Phase 3 on)
- The Next.js app lives in `src/` (App Router under `src/app/[locale]/`, translations in `messages/`, facts in `src/lib/business.ts`). Run `npm run dev` and open `http://localhost:3000`.
- It is Next.js 16.5, newer than most docs: read `AGENTS.md` and `node_modules/next/dist/docs/` before writing Next.js code.
- Until launch, `main` still serves the old page below. Ask Rahid before merging the rebuild into `main`.

## Current live stack (before the rebuild)
- One static file, `khyber-graphics.html`, with inline CSS and JS, Google Fonts (Great Vibes, Montserrat, Poppins) and the logo embedded as base64.
- `assets/services/services-a.png` and `services-b.png` are AI-generated image sheets (3×4 grid). They are illustrations, not photos of real work.
- Vercel serves it as `index.html`. There is no build step.
- Preview locally: `python -m http.server 8000`, then open `http://localhost:8000/khyber-graphics.html`.

## Target stack (Phase 3)
- Next.js (App Router), rebuilt from scratch. Keep the WhatsApp order-form logic (it sends to `wa.me/923329307788`).
- English and Urdu, with a proper right-to-left layout for Urdu.
- Sanity Studio embedded at `/admin` for the blog.
- Keep the code portable away from Vercel (no Vercel-only APIs), so it can move to Cloudflare Pages.

## Rules for content
- The same name, address and phone everywhere (see `docs/business-brief.md`).
- Stock or generated images are decoration only. Never present them as "our work".
- Easypaisa: no logo, no "agent" or "authorized" wording, and include the "independent shop, not a bank" disclaimer. See the plan for the exact safe wording.
- Never add made-up reviews, ratings or customer counts.

## Design pipeline
Use the global `website-redesign` skill. Design notes go in `design/` (`study.md`, `audit.md`).
