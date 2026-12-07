/**
 * GCC source-segregation fines — two overlapping releases (7 Dec 2026).
 * ₹24.63 lakh / 698 premises (1 Nov–3 Dec) is a different note from
 * ₹58.80 lakh / 2,929 cases (1 Sep–30 Nov). November sits in both.
 *
 * Dev:  npm run db:seed:gcc-source-segregation-fines-698-december-2026
 * Live: npm run db:seed:gcc-source-segregation-fines-698-december-2026:live
 */
import { config as loadEnv } from "dotenv";
import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import { and, eq } from "drizzle-orm";
import * as schema from "../src/db/schema";
import { articles, cities } from "../src/db/schema/tables";
import { revalidateNewsAfterSeed } from "./lib/revalidate-news-after-seed";

const HERO_IMAGE_URL =
  "/images/articles/gcc-source-segregation-fines-698-december-2026.jpg";

const HINDU =
  "https://www.thehindu.com/news/national/tamil-nadu/chennai-corporation-holds-door-to-door-drive-to-promote-waste-segregation/article71781679.ece";
const DINAMANI =
  "https://www.dinamani.com/all-editions/edition-chennai/chennai/2026/Dec/06/fines-imposed-on-698-people-for-failing-to-segregate-waste";
const THEEKKATHIR =
  "https://theekkathir.in/news/chennai-corporation-waste-segregation-fine-warning";
const PTI =
  "https://www.ptinews.com/story/national/Over-2-900-households-businesses-fined-for-improper-waste-segregation-in-Chennai/4322262";
const TNIE =
  "https://www.newindianexpress.com/cities/chennai/2026/Dec/04/gcc-collects-rs-59-lakh-waste-segregation-fines-in-three-months";
const TOI_DEC =
  "https://timesofindia.indiatimes.com/city/chennai/gcc-collects-59l-in-fines-for-waste-segregation-violations/articleshow/136507152.cms";
const TOI_AUG =
  "https://timesofindia.indiatimes.com/city/chennai/gcc-launches-kuppai-pirippom-naalai-kaapom-to-segregate-waste/articleshow/133429562.cms";
const TOI_OCT =
  "https://timesofindia.indiatimes.com/city/chennai/40-day-awareness-drive-boosts-waste-segregation-in-south-chennai/articleshow/134601094.cms";
const INDIA_TODAY =
  "https://www.indiatoday.in/cities/chennai/story/chennai-waste-segregation-fines-2929-violators-rs-58-80-lakh-ptag-3053803-2026-12-04";

const RELATED_BWG =
  "/chennai-local-news/chennai-bulk-waste-generators-swm-rules-2026-registration-deadline";
const RELATED_BYE =
  "/chennai-local-news/chennai-solid-waste-bye-laws-2019-swm-rules-2026-update";
const RELATED_VENDORS =
  "/chennai-local-news/chennai-bulk-waste-empanelment-two-vendors-four-zones-july-2026";
const RELATED_PAPER =
  "/chennai-local-news/gcc-bulk-waste-agencies-scrapped-paper-trail-chennai";
const RELATED_EXPLAIN =
  "/chennai-local-news/chennai-waste-rules-2026-gcc-must-explain-system";
const RELATED_NGT =
  "/chennai-local-news/chennai-ngt-gcc-wet-dry-waste-separate-collection-days";
const RELATED_GUIDE =
  "/guides/bulk-waste-generator-readiness-checklist-2026";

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
const SLUG = "gcc-source-segregation-fines-698-december-2026";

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

  const publishedAt = new Date("2026-12-07T13:45:00.000Z");
  const now = new Date();

  const reportBody = `## Key takeaways

- From **1 November to 3 December 2026**, Greater Chennai Corporation reported **₹24.63 lakh** in source-segregation fines on **698** households and establishments.
- A separate release, for **1 September to 30 November**, reported **₹58.80 lakh** from **2,929** houses, apartments, shops, and bulk waste generators. **November is in both windows.** Keep the rupees in two columns.
- With the December note, GCC says it has given out **71,265** dry-waste bags, pasted the same number of stickers, and told conservancy workers in **all 200 wards** to collect only segregated waste.
- The September–November totals divide evenly for four of the five lines (₹1,000, ₹2,000, or ₹5,000). That is our division of the published sums. It is not a rate card printed by GCC.
- **698 is not 698 homes.** No paper has published a category split of the ₹24.63 lakh.

## Disclaimer

This is civic journalism for Chennai residents, apartment associations, and shopkeepers. It reads newspaper reports of two Greater Chennai Corporation notes: [The Hindu](${HINDU}) and [Dinamani](${DINAMANI}) on 6 December 2026, [Theekkathir](${THEEKKATHIR}) with a 5 December dateline, and the 4 December release carried by [PTI](${PTI}), [The New Indian Express](${TNIE}), [India Today](${INDIA_TODAY}), and [The Times of India](${TOI_DEC}) on 7 December. It is not a GCC challan, a zonal notice, or legal advice. Where a ward notice or a receipt differs from these totals, the official paper wins. Confirm a fine only from the notice served on the premises.

## Summary

**Chennai, 7 December 2026** — Greater Chennai Corporation has put a number on a month of source-segregation checks: **₹24.63 lakh** on **698** households and establishments, for waste that was not sorted at source between **1 November and 3 December 2026**.

The same note, reported by The Hindu, says the civic body has distributed **71,265 dry-waste collection bags**, pasted an equal number of awareness stickers on house entrances, and told conservancy workers in **all 200 wards** to collect only segregated waste. Battery-operated door-to-door vehicles now carry **four colour-coded bins**.

A second Corporation release, dated earlier in the week, is larger and easy to misread as the same story. From **1 September to 30 November**, GCC reported **₹58.80 lakh** from **2,929** houses, apartments, shops, and bulk waste generators. November sits in both periods. The two rupee figures belong in separate columns.

The picture at the top is an illustration of the four bin colours reported this week. It is not a GCC notice, a challan, or a photograph of a fined home.

## The two releases

| | 1 September–30 November | 1 November–3 December |
| --- | --- | --- |
| Amount reported | ₹58.80 lakh | ₹24.63 lakh |
| Cases | 2,929 | 698 |
| Category split | Published, below | Not published |
| First reported | 4 December (PTI and others). The Times of India, 7 December, 2:15 am IST | The Hindu, 6 December, 12:32 am IST. Dinamani the same morning |
| What else came with it | Thooymai Champs, a school awareness drive, in The New Indian Express and The Times of India | 71,265 bags, matching stickers, a 200-ward collection order, four bins on battery vehicles |

Dinamani’s report of the December note folds houses, apartments, shops, and bulk generators into the 698. The Hindu’s wording, which is the wording on the Corporation card now circulating, is “households and establishments.” Theekkathir lists individual houses, apartments, and commercial establishments, and attributes the warning to Commissioner **Dr G.S. Sameeran**. Until GCC publishes a break-up, treat 698 as premises, not as homes.

Dividing ₹24.63 lakh by 698 gives about **₹3,529 a case**. That average mixes categories. It is not a fine printed on a schedule.

Papers describe these sums both as fines imposed and as fines collected. A receipt is the record of what a premises actually paid.

## September to November, by category

These are the lines in the 4 December release. Four of them divide evenly. The pattern is visible in the totals. The text quoted in the papers still does not print a rate card.

| Who was fined | Cases | Amount | Even split of the published total |
| --- | --- | --- | --- |
| Individual houses that handed over mixed waste | 105 | ₹1.05 lakh | ₹1,000 |
| Apartment complexes | 29 | ₹1.95 lakh | Not an even split |
| Bulk waste generators | 519 | ₹25.95 lakh | ₹5,000 |
| Shops that handed over mixed waste | 709 | ₹14.18 lakh | ₹2,000 |
| Shops that did not keep two bins | 1,567 | ₹15.67 lakh | ₹1,000 |
| **Total** | **2,929** | **₹58.80 lakh** | |

The bulk-generator line is the one this site has followed since July, when a June round of **₹5.95 lakh on 120 generators** was the figure in public reporting, against a reported range of **₹5,000 to ₹25,000**. The September–November bulk line, ₹5,000 across 519 cases, sits at the bottom of that range. Registration, on-site wet-waste processing, and who is allowed to collect are unchanged. They are on the bulk-waste pages linked below.

Households are the new line. The New Indian Express recalls that GCC tried a **₹100** fine on houses in **2022**, then shelved it. In the September–November release the house cases work out to **₹1,000** each, and there are 105 of them. The early-December note does not say how many of the 698 are houses.

## From five zones to 200 wards

**Kuppai Pirippom – Naalai Kaapom** (“Segregate waste — save tomorrow”) started on **22 August 2026** as a 40-day door-to-door pilot. The Times of India named five zones — Valasaravakkam, Alandur, Adyar, Perungudi, and Sholinganallur — with 10,000 households identified in each, a dry-waste bag, and a sticker the collection crew would mark. Officials told the paper that fines under the Solid Waste Management Rules, 2026 would follow from the next month, and that the drive would spread.

On **1 October**, the same paper quoted Regional Deputy Commissioner **Aftab Rasool** on the pilot’s close. A private agency’s sticker count showed households segregating in those zones rising from **3,887 to 6,914** by **28 September**.

| Zone | Households segregating at the start | By 28 September |
| --- | --- | --- |
| Adyar (zone 13) | 1,980 | 3,400 |
| Alandur (zone 12) | 602 | 1,100 |
| Perungudi (zone 14) | 560 | 1,000 |
| Sholinganallur (zone 15) | 450 | 789 |
| Valasaravakkam (zone 11) | 343 | 625 |

The ending column adds up to 6,914, which matches the combined figure. The starting column adds up to **3,935**, while the combined starting figure in the same report is **3,887**. The underlying sheet is not public. Treat the zone lines as published.

That October story also said **45,000** dry-waste bags and **51,436** stickers were out in the pilot. The December note says **71,265** bags and an equal number of stickers. The sticker count in October was already higher than the bag count. GCC has not said how many of the 71,265 bags are inside the five pilot zones. The Hindu’s 5 December picture is from **Ward 31 in Manali**, so the door-to-door work is no longer only a south-Chennai pilot.

In August the Corporation was reported to be collecting about **6,150 tonnes** of garbage a day, with Kodungaiyur and Perungudi as the dumping grounds that receive what households do not sort. That tonne figure is from the 22 August report. It is not a December weighbridge number.

## Bin colours reported this week

Theekkathir’s report of the Commissioner’s briefing maps the four bins on the battery vehicles like this:

| Bin colour reported | What goes in |
| --- | --- |
| Green | Biodegradable / wet waste |
| Blue | Non-biodegradable / dry waste |
| Red | Sanitary waste, wrapped securely |
| Black | Batteries, e-waste, and other domestic hazardous waste |

Those colours line up with the four streams in the Solid Waste Management Rules, 2026 — wet, dry, sanitary, and special-care — already set out for bulk generators and for anyone comparing the [2019 bye-laws with the 2026 Rules](${RELATED_BYE}). The bin on your street’s vehicle is the one to follow. A zonal sticker that uses different colours wins over this table.

The practical change in the December note is at the gate. Workers in all 200 wards are instructed to take only segregated waste. In August, an Adyar resident told The Times of India that crews were still mixing bags that homes had sorted. On 7 December the same paper reported residents’ associations making that point again. A fine for mixed waste at the door, and a collection round that mixes it on the vehicle, cannot both be the system.

The National Green Tribunal’s Southern Bench has separately asked GCC to consider collecting wet waste and dry waste on different days. That schedule is still unpublished. This week’s instruction is a different design: one visit, four bins, mixed waste refused. Background: [NGT direction on collection days](${RELATED_NGT}).

## What GCC has still not put out

- A category split of the **698** and the **₹24.63 lakh** — houses, apartments, shops, bulk generators.
- A ward-wise or zone-wise table, so a reader can see whether their ward is in the fine list.
- Whether each figure is a penalty imposed or a penalty realised.
- How many of the **71,265** bags and stickers are outside the five zones counted in October.
- The collection-day calendar the NGT asked the Corporation to consider.
- One public list of who may collect each stream, and where it goes. That gap is already set out in [GCC must explain the system](${RELATED_EXPLAIN}).

## Sources

- [The Hindu, 6 December 2026](${HINDU}) — ₹24.63 lakh, 698, bags, stickers, 200 wards, Ward 31 Manali on 5 December.
- [Dinamani, 6 December 2026](${DINAMANI}) — Corporation note; houses, apartments, shops, and bulk generators counted together; amount described as collected.
- [Theekkathir, 5 December dateline](${THEEKKATHIR}) — Commissioner Dr G.S. Sameeran; four bin colours.
- [PTI, 4 December 2026](${PTI}), [The New Indian Express](${TNIE}), [India Today](${INDIA_TODAY}), [The Times of India, 7 December 2026](${TOI_DEC}) — ₹58.80 lakh, 2,929, category split.
- [The Times of India, 22 August 2026](${TOI_AUG}) — pilot launch.
- [The Times of India, 1 October 2026](${TOI_OCT}) — five-zone sticker count.
`;

  const analysisBody = `## What a house, a shop, and a flat can check this week

Sort wet, dry, sanitary, and domestic hazardous waste before the battery vehicle arrives, and follow the colour on that vehicle if it differs from the table above. A shop that was fined in the September–November release was fined either for handing over mixed waste or for not keeping two bins. Those are two different lines in the same release.

If the building may be a bulk waste generator — a large apartment, a hotel, a hospital, a campus — the household bag is only the first step. Registration on the GCC and CPCB portals, on-site wet waste, and an authorised collector are on the [readiness checklist](${RELATED_GUIDE}). The June and September–November bulk penalties are summarised in [the registration report](${RELATED_BWG}). Who is listed to collect, and where that list stops, is in [two vendors, four zones](${RELATED_VENDORS}) and the [paper trail on reported cancellations](${RELATED_PAPER}).

Ask the crew, once, whether segregated bags stay segregated after they leave the gate. If they do not, the fine and the collection round are out of step. That is the complaint residents’ associations put on the record this week.

## Related reading on mychennaicity.in

- [Bulk waste generators: registration under the 2026 Rules](${RELATED_BWG})
- [Chennai bye-laws 2019 and the 2026 Rules](${RELATED_BYE})
- [Who collects bulk waste: two vendors, four zones](${RELATED_VENDORS})
- [Bulk-waste agencies and the paper trail](${RELATED_PAPER})
- [GCC must explain the system](${RELATED_EXPLAIN})
- [NGT direction on wet and dry collection days](${RELATED_NGT})
- [Bulk Waste Generator readiness checklist](${RELATED_GUIDE})

## Editorial note

The two fine windows overlap in November. A summed figure would count November twice. The ₹3,529 average, and the ₹1,000 / ₹2,000 / ₹5,000 lines, are divisions of published totals. GCC has not printed those rates. The hero image is an illustration of the green, blue, red, and black bins reported by Theekkathir. It is not a photograph of Ward 31, a collection crew, or a premises that was fined. If a GCC press PDF arrives with a ward table or a challan split, replace the averages in this report with that table.

## Fine print — AI-assisted authoring

This report was drafted with AI-assisted news authoring and reviewed before publication. AI tools can mis-add two fine windows, or turn an average into an official rate. Cross-check the ₹24.63 lakh note and the ₹58.80 lakh note against the Corporation text before you treat either figure as the fine on your street.
`;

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
      "GCC fined 698 premises ₹24.63 lakh for mixed waste. November is already inside another tally.",
    summary:
      "From 1 November to 3 December, Greater Chennai Corporation reported ₹24.63 lakh in source-segregation fines on 698 premises, plus 71,265 dry-waste bags. A 1 September–30 November release of ₹58.80 lakh on 2,929 cases overlaps that window. Keep the two figures apart.",
    dek: "All 200 wards are told to collect only segregated waste. The ₹24.63 lakh note has no category split. The ₹58.80 lakh quarter does. November sits in both.",
    body,
    reportBody,
    analysisBody,
    category: "Chennai",
    areaHubSlug: null,
    status: "published" as const,
    publishedAt,
    featured: true,
    heroImageUrl: HERO_IMAGE_URL,
    sourceUrl: HINDU,
    sourceName:
      "The Hindu and Dinamani (6 Dec 2026); Theekkathir (5 Dec dateline); PTI, The New Indian Express, India Today (4 Dec); The Times of India (7 Dec, and the August–October Kuppai Pirippom reports)",
    authorByline: "mychennaicity.in editorial",
    interactiveJson: {
      type: "faq",
      items: [
        {
          question: "Can I add ₹24.63 lakh to ₹58.80 lakh?",
          answer:
            "No. The ₹24.63 lakh covers 1 November to 3 December. The ₹58.80 lakh covers 1 September to 30 November. November is inside both, so a sum would count November twice.",
        },
        {
          question: "Were all 698 cases households?",
          answer:
            "The Hindu’s line is households and establishments. Dinamani’s report of the Corporation note counts houses, apartments, shops, and bulk generators together. Neither published a category split of the ₹24.63 lakh.",
        },
        {
          question: "What is the fine for one house?",
          answer:
            "GCC has not printed a rate card for the December note. Dividing ₹24.63 lakh by 698 gives about ₹3,529, and that average mixes categories. In the September–November release, the 105 house cases divide evenly at ₹1,000 each.",
        },
        {
          question: "What should I put in each bin?",
          answer:
            "Theekkathir’s report of the Commissioner’s briefing says green for wet waste, blue for dry waste, red for sanitary waste wrapped securely, and black for batteries, e-waste, and other domestic hazardous waste. Follow the colours on your street’s collection vehicle if they differ.",
        },
      ],
    } as Record<string, unknown>,
    updatedAt: now,
  };

  if (existing) {
    await db.update(articles).set(values).where(eq(articles.id, existing.id));
    console.log("[seed-gcc-swm-fines] Refreshed article:", SLUG);
  } else {
    await db.insert(articles).values({
      ...values,
      createdAt: now,
    });
    console.log("[seed-gcc-swm-fines] Inserted article:", SLUG);
  }

  console.log(
    "[seed-gcc-swm-fines] Public URL:",
    `https://mychennaicity.in/chennai-local-news/${SLUG}`,
  );

  if (live) {
    await revalidateNewsAfterSeed({
      slug: SLUG,
      label: "seed-gcc-swm-fines",
    });
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
