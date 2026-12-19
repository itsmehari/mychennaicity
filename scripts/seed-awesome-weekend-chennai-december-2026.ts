/**
 * News: Awesome Weekend 2026 — street music across Chennai, 19–20 December.
 *
 * Dev:  `npm run db:seed:awesome-weekend-chennai-december-2026`
 * Live: `npm run db:seed:awesome-weekend-chennai-december-2026:live`
 *
 * Sources read 19 Dec 2026:
 * - Cover and six schedule sheets (parks, Metro Blue Line, Ripon & Museum,
 *   pedestrian plazas, malls)
 * - https://www.indulgexpress.com/events/chennai/2026/Dec/18/chennais-awe50me-weekend-2026-to-bring-live-music-to-over-50-public-spaces
 * - https://www.dtnext.in/news/chennai/gcc-to-host-two-day-street-music-festival-across-chennai
 * - https://onthestreets.in/achievements
 * - https://www.chennaicorporation.gov.in/gcc/livegreen/loveblue.htm (2024 edition)
 */
import { config as loadEnv } from "dotenv";
import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import { and, eq } from "drizzle-orm";
import * as schema from "../src/db/schema";
import { articles, cities } from "../src/db/schema/tables";
import { revalidateNewsAfterSeed } from "./lib/revalidate-news-after-seed";

const SLUG = "awesome-weekend-street-music-chennai-december-2026";
const EVENT = "/chennai-local-events/awesome-weekend-chennai-december-2026";
const HERO = "/images/articles/awesome-weekend-chennai-december-2026.jpg";
const PARKS1 =
  "/images/articles/awesome-weekend-chennai-parks-part-1-december-2026.png";
const PARKS2 =
  "/images/articles/awesome-weekend-chennai-parks-part-2-december-2026.png";
const METRO =
  "/images/articles/awesome-weekend-chennai-metro-blue-line-december-2026.png";
const RIPON =
  "/images/articles/awesome-weekend-chennai-ripon-museum-december-2026.png";
const PLAZAS =
  "/images/articles/awesome-weekend-chennai-pedestrian-plazas-december-2026.png";
const MALLS = "/images/articles/awesome-weekend-chennai-malls-december-2026.png";
const INDULGE =
  "https://www.indulgexpress.com/events/chennai/2026/Dec/18/chennais-awe50me-weekend-2026-to-bring-live-music-to-over-50-public-spaces";
const DTNEXT =
  "https://www.dtnext.in/news/chennai/gcc-to-host-two-day-street-music-festival-across-chennai";
const OTS = "https://onthestreets.in/achievements";
const GCC2024 =
  "https://www.chennaicorporation.gov.in/gcc/livegreen/loveblue.htm";

const live =
  process.env.SEED_LIVE === "1" || process.argv.includes("--live");

if (live) {
  loadEnv({ path: ".env.production.local" });
} else {
  loadEnv({ path: "secrets/database.local.env" });
  loadEnv({ path: ".env.local" });
  loadEnv({ path: ".env" });
}

const url = process.env.DATABASE_URL;
if (!url) {
  console.error(
    live
      ? "Live: DATABASE_URL missing (.env.production.local)."
      : "DATABASE_URL missing — add to .env.local or secrets/database.local.env",
  );
  process.exit(1);
}

const db = drizzle(neon(url), { schema });

async function main() {
  const [city] = await db
    .select({ id: cities.id })
    .from(cities)
    .where(eq(cities.slug, "chennai"))
    .limit(1);

  if (!city) {
    console.error("City slug 'chennai' not found. Run db:seed or create city first.");
    process.exit(1);
  }

  /** Saturday 19 December 2026, 12:30 p.m. IST. */
  const publishedAt = new Date("2026-12-19T07:00:00.000Z");
  const now = new Date();

  const reportBody = `## Disclaimer

This is a MyChennaiCity news note on a city street-music weekend, written for readers who may walk to a park, a metro station, or Pondy Bazaar. Venue names and clock times are taken from the Awesome Weekend cover and six schedule sheets as they stood on 19 December 2026. Artist names, the free-entry line, beach and Marina notes, and the curator’s remarks are from *Indulge Express* (18 December) and *DT Next* (19 December). It is not a Greater Chennai Corporation press release. The cover prints 47 venues and 155 shows; the six sheets in hand list 31 venues and 114 shows. Confirm the slot before you go.

## Summary

**Chennai, 19 December 2026** — Awesome Weekend, the year-end street-music festival, is on today and tomorrow, **Saturday 19 and Sunday 20 December**, across parks, metro stations, pedestrian plazas, malls, and other public spaces.

The cover prints **SHOW TIMINGS & VENUES**, **47 venues**, and **155 shows**. Marks on that sheet are Greater Chennai Corporation, Chennai Smart City Limited, and On The Streets. Partner lines: Patrician College of Arts and Science (visual documentation), Made of Chennai (digital media), and 92.7 BIG FM (radio).

The first slots on the park sheets start at **6:00 AM**. Pondy Bazaar runs through the afternoon and evening. The last clock on the sheets in hand is **Rotticious, Royapettah, 8:30–9:30 PM** on Saturday.

The full timetable, maps hold, and the six sheets are on the [events page](${EVENT}).

![Awesome Weekend poster — musicians in front of Ripon Building, Chennai, 19–20 December 2026, 47 venues and 155 shows](${HERO})

*The cover: Awesome Weekend, show timings and venues, 19–20 December 2026, 47 venues, 155 shows.*

## What the six sheets actually list

Add the footers and you get **31 venues** and **114 shows**:

| Sheet | Venues | Shows |
| --- | --- | --- |
| Parks, part 1 of 2 | 6 | 23 |
| Parks, part 2 of 2 | 5 | 16 |
| Metro Blue Line | 9 | 10 |
| Ripon Building & Museum | 2 | 7 |
| Pedestrian plazas | 5 | 34 |
| Malls | 4 | 24 |

That is short of the cover’s 47 and 155. *DT Next* this morning wrote more than 150 performances across **40** venues. *Indulge Express* on Thursday wrote **more than 50** venues, including around 20 metro stations, five beaches, parks, Pondy Bazaar, select malls, and coffee shops. All three counts are in circulation. The sheets below are the clocks we can print.

## Parks, from 6 AM

Eleven parks are named. Most Day 1 lines open at **6:00–7:00 AM**. Several add an **8:00–9:00 AM** hour. Evening park slots sit between **5:00 PM** and **9:00 PM**. Day 2, where it is printed, is morning only on these sheets.

**Parks, part 1 of 2 — 6 venues, 23 shows**

- **Infinity Park · Kotturpuram** — Sat 6:00–7:00 AM and 5:00–6:00 PM; Sun 6:00–7:00 AM.
- **Jeeva Park · T Nagar** — Sat 6:00–7:00 AM, 8:00–9:00 AM, 5:00–6:00 PM, 6:30–7:30 PM; Sun 6:00–7:00 AM and 8:00–9:00 AM.
- **Nageshwara Rao Park** — Sat 6:00–7:00 AM, 8:00–9:00 AM, 5:00–6:00 PM, 7:30–8:30 PM. No Sunday line.
- **Tower Park · Anna Nagar 1** and **Tower Park · Anna Nagar 2** — Sat and Sun 6:00–7:00 AM and 8:00–9:00 AM.
- **Independence Day Park · Nungambakkam** — Sat 6:00–7:00 AM and 8:00–9:00 AM. No Sunday line.

![Awesome Weekend parks part 1 schedule — Infinity Park, Jeeva Park, Nageshwara Rao Park, Tower Park, Independence Day Park Nungambakkam](${PARKS1})

**Parks, part 2 of 2 — 5 venues, 16 shows**

- **May Day Park · Egmore** — Sat 6:00–7:00 AM and 7:00–8:00 PM.
- **Sivan Park** — Sat 6:00–7:00 AM, 8:00–9:00 AM, 7:00–8:00 PM. The sheet does not print an area.
- **B Canal · Thiruvanmiyur Park** — Sat 6:00–7:00 AM, 8:00–9:00 AM, 5:00–6:00 PM; Sun 6:00–7:00 AM and 8:00–9:00 AM.
- **Natesan Park · T Nagar** — Sat 6:00–7:00 AM, 8:00–9:00 AM, 6:30–7:30 PM, 8:00–9:00 PM; Sun 8:00–9:00 AM.
- **Independence Day Park · Nanganallur** — Sat 6:00–7:00 AM only.

![Awesome Weekend parks part 2 schedule — May Day Park, Sivan Park, B Canal Thiruvanmiyur Park, Natesan Park, Independence Day Park Nanganallur](${PARKS2})

If you are reading this after noon on Saturday, the dawn park hours have already gone. Jeeva Park, Nageshwara Rao Park, Infinity Park, B Canal, Natesan Park, May Day Park, and Sivan Park still have evening lines today.

## Metro Blue Line — ten shows, one hour each

The Blue Line sheet is a straight run down the line: **9 stations, 10 scheduled shows**, six on Saturday and four on Sunday.

- **Chennai Airport** — Sat 9:00–10:00 AM; Sun 3:00–4:00 PM.
- **Guindy Metro** — Sat 11:00 AM–12:00 PM.
- **Nandanam Metro** — Sat 1:00–2:00 PM.
- **Thousand Lights Metro** — Sat 3:00–4:00 PM.
- **Mannadi Metro** — Sat 5:00–6:00 PM.
- **Washermanpet Metro** — Sat 7:00–8:00 PM.
- **Wimco Nagar** — Sun 9:00–10:00 AM.
- **LIC** — Sun 11:00 AM–12:00 PM.
- **Alandur** — Sun 1:00–2:00 PM.

No Green Line sheet was in this pack. *Indulge Express* wrote about 20 metro stations in all.

![Awesome Weekend Metro Blue Line schedule — nine stations, ten shows, 19–20 December 2026](${METRO})

## Ripon Building and the Egmore museum

Two heritage stops, seven shows.

**Ripon Building · Periamet** — Saturday only, **10:00–11:00 AM** and **12:30–1:30 PM**.

**Museum · Egmore** — Sat **11:00 AM–12:00 PM**, **12:30–1:30 PM**, **3:00–4:00 PM**; Sun **11:00 AM–12:00 PM** and **3:00–4:00 PM**.

The cover photograph is the Ripon Building lawn. The sheet does not say which lawn or which museum door.

![Awesome Weekend Ripon Building and Museum Egmore schedule](${RIPON})

## Pondy Bazaar and KNK Road — 34 shows

This is the densest sheet: **five pedestrian plazas, 34 shows**. Pondy Bazaar is split into four numbered spots. Saturday hours run from **10:00 AM** to **7:00 PM**. Sunday is shorter, and it finishes by **3:30 PM** on these lines.

- **Pondy Bazaar · T Nagar - 1** — Sat five hours from 10 AM to 7 PM; Sun 10:00–11:00 AM and 2:00–3:00 PM.
- **Pondy Bazaar · T Nagar - 2** — Sat 10:00–11:00 AM, 12:00–1:00 PM, 4:00–5:00 PM, 6:00–7:00 PM; Sun 12:00–1:00 PM.
- **Pondy Bazaar · T Nagar - 3** — Sat the same four hours as spot 2; Sun 10:00–11:00 AM and 12:00–1:00 PM.
- **Pondy Bazaar · T Nagar - 4** — Sat six slots, including 11:30 AM, 1:00 PM, and 2:30 PM; Sun four slots from 10:00 AM to 3:30 PM.
- **KNK Road** — Sat and Sun 11:00 AM–12:00 PM, 12:30–1:30 PM, 2:00–3:00 PM.

*DT Next* placed a Saturday-evening open mic at Pondy Bazaar Pedestrian Plaza. That open mic is not a clock line on this sheet.

![Awesome Weekend pedestrian plazas schedule — Pondy Bazaar spots 1 to 4 and KNK Road](${PLAZAS})

## Malls — Rotticious, Spencers, Grand Square, VR Mall

Four commercial spaces, **24 shows**.

- **Rotticious · Royapettah** — Sat 11:00 AM, 1:00 PM, 3:00 PM, 5:00 PM, and **8:30–9:30 PM**; Sun 11:00 AM, 1:00 PM, 2:30 PM, 4:00 PM.
- **Spencers Plaza · Mount Road** — Sat 10:00 AM, 12:00 PM, 2:00 PM, 4:00 PM; Sun 12:00–1:00 PM and 4:00–5:00 PM.
- **Grand Square · Velachery** — Sat and Sun 11:00 AM, 1:00 PM, 3:00 PM.
- **VR Mall · Anna Nagar** — Sat 1:00–2:00 PM and 3:00–4:00 PM; Sun 3:00–4:00 PM.

![Awesome Weekend malls schedule — Rotticious, Spencers Plaza, Grand Square, VR Mall](${MALLS})

## What the papers added, and the sheets did not

*Indulge Express* spoke to **Senthil Raj**, founder of On The Streets of Chennai and one of the curators. He said the Corporation is driving and funding the weekend with On The Streets, and that this year’s line is happiness. He put the bill at about **30** bands, solos through groups of six or seven, most of them new. He named Tamil indie-pop singer **Siri Xander** (*Pesamale*) and **Abrahaam Nithya Pandian**, fourth runner-up of Super Singer Season 11. He said a few stages would open for public participation. The Sunday close, in his account, is a collective jam at **Marina Beach**: indie songs that the artists made popular, then film songs, mostly Tamil. The paper’s listing line is **entry free**, **19 and 20 December, 6 AM onwards**, various locations.

*DT Next* this morning called it a Greater Chennai Corporation street-music festival meant to position Chennai as a global street-music destination. It named open mics at **Pondy Bazaar** on Saturday evening and **Thiruvanmiyur Beach** on Sunday morning, and a Marina finale with nearly 30 bands on Sunday. It did not print those clocks.

On The Streets’ [achievements page](${OTS}) describes Awe50me Weekend as the annual festival on the **50th weekend** of the year, after weekly street-music work. The Corporation’s [2024 note](${GCC2024}) billed that year’s edition as Awesome Weekend: Live Green, Love Blue, 21–22 December 2024, with a finale at Thiruvanmiyur Beach. That is last year’s page, not this year’s timetable.

## If you are going

- **Today, Saturday 19 December**, and **tomorrow, Sunday 20 December**. First printed slot **6:00 AM**.
- Pick a sheet: park, Blue Line, Ripon or the museum, Pondy Bazaar / KNK Road, or a mall.
- The cover says 47 venues and 155 shows. These six sheets are 31 venues and 114 shows. Beaches and coffee shops are not timed here.
- *Indulge Express* says entry is free. The sheets do not print a ticket line.
- Listing: [Awesome Weekend on the Chennai events page](${EVENT}).

## Fine print — AI-assisted authoring

This note was drafted with AI assistance and checked against the Awesome Weekend cover, the six schedule sheets, *Indulge Express*, *DT Next*, the On The Streets achievements page, and the Corporation’s 2024 festival note. AI can err. Cross-check the venue, the hour, and whether a slot is still on before you travel.`.trim();

  const analysisBody = `## Three counts, one weekend

A city desk covering a street-music weekend has to keep the cover, the hour-sheets, and the newspapers in separate columns. The cover says 47 venues and 155 shows. The six sheets add to 31 and 114. *DT Next* says 40 venues. *Indulge Express* says more than 50. None of those figures should be averaged. The useful page is the one that prints the clocks that exist, and says which clocks are missing.

The other gap is the close. Newspapers put a Marina jam and two open mics on the weekend. The supplied sheets do not time them. Until a beach or finale sheet is in hand, those items stay attributed, without an invented hour.`;

  const body = `${reportBody}

${analysisBody}`;

  const [existing] = await db
    .select({ id: articles.id })
    .from(articles)
    .where(and(eq(articles.cityId, city.id), eq(articles.slug, SLUG)))
    .limit(1);

  const values = {
    cityId: city.id,
    slug: SLUG,
    title:
      "Awesome Weekend fills Chennai parks, metro, and Pondy Bazaar with street music",
    summary:
      "Awesome Weekend runs 19–20 December 2026 across Chennai. The cover prints 47 venues and 155 shows. Six schedule sheets list 31 venues and 114 timed shows, from 6 AM park slots to Pondy Bazaar and the Metro Blue Line.",
    dek: "Two days of street music, with hour-by-hour sheets for parks, the Blue Line, Ripon Building, Pondy Bazaar, and four malls.",
    body,
    reportBody,
    analysisBody,
    category: "Chennai",
    status: "published" as const,
    publishedAt,
    featured: true,
    heroImageUrl: HERO,
    sourceUrl: INDULGE,
    sourceName: "Awesome Weekend schedule sheets",
    authorByline: "mychennaicity.in editorial",
    interactiveJson: {
      type: "faq",
      items: [
        {
          question: "When is Awesome Weekend 2026 in Chennai?",
          answer:
            "Saturday 19 December and Sunday 20 December 2026. The earliest slot on the supplied park sheets is 6:00 AM. A citywide closing time is not printed. The last slot on those sheets is Rotticious, Royapettah, Saturday 8:30–9:30 PM.",
        },
        {
          question: "How many venues and shows are there?",
          answer:
            "The cover prints 47 venues and 155 shows. The six schedule sheets in hand list 31 venues and 114 shows. DT Next wrote 40 venues. Indulge Express wrote more than 50 venues. Beaches and coffee shops are not timed on the supplied sheets.",
        },
        {
          question: "Is Awesome Weekend free?",
          answer:
            "The schedule sheets do not print a ticket price. Indulge Express reported entry free on 18 December 2026. Confirm on the day.",
        },
        {
          question: "Where can I hear music on the Metro Blue Line?",
          answer:
            "Saturday: Chennai Airport 9:00–10:00 AM, Guindy 11:00 AM–12:00 PM, Nandanam 1:00–2:00 PM, Thousand Lights 3:00–4:00 PM, Mannadi 5:00–6:00 PM, Washermanpet 7:00–8:00 PM. Sunday: Chennai Airport 3:00–4:00 PM, Wimco Nagar 9:00–10:00 AM, LIC 11:00 AM–12:00 PM, Alandur 1:00–2:00 PM.",
        },
      ],
    } as Record<string, unknown>,
    updatedAt: now,
  };

  if (existing) {
    await db.update(articles).set(values).where(eq(articles.id, existing.id));
    console.log("[seed-awesome-weekend-chennai] Refreshed article:", SLUG);
  } else {
    await db.insert(articles).values({
      ...values,
      createdAt: now,
    });
    console.log("[seed-awesome-weekend-chennai] Inserted article:", SLUG);
  }

  console.log(
    "[seed-awesome-weekend-chennai] Public URL:",
    `https://mychennaicity.in/chennai-local-news/${SLUG}`,
  );

  if (live) {
    await revalidateNewsAfterSeed({
      slug: SLUG,
      label: "seed-awesome-weekend-chennai",
    });
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
