# Chennai local events — product, UI, and ops

**Routes:** `/chennai-local-events` (hub) · `/chennai-local-events/[slug]` (detail)

**Domain code:** `src/domains/events/` · **Seeds:** `scripts/seed-event-*.ts`

For **how to add a new event to production**, start with **[`docs/prompts/ADD_CHENNAI_EVENT.md`](prompts/ADD_CHENNAI_EVENT.md)** (agent/user checklist + copy-paste prompt). Cursor also loads [`.cursor/rules/chennai-events.mdc`](../.cursor/rules/chennai-events.mdc) when working on event files.

---

## 1. Data model (`events` table)

| Column | Notes |
|--------|--------|
| `slug` | Unique per `city_id`; URL segment. Lowercase, hyphenated, stable. |
| `title` | H1 and JSON-LD `name`. |
| `description` | Markdown prose on standard detail pages. Use `**Organiser:**` or `**X** presents` if organiser should appear in UI/JSON-LD. |
| `starts_at` / `ends_at` | `timestamptz`; store UTC instants that match **IST** wall times. |
| `all_day` | When true, calendar + display use date-only formatting. |
| `venue_name`, `venue_address`, `locality_label` | Location card, maps link, hub card venue line. |
| `status` | Public site only shows `scheduled` with `COALESCE(ends_at, starts_at) >= now()`. |
| `featured` | Hub “Featured” row + filter chip. |
| `presentation_key` + `content_ref` | Optional rich layout (`festival_rich` + bundle under `src/content/special-events/`). |

There is **no** `organizer`, `category`, `price`, or `image_url` column yet — UI infers tags and images from content (see below).

Indexation rules: [`CONTENT_ARCHITECTURE.md`](CONTENT_ARCHITECTURE.md#events-and-jobs-public-indexation).

---

## 2. Hub listing UI (2026-08)

**Goal:** listings and answer copy above the fold; ads / WhatsApp / advertise below.

| Piece | Path |
|-------|------|
| Page | `src/app/(public)/chennai-local-events/page.tsx` |
| Hero (answer + Next up + jumps) | `src/components/events/events-hub-hero.tsx` |
| Listing (client filter) | `src/components/events/events-hub-listing.tsx` |
| Card | `src/components/events/event-hub-card.tsx` |
| Card data / tags | `src/lib/events/event-hub-helpers.ts` |
| AEO strip (below grid) | `src/components/events/events-hub-aeo-strip.tsx` |
| Plain digest | `src/components/events/events-hub-this-week-digest.tsx` |
| Styles | `src/styles/events-hub.css` |

**Above-the-fold order:** breadcrumbs → hero (H1, direct answer, jump links, Next up) → Browse listings (`#browse-events`) with sticky category chips.

**Below fold:** plain digest → AEO facts → FAQ → planning → ads / WhatsApp / advertise / community.

**Behaviour:**

- DB rows → discovery cards; empty state points to Contact → Local events.
- Category chips: All, Festivals, Culture & arts, Community, Business & talks, Featured.
- Card image from festival rich gallery/OG or registered poster (`event-poster-image.ts`); else no image.
- **Lead pin:** `HUB_LEAD_EVENT_SLUGS` in `event-hub-helpers.ts` sorts those slugs first on the browse grid, in Next up, and in the Local events menu. The rest of Next up stays in start-time order. Drop the slug after the run.
- Status line: **See details** (on-site). No fake “Free” pricing.
- Dynamic `generateMetadata` includes live upcoming count when available.

---

## 3. Event detail UI (2026-06)

| Layout | When | Main component |
|--------|------|----------------|
| Standard | `presentation_key` is null | `src/components/events/event-detail-standard.tsx` |
| Festival rich | e.g. `festival_rich` | `src/components/events/special/festival-rich-event-detail.tsx` |

**Standard detail additions:**

| Piece | Path |
|-------|------|
| Summary card, location, CTAs, audience | `src/components/events/event-detail-parts.tsx` |
| Mobile sticky actions (share, calendar, directions) | `src/components/events/event-mobile-actions.tsx` |
| Share (Web Share API + copy fallback) | `src/components/events/event-share-button.tsx` |
| Maps / calendar / organiser parse | `src/lib/events/event-detail-helpers.ts` |
| Description + detected tables | `src/components/events/event-description.tsx` · `src/lib/events/detect-event-tables.ts` |
| Styles | `src/styles/event-detail.css` |

**Schedule tables (standard detail):** the stored `description` stays as printed. At render time, `splitEventDescription` upgrades a run of two or more matching lines into a responsive table: timed slots (`5:30–6:00 PM — …`), labelled facts (`**Violin:** …`), venue Day 1 / Day 2 lines, dated programme cards, or a written GFM table. A mixed run stays a list. Phone layout stacks each row; wide layout keeps columns. Do not rewrite live descriptions just to draw the table. Rich festival pages keep the day-wise accordion.

**SEO:** `src/lib/seo/event-jsonld.ts` — Event + BreadcrumbList; `organizer` only when parsed from description. Rich festivals: `src/lib/seo/festival-event-jsonld.ts`.

**Post event CTA:** links to `/contact` until a dedicated submit route ships.

---

## 4. Rich festival events (`festival_rich`)

1. Add content bundle: `src/content/special-events/{name}.ts` + register in `src/content/special-events/index.ts`.
2. Seed row with `presentationKey: "festival_rich"`, `contentRef` matching bundle key.
3. Register page in `src/domains/events/presentations/registry.ts` if adding a new presentation key.
4. PDFs / images: prefer `public/documents/...` or allowlisted `next.config.ts` remote hosts.

Reference: `scripts/seed-event-mylapore-panguni-2026.ts`, `src/content/special-events/mylapore-kapali-panguni-2026.ts`.

---

## 5. Seeding and production

### Shared module

`scripts/lib/seed-event-shared.ts` — env load, Chennai `city_id`, idempotent `insertEventIfMissing`, `istToUtcDate()`.

### Per-event scripts

Pattern: `scripts/seed-event-{short-name}.ts` + `package.json` scripts:

```json
"db:seed:event:{name}": "tsx scripts/seed-event-{name}.ts",
"db:seed:event:{name}:live": "tsx scripts/seed-event-{name}.ts --live"
```

### Live checklist

1. Confirm Vercel `DATABASE_URL` target Neon project ([`DATABASE_AND_VERCEL.md`](DATABASE_AND_VERCEL.md)).
2. `vercel env pull .env.production.local --environment=production` (gitignored).
3. `npm run db:seed:event:{name}:live`
4. Verify: `npm run db:check:live` (if events counted) + open live hub and detail URL.
5. **Redeploy Vercel** if you changed code (not required for DB-only inserts on `force-dynamic` routes). A new poster file is not on the live CDN until that deploy.
6. **Private WhatsApp QR:** if the flyer says the group code is private, do not publish that code. Cover it on the self-hosted poster and do not put a `chat.whatsapp.com` link in the description.
7. Optional: companion **news article** seed (see `scripts/seed-edii-tn-ecommerce-training-2026.ts`).
8. New remote images → add host to `next.config.ts` `images.remotePatterns`.

### IST → UTC

Use `istToUtcDate(y, m, d, hour, minute)` from `seed-event-shared.ts`, or explicit ISO with `+05:30` offset. Wrong offsets shift date badges and calendar links.

---

## 6. Existing seed scripts (reference)

| Script | npm (live) |
|--------|------------|
| `seed-event-akshay-sridhar-december-2026.ts` | `db:seed:event:akshay-sridhar:live` (three Mylapore dates; 22 and 23 Dec print a finish; 25 Dec prints 10:15 AM only) |
| `seed-event-indian-dance-festival-mamallapuram-2026.ts` | `db:seed:event:indian-dance-festival-mamallapuram:live` |
| `seed-event-madhuradhwani-lec-dem-series-2026.ts` | `db:seed:event:madhuradhwani-lec-dem:live` |
| `seed-event-awesome-weekend-chennai-december-2026.ts` | `db:seed:event:awesome-weekend-chennai:live` (lead pin in `HUB_LEAD_EVENT_SLUGS`; news twin `db:seed:awesome-weekend-chennai-december-2026:live`) |
| `seed-event-fujifilm-spectrum-chennai-december-2026.ts` | `db:seed:event:fujifilm-spectrum-chennai:live` (news twin `db:seed:fujifilm-spectrum-chennai-december-2026:live`) |
| `seed-event-lions-champions-of-change-2026.ts` | `db:seed:event:lions-champions-of-change:live` |
| `seed-event-mylapore-panguni-2026.ts` | `db:seed:event:mylapore-panguni:live` |
| `seed-event-panguni.ts` | `db:seed:event:panguni:live` |
| `seed-edii-tn-ecommerce-training-2026.ts` | `db:seed:edii-tn-ecommerce-training-2026:live` |
| `seed-event-sj-jananiy-carnatic-august-2026.ts` | `db:seed:event:sj-jananiy-carnatic:live` |
| `seed-event-frangipani-kaber-vasuki-august-2026.ts` | `db:seed:event:frangipani-kaber-vasuki:live` (enriches `ticket9-frangipani-tour-chennai`) |
| `seed-event-sukoon-baithak-adyar-september-2026.ts` | `db:seed:event:sukoon-baithak-adyar:live` |
| `seed-event-tabla-poetry-september-2026.ts` | `db:seed:event:tabla-poetry:live` |
| `seed-event-tn-international-kite-festival-august-2026.ts` | `db:seed:event:tn-international-kite-festival:live` |
| `seed-event-shore-temple-classic-surfing-august-2026.ts` | `db:seed:event:shore-temple-classic-surfing:live` |
| `seed-event-madras-day-chennai-to-madras-august-2026.ts` | `db:seed:event:madras-day-chennai-to-madras:live` |
| `seed-event-made-of-chennai-food-music-festival-august-2026.ts` | `db:seed:event:made-of-chennai-food-music:live` |
| `seed-event-sri-kala-sudha-krishnaashtami-september-2026.ts` | `db:seed:event:sri-kala-sudha-krishnaashtami:live` |
| `seed-event-dharma-rakshana-mahotsava-october-2026.ts` | `db:seed:event:dharma-rakshana-mahotsava:live` |
| `seed-event-idhu-ungal-sothu-property-expo-october-2026.ts` | `db:seed:event:idhu-ungal-sothu-property-expo:live` |
| `seed-event-easwari-startup-peravai-october-2026.ts` | `db:seed:event:easwari-startup-peravai:live` |
| `seed-event-chennai-organic-market-perungudi-october-2026.ts` | `db:seed:event:chennai-organic-market-perungudi:live` |
| `seed-event-folk-arts-parai-workshop-anna-nagar-october-2026.ts` | `db:seed:event:folk-arts-parai-anna-nagar:live` |
| `seed-event-saturangam-tn-childrens-chess-november-2026.ts` | `db:seed:event:saturangam-tn-childrens-chess:live` |
| `seed-event-india-retail-investors-expo-october-2026.ts` | `db:seed:event:india-retail-investors-expo:live` |
| `seed-event-strings-of-rasa-siruseri-november-2026.ts` | `db:seed:event:strings-of-rasa:live` |
| `seed-event-evening-of-classical-excellence-november-2026.ts` | `db:seed:event:classical-excellence:live` |
| `seed-event-naada-inbam-mylai-karthikeyan-november-2026.ts` | `db:seed:event:naada-inbam-mylai-karthikeyan:live` |
| `seed-event-roots-resonance-gems-margazhi-november-2026.ts` | `db:seed:event:roots-resonance-gems-margazhi:live` |
| `seed-event-charumathi-raghuraman-margazhi-2026.ts` | `db:seed:event:charumathi-raghuraman-margazhi:live` (eight Chennai dates; artist page is code, not a DB row) |
| `seed-event-jayanthi-kumaresh-margazhi-2026.ts` | `db:seed:event:jayanthi-kumaresh-margazhi:live` (nine Chennai dates; artist page is code, not a DB row) |
| `seed-event-spoorthi-rao-margazhi-2026.ts` | `db:seed:event:spoorthi-rao-margazhi:live` (sixteen Chennai dates; 3 Dec links the existing Margazhi Maha Utsavam row and is not reseeded; artist page is code, not a DB row) |
| `seed-event-kiran-nivi-margazhi-2026.ts` | `db:seed:event:kiran-nivi-margazhi:live` (eight Chennai dates; Mumbai and the MDND line with no hall stay on the artist page) |
| `seed-event-shruthe-raammohan-margazhi-2026.ts` | `db:seed:event:shruthe-raammohan-margazhi:live` (four timed Chennai dates; 11–13 Dec Chinta prints no clock time and stays on the artist page) |
| `seed-event-subhashree-sivaramakrishna-margazhi-2026.ts` | `db:seed:event:subhashree-sivaramakrishna-margazhi:live` (32 timed Chennai dates; 29 Dec TBA stays on the artist page) |
| `seed-event-tricku-or-murukku-october-2026.ts` | `db:seed:event:tricku-or-murukku:live` |
| `seed-event-gojobsync-mega-job-fair-december-2026.ts` | `db:seed:event:gojobsync-mega-job-fair:live` |
| `seed-event-tiruvallur-farmers-grievance-day-october-2026.ts` | `db:seed:event:tiruvallur-farmers-grievance-day:live` |
| `seed-meetup-chennai-aug-sep-2026.ts` | `db:seed:meetup-chennai-aug-sep:live` (15 Meetup/community rows) |

---

## 7. Music artist pages

**Routes:** `/music/artist` (directory) · `/music/artist/[slug]` (one musician)

**Registry:** `src/content/music/` — add a file under `artists/`, export it from `index.ts`. The directory, sitemap, nav, and event-detail “season sheet” link all read that list.

**Chennai dates** are normal `events` rows. Put `eventSlug` on each concert in the artist file and seed with `upsertEvent` from that file so the hub and the artist page stay the same facts. A date outside Chennai (another city, or a time marked TBD with no hall in the city) stays on the artist page with `eventSlug: null`.

**Do not invent** a fare, a closing time, a street, or a biography the sheet does not print. Calendar end times are three-hour holds and the description says so. Ticket URL only when the sheet names one.

**Poster:** one self-hosted sheet under `public/images/music/`. `getEventPosterImage` uses it for every linked event slug.

**Interlinks:** artist page → each Chennai event, Margazhi desk, festivals calendar. Event detail and the events hub → `/music/artist`. Nav: Local events → Music artists.

**Layout:** every artist uses `ArtistStage` (magazine hero, staggered path, bento, month boards, hall masonry). Do not give one musician a custom page. Guide: [`docs/prompts/MUSIC_ARTIST_PAGE.md`](prompts/MUSIC_ARTIST_PAGE.md). Rule: `.cursor/rules/music-artist-pages.mdc`.

**Search:** title, answer, FAQ, JSON-LD, sitemap, `llms.txt`, and the footer “Music season” link all read the artist registry. A new file under `artists/` is enough. No `Offer` and no calendar-hold `endDate` in the season-sheet schema.

**Sabhas:** `/music/sabha` and `/music/sabha/[slug]`. The spelling is sabha. A hall’s own programme, such as the Music Academy academic sessions, is a file under `sabhas/`. Named concerts stay on the artist sheet or the events calendar. The footer has one “Sabhas” link.

**Season system:** [`docs/MUSIC_SEASON_SYSTEM.md`](MUSIC_SEASON_SYSTEM.md) is the only plan file. It holds the page map, the 24 prompts, the progress lines, and the version log.

## 8. Roadmap (not built)

- DB columns for organiser, category, ticket URL, hero image (would simplify hub cards and JSON-LD).
- Home “Featured events” strip reuse of hub card components (home already has a DB-backed featured strip).

---

## 9. Changelog

| Date | Change |
|------|--------|
| 2026-12-19 | Standard event detail detects tabular description blocks (timed slots, labelled facts, venue Day 1 / Day 2 lines, dated programme cards, GFM tables) and renders a responsive table. Stored markdown stays as printed. |
| 2026-12-19 | Akshay Sridhar Chennai December Music Season 2026 Concert Schedule (Carnatic Vocalist; three Mylapore dates 22–25 Dec 2026; 22 Dec Madhuradhwani at Arkay Convention Center 10 AM–11:25 AM; 23 Dec Kartik Fine Arts at Bharatiya Vidya Bhavan Mini Hall 4 PM–6 PM; 25 Dec Mylapore Fine Arts Club 10:15 AM with no finish; each hall prints a street; no fare or ticket link; spellings kept: Aakarsh Dhilip, Ananthalakshmi, Dandibhotla, Vageesh Nanduri, GMS Lakshmanan, Kattukoil Garden) via `db:seed:event:akshay-sridhar`. Artist page `/music/artist/akshay-sridhar`. Poster `public/images/music/akshay-sridhar-chennai-december-music-season-2026.png`. |
| 2026-12-19 | Indian Dance Festival (Shore Temple, Mamallapuram; 18 Dec 2026–17 Jan 2027; poster 5:30–8:00 PM; tourism page 5:30–8:30 PM; free entry; inauguration card and 19 Dec official line-up) via `db:seed:event:indian-dance-festival-mamallapuram`. Poster `public/images/events/indian-dance-festival-shore-temple-mamallapuram-2026-27.png`. |
| 2026-12-19 | Madhuradhwani / Adi Sankara Fine Arts Lec Dem Series (Arkay Convention Center, Mylapore; header prints daily 31 Dec 2026–5 Jan 2027 at 6:30 pm; five dated cards; 1 Jan is not listed; 4 Jan card prints 4:30–6:30 pm against the 6:30 pm header; poster prints no fare; Rasika.life lists 31 Dec as free) via `db:seed:event:madhuradhwani-lec-dem`. Poster `public/images/events/madhuradhwani-adi-sankara-lec-dem-series-mylapore-december-2026.png`. |
| 2026-12-19 | Awesome Weekend 2026 street music (cover prints 47 venues and 155 shows; six supplied sheets list 31 venues and 114 shows across parks, Metro Blue Line, Ripon Building, Egmore museum, Pondy Bazaar, KNK Road, and four malls; 19–20 Dec; first slot 6:00 AM; last printed slot Rotticious 8:30–9:30 PM Saturday; sheets print no fare; Indulge Express says entry free; DT Next names Pondy Bazaar and Thiruvanmiyur open mics and a Marina finale with no clocks) via `db:seed:event:awesome-weekend-chennai`. News twin `db:seed:awesome-weekend-chennai-december-2026`. Poster `public/images/events/awesome-weekend-chennai-december-2026.jpg`. Lead pin replaces Fujifilm Spectrum. |
| 2026-12-07 | Dr. Subhashree Sivaramakrishna Margazhi 2026 Concert Schedule (cover prints Violin; 33 lines, 7 Dec 2026–10 Jan 2027; each timed line names another artist; 29 Dec Amrithavarshini Global Academy for Carnatic Music at Arkay Convention Center prints TBA and stays on the artist page; 3 Jan prints Dr. V.K. Arun and Vid. Supriya Raja with 7:15 AM and 8:00 AM at Margazhi Sangeetha Upasana, Periyava Kovil, Mylapore, kept as two listings; no fare, finish, street, or ticket link; spellings kept: Shrotovaham, Yananthram, Arangam 360, Arkay Convention Center, Vedantha Desikar, Paddhati) via `db:seed:event:subhashree-sivaramakrishna-margazhi`. Artist page `/music/artist/subhashree-sivaramakrishna`. Poster `public/images/music/subhashree-sivaramakrishna-margazhi-concert-schedule-2026.jpg`. |
| 2026-12-07 | Shruthe Raammohan Margazhi schedule 2026 - 27 (header prints MARGAZHI; script Shruthe, capitals RAAMMOHAN; five lines 11 Dec 2026–17 Jan 2027; 11–13 Dec is one line, Chinta, A Dance Experiments Festival, curator Art Kin Centre, no clock time, so it stays on the artist page; four timed lines: Isai Natya Nataka Vizha solo at Narada Gana Sabha 1:00 PM, Mylapore Festival Tirupugazh group production at Kapali Temple 8:00 PM, Brahma Gana Sabha solo at P S Tag Auditorium 7:30 PM, Yuva Kala Vaibhavam group at Bharat Kalachar 7:15 PM; no dance style, fare, finish, accompanists, street, or ticket link) via `db:seed:event:shruthe-raammohan-margazhi`. Artist page `/music/artist/shruthe-raammohan`. Poster `public/images/music/shruthe-raammohan-margazhi-schedule-2026-27.png`. |
| 2026-12-01 | Subhasree Thanikachalam music season 2026 - 27 (nine lines, 11 Dec 2026–14 Jan 2027; portrait mark `#qfrlive`; no instrument word; only 11 Dec 6.45 pm and 19 Dec 9 am print a start; seven lines stay on the artist page; 11 Dec links the existing Margazhi Maha Utsavam row and is not overwritten; spellings kept: பார'தீ, SAMAVITHA, KALAYANRAMAN, KALAYANARAMAN, THRIUVAIYARU, Padhatti, RKAY Covention, Channaiyil) via `db:seed:event:subhasree-thanikachalam`. Artist page `/music/artist/subhasree-thanikachalam`. Poster `public/images/music/subhasree-thanikachalam-music-season-2026-27.png`. |
| 2026-11-27 | Kiran & Nivi, Sai Sisters, Margazhi Concert Schedule 2026-2027 (eight Chennai lines 14 Dec 2026–5 Jan 2027; 12 Dec NMACC Mumbai at the Cube Auditorium stays off the city calendar; 26 Dec prints MDND — Location TBD and names no hall; no fare, finish, accompanists, or ticket link; spellings kept: Vani mahal, Umadri, Shollinganallur, Sastra Satsangh, Chrompet) via `db:seed:event:kiran-nivi-margazhi:live`. Artist page `/music/artist/sai-sisters-kiran-nivi`. The first address `/music/artist/kiran-nivi` redirects here. Poster `public/images/music/kiran-nivi-margazhi-concert-schedule-2026-27.png`. |
| 2026-11-27 | Spoorthi Rao Margazhi 2026–27 sheet (portrait shows a veena; the sheet does not print a role word; 17 Chennai lines 29 Nov 2026–24 Jan 2027; Kerala, Bangalore, Moodbidri, and Manjakkudi stay off the city calendar; two awards name no hall; 13 Dec SoulFest 10:30 PM hold crosses midnight; no fare, finish, accompanists, or ticket link; spellings kept: Kasargod, Kartik, Vidya Bharathi, Paddhathi, Bangalore, Thumbai) via `db:seed:event:spoorthi-rao-margazhi(:live)`. Artist page `/music/artist/spoorthi-rao`. Poster `public/images/music/spoorthi-rao-margazhi-concert-schedule-2026-27.png`. The 3 Dec line on her sheet prints Youth Hostel Auditorium, Adyar. The existing Margazhi Maha Utsavam row keeps Vaishnavam, Indra Nagar, and free entry and is not overwritten. |
| 2026-11-25 | Music season system is one file, `docs/MUSIC_SEASON_SYSTEM.md` version 1.0. The prompts and the version log live there. |
| 2026-11-25 | Sabhas — spelling is sabha. Hub `/music/sabha`. The Music Academy academic sessions (Kasturi Srinivasan Hall, 16 Dec 2026–1 Jan 2027, presided by Vidushi Dr. Jayanthi Kumaresh, convenor Sri.Sriram V) are the sabha programme at `/music/sabha/music-academy`, not one concert. The events row `music-academy-madras-academic-sessions-december-2026` only points at that page. Sunday row stays printed as 20 Dec 2025. |
| 2026-11-25 | Sreeranjane Kaushik Music season 2025–26 (veena portrait; ten Chennai dates 4 Dec 2025–5 Jan 2026; every row prints a finish, including 30 Dec 10:00 pm–12:00 am at Sudarshan Mahal, Nanganallur; no fare or ticket link; spellings kept: PSBB Millenium, Sree Sarvah, Paddhathi) via `db:seed:event:sreeranjane-kaushik(:live)`. Artist page `/music/artist/sreeranjane-kaushik`. Poster `public/images/music/sreeranjane-kaushik-music-season-2025-26.jpg`. The public events calendar hides rows after they end. |
| 2026-11-25 | Music Academy Madras academic sessions (Kasturi Srinivasan Hall; 16 Dec 2026–1 Jan 2027; presided by Vidushi Dr. Jayanthi Kumaresh; convenor Sri.Sriram V; admission open, first come first served; no fare or street; one row printed “20 Dec 2025”) via `db:seed:event:music-academy-academic-sessions(:live)`. Poster `public/images/events/music-academy-madras-academic-sessions-december-2026.jpg`. |
| 2026-11-25 | Kolkata Padmavathi Saranathan vocal concert (Music Academy Madras 100th Annual Conference; T.T. Krishnamachari Auditorium; Mon 21 Dec 2026, 1:30–3:30 PM printed; violin Visvesh Chandrasekar, mridangam G.S.Nagaraj, ghatam Manjesh Mohanan; no fare or street printed; details www.musicacademymadras.in) via `db:seed:event:kolkata-padmavathi-saranathan(:live)`. Poster `public/images/events/kolkata-padmavathi-saranathan-music-academy-december-2026.png`. |
| 2026-11-25 | Sriranjani Tapasya Santhanagopalan vocal concert (Music Academy Madras 100th Annual Conference; T.T. Krishnamachari Auditorium; Thu 24 Dec 2026, 4:00–6:30 PM printed; violin Kamalakiran Vinjumuri, mridangam Praveen Sparsh, ghatam Vazhappally R.Krishnakumar; daily tickets Ground Floor A–F Rs.3,000, G–N Rs.2,200, Balcony A–I Rs.1,000, J–O Rs.500, GST and entertainment tax included; tickets also valid for the unnamed 6:45–9:15 PM concert; details www.musicacademymadras.in; no street printed) via `db:seed:event:sriranjani-tapasya-santhanagopalan(:live)`. Poster `public/images/events/sriranjani-tapasya-santhanagopalan-music-academy-december-2026.png`. |
| 2026-11-25 | Ramana Balachandran Margazhi Music Season sheet (veena portrait; 13 Chennai sabhas 19 Dec 2026–3 Jan 2027; Hyderabad, Thiruvisanallur, Varanasi, Kolkata, and Mumbai stay off the city calendar; 4 Dec Margazhi Maha Utsavam names no city; 9 Jan Mumbai time TBD; no fare, finish, street, or ticket link printed; calendar hold +3 hours) via `db:seed:event:ramana-balachandran-margazhi(:live)`. Artist page `/music/artist/ramana-balachandran`. Poster `public/images/music/ramana-balachandran-margazhi-concert-schedule-2026-27.png`. |
| 2026-11-25 | Artist page layout is one shared stage for every musician. Guide `docs/prompts/MUSIC_ARTIST_PAGE.md`. Rule `.cursor/rules/music-artist-pages.mdc`. |
| 2026-11-25 | Dr Jayanthi Kumaresh Margazhi sheet (Saraswati veena; nine Chennai dates 9 Dec 2026–3 Jan 2027; Vani Mahal, Music Academy, Mylapore Fine Arts, Charsur, Kalakshetra; 3 Jan with Anil Srinivasan; tickets www.jayanthikumaresh.com/schedule; no fare, finish, or street printed; calendar hold +3 hours) via `db:seed:event:jayanthi-kumaresh-margazhi(:live)`. Artist page `/music/artist/jayanthi-kumaresh`. Poster `public/images/music/jayanthi-kumaresh-margazhi-concert-schedule-2026-27.png`. |
| 2026-11-25 | Naada Inbam memorial nadaswaram (Mylai Karthikeyan, violin B. Ananthakrishnan, mridangam Vijay Ganesh, kanjira S. Sunil Kumar; in memory of Dr (Smt) Andal Ananthanarayanan and Sri V. Ananthanarayanan; Ragasudha Hall, Mylapore; Wed 25 Nov 2026, 6:15 PM; no fare or finish printed; calendar hold to 9:15 PM) via `db:seed:event:naada-inbam-mylai-karthikeyan(:live)`. No poster supplied. |
| 2026-11-21 | Charumathi Raghuraman Margazhi sheet (violin; eight Chennai dates 23 Nov 2026–12 Jan 2027; Hyderabad Sankeertanotsav 4 Jan 2027 time TBD stays off the city calendar; tickets www.charuraghu.com; no fare or finish printed; calendar hold +3 hours) via `db:seed:event:charumathi-raghuraman-margazhi(:live)`. Artist pages `/music/artist` and `/music/artist/charumathi-raghuraman`. The saved poster file is not a valid image, so the page uses her portrait from charuraghu.com: `https://static.wixstatic.com/media/878306_89e45484a0074b3dbed7845e6c272d8b~mv2.jpg`. |
| 2026-11-20 | Roots & Resonance (Gems of Margazhi; Meenu Subbiah / Adithi Ganeshan; M S Subbulakshmi Auditorium, Taramani; Fri–Sun 27–29 Nov 2026; three-day line-up on poster; no time or fare printed; MDND mark only) via `db:seed:event:roots-resonance-gems-margazhi(:live)`. Poster `public/images/events/roots-resonance-gems-margazhi-taramani-november-2026.png`. Deploy poster for CDN. |
| 2026-11-20 | An Evening of Classical Excellence (Yamaha Music India; violinist Nandini and the KM Conservatory Orchestra, named on the AllEvents listing; KM Music Conservatory, Arumbakkam; Wed 25 Nov 2026, 5:00 PM onwards; calendar held to 8:30 PM because no finish is printed; no fare printed; register on AllEvents) via `db:seed:event:classical-excellence(:live)`. Poster `public/images/events/evening-of-classical-excellence-km-music-conservatory-november-2026.png`. Poster is on the live CDN only after this file is deployed. |
| 2026-06-10 | Hub: kynhood-style discovery cards + category filter. Detail: mobile-first summary, sticky actions, share/calendar/maps. Docs + `ADD_CHENNAI_EVENT` prompt + Cursor rule + `seed-event-shared.ts`. |
| 2026-08-10 | Four music listings: Jananiy Carnatic (Narada Gana Sabha), Frangipani/Kaber (enrich Ticket9), Sukoon baithak (Mathsya Adyar), Tabla Poetry (Music Academy Mini Hall). Self-hosted posters + live seeds. |
| 2026-08-10 | Hub overhaul: above-the-fold hero + Next up + browse grid; ads/community CTAs below; sticky filters; dynamic meta; stronger FAQ/AEO. Components: `events-hub-hero.tsx`, `events-hub-aeo-strip.tsx`. |
| 2026-08-10 | Meetup Aug–Sep batch (15 workshops/tech/networking/wellness) + thematic posters + AEO/FAQ meetup copy. |
| 2026-08-15 | TTDC ECR weekend: kite festival (TNIKF, Ocean View, 14–16 Aug) + WSL Shore Temple Classic (12–16 Aug). Companion tourism page `/chennai-tourism/this-weekend-ecr-plan`. Dedicated news `db:seed:tn-international-kite-festival-august-2026(:live)` → `/chennai-local-news/tamil-nadu-international-kite-festival-mamallapuram-august-2026`. |
| 2026-08-15 | Public submit form `/chennai-local-events/submit` — inserts `draft` rows, IP rate limit, IST datetime. Editors must schedule before the hub lists them. |
| 2026-08-21 | Madras Day 2026 Chennai-to-Madras photo exhibition (L Ramachandran, Anna Centenary Library, 22–31 Aug) via `db:seed:event:madras-day-chennai-to-madras(:live)`. Poster `public/images/events/madras-day-chennai-to-madras-photo-exhibition-august-2026.png`. |
| 2026-08-23 | Made of Chennai Food and Music Festival (The Hindu / Casagrand; YMCA Nandanam, 29 Aug, 4 PM onwards) via `db:seed:event:made-of-chennai-food-music(:live)`. Poster `public/images/events/made-of-chennai-food-music-festival-august-2026.png`. |
| 2026-09-13 | Sri Kala Sudha Telugu Association Krishnaashtami & 28th anniversary (Music Academy, TTK Road, 13 Sep 2026, 5:00 PM) via `db:seed:event:sri-kala-sudha-krishnaashtami(:live)`. Poster `public/images/events/sri-kala-sudha-telugu-association-krishnaashtami-september-2026.png`. |
| 2026-09-29 | Dharma Rakshana Mahotsava / Dashamanotsava of Sri Sri Vidyashreesha Tirtha Swamiji (B V Bhavan's Rajaji Vidyashram, Kilpauk, 4 Oct 2026, 4:00–8:00 PM) via `db:seed:event:dharma-rakshana-mahotsava(:live)`. Poster `public/images/events/dharma-rakshana-mahotsava-kilpauk-october-2026.jpg`. |
| 2026-09-30 | Idhu Ungal Sothu Mega Property Expo (ARK Eventz, 18th edition; 10–11 Oct 2026; Arul Murugan Towers, Old Pallavaram, and Swapna Thirumana Maaligai, Urapakkam) via `db:seed:event:idhu-ungal-sothu-property-expo(:live)`. No poster supplied. |
| 2026-09-30 | Chennai Organic Market (OFM / TNIVF marks; Vallalar Sanmargam Arangam, Perungudi; Sunday 11 Oct 2026, 10:00 AM–5:00 PM) via `db:seed:event:chennai-organic-market-perungudi(:live)`. Poster `public/images/events/chennai-organic-market-perungudi-october-2026.jpg`. |
| 2026-09-30 | Student Artists Federation free parai drumming workshop (Anna Nagar Tower Park, Sunday 4 Oct 2026, 11:00 AM–3:00 PM; Mr. Prem Kumar, 97898 49501) via `db:seed:event:folk-arts-parai-anna-nagar(:live)`. Poster `public/images/events/folk-arts-parai-workshop-anna-nagar-october-2026.jpg`. |
| 2026-10-04 | Saturangam 360 — 4th Tamil Nadu State Level Children's Chess Tournament (BVM Global Perungudi; Sunday 15 Nov 2026; reporting 8.30 am, first round 9.00 am; entry not open) via `db:seed:event:saturangam-tn-childrens-chess(:live)`. Poster `public/images/events/saturangam-360-tn-state-childrens-chess-perungudi-november-2026.jpg`. |
| 2026-10-18 | Easwari Startup Peravai (Easwari Engineering College, Bharathi Salai, Ramapuram; 30–31 Oct 2026; visitor pass free, event pass ₹499; seven catalogue sessions) via `db:seed:event:easwari-startup-peravai(:live)`. Poster `public/images/events/easwari-startup-peravai-october-2026.jpg`. Companion news `db:seed:easwari-startup-peravai-october-2026(:live)`. |
| 2026-10-19 | India Retail Investors Expo Season 3 (DFAIRS; D7 Auditorium, IIT Madras Research Park, Taramani; 31 Oct–1 Nov 2026, 10:00 AM–6:30 PM on MeetGrow, session grid to 6:00 PM; MeetGrow passes Gold ₹99 / Diamond ₹699 / Platinum ₹1,399; community code CMNITY100 from WhatsApp, not on the official pages) via `db:seed:event:india-retail-investors-expo(:live)`. |
| 2026-10-25 | Strings of Rasa (Ramana Balachandhran; Mohamad Satak Auditorium, Siruseri; Sun 1 Nov 2026, 5:30 PM; calendar held to 8:30 PM because the poster has no finish time; patron 88389 73850; tickets on MDnD, fare unprinted) via `db:seed:event:strings-of-rasa(:live)`. Poster not on the live CDN until this file is deployed. |
| 2026-10-25 | Tricku or Murukku (Curious Korner; ages 5–12; Sat 31 Oct 2026, 10:00 AM–1:00 PM; hall after RSVP; FOMRRA ₹200 off via the form’s FOMRRA WhatsApp group option; +91 90475 83033) via `db:seed:event:tricku-or-murukku(:live)`. Poster not on the live CDN until this file is deployed. |
| 2026-10-30 | Tiruvallur farmers' welfare grievance day (District Collectorate, Tiruvallur; Fri 30 Oct 2026, 10:00 AM; Agriculture, Horticulture, Animal Husbandry, TNEB and related departments; poster signed S. Kavitha I.A.S., District Collector) via `db:seed:event:tiruvallur-farmers-grievance-day(:live)`. Poster `public/images/events/farmers-grievance-day-meeting-tiruvallur-october-2026.jpg`. Finish time not printed; calendar held to 11:59 PM IST. |
| 2026-11-18 | BNI Vetri — The CRORE MINDSET now Wednesday 9 December 2026, 7:29 AM (rescheduled from 25 Nov / 2 Dec). Same slug. Printed posters still show 25 November. Calendar held to 10:00 AM IST. |
| 2026-11-13 | BNI Vetri — The CRORE MINDSET Business Visitors Day (Chennai; Wed 25 Nov 2026, 7:29 AM; hall and finish time unprinted; calendar held to 10:00 AM IST; enquiries Riyaz Ahamed 77088 37509) via `db:seed:event:bni-vetri-crore-mindset(:live)`. Posters `public/images/events/bni-vetri-crore-mindset-visitors-day-november-2026.jpg` and `bni-vetri-crore-mindset-women-entrepreneurs-november-2026.jpg`. |
| 2026-10-30 | Go JobSync Mega Job Fair (Dr. M.G.R. Educational and Research Institute, Maduravoyal; Sat 12 Dec 2026; hours unprinted so the calendar is all day; poster 500+ companies; note says 25,000+ openings; register page ₹99 vs note ₹100; poster enquiries 90320 73539 and Chandrapalreddyhr@gmail.com; register page also prints 73059 40312) via `db:seed:event:gojobsync-mega-job-fair(:live)`. Poster hides the private WhatsApp QR. Poster not on the live CDN until this file is deployed. Hub “Business & talks” now also matches “job fair” and “career fair”. |
| 2026-11-15 | Organiser answers name `/chennai-local-events/submit` on the hub FAQ, empty Next up, footer, and event-detail post buttons. Searcher passage is the hero “In short” line. |
| 2026-11-14 | Kartik Fine Arts 52nd Year Art Festival evening (K. Bharat Sundar 4:30 PM, Trichur Brothers 6:45 PM; Narada Gana Sabha Main Hall; Mon 7 Dec 2026; MDnD tickets; Neelamani Foundation / Shriram Finance sponsors) via `db:seed:event:kartik-fine-arts-dec-7(:live)`. Poster `public/images/events/kartik-fine-arts-52nd-art-festival-narada-gana-sabha-december-2026.png`. |

