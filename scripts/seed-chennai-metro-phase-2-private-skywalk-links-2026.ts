/**
 * CMRL Phase-II — private foot overbridges and elevated walkways (29 Nov 2026).
 * Sources: CMRL notice graphic; The New Indian Express (29 Nov 2026);
 * DT Next (28 Nov 2026). Both papers say they are reporting a CMRL release.
 *
 * Dev:  npm run db:seed:chennai-metro-phase-2-private-skywalk-links-2026
 * Live: npm run db:seed:chennai-metro-phase-2-private-skywalk-links-2026:live
 */
import { config as loadEnv } from "dotenv";
import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import { and, eq } from "drizzle-orm";
import * as schema from "../src/db/schema";
import { articles, cities } from "../src/db/schema/tables";
import { revalidateNewsAfterSeed } from "./lib/revalidate-news-after-seed";

const HERO_IMAGE_URL =
  "/images/articles/chennai-metro-phase-2-private-skywalk-links-2026.png";

const TNIE =
  "https://www.newindianexpress.com/cities/chennai/2026/Nov/29/chennai-metro-plans-to-link-offices-colleges-to-phase-ii-stations-via-walkways";
const DTNEXT =
  "https://www.dtnext.in/news/chennai/chennai-metro-rail-invites-firms-educational-institutions-hospitals-to-connect-with-phase-ii-stations-via-fobs";
const CMRL_SITE = "https://chennaimetrorail.org/";
const CMRL_PROJECT_STATUS = "https://chennaimetrorail.org/project-status/";
const RELATED_NILGIRI =
  "/chennai-local-news/chennai-metro-nilgiri-tbm-breakthrough-moolakadai-2026";
const RELATED_MOBILITY = "/chennai-local-news/topic/mobility";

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
const SLUG = "chennai-metro-phase-2-private-skywalk-links-2026";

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

  const publishedAt = new Date("2026-11-29T07:15:00.000Z");
  const now = new Date();

  const reportBody = `## Key takeaways

- Chennai Metro Rail Limited has invited private neighbours of **Phase-II** stations to explore a **direct pedestrian link** — a foot overbridge or an elevated walkway — into a nearby station.
- The private side pays to **build** the link. CMRL takes over **operation and maintenance**.
- The usual landing is the **unpaid public area** of the station. A door into the **fare-paid area** costs extra, and that extra is on the private party.
- This is an invitation, not a list of approved skywalks. A detailed **expression of interest** is still to be issued. Each proposal needs a technical check and approval from the competent authority.
- Phase-II, in CMRL’s published project figures, is **118.9 km** and **128 stations** on three corridors.

## Disclaimer

This article is **civic journalism** for public-interest information. It summarises a **CMRL notice graphic** and two Chennai newspaper reports of a CMRL release: [The New Indian Express, 29 November 2026](${TNIE}) and [DT Next, 28 November 2026](${DTNEXT}). It is **not** an official CMRL communication, tender, or expression-of-interest document.

The papers say a full EOI, with terms and the way to take part, will be issued separately. Names of particular IT parks, malls, hospitals, or colleges are **not** in those reports. Do not read a neighbourhood mention below as a CMRL shortlist. Check [CMRL](${CMRL_SITE}) before you design, fund, or announce a link.

## Summary

**Chennai, 29 November 2026** — CMRL is asking private establishments along its three Phase-II corridors to consider a direct walk into the nearest station.

The New Indian Express, quoting an official release, says the agency wants private developers, corporate offices, hospitals, and educational institutions to build those links so students, office-goers, and people visiting hospitals can use the metro for a short trip instead of the road. DT Next, reporting the same release a day earlier, adds property developers to that list and says the point is last-mile access for employees, students, patients, and visitors.

The notice graphic CMRL has put out is shorter. It says the agency “invites interest from private entities for direct connectivity to Chennai Metro Rail Stations along Phase-II Corridors,” and it points readers to the CMRL website for further details.

## Who pays for what

Both papers describe the same split.

| | Who pays or who runs it |
| --- | --- |
| Building the foot overbridge or elevated walkway | The private establishment |
| Day-to-day running after it is built | CMRL |
| Utilities, housekeeping, and security | CMRL, as DT Next reports the release |
| Landing in the unpaid public part of the station | The ordinary arrangement |
| A direct link into the fare-paid area | Extra cost, paid by the private establishment |

CMRL will look at each proposal on its own. Technical feasibility matters, and the competent authority still has to approve it. DT Next says the detailed EOI — scope, terms, and how to participate — **will be issued separately**. Until that paper is out, there is no public form to treat as the application.

## The three corridors the invitation covers

The invitation is for neighbours of stations on all three Phase-II corridors. Lengths below are the figures DT Next attributes to the Phase-II project, and they match the project summary CMRL has published.

| Corridor | Ends | Length |
| --- | --- | --- |
| Corridor 3 | Madhavaram Milk Colony to Siruseri SIPCOT | **45.8 km** |
| Corridor 4 | Lighthouse to Poonamallee Bypass | **26.1 km** |
| Corridor 5 | Madhavaram to Sholinganallur | **47 km** |
| Phase-II | Three corridors, **128** stations | **118.9 km** |

Corridor 3 is the long north–south line: North Chennai underground, then the elevated run down OMR toward the SIPCOT end. Corridor 4 crosses from the coast at Light House through Nandanam, Kodambakkam, and Vadapalani toward Porur and Poonamallee. Corridor 5 runs from Madhavaram through Anna Nagar, Koyambedu, and Porur, then south through Alandur and St Thomas Mount toward Medavakkam and Sholinganallur.

A link is a local engineering job at one station. It does not open the corridor, and it does not move a station that is still under construction into passenger service.

## What this notice does not do

- It does not name a campus, a mall, or a hospital.
- It does not publish a drawing, a cost, or a deadline.
- It does not say every neighbour will be allowed a bridge. Feasibility and a competent-authority approval still sit in front of any build.
- It does not replace the EOI. That document is still to come.

Anyone planning a link should wait for the EOI on [chennaimetrorail.org](${CMRL_SITE}) and read the station, the unpaid-area rule, and the extra cost of a paid-area door before spending on a design.

## Fact box

| Item | Detail |
| --- | --- |
| Story type | Civic / metro policy |
| Who is invited | Private developers, corporate offices, property developers, hospitals, educational institutions along Phase-II |
| What they may build | Foot overbridge or elevated walkway into a nearby station |
| Capital cost | Private entity |
| Upkeep | CMRL, including utilities, housekeeping, and security as reported |
| Default landing | Unpaid public area of the station |
| Paid-area door | Extra cost on the private entity |
| Next official step | Detailed EOI to be issued separately |
| Network | Phase-II, 118.9 km, 128 stations, three corridors |
| Category | Mobility |

## Sources

- [The New Indian Express, 29 November 2026](${TNIE}) — Express News Service, reporting a CMRL release
- [DT Next, 28 November 2026](${DTNEXT}) — same release, including the unpaid-area rule, maintenance scope, and the separate EOI
- CMRL notice graphic circulated with the invitation (hero image). It names Phase-II and points to the CMRL website. It does not print the cost split.
- Corridor lengths: [CMRL Phase 2 project status](${CMRL_PROJECT_STATUS}), as previously published by CMRL and repeated in the DT Next report`;

  const analysisBody = `## Why this matters on the ground

Phase-II stations sit next to offices, colleges, and hospitals on roads that already struggle with drop-offs: OMR, Arcot Road, and the stretches through Porur, Vadapalani, and Sholinganallur. A bridge from a campus into the unpaid concourse is a different product from a bus stop outside the gate. People can leave the station on foot and stay off the carriageway.

That only helps where the station is open, the levels match, and the land between the building and the station can take a bridge. Underground stations are a harder tie-in than an elevated concourse. The release does not sort stations into those two kinds. It says each case will be checked.

## What a neighbour should do now

1. Treat the newspaper reports as the policy outline, not as permission to start work.
2. Watch [CMRL](${CMRL_SITE}) for the EOI. The reports say that paper is still to be issued.
3. Assume the walkway opens into the **unpaid** part of the station unless you are ready to fund a paid-area connection.
4. Do not announce a named campus link until CMRL has accepted that proposal.

## Related reading on mychennaicity.in

- [Mobility topic hub](${RELATED_MOBILITY})
- [Nilgiri TBM breakthrough at Moolakadai, Corridor 3](${RELATED_NILGIRI})

## Editorial note

This report does not add a shortlist of IT parks or malls. Those names were not in the CMRL graphic or in the two newspaper reports used here. The hero image is the CMRL notice graphic supplied with this story.

## Fine print — AI-assisted authoring

This report was prepared with **AI-assisted news authoring** and human editorial review.
AI tools can sometimes make mistakes — misread a policy line, or turn a corridor into a list of campuses.
Please cross-check the cost split and the EOI status with CMRL before you act on them.`;

  const body = `${reportBody}\n\n---\n\n${analysisBody}`;

  const [existing] = await db
    .select({ id: articles.id })
    .from(articles)
    .where(and(eq(articles.cityId, city.id), eq(articles.slug, SLUG)))
    .limit(1);

  const values = {
    cityId: city.id,
    slug: SLUG,
    title:
      "CMRL asks offices, colleges, and hospitals to build walkways into Phase-II stations",
    summary:
      "Private neighbours of Chennai Metro Phase-II stations can propose a foot overbridge or elevated walkway. They fund construction. CMRL runs it. A paid-area door costs extra. The full EOI is still to come.",
    dek: "The invitation covers all three Phase-II corridors — 118.9 km and 128 stations. It is not a list of approved skywalks.",
    body,
    reportBody,
    analysisBody,
    category: "Mobility",
    areaHubSlug: null,
    status: "published" as const,
    publishedAt,
    featured: true,
    heroImageUrl: HERO_IMAGE_URL,
    sourceUrl: TNIE,
    sourceName:
      "The New Indian Express (29 Nov 2026) and DT Next (28 Nov 2026), reporting a CMRL release; CMRL notice graphic",
    authorByline: "mychennaicity.in editorial",
    interactiveJson: {
      type: "faq",
      items: [
        {
          question: "Who pays to build a walkway into a Phase-II station?",
          answer:
            "The private establishment pays the capital cost. CMRL takes over operation and maintenance. DT Next says that upkeep includes utilities, housekeeping, and security.",
        },
        {
          question: "Does the walkway open inside the paid part of the station?",
          answer:
            "The ordinary link opens into the unpaid public area. A connection into the fare-paid area is extra, and the private side pays that extra.",
        },
        {
          question: "Can any IT park or college start work now?",
          answer:
            "No. CMRL will assess each proposal for technical feasibility, and the competent authority has to approve it. DT Next says a detailed expression of interest will be issued separately.",
        },
        {
          question: "Which stations are covered?",
          answer:
            "The invitation is for establishments along the three Phase-II corridors: Madhavaram to SIPCOT, Lighthouse to Poonamallee Bypass, and Madhavaram to Sholinganallur. The reports do not name individual campuses.",
        },
      ],
    } as Record<string, unknown>,
    updatedAt: now,
  };

  if (existing) {
    await db.update(articles).set(values).where(eq(articles.id, existing.id));
    console.log("[seed-cmrl-skywalk] Refreshed article:", SLUG);
  } else {
    await db.insert(articles).values({
      ...values,
      createdAt: now,
    });
    console.log("[seed-cmrl-skywalk] Inserted article:", SLUG);
  }

  console.log(
    "[seed-cmrl-skywalk] Public URL:",
    `https://mychennaicity.in/chennai-local-news/${SLUG}`,
  );

  if (live) {
    await revalidateNewsAfterSeed({
      slug: SLUG,
      label: "seed-cmrl-skywalk",
    });
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
