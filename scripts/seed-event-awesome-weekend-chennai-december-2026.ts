/**
 * Awesome Weekend 2026 — street music across Chennai, 19–20 December 2026.
 *
 * Dev:  `npm run db:seed:event:awesome-weekend-chennai`
 * Live: `npm run db:seed:event:awesome-weekend-chennai:live`
 *
 * Sources read 19 Dec 2026:
 * - Cover and six schedule sheets supplied with the listing (parks 1–2,
 *   Metro Blue Line, Ripon Building & Museum, pedestrian plazas, malls)
 * - Indulge Express, 18 Dec 2026, interview with Senthil Raj
 * - DT Next, 19 Dec 2026
 * - On The Streets achievements page (Awe50me Weekend as the 50th-weekend festival)
 *
 * Cover prints 47 venues and 155 shows. The six sheets list 31 venues and
 * 114 shows. Do not invent the missing beaches, coffee shops, or other metro lines.
 * Entry is not printed on the sheets. Indulge Express says entry free.
 */
import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import * as schema from "../src/db/schema";
import {
  finishListingSeedLive,
  getChennaiCityId,
  istToUtcDate,
  isLiveSeed,
  loadEventSeedEnv,
  requireDatabaseUrl,
  upsertEvent,
} from "./lib/seed-event-shared";

export const AWESOME_WEEKEND_CHENNAI_SLUG =
  "awesome-weekend-chennai-december-2026";

const live = isLiveSeed();
loadEventSeedEnv(live);
const db = drizzle(neon(requireDatabaseUrl(live)), { schema });

const DESCRIPTION = `**Organiser:** Greater Chennai Corporation, with Chennai Smart City Limited and On The Streets of Chennai (marks on the cover). Patrician College of Arts and Science is listed as visual documentation partner, Made of Chennai as digital media partner, and 92.7 BIG FM as radio partner.

**Awesome Weekend 2026** is a two-day street-music festival. The cover prints **SHOW TIMINGS & VENUES**, **DECEMBER 19–20, 2026**, **47 VENUES**, and **155 SHOWS**.

**When:** **Saturday 19 December and Sunday 20 December 2026**. The earliest slot on the supplied sheets is **6:00 AM**. A citywide closing time is **not** printed. The last slot on these sheets is **Rotticious, Royapettah, Saturday 8:30–9:30 PM**.

**Where:** parks, Metro Blue Line stations, Ripon Building, the Egmore museum, Pondy Bazaar and KNK Road plazas, and four commercial spaces named on the sheets. Street addresses are **not** printed.

**Entry:** the schedule sheets do not print a ticket price. *Indulge Express* (18 December 2026) reported **entry free**. Confirm on the day.

The practical listing and the six schedule sheets sit on this page. A reported note is on the [news page](/chennai-local-news/awesome-weekend-street-music-chennai-december-2026).

### What these sheets cover

The six sheets list **31 venues** and **114 shows**:

- Parks, part 1 of 2 — 6 venues, 23 shows
- Parks, part 2 of 2 — 5 venues, 16 shows
- Metro Blue Line — 9 stations, 10 shows
- Ripon Building & Museum — 2 venues, 7 shows
- Pedestrian plazas — 5 venues, 34 shows
- Malls — 4 venues, 24 shows

The cover’s **47 venues** and **155 shows** are larger than that total. Beaches, coffee shops, and other metro lines are **not** on the sheets supplied with this listing. *DT Next* (19 December) wrote “more than 150” performances across **40** venues. *Indulge Express* wrote **more than 50** venues, including around 20 metro stations, five beaches, parks, Pondy Bazaar, malls, and coffee shops. Those three counts stay as printed.

### Parks · part 1 of 2

**Infinity Park · Kotturpuram** — Day 1: 6:00–7:00 AM, 5:00–6:00 PM. Day 2: 6:00–7:00 AM.

**Jeeva Park · T Nagar** — Day 1: 6:00–7:00 AM, 8:00–9:00 AM, 5:00–6:00 PM, 6:30–7:30 PM. Day 2: 6:00–7:00 AM, 8:00–9:00 AM.

**Nageshwara Rao Park** — Day 1: 6:00–7:00 AM, 8:00–9:00 AM, 5:00–6:00 PM, 7:30–8:30 PM. No Day 2 line.

**Tower Park · Anna Nagar 1** — Day 1: 6:00–7:00 AM, 8:00–9:00 AM. Day 2: 6:00–7:00 AM, 8:00–9:00 AM.

**Tower Park · Anna Nagar 2** — Day 1: 6:00–7:00 AM, 8:00–9:00 AM. Day 2: 6:00–7:00 AM, 8:00–9:00 AM.

**Independence Day Park · Nungambakkam** — Day 1: 6:00–7:00 AM, 8:00–9:00 AM. No Day 2 line.

### Parks · part 2 of 2

**May Day Park · Egmore** — Day 1: 6:00–7:00 AM, 7:00–8:00 PM. No Day 2 line.

**Sivan Park** — Day 1: 6:00–7:00 AM, 8:00–9:00 AM, 7:00–8:00 PM. No Day 2 line. The sheet does not print an area.

**B Canal · Thiruvanmiyur Park** — Day 1: 6:00–7:00 AM, 8:00–9:00 AM, 5:00–6:00 PM. Day 2: 6:00–7:00 AM, 8:00–9:00 AM.

**Natesan Park · T Nagar** — Day 1: 6:00–7:00 AM, 8:00–9:00 AM, 6:30–7:30 PM, 8:00–9:00 PM. Day 2: 8:00–9:00 AM.

**Independence Day Park · Nanganallur** — Day 1: 6:00–7:00 AM. No Day 2 line.

### Metro Blue Line

Sheet line: **9 stations · 10 scheduled shows**. Footer: **6 Day 1 shows · 4 Day 2 shows · 10 in total**.

- **Chennai Airport** — Day 1: 9:00–10:00 AM. Day 2: 3:00–4:00 PM.
- **Guindy Metro** — Day 1: 11:00 AM–12:00 PM.
- **Nandanam Metro** — Day 1: 1:00–2:00 PM.
- **Thousand Lights Metro** — Day 1: 3:00–4:00 PM.
- **Mannadi Metro** — Day 1: 5:00–6:00 PM.
- **Washermanpet Metro** — Day 1: 7:00–8:00 PM.
- **Wimco Nagar** — Day 2: 9:00–10:00 AM.
- **LIC** — Day 2: 11:00 AM–12:00 PM.
- **Alandur** — Day 2: 1:00–2:00 PM.

### Ripon Building & Museum

Sheet line: **2 venues · heritage landmarks**. Footer: **2 venues · 7 shows**.

**Ripon Building · Periamet** — Day 1: 10:00–11:00 AM, 12:30–1:30 PM. No Day 2 line.

**Museum · Egmore** — Day 1: 11:00 AM–12:00 PM, 12:30–1:30 PM, 3:00–4:00 PM. Day 2: 11:00 AM–12:00 PM, 3:00–4:00 PM.

### Pedestrian plazas

Sheet line: **city-centre performance spaces · 5 venues**. Footer: **5 pedestrian plazas · 34 shows**.

**Pondy Bazaar · T Nagar - 1** — Day 1: 10:00–11:00 AM, 12:00–1:00 PM, 2:00–3:00 PM, 4:00–5:00 PM, 6:00–7:00 PM. Day 2: 10:00–11:00 AM, 2:00–3:00 PM.

**Pondy Bazaar · T Nagar - 2** — Day 1: 10:00–11:00 AM, 12:00–1:00 PM, 4:00–5:00 PM, 6:00–7:00 PM. Day 2: 12:00–1:00 PM.

**Pondy Bazaar · T Nagar - 3** — Day 1: 10:00–11:00 AM, 12:00–1:00 PM, 4:00–5:00 PM, 6:00–7:00 PM. Day 2: 10:00–11:00 AM, 12:00–1:00 PM.

**Pondy Bazaar · T Nagar - 4** — Day 1: 10:00–11:00 AM, 11:30 AM–12:30 PM, 1:00–2:00 PM, 2:30–3:30 PM, 4:00–5:00 PM, 6:00–7:00 PM. Day 2: 10:00–11:00 AM, 11:30 AM–12:30 PM, 1:00–2:00 PM, 2:30–3:30 PM.

**KNK Road** — Day 1: 11:00 AM–12:00 PM, 12:30–1:30 PM, 2:00–3:00 PM. Day 2: 11:00 AM–12:00 PM, 12:30–1:30 PM, 2:00–3:00 PM.

### Malls and commercial spaces

Sheet line: **commercial spaces · 4 venues**. Footer: **24 shows across malls & commercial locations**.

**Rotticious · Royapettah** — Day 1: 11:00 AM–12:00 PM, 1:00–2:00 PM, 3:00–4:00 PM, 5:00–6:00 PM, 8:30–9:30 PM. Day 2: 11:00 AM–12:00 PM, 1:00–2:00 PM, 2:30–3:30 PM, 4:00–5:00 PM.

**Spencers Plaza · Mount Road** — Day 1: 10:00–11:00 AM, 12:00–1:00 PM, 2:00–3:00 PM, 4:00–5:00 PM. Day 2: 12:00–1:00 PM, 4:00–5:00 PM.

**Grand Square · Velachery** — Day 1: 11:00 AM–12:00 PM, 1:00–2:00 PM, 3:00–4:00 PM. Day 2: 11:00 AM–12:00 PM, 1:00–2:00 PM, 3:00–4:00 PM.

**VR Mall · Anna Nagar** — Day 1: 1:00–2:00 PM, 3:00–4:00 PM. Day 2: 3:00–4:00 PM.

### What the newspapers added

These lines are **not** on the supplied sheets. They stay attributed.

*DT Next*, 19 December 2026: open mic at **Pondy Bazaar Pedestrian Plaza** on Saturday evening and at **Thiruvanmiyur Beach** on Sunday morning; a Sunday finale with nearly **30** bands at **Marina Beach**. No clock time for those three items.

*Indulge Express*, 18 December 2026, quoting Senthil Raj of On The Streets of Chennai: about **30** bands; named artists **Siri Xander** and **Abrahaam Nithya Pandian**; open mics and open stages at selected locations; a Sunday collective jam at **Marina Beach**, indie songs first, then film songs, mostly Tamil. Performances from **6 AM** on Saturday. Entry free.

On The Streets’ own achievements page describes Awe50me Weekend as the annual festival on the **50th weekend** of the year.

This listing is compiled from the cover, the six schedule sheets, and those two newspaper reports. It is not a Greater Chennai Corporation press note. Slots can move. Check the venue before you travel.`.trim();

async function main() {
  const cityId = await getChennaiCityId(db);
  const result = await upsertEvent(db, cityId, {
    slug: AWESOME_WEEKEND_CHENNAI_SLUG,
    title:
      "Awesome Weekend 2026 — street music across Chennai (19–20 Dec)",
    description: DESCRIPTION,
    startsAt: istToUtcDate(2026, 12, 19, 6, 0),
    endsAt: istToUtcDate(2026, 12, 20, 23, 59),
    allDay: false,
    venueName: "Parks, metro stations, plazas, malls, and other public spaces",
    venueAddress: "Various locations across Chennai",
    localityLabel: "Chennai",
    featured: true,
  });
  console.log(
    "[seed-event-awesome-weekend-chennai]",
    result,
    AWESOME_WEEKEND_CHENNAI_SLUG,
  );
  await finishListingSeedLive({
    eventSlug: AWESOME_WEEKEND_CHENNAI_SLUG,
    label: "seed-event-awesome-weekend-chennai",
  });
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
