# Progress

Update this file and commit before ending every session.

## Status
| Sub-phase | State | Notes |
|---|---|---|
| 0.1 Set up the project | Done | Branch `phase-0/setup`. Notes files written, GitHub push works, Vercel linked. |
| 0.2 Study (REA) | Not started | Needs a fresh session with the `rea` MCP loaded. |
| 0.3 Audit | Not started | |
| 1 Business brief with Rahid | Not started | |
| 2–8 | Not started | See the plan. |

## Findings from 0.1 (2026-12-21)
- **Stack:** one static HTML file (`khyber-graphics.html`, 352 lines, about 186 KB with the logo inlined as base64). No framework, no `package.json`, no build step. So the plan's "rebuild in Next.js" path applies, not a migration.
- **Sections on the current page:** hero, 11 services (flyers and brochures, letterhead and business cards, posters, mugs, document printing, ID cards, panaflex, CV, composing, online apply, digital marketing), 4 order steps, "Why us" (4 points), WhatsApp order form, "Find our shop".
- **Worth keeping:** the WhatsApp form logic, the service list, the title and meta description wording, the canonical tag, and the reduced-motion handling.
- **Images:** two AI-generated sheets of about 2.3 MB each. They should be replaced (they are what makes the site look AI-made).
- **Git:** commits are authored as Rahid Ullah. The earlier history already uses the same identity.

## Next steps
1. ~~Link Vercel.~~ Done on 2026-12-21: linked to `rahidullahafd111-5255s-projects/khybergfx` (`.vercel/` and `.env.local` are gitignored and stay local).
2. ~~Rahid: approve the first push to GitHub.~~ Done on 2026-12-21: branch `phase-0/setup` is pushed and GitHub sign-in is saved. If the browser sign-in fails again, use `git -c credential.gitHubAuthModes=device -c credential.guiPrompt=false push`, which prints the device code in the terminal.
3. Start 0.2 in a fresh session.
