/**
 * News: Fujifilm Spectrum comes to Victoria Public Hall, 11–13 December 2026.
 *
 * Dev:  `npm run db:seed:fujifilm-spectrum-chennai-december-2026`
 * Live: `npm run db:seed:fujifilm-spectrum-chennai-december-2026:live`
 *
 * Sources read 3 Dec 2026:
 * - https://spectrum.fujifilmxacademy.com/ and /register
 * - FUJIFILM India, 18 June 2026 tour announcement
 * - FUJIFILM India, 30 Oct 2026 Bengaluru stop note
 * - The Hindu, 22 Nov 2026, Bengaluru report
 * - Greater Chennai Corporation hall visit note; CMDA heritage list
 */
import { config as loadEnv } from "dotenv";
import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import { and, eq } from "drizzle-orm";
import * as schema from "../src/db/schema";
import { articles, cities } from "../src/db/schema/tables";
import { revalidateNewsAfterSeed } from "./lib/revalidate-news-after-seed";

const SLUG = "fujifilm-spectrum-tour-chennai-december-2026";
const EVENT =
  "/chennai-local-events/fujifilm-spectrum-chennai-victoria-public-hall-december-2026";
const HERO =
  "/images/articles/fujifilm-spectrum-chennai-victoria-public-hall-december-2026.png";
const SITE = "https://spectrum.fujifilmxacademy.com/";
const REGISTER = "https://spectrum.fujifilmxacademy.com/register";
const LAUNCH =
  "https://www.fujifilm.com/in/en/news/fujifilm-india-announces-fujifilm-spectrum-india-tour-2026";
const BENGALURU_CO =
  "https://www.fujifilm.com/in/en/news/fujifilm-india-spectrum-bangalore-the-third-stop-on-its-india-tour-2026";
const HINDU =
  "https://www.thehindu.com/news/national/karnataka/fujifilms-spectrum-tour-enthrals-visual-creators-photography-enthusiasts-in-bengaluru/article71646534.ece";
const GCC = "https://gccservices.in/victoriapublichall/visit";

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

  /** Wednesday 3 December 2026, 8:00 a.m. IST. */
  const publishedAt = new Date("2026-12-03T02:30:00.000Z");
  const now = new Date();

  const reportBody = `## Disclaimer

This is a MyChennaiCity news note on a company festival, written for readers who may travel. Dates, the free-registration line, the session list, and the form fields are taken from the [Fujifilm Spectrum Chennai page](${SITE}) and its [registration form](${REGISTER}) as they stood on 3 December 2026. Earlier cities are from FUJIFILM India’s own releases and from *The Hindu*’s Bengaluru report. It is not an FUJIFILM press release and not a Corporation notice. A closing time is not printed. Confirm the pass before you go.

## Summary

**Chennai, 3 December 2026** — Fujifilm Spectrum, the imaging festival FUJIFILM India has already taken to Gurugram, Ahmedabad, and Bengaluru, opens at **Victoria Public Hall** from **Friday 11 December to Sunday 13 December**, **11 a.m. onwards**.

The Chennai page calls it a first-of-its-kind festival of the company’s imaging range, built around a “Click to Print” story: X-Series and GFX cameras, instax, photo printing, and Fujinon optics. The theme line on the poster is **Imagine. Create. Inspire.**

Registration is marked **free**. The form is live. One line in the FAQ still says Chennai registrations “will open soon.” Both sentences are on the organiser’s site today.

The practical card — map, calendar, and the session list — is on the [events page](${EVENT}).

![Fujifilm Spectrum poster for Victoria Public Hall, Chennai, 11 to 13 December 2026](${HERO})

*The Chennai poster: Fujifilm Spectrum, 11 to 13 December 2026, 11:00 AM onwards, Victoria Public Hall.*

## What the earlier cities looked like

FUJIFILM India announced the tour from Gurugram on **18 June 2026**. The first leg was at Museo Camera, **18 to 20 June**. The company described Touch and Try zones, a printed-image gallery, mentor sessions, an “Experience Passport” stamp hunt, and short contests. Managing director **Koji Wada**, in that announcement, said the tour was meant to put “diverse ideas, unique capabilities, and extraordinary people together,” and to give creators a place where the company’s photography heritage meets its current cameras. That sentence was about the tour, not a Chennai quote.

Ahmedabad followed at Navajivan Trust Campus, **31 July to 2 August**. Bengaluru was the third stop, at Venkatappa Art Gallery, **30 October to 1 November**, the company said on 30 October. *The Hindu* reported on 22 November that the Bengaluru rooms covered vlogging, cinematography, street photography, and portraiture, and that the crowd included enthusiasts, working creators, and students. Chennai does not yet have a matching company release on the Fujifilm India news list. The dates and the hall come from the Spectrum site itself.

## The three days at the hall

The floor programme is the same shape each day: **exhibition gallery and experience zones from 11 a.m.** Two named sessions sit on top of that.

**Friday 11 December.** *Get Real* with **Iqbal Mohamed**, listed as guest mentor, **12:00 to 1:30 p.m.** *Finding stories in everyday life* with **Mouhamed Moustapha**, an X-Ambassador, **3:00 to 5:00 p.m.**

**Saturday 12 December.** *Beginning of a new ERA* with **Saravanakumar**, X-Ambassador, **12:00 to 1:30 p.m.** *From Citylight to Starlight* with **Arun Siddharth**, listed as a next-generation creator, **3:00 to 5:00 p.m.**

**Sunday 13 December.** *Photography as a way of life* with **Avani Rai**, X-Ambassador, **12:00 to 1:30 p.m.** At **3:00 to 5:00 p.m.**, **Rathnavelu ISC (Randy)** — the schedule’s own line calls him a legendary cinematographer — on *Beyond the frame: the art and science of visual storytelling*. He is also badged as a guest mentor.

The overview cards, separate from that timetable, name a hands-on X and GFX table, mentor conversations, a creator exhibition, a meet-up, an instax print corner, a professional print desk, gift activities, Fujinon binoculars, and a Creator Quest. They do not say which hour each table opens.

## How to get in

The ticket block says **Free Registration**, **11 to 13 December 2026, 11:00 AM onwards**, Victoria Public Hall.

The form at [spectrum.fujifilmxacademy.com/register](${REGISTER}) asks for a name, email, and phone; an age band that begins at **18–22**; an optional Instagram handle; and a day pass — **11 December**, **12 December**, **13 December**, or **all three days**. It also asks whether you already use Fujifilm, your gender, a style (vlogging, portraits, street, travel, wildlife, wedding, or other), whether you want a workshop, where you heard about the festival, and why you are coming.

No rupee figure is printed. The FAQ answers “Is registration required?” with: registration is free but required, and Chennai registrations “will open soon.” The form is already on the site and already lists the Chennai days. If you need a seat, use the form, and mail **fujifilmxacademy@gmail.com** if the FAQ line makes you unsure.

## The hall

Victoria Public Hall stands beside Ripon Building on **E.V.R. Periyar Salai, Park Town, Chennai 600003**, which is how the [Greater Chennai Corporation visit page](${GCC}) directs people. The CMDA draft heritage list files the hall as a Grade I building on the same road. The Spectrum page does not print a gate number. The Corporation’s ordinary visiting hours are not the festival clock — the festival page is.

Park Town sits on the Central station side of the city. The poster and the company page do not mention parking or a Metro exit. Ripon Building and Central are the landmarks people already use.

## If you are going

- **11, 12, and 13 December 2026**, from **11:00 AM**. No closing time is printed.
- Pass: free on the organiser’s form; pick a day or all three.
- Sessions above are the only timed names on the schedule.
- Questions: **fujifilmxacademy@gmail.com**
- Listing: [Fujifilm Spectrum on the Chennai events page](${EVENT})

## Fine print — AI-assisted authoring

This note was drafted with AI assistance and checked against the Spectrum page, the registration form, FUJIFILM India’s June and October releases, *The Hindu*’s Bengaluru report, and the Corporation’s hall note. AI can err. Cross-check the pass, the session times, and the door with [spectrum.fujifilmxacademy.com](${SITE}) before you travel.`.trim();

  const analysisBody = `## What is fixed, and what is not

City desks that cover a brand festival usually print the hall, the clock, and the door rule, then say which sentence came from the company. Here the Chennai page is clear on the dates, the 11 a.m. start, the six named sessions, and a free form. It is not clear on the closing time, and its FAQ still talks as if the form is not open. That disagreement is the thing to watch between now and 11 December. Wada’s June remark is kept as a tour-launch quote. Nobody on the Chennai page has given a city-specific statement to quote.`;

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
      "Fujifilm Spectrum opens at Victoria Public Hall on 11 December",
    summary:
      "The Fujifilm Spectrum imaging festival runs 11–13 December 2026 at Victoria Public Hall, Park Town, from 11 a.m. Registration on the organiser’s form is free. The FAQ still says Chennai sign-up will open soon.",
    dek: "Three days, six named mentor sessions, and a free day-pass form — with one FAQ line that has not caught up.",
    body,
    reportBody,
    analysisBody,
    category: "Chennai",
    status: "published" as const,
    publishedAt,
    featured: true,
    heroImageUrl: HERO,
    areaHubSlug: "royapuram-tondiarpet",
    sourceUrl: SITE,
    sourceName: "Fujifilm X Academy",
    authorByline: "mychennaicity.in editorial",
    interactiveJson: {
      type: "faq",
      items: [
        {
          question: "When is Fujifilm Spectrum in Chennai?",
          answer:
            "Friday 11 December to Sunday 13 December 2026, from 11:00 AM onwards, at Victoria Public Hall, Park Town. A closing time is not printed on the official page.",
        },
        {
          question: "Is there a ticket price?",
          answer:
            "The Spectrum page says free registration. The form is at spectrum.fujifilmxacademy.com/register and offers a one-day or three-day pass. The FAQ on the same site still says Chennai registrations will open soon.",
        },
        {
          question: "Who is on the Chennai schedule?",
          answer:
            "Iqbal Mohamed and Mouhamed Moustapha on 11 December, Saravanakumar and Arun Siddharth on 12 December, and Avani Rai and Rathnavelu ISC (Randy) on 13 December. The gallery and experience zones run from 11 a.m. each day.",
        },
      ],
    } as Record<string, unknown>,
    updatedAt: now,
  };

  if (existing) {
    await db.update(articles).set(values).where(eq(articles.id, existing.id));
    console.log("[seed-fujifilm-spectrum-chennai] Refreshed article:", SLUG);
  } else {
    await db.insert(articles).values({
      ...values,
      createdAt: now,
    });
    console.log("[seed-fujifilm-spectrum-chennai] Inserted article:", SLUG);
  }

  console.log(
    "[seed-fujifilm-spectrum-chennai] Public URL:",
    `https://mychennaicity.in/chennai-local-news/${SLUG}`,
  );

  if (live) {
    await revalidateNewsAfterSeed({
      slug: SLUG,
      label: "seed-fujifilm-spectrum-chennai",
    });
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
