# SEO and AEO topic clusters (Phase 6.1)

Written 2026-12-22. Facts, prices and claims come only from `docs/business-brief.md`. The raw suggestions behind this are in `docs/seo/research-2026-12-22.md`.

## 1. How this was done, and what it can and cannot tell us

| Step | What I did | Limit |
|---|---|---|
| Question mining | Google autocomplete (Pakistan, English, 161 queries), YouTube autocomplete (same queries), plus 15 Urdu-script queries. Prefixes "how to", "how much", "what is", "where to", "kitna", "kaise", "kahan". 881 suggestions, no errors. | Autocomplete shows that people type a phrase. It gives **no search volumes**. Many suggestions are from India, the US and other countries and are dropped as noise. |
| SERP check | 5 web searches on the core local and topic queries. | The search tool does not return "People also ask" boxes, so **PAA was not captured**. Questions below are tagged `autocomplete`, `youtube` or `inferred`. Nothing is tagged `live PAA`. |
| Clustering | Grouped by service and intent, using the plugin's hub-and-spoke method by hand. | No SERP-overlap scoring and no difficulty numbers. Search Console after launch is the real check. |

No numbers in this file are search volumes or rankings. None should be quoted on the site.

## 2. Findings that shape the plan

1. **Local competition on the web is thin.** Searches for mug printing, panaflex and visiting cards in Peshawar and Sufaid Dheri returned no shop websites from Peshawar, only old news stories, marketplace ads and directories. "In Peshawar" queries are winnable. They are decided mostly by the Google Business Profile and the service pages, not by blog posts.
2. **Online apply is the biggest content opportunity.** Demand is large and specific: ETEA, KPPSC, FPSC, KP Police variants (jail, excise, motorway, CTD), Pak Army registration, domicile, NTS, university admissions. The results are official portals plus national guide sites (gotest.com.pk, ilmkidunya, pakadmissions). **None is a local shop, and none is written around "what to bring".** That is the gap, and it matches the Rs 500 service.
3. **Roman Urdu is how people type; Urdu script barely shows up.** "Kaise", "ka tarika", "karne ka tarika", "banwana" appear all over autocomplete (for example "etea online apply kaise kare", "fpsc online apply karne ka tarika", "easypaisa account kholne ka tarika", "cv banwana hai", "logo kaise design kare"). In Urdu script, autocomplete returned almost nothing for the local and service terms. So Urdu-script posts will mainly serve the `/ur` readers, sharing on WhatsApp and AI answers, not Google search. Roman Urdu posts are worth writing for the how-to topics.
4. **Many suggestions are not customers.** "Mug printing machine price", "how to start a mug printing business", "pvc card printer price", "how to design a logo in Illustrator" come from people who want to make the product themselves. Excluded.
5. **Easypaisa is high demand and high risk.** Demand is mostly account help (PIN reset, account opening, blocked account) and charges. The shop does not offer account services, and PIN-reset instructions are what scammers imitate. The August 2026 "2% fee" rumour and the official denial, plus two official schedules that differ, show that anything written about charges goes stale or wrong. Policy in section 4.
6. **Pricing questions are common in every cluster** ("how much", "price in pakistan", "kitna"). The brief has real starting prices for most services, so a short, honest answer with a "from" price is the strongest asset the shop has.

## 3. The five clusters

Each cluster's **hub** is an existing page. Posts are **spokes**: each links up to its hub, and the hub links down. The plugin's 2,500 to 4,000 word pillar guideline is for large publishers. For a shop site, a post should be **400 to 800 words**: a 40 to 60 word answer under each question heading, the facts, what to bring or send, one link to the service, and the WhatsApp button.

Language key: **EN** English, **RU** Roman Urdu (shows under `/en/blog`), **UR** Urdu script (shows under `/ur/blog`).

### Cluster A. Online apply and jobs (priority 1)
Hub: `/online-apply`. Service: Rs 500 per application plus the official fee. Intent: informational, close to a purchase.

| Question (post title) | Source | Lang | Links to |
|---|---|---|---|
| What documents do I need to apply for ETEA online? | autocomplete ("etea online apply kaise kare") | EN, RU | `/online-apply` |
| KP Police jobs online apply: what to bring and how it works | autocomplete (police, jail, excise, motorway, CTD) | EN, RU | `/online-apply` |
| KPPSC online apply: documents and the usual steps | autocomplete ("kppsc online apply karne ka tarika") | EN, RU | `/online-apply` |
| FPSC online apply karne ka tarika | autocomplete (YouTube and Google) | RU | `/online-apply` |
| Pak Army online registration: what you need before you start | autocomplete | EN | `/online-apply` |
| Domicile online apply in Peshawar: documents checklist | autocomplete ("domicile online apply peshawar") | EN, UR | `/online-apply` |
| Why you need your own phone number and email for any online form | brief fact (the portal sends codes and results to them) | EN, UR | `/online-apply`, `/contact` |
| Is it safe to give your CNIC to a form-filling shop? | inferred | EN, UR | `/online-apply`, `/about` |

Rules: **no dates, no fees, no deadlines** in posts (they change every cycle). Point to the official portal for those, and say the official fee is paid separately. Posts stay evergreen ("documents to bring") and the `updatedAt` date shows when they were last checked. The "is it safe" post needs Rahid to confirm the real privacy practices first (section 6), because "maintain privacy" is the shop's main promise.

### Cluster B. Printing (priority 2)
Hub: `/services` (and each service page). Intent: commercial, price-led.

| Question | Source | Lang | Links to |
|---|---|---|---|
| How much does visiting card printing cost in Peshawar? | autocomplete ("visiting card price in pakistan", "100 / 500 visiting card price") | EN, RU | `/services/business-cards` |
| PVC card or simple ID card: which do you need, and what does each cost? | autocomplete ("pvc id card price in pakistan") | EN | `/services/id-cards` |
| How much does panaflex printing cost per square foot? | autocomplete ("flex printing price per sq ft", "...in pakistan") | EN, RU | `/services/panaflex` |
| Document printing rates: black and white, both sides, and colour | autocomplete ("how much does document printing cost") | EN | `/services/document-printing` |
| What to send us for a letterhead, flyer or poster | inferred | EN | the three service pages |

Held: panaflex and document printing wait for Rahid to confirm the units (section 6). Flyers, letterhead and posters have no price, so those posts say "ask for a price on WhatsApp".

### Cluster C. Mugs and gifts (priority 3)
Hub: `/services/mugs`. Intent: commercial and gift. Pickup only, no delivery, no cash on delivery.

| Question | Source | Lang | Links to |
|---|---|---|---|
| How much does mug printing cost in Peshawar? | autocomplete ("mug printing in peshawar", "customized mug price in pakistan") | EN, RU | `/services/mugs` |
| What is a magic mug, and how does the picture appear? | autocomplete + YouTube ("magic mug printing price", "...process") | EN | `/services/mugs` |
| Which photo works best for a printed mug? | inferred from "mug photo printing" | EN | `/services/mugs` |
| Custom mug gift ideas for birthdays | autocomplete ("birthday gift shop in peshawar", "custom mug design birthday") | EN | `/services/mugs` |

### Cluster D. Easypaisa (priority 4, careful)
Hub: `/easypaisa`. Use the plan's safe wording: no logo, no "agent" or "authorized", the "independent shop, not a bank" line, never ask for PIN or OTP, link the official source.

| Question | Source | Lang | Links to |
|---|---|---|---|
| Where to find Easypaisa's official charges, and what the shop charges | autocomplete (charges are the most typed Easypaisa topic) | EN, RU | `/easypaisa` |
| How do I send money from Easypaisa to a bank account? | autocomplete | EN, RU | `/easypaisa` |
| Easypaisa fraud: where to complain (helpline 3737, 042-111-003-737, sunwai.sbp.org.pk) | autocomplete ("easypaisa fraud complaint number") | EN, UR | `/easypaisa` |
| Never share your PIN or OTP: how Easypaisa scams work | inferred | EN, UR | `/easypaisa` |

**Not written:** PIN reset, blocked accounts, opening an account, promo codes. They are not the shop's service, they go stale, and they attract scam traffic. Charges are never quoted as a number. The post says where the official schedule is and that the shop adds nothing beyond the official charge, once Rahid confirms that.

### Cluster E. Design and documents (priority 5)
Hub: `/design`, plus `/services/cv-resume` and `/services/composing`. Design is delivered as digital files on WhatsApp or email **anywhere in Pakistan**, so this is the one cluster that can bring customers from outside Peshawar.

| Question | Source | Lang | Links to |
|---|---|---|---|
| How much does a logo cost in Pakistan? | autocomplete ("logo design price in pakistan") | EN, RU | `/design` |
| How much should a social media post design cost? | autocomplete ("social media post design price in pakistan") | EN | `/design` |
| How to write a CV for a job in Pakistan | autocomplete ("cv design in pakistan", "cv banwana hai") | EN, RU | `/services/cv-resume` |
| Urdu composing: InPage or Word? | autocomplete ("inpage urdu composing", "inpage to word") | EN, UR | `/services/composing` |
| Do I need a Facebook page for my shop? | autocomplete ("facebook page create for business", "facebook page kaise create karein") | EN, RU | `/design` (12 Facebook posts, Rs 4,500) |
| Logo kaise banwayen | autocomplete (many "logo ... kaise" forms) | RU | `/design` |

The logo and social-post price posts quote only the shop's own prices (Rs 2,500 with 2 rounds of changes; Rs 2,500 for 6 posts). Do not cite other sellers' prices: the figures I found were blog guesses, not verified.

## 4. Cross-links and one bundle

- **Job seekers need three things:** a CV (E), an online application (A), and printed documents or ID photos (B). The CV post, the documents-to-bring posts and the document printing post should link to each other. This is the cross-cluster link per post (0 to 1 is the plugin's guideline; here it is deliberate).
- Every post links to its hub service page, shows the WhatsApp button and the related-service block (already built into posts through the `relatedService` field), and links to 2 or 3 posts in its own cluster.
- No post goes live without the hub it links to being accurate, because the post will send people there.

## 5. What blog posts will not do

- "Near me" and "in Peshawar" shop searches are won by the **Google Business Profile**, the LocalBusiness data and consistent name, address and phone. That is not a blog job. The profile link is still TBD in the brief.
- No year-stamped titles ("2026"). They age. Use the `updatedAt` date.
- No invented customer stories, review counts or "best in Peshawar" claims.

## 6. Decisions and facts needed from Rahid before drafts (Phase 6.2)

1. Panaflex: is Rs 60 **per square foot**? (blocks the panaflex post)
2. Document printing: what unit are Rs 10, 15 and 30 for (a page, a side)? (blocks that post)
3. Online apply privacy: what do you actually do with a customer's CNIC and documents (for example delete files after, keep nothing)? Only what is true goes in the "is it safe" post.
4. Easypaisa: does the shop charge anything on top of Easypaisa's official charge? And the exact official charges page URL.
5. Language mix: write English plus Roman Urdu for how-to posts, and Urdu script only for the shortlist marked UR? (my recommendation)
6. Google Business Profile link, so it can go in the author and About data.

## 7. Plugin review: claude-seo (AgriciDaniel, MIT)

I cloned it (about 12 MB, 647 files, commit `f599db7`) to a scratch folder and read the install scripts, the hooks, the cluster, plan and content skills, the privacy file, and every network host named in the scripts.

- **Safe to read and use.** No telemetry. No hidden hosts: the hosts are Google APIs, DataForSEO, Bing, PostHog, Common Crawl, IndexNow and similar named services. Its hooks are protective (block reads of its own credential store, cost-gate paid APIs, validate schema), not collecting.
- **Not installed**, because this phase does not need it and it would add hooks and 20 Python packages: it runs a Python hook on **every** file read and write, needs Python 3.11 to 3.14 (this machine has 3.12.0rc3, a release candidate) and heavy packages (playwright, weasyprint, matplotlib, Google clients). Its strength is live data (Search Console, GA4, DataForSEO) that does not exist yet.
- **What I used:** the method from its `seo-cluster` and `seo-plan` skills, by hand.
- **When to install:** Phase 8, once Search Console has data, and then only the markdown skills (`seo-cluster`, `seo-content-brief`, `seo-geo`, `seo-local`), without its hooks. Ask Rahid first.
- The scratch clone stays outside the project and can be deleted.
