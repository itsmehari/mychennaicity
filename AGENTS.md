<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

## Database (Neon) and env

- **`DATABASE_URL`** is required for Drizzle, seeds, and server components that query the DB. Never commit real values; `.env.local` and `secrets/database.local.env` are gitignored (see `.gitignore`).
- **Local reference file:** `secrets/database.local.env` — optional backup URI for this repo. Scripts load it **before** `.env.local`; **Next.js** still needs `DATABASE_URL` in **`.env.local`** (or the shell) for `next dev` / `next build` unless you export it another way.
- **Production:** set `DATABASE_URL` in **Vercel → Settings → Environment Variables** for Production (and Preview if desired), then redeploy.
- **Full checklist:** `docs/DATABASE_AND_VERCEL.md`.
- If a user pastes a live connection string in chat, advise **rotating** the Neon password and updating Vercel + local secrets.

## Canonical public site URL

- **Live site:** `https://mychennaicity.in` — **never** `mychennaicity.com` or other TLDs in copy, links, canonicals, sitemaps, or JSON-LD.
- **`NEXT_PUBLIC_SITE_URL`** on Vercel Production must be `https://mychennaicity.in` (no trailing slash). `getSiteUrl()` forces this origin on Vercel production even if the env var is wrong.
- Wrong hosts (`www.mychennaicity.in`, `*.mychennaicity.com`, etc.) 308 to the apex `.in` via middleware.

## Optional: Google site verification (Search Console)

- **`NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION`** — paste the **content** value from GSC’s HTML tag method (not the full tag). Next.js `metadata.verification.google` in `src/app/layout.tsx` will emit the meta tag. Set in Vercel for Production (and Preview if you verify preview hosts separately).

## Learnings from project chats (read before large tasks)

Full narrative, agent habits, and **SOPs** (DB deploy, live empty home, ads/legal, seeds, browser handoffs): **`docs/AGENT_LEARNINGS_AND_SOPS.md`**.

**Site modals (campaign / top-story / WhatsApp):** **`docs/SITE_MODAL_SYSTEM.md`** — `data-site-cta`, homepage auto + session cap, flag `NEXT_PUBLIC_SITE_MODAL_AUTO`.

**Chennai local events (add / seed / hub UI):** read **`docs/prompts/ADD_CHENNAI_EVENT.md`** and **`docs/CHENNAI_EVENTS.md`**; Cursor rule **`.cursor/rules/chennai-events.mdc`** applies to event routes, components, and `scripts/seed-event-*.ts`. Musician season sheets live at **`/music/artist`** and **`/music/artist/[slug]`** (`src/content/music/`). Chennai dates are still event rows. Layout for every artist: **`docs/prompts/MUSIC_ARTIST_PAGE.md`** and **`.cursor/rules/music-artist-pages.mdc`**.

**Chennai classifieds (post / seed / growth):** hub **`/chennai-classifieds`**; supply **`/advertise/classifieds`** (+ Tamil); SEO guide **`/guides/post-classified-ad-chennai`**; PRD **`docs/CHENNAI_CLASSIFIEDS_GROWTH_PRD.md`**. Unnamed hirer wanted posts → classifieds `services`; named employer → jobs. SOP M for phone gate and privacy takedown.

**PG, hostel, and homestay listings:** hubs **`/chennai-stays`**, **`/chennai-pg`**, **`/chennai-hostels`**, **`/chennai-homestays`**. Owner WhatsApp doors **`/list-a-pg-in-chennai`**, **`/list-a-hostel-in-chennai`**, **`/list-a-homestay-in-chennai`**, **`/list-a-stay-in-chennai`**. Table `stay_listings`. Phone gate `POST /api/stays/reveal-phone`. First listing: `/chennai-pg/vr-premium-mens-pg-ramapuram`. SOP Q in `docs/AGENT_LEARNINGS_AND_SOPS.md`.

**Compulsive / connective hubs (calculators, quizzes, culture desks):** registry **`src/content/compulsive/index.ts`** — Wave A–F paths (F = power/feeder, Metro Water, auto fare, dengue week, flood street-score), sitemap wiring, Disclaimer + AI fine print on money/civic pages. Tamil twins (`-tamil` + `hreflang`): today / afford / which-Chennai / petrol / AC / property-tax / slang / PG. Time-boxed weekend watch pin: `WeekendWatchPin` on home tools strip + `/chennai-today` (EN/TA). Event submit: `/chennai-local-events/submit` (draft + IP rate limit).

**TN Plus Two education desk (Waves A–E in repo):** hub **`/guides/tn-plus-two`**, textbooks, science/commerce/after-12th, M1/M2, Tamil twins. **Production HEAD 404 as of 2026-09-12** — do not claim live until deploy. Plan: **`.cursor/plans/tn-plus-two-education-desk.plan.md`**. Rule: **`.cursor/rules/tn-plus-two-education.mdc`**. Do not rehost Tamil Nadu textbooks; do not clone the print booklet as one article.

**Sibling city, Bengaluru:** the whole briefing is **`docs/prompts/mybanglore-pack/`**. Move that folder. Copy `drop-in/` onto the new project root. Host lock is **https://mybanglore.in**. Append later Bengaluru decisions to `SESSION_RECORD.md` in the pack. Do not implement the PHP site inside this Next.js repo.

**University of Madras exam lookup:** `/madras-university-exam-timetable-2026` (B.Sc. overview, course pages, date pages, `/markdown` twins). Data is the official November 2026 B.Sc. / B.C.A. PDF. Do not guess a missing paper code. The university file wins. Jobs, classifieds, and the WhatsApp join form come after the lookup.

**TN Council of Ministers desk (in repo):** roster hub **`/guides/tn-council-of-ministers`** — 35 ministers (May 2026, Lok Bhavan PR 40), minister pages, department lookup, Chennai shelf, IAS links, Tamil twin **`/guides/tn-council-of-ministers-tamil`**. Confirm production HEAD 200 after deploy. Public sitemap lists hubs + IAS shelf; minister pages are `noindex`. Plan: **`.cursor/plans/tn-council-of-ministers.plan.md`**. Rule: **`.cursor/rules/tn-government-desk.mdc`**. News: `db:seed:tn-cabinet-expansion-may-2026(:live)`.

**Activity capture + news ops:** **`.cursor/rules/activity-capture-and-news-ops.mdc`** (always on) — write new habits into existing docs; news Disclaimer + AI fine print; see SOP I / SOP J in `docs/AGENT_LEARNINGS_AND_SOPS.md`.

**Partner ads (rotator):** data in **`src/lib/partner-ads.ts`**; UI is `<PageAdSlot />` / `<SiteWideAdBand />` — SOP K in AGENT_LEARNINGS. Distinct from IAB `src/ads/` and `AdvertisePanel`. Do not paste one-off partner cards on pages.

**Paid business listings:** standalone `/business-profile/[slug]` (Visu Iyer is the first ₹365 page). No partner band, no AdSense script, no invented street, fee, or expiry. One footer line to `/contact#advertise`. SOP N in AGENT_LEARNINGS.

**Admin login:** `/super-admin` email + password. The same form accepts `SUPER_ADMIN_EMAIL` / `SUPER_ADMIN_PASSWORD_HASH` and the existing `ADMIN_EMAIL` / `ADMIN_PASSWORD_HASH`. `/admin` and `/login` redirect there. Never commit the password.

**Super-admin analytics:** `/super-admin` is the only desk. Page views, call / WhatsApp clicks, and partner banner clicks live in `content_engagement_events`. Job views (`?desk=jobs`) filters, pages, click-opens a row, and CSV-exports like the WhatsApp queue. Gated job Call buttons store enquirer mobiles in `job_phone_reveals` — desk **`/super-admin/job-call-requests`** (`drizzle/0018_job_phone_reveals.sql`). The same shell publishes articles, jobs, event listings, classifieds, the WhatsApp queue, and classified contact requests. SOP O in `docs/AGENT_LEARNINGS_AND_SOPS.md`. Never commit the password.

**Jobs admin + hygiene:** `/super-admin/jobs` (same desk login). Public listings hide expired `valid_through`. Close stale rows with `npm run db:jobs:close-stale` or **Close expired**. SOP L in AGENT_LEARNINGS. Do not invent employer phones or JobPosting salary. Featured roles are a dated list in `src/content/jobs/featured-job-campaigns.ts` plus paid boosts in `job_featured_boosts` (SOP L item 8). Employer plans: `/job-posting-plans-in-chennai` and `/job-posting-plans-in-chennai-tamil` (SOP L item 16). After a free post goes live, copy “Boost this role for ₹49” from the job edit page.

**WhatsApp number watch:** public list **`/whatsapp-group-spammers-chennai-tamilnadu`** (one indexable URL per number). First row: 7010095990, Visanka, tag annoyance. The August flood file `/chennai-whatsapp-spammers` stays noindex. SOP R in `docs/AGENT_LEARNINGS_AND_SOPS.md`.

**WhatsApp group join:** public CTAs use `whatsappCommunityJoinHref()` / `waLink('request')` → `/whatsapp-community/join`. The invite stays in `WHATSAPP_COMMUNITY_INVITE_URL`. After the form, the required step messages the desk; the invite is sent only as a reply in that chat. Admin Message is reply-first, capped, no invite in the text. Queue: `/super-admin/whatsapp-join-requests`. System: `docs/strategy-marketing/WHATSAPP-COMMUNITY-SYSTEM.md`. Record: `docs/strategy-marketing/WHATSAPP-GROUPS.md`. Indian mobiles only. Do not put join requests or `chat.whatsapp.com` on public pages.

**Free posting:** public post buttons are `wa.me` to `WHATSAPP_BUSINESS_E164` with a `[MyChennaiCity]` starter. Hub `/post-free`. Anonymous visitors to old post URLs see a noindex handoff. SOP P in `docs/AGENT_LEARNINGS_AND_SOPS.md`.

**Non-negotiables in short:**

- Keep **plan todos** in `.cursor/plans/` aligned with reality when the user tracks work there.
- **Plain, Chennai-first** copy on public hubs when the user asks to avoid “markety” internal labels.
- **No fake JSON-LD** for mock data; match schema to real, stable rows.
- **Production DB:** after env or schema changes, **redeploy Vercel**; use `docs/DATABASE_AND_VERCEL.md` for push/seed/check-live flows.
- **Host move (Vercel → MilesWeb):** follow `docs/MIGRATE_VERCEL_TO_MILESWEB.md`. Keep the live site on Vercel until MilesWeb staging is proven. Keep Neon. Switch BigRock A/www last.
- **Secrets:** never commit; rotate if exposed in chat.
- **Browser steps** (GitHub/Vercel/registrar/Neon): coordinate with the user—they log in, then automate or guide the next clicks.
- **Capture activities:** after substantive work (publish, new editorial habit, ops change), update existing docs — `docs/AGENT_LEARNINGS_AND_SOPS.md`, matching prompts, and `.cursor/rules/` — do not leave rules only in chat. See `.cursor/rules/activity-capture-and-news-ops.mdc`.
- **News publish:** Disclaimer + separate AI-assisted fine print on every article (see AGENT_LEARNINGS SOP I / news ops rule).
