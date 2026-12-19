/**
 * Tambaram civic projects — print review of six stalled works, checked
 * against earlier published sanctions (19 Dec 2026).
 *
 * The print table’s six lines add to ₹254 crore. The headline says ₹264 crore.
 * Earlier Times of India reports put the Radial Road water line at ₹5 crore,
 * not ₹30 crore. Keep those columns apart.
 *
 * Dev:  npm run db:seed:tambaram-stalled-civic-projects-december-2026
 * Live: npm run db:seed:tambaram-stalled-civic-projects-december-2026:live
 */
import { config as loadEnv } from "dotenv";
import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import { and, eq } from "drizzle-orm";
import * as schema from "../src/db/schema";
import { articles, cities } from "../src/db/schema/tables";
import { revalidateNewsAfterSeed } from "./lib/revalidate-news-after-seed";

const HERO_IMAGE_URL =
  "/images/articles/tambaram-stalled-civic-projects-december-2026.jpg";

const TOI_WATER_JUL =
  "https://timesofindia.indiatimes.com/city/chennai/13000-residents-along-radial-road-to-get-piped-water-by-year-end/articleshow/132334402.cms";
const TOI_WATER_AUG =
  "https://timesofindia.indiatimes.com/city/chennai/tambaram-seeks-metrowater-hydrant-to-ease-radial-road-water-shortage/articleshow/133072055.cms";
const TOI_WATER_NOV =
  "https://timesofindia.indiatimes.com/city/chennai/four-months-on-5-crore-radial-road-water-project-yet-to-take-off/articleshow/135471134.cms";
const TOI_LAKES =
  "https://timesofindia.indiatimes.com/city/chennai/tambaram-plans-165-cr-restoration-of-7-lakes-as-urban-expansion-gathers-pace/articleshow/132632647.cms";
const TOI_PARKS =
  "https://timesofindia.indiatimes.com/city/chennai/tambaram-corporation-to-get-8-more-parks-at-7-5-crore-in-chennai/articleshow/128621153.cms";
const TOI_TOWER =
  "https://timesofindia.indiatimes.com/city/chennai/tambaram-to-get-towering-8cr-landmark-by-year-end/articleshow/128686438.cms";
const TOI_MLCP =
  "https://timesofindia.indiatimes.com/city/chennai/tambaram-corpn-plans-2-multi-level-car-parking-lots/articleshow/128434243.cms";
const TOI_MUTHURANGAM =
  "https://timesofindia.indiatimes.com/city/chennai/tambaram-to-redevelop-muthurangam-park-into-glow-garden-at-11-2-crore/articleshow/132546062.cms";
const TOI_HANGING =
  "https://timesofindia.indiatimes.com/city/chennai/hanging-lakes-out-to-dry/articleshow/130616784.cms";
const TOI_NGT =
  "https://timesofindia.indiatimes.com/city/chennai/fast-track-sewage-work-to-save-madambakkam-lake-ngt-tells-tambaram-corpn/articleshow/131692220.cms";
const TOI_SEWAGE_DUMP =
  "https://timesofindia.indiatimes.com/city/chennai/sewage-dumping-threatens-lake-restoration-along-tambarams-radial-road/articleshow/136544333.cms";
const TOI_LAKE_6CR_2023 =
  "https://timesofindia.indiatimes.com/city/chennai/tambaram-corporation-to-clean-up-madambakkam-lake-at-rs-6-crore/articleshow/105136263.cms";
const TNIE_BUDGET =
  "https://www.newindianexpress.com/cities/chennai/2026/Feb/11/tambaram-corporation-unveils-surplus-budget-rs-200-cr-infra-projects";
const TNIE_UGD =
  "https://www.newindianexpress.com/cities/chennai/2026/Apr/12/mcc-forces-tambaram-corporation-to-put-off-rs-585-crore-sewage-project";
const TNIE_SEWER =
  "https://www.newindianexpress.com/cities/chennai/2026/Mar/19/tambaram-corporation-plans-underground-sewer-to-protect-madambakkam-lake";
const DTNEXT_BUDGET =
  "https://www.dtnext.in/news/chennai/tambaram-corporation-announces-surplus-budget-of-nearly-rs-2-cr-for-2026-27";
const HINDU_STP =
  "https://www.thehindu.com/news/cities/chennai/residents-oppose-sewage-treatment-plant-near-madambakkam-lake/article70718492.ece";
const CM_MAYOR =
  "https://citizenmatters.in/stalled-ugd-expansion-delays-in-government-funding-remain-a-challenge-tambaram-mayor/";
const CM_STP =
  "https://citizenmatters.in/cpcb-norms-ignored-community-voices-rise-against-stp-near-chennais-madambakkam-lake/";
const PARK_TENDER =
  "https://app.atlenza.com/tender/tcmc-development-of-new-park-and-play-field-at-nandhi-nagar-in-ward-no-fed420116a0d4fde8adedae659a5342a";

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
const SLUG = "tambaram-stalled-civic-projects-december-2026";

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

  const publishedAt = new Date("2026-12-19T06:30:00.000Z");
  const now = new Date();

  const reportBody = `## Key takeaways

- A Times of India print review on **19 December 2026** said six Tambaram Corporation projects, billed at a combined **₹264 crore**, had made little progress months after they were announced.
- The six lines in that print table add to **₹254 crore**, not ₹264 crore. The missing ₹10 crore is not explained on the page.
- Earlier published reports put the Radial Road drinking-water line at **₹5 crore**. The print table lists **₹30 crore**. Keep those two figures in separate columns until the corporation prints a sanction order.
- The largest line is **₹165 crore** to restore seven lakes. In July the commissioner said work would start after a Water Resources Department no-objection certificate. No later public note found for this report says that certificate has been issued or that work has begun.
- The six lines sit beside a larger unfinished job: underground drainage for leftover areas. Mayor Vasantha Kumari told Citizen Matters on **15 December** that only about half the corporation has UGD, and that a tender halted by the election and the change of government now needs a fresh start.

## Disclaimer

This is civic journalism for Tambaram and south Chennai residents. It reads a Times of India print page dated 19 December 2026, headlined “Big-ticket plans, little progress in Tambaram,” and checks that page against earlier published reports from [The Times of India](${TOI_LAKES}), [The New Indian Express](${TNIE_UGD}), [DT Next](${DTNEXT_BUDGET}), [The Hindu](${HINDU_STP}), and [Citizen Matters](${CM_MAYOR}). It is not a Tambaram Corporation notice, a tender award, or a completion certificate. Where a council resolution, a sanction order, or a tender document differs from these figures, the official paper wins. Confirm a project only from the corporation or the department that owns the work.

## Summary

**Tambaram, 19 December 2026** — Six civic works announced for Tambaram this year were sold as water, parks, parking, a landmark, sewage treatment, and lake restoration. A Times of India print review this morning said most of them are still at land acquisition, a detailed project report, or an approval that has not arrived.

The print page puts the combined value at **₹264 crore**. The six budget lines printed under that headline add to **₹254 crore**. That ₹10 crore gap is the first thing a reader should notice, because the rest of the page asks residents to treat the total as a settled civic bill.

The second thing to notice is that several of those rupee figures do not match what the same newspaper reported when the projects were first announced. The Radial Road drinking-water line was reported in July, August, and November as a **₹5 crore** pipeline. The print table this morning lists **₹30 crore**. Parks were reported in February as **₹7.5 crore** for eight new parks plus **₹24 crore** for four sensory parks. The print table lists **₹20 crore**. A Madambakkam sewage plant is listed at **₹6 crore**. The 2026 sewerage papers describe a much larger underground-drainage scheme, with a treatment plant measured in tens of millions of litres a day.

None of that erases the civic problem. Apartments on Pallavaram–Thoraipakkam Radial Road still buy tanker water. Lakes still take sewage. Only about half of Tambaram has underground drainage. What it does mean is that a single headline total is not yet a reliable scorecard.

The picture at the top is an illustration of a weed-choked suburban lake beside apartment blocks. It is not a photograph of Madambakkam, Rajakilpakkam, or any other named waterbody, and it is not a corporation notice.

## What the print review listed

The print page describes Tambaram as **87 sq km**, about **11 lakh** people, **five zones**, and **70 wards**. Other 2026 reports have used nearby but different figures: **87.6 sq km** in March, **84.7 sq km** in July, and a population of about **10.11 lakh** in August. A proposed merger of surrounding panchayats would change both the area and the population. Until the corporation publishes one current table, treat each figure as the number used in that report.

| Print line, 19 December | Print budget | Print status |
| --- | --- | --- |
| Drinking water, listed as a nodal / Radial Road project | ₹30 crore | Stuck after land acquisition |
| Parks and recreational facilities | ₹20 crore | DPR and approvals pending for critical works |
| Landmark tower, listed at Kamaraj Nagar | ₹8 crore | Land acquisition pending; DPR yet to be sanctioned |
| Multi-level car parking | ₹25 crore | DPR under preparation; land acquisition yet to begin |
| Madambakkam sewage treatment plant | ₹6 crore | DPR under preparation; land acquisition yet to begin |
| Restoration of seven lakes | ₹165 crore | DPR prepared; quality approval and implementation pending |
| **Sum of the six print lines** | **₹254 crore** | Headline total on the same page: **₹264 crore** |

The six lines add as printed. ₹30 + ₹20 + ₹8 + ₹25 + ₹6 + ₹165 = ₹254 crore. The page does not show a seventh project that would close the ₹10 crore gap.

## Drinking water on Radial Road

This is the line residents can feel this week. Gated communities along Pallavaram–Thoraipakkam Radial Road have spent years on private tankers because the corridor grew faster than the pipes.

On **11 July**, [The Times of India](${TOI_WATER_JUL}) reported a **₹5 crore** project to lay about **25 km** of distribution pipeline between Pallavaram GST Road and Keelkattalai, for more than **13,000** residents, with a year-end target. The same report put the corridor demand at **2.7 million litres a day**, Tambaram’s city demand at about **135 MLD**, and supply at about **90 MLD**. Commissioner S. Balachander said work would begin within a month.

On **9 August**, [the same reporter](${TOI_WATER_AUG}) quoted the commissioner saying **₹5 crore** had been sanctioned for a permanent network along about **13 km** of Radial Road, to be finished within three months of start. The corporation had also asked Metro Water, on 31 July, for a temporary hydrant so tankers could fill from a known source. The Radial Road area demand in that report was **6 MLD**.

On **2 November**, [The Times of India](${TOI_WATER_NOV}) said the July project had still not started. The demand figure in that report was **5 MLD**, not 2.7 MLD. Commissioner R. Saranya said the project would be checked and that action would be taken. Resident T. M. Krishnan said apartment complexes had been spending about **₹1.5 lakh a month** on tanker water. The report compared Metro Water’s domestic charges with private tanker rates of about **₹2,500 for 9,000 litres** and **₹6,000 for 18,000 litres**.

The 19 December print table lists this line at **₹30 crore** and says it is stuck after land acquisition. No sanction order found for this report revises the earlier **₹5 crore** figure. Until such an order is published, the ₹5 crore reports and the ₹30 crore print line should not be added, averaged, or treated as the same sanction.

Mayor Vasantha Kumari told [Citizen Matters](${CM_MAYOR}) on 15 December that Tambaram’s supply is still short of need. She put current supply at about **75 litres per person**, against a requirement of about **123 litres**. She also said the corporation had appointed a consultant to study a common pipeline network, and that this was not a decision to privatise supply.

## Parks, a landmark tower, and parking

Parks are the second place where the print rupees and the February announcements diverge.

On **21 February**, [The Times of India](${TOI_PARKS}) reported **₹7.5 crore** for eight new parks in East Tambaram, Perungalathur, Pallavaram, Thiruneermalai, and Irumbuliyur, with play areas, open gyms, native trees, and CCTV linked to the command centre. The same report said **₹24 crore** had been planned for four sensory parks for children and people with disabilities. Residents of Irumbuliyur, Hasthinapuram, and Camp Road told the paper that existing parks were poorly kept and, after 6 pm, used for illegal activity.

The December print table folds parks and recreation into **₹20 crore**. That figure is not the February sum of ₹7.5 crore and ₹24 crore. A smaller, separate park tender published on **18 December** shows the scale of one ward work: a new park and play field at Nandhi Nagar, Ward 19, Zone 2, estimated at **₹20.7 lakh**, with bids closing on **5 January 2027** ([tender listing](${PARK_TENDER})). That tender is not the eight-park package. It does show that some park work is still at the bid stage in the last fortnight of the year.

The landmark tower is the one line whose rupee figure has stayed stable. On **23 February**, [The Times of India](${TOI_TOWER}) reported **₹8 crore** for a tower in a park on **two acres** of open-space reservation land along Radial Road in Zone 2, targeted for the end of 2026. Commissioner Balachander compared the idea to Anna Nagar Tower Park. Urban planner T. Shankar said the site is about **10 km** from West Tambaram Market Road and nearly **16 km** from East Tambaram. The December print table places the tower at **Kamaraj Nagar**. Those are different location descriptions. The February report is the last detailed public location found for this article.

Multi-level parking was announced on **17 February** as **two** facilities, one along GST Road and one in East Tambaram, with a combined **₹25 crore** budget and a year-end target ([The Times of India](${TOI_MLCP})). Each building was described as three storeys plus two basements. The February capacity table, for each facility, was **20 cars** on each basement, **57 two-wheelers** on the ground floor, **78** on each of the first and second floors, and **103** on the third. The December print graphic shows a smaller two-wheeler count: **32** on the ground floor and **18** on each of the first and second floors, with the same **20 cars** on each basement. Land acquisition was already named as unfinished in February, when parking charges were left until after tender and land. The December status line still says land acquisition has not begun.

A separate park promise is also still on the calendar. On **22 July**, [The Times of India](${TOI_MUTHURANGAM}) reported **₹11.20 crore** to reopen the four-acre Muthurangam Park in West Tambaram as a glow garden, with completion by the end of 2026. Later tender records show smaller packages inside that park, including LED lights awarded in August. This report has not found a public note that the park has reopened.

## Seven lakes, and the sewage that keeps arriving

The **₹165 crore** lake line is the largest item on the print table, and it is the one whose project description has been most consistent.

On **26 July**, [The Times of India](${TOI_LAKES}) named the seven lakes: **Madambakkam, Veeraraghavan, Nemilichery, Nanmangalam, Selaiyur, Peerkankaranai, and Rajakilpakkam**. Chief engineer P. V. Srinivasan described desilting, removal of encroachments and invasive weeds, stronger bunds, rebuilt weirs and sluices, restored feeder channels, interception of sewage, fencing, walking tracks, native trees, bird habitat, floating wetlands, CCTV, and water-level sensors. Commissioner Balachander said the corporation would obtain a no-objection certificate from the Water Resources Department before work began. Darwin Annadurai of Eco Society of India said the corporation had spent only about **₹17 crore** on five lakes over five years, and that restoration fails if sewage is still entering the water.

The December print status — DPR prepared, quality approval and implementation pending — matches that July position. This report has not found a later public note that the WRD certificate has been issued or that restoration has started on the seven-lake package.

The lakes were already in poor shape before this proposal. On **30 April**, [The Times of India](${TOI_HANGING}) reported that five Tambaram waterbodies had shrunk by **44 percent**. Rajakilpakkam had gone from about **105 acres to 30**. Nanmangalam had a **₹70 crore** WRD project report and no restoration start. Perungalathur lake had a **₹6 crore** corporation allocation. Those April figures are a different set of works from the July ₹165 crore package. Do not add them.

Sewage is why lake spending keeps failing. On **13 June**, the southern bench of the National Green Tribunal ordered Tambaram Corporation to fast-track underground sewerage for Madambakkam lake, and until then to run interception and diversion and decentralised treatment ([The Times of India](${TOI_NGT})). The Water Resources Department was given six months for desilting, weed removal, and bund protection. On **8 December**, [The Times of India](${TOI_SEWAGE_DUMP}) reported that more than **₹300 crore** had gone into four Radial Road lakes — Pallavaram Periya Eri, Putheri, Keelkattalai, and Narayanapuram — and that tanker dumping and illegal connections were undoing the work. Those four lakes are not the same seven named in the ₹165 crore proposal.

## The ₹6 crore sewage line, and the larger drain that is still waiting

The print table lists a Madambakkam sewage treatment plant at **₹6 crore**. That rupee figure appears in older lake reporting. In **November 2023**, [The Times of India](${TOI_LAKE_6CR_2023}) reported a **₹6 crore** Madambakkam lake cleanup, with 13 illegal sewage inlets to be intercepted. In **April 2026**, the hanging-lakes report used **₹6 crore** for Perungalathur lake. Neither of those is a 2026 sanction for a Madambakkam treatment plant.

The 2026 sewerage papers describe a different scale. [The New Indian Express](${TNIE_SEWER}) reported in March that a **267 km** underground network would serve **37,540** buildings in Chitlapakkam, Sembakkam, and Madambakkam, with a **35 MLD** plant at Pazhathottam. In April, [the same paper](${TNIE_UGD}) said administrative sanction for leftover areas had been given on **4 February** at **₹585 crore**, bids had been received, and tender processing was then held because of the election Model Code of Conduct.

Residents have separately opposed a treatment plant near Madambakkam lake. [The Hindu](${HINDU_STP}) reported a 1 March protest. [Citizen Matters](${CM_STP}) reported a **27 MLD** proposal, resident fears about shallow groundwater, and a commissioner statement that relocation remained possible. On 15 December the mayor told Citizen Matters that Madambakkam was chosen because government land was available, and that a properly run plant should not cause the odour residents fear.

On 15 December the mayor also said the previous government had sanctioned nearly **₹1,300 crore** to extend UGD to Chitlapakkam, Sembakkam, Madambakkam, Perungalathur, Peerkankaranai, and Thiruneermalai; that tenders were halted when the election began and the government changed; and that the new administration must restart the process. DT Next’s February budget report had already recorded opposition councillors asking about an earlier **₹800 crore** underground-drainage announcement. These crore figures — ₹585 crore, ₹800 crore, ₹1,300 crore — come from different papers and different descriptions of leftover-area drainage. They should not be added into one sewerage bill.

The February 2026-27 budget itself was presented as a surplus of about **₹1.92 crore**, with revenue of **₹1,447.42 crore** ([DT Next](${DTNEXT_BUDGET}); [The New Indian Express](${TNIE_BUDGET})). The New Indian Express listed **₹27.95 crore** for four lakes and 17 ponds, a smaller lake line than the July ₹165 crore proposal. AIADMK councillors called it a paper budget and said nearly **30 percent** of the previous year’s projects had not been completed.

## Fact box

| Item | Figure used in this report | Source |
| --- | --- | --- |
| Print headline total | ₹264 crore for six projects | Times of India print, 19 December 2026 |
| Sum of the six print lines | ₹254 crore | Addition of the print table |
| Radial Road water, earlier reports | ₹5 crore | Times of India, 11 July, 9 August, 2 November 2026 |
| Radial Road water, print table | ₹30 crore | Times of India print, 19 December 2026 |
| Eight new parks | ₹7.5 crore | Times of India, 21 February 2026 |
| Four sensory parks | ₹24 crore | Times of India, 21 February 2026 |
| Parks line, print table | ₹20 crore | Times of India print, 19 December 2026 |
| Landmark tower | ₹8 crore | Times of India, 23 February 2026, and the print table |
| Two multi-level parking lots | ₹25 crore | Times of India, 17 February 2026, and the print table |
| Seven-lake restoration | ₹165 crore | Times of India, 26 July 2026, and the print table |
| Leftover-area sewerage sanction | ₹585 crore | The New Indian Express, 12 April 2026 |
| Mayor’s UGD figure | nearly ₹1,300 crore | Citizen Matters, 15 December 2026 |
| Corporation UGD coverage | about half the city | Mayor, Citizen Matters, 15 December 2026 |

## Sources

- Times of India print review, 19 December 2026, “Big-ticket plans, little progress in Tambaram.” An online copy of that print page was not found for this report.
- [Times of India, 11 July 2026](${TOI_WATER_JUL}) — ₹5 crore Radial Road pipeline, year-end target.
- [Times of India, 9 August 2026](${TOI_WATER_AUG}) — ₹5 crore sanction; Metro Water hydrant request.
- [Times of India, 2 November 2026](${TOI_WATER_NOV}) — pipeline work not started after four months.
- [Times of India, 26 July 2026](${TOI_LAKES}) — ₹165 crore, seven named lakes.
- [Times of India, 21 February 2026](${TOI_PARKS}) — ₹7.5 crore for eight parks; ₹24 crore for four sensory parks.
- [Times of India, 23 February 2026](${TOI_TOWER}) — ₹8 crore landmark tower on Radial Road.
- [Times of India, 17 February 2026](${TOI_MLCP}) — two parking lots, ₹25 crore.
- [Times of India, 22 July 2026](${TOI_MUTHURANGAM}) — Muthurangam Park, ₹11.20 crore.
- [Times of India, 30 April 2026](${TOI_HANGING}) — five lakes shrunk 44 percent.
- [Times of India, 13 June 2026](${TOI_NGT}) — NGT order on Madambakkam lake.
- [Times of India, 8 December 2026](${TOI_SEWAGE_DUMP}) — sewage dumping on four Radial Road lakes.
- [Times of India, 11 November 2023](${TOI_LAKE_6CR_2023}) — ₹6 crore Madambakkam lake cleanup.
- [The New Indian Express, 11 February 2026](${TNIE_BUDGET}) — 2026-27 budget.
- [DT Next, 10 February 2026](${DTNEXT_BUDGET}) — surplus budget and opposition walkout.
- [The New Indian Express, 19 March 2026](${TNIE_SEWER}) — 267 km sewer and 35 MLD plant.
- [The New Indian Express, 12 April 2026](${TNIE_UGD}) — ₹585 crore tender held for the Model Code.
- [The Hindu, 8 March 2026](${HINDU_STP}) — residents oppose a plant near Madambakkam lake.
- [Citizen Matters, 19 May 2026](${CM_STP}) — 27 MLD plant proposal and siting dispute.
- [Citizen Matters, 15 December 2026](${CM_MAYOR}) — mayor on UGD, funds, water, and the Madambakkam plant.
- [Nandhi Nagar park tender listing](${PARK_TENDER}) — ₹20.7 lakh, bids close 5 January 2027.
`;

  const analysisBody = `## What a Tambaram resident can check this month

Ask for the paper, not the headline. For Radial Road water, the useful documents are the sanction order, the tender, and a start date. If the sanction still says ₹5 crore, the December print line of ₹30 crore needs an explanation. If a new sanction says ₹30 crore, the July to November reports need a correction. Either way, tanker bills continue until a pipe is charged.

For the seven lakes, the useful document is the Water Resources Department no-objection certificate named in July. Desilting without cutting sewage inlets will repeat the December report on the four Radial Road lakes. For Madambakkam, the useful documents are the NGT compliance note, the chosen plant site, and the leftover-area sewer tender after the election halt.

For parks, parking, and the landmark tower, the useful documents are land papers and a sanctioned detailed project report. A year-end target that has reached 19 December without those papers is still a proposal.

The mayor’s 15 December interview is the latest on-record account of why larger works slowed: government funding, a tender stopped by the election and the change of government, and a corporation that says it depends on the state for about 70 percent of expected revenue. That account does not replace a project-wise progress sheet. It does explain why a February surplus budget and a July lake proposal can both still be waiting in December.

## Related reading on mychennaicity.in

- [Chennai local news](/chennai-local-news)
- [Chennai today](/chennai-today)

## Editorial note

The ₹254 crore sum is our addition of the six print lines. The print page itself says ₹264 crore. The ₹5 crore water figure is from three earlier Times of India reports. The ₹30 crore water figure is from the 19 December print table. This report does not choose one of those water figures as the true sanction. The hero image is an illustration. It is not a photograph of a named Tambaram lake, a corporation office, or a work site. If the corporation publishes a project-wise statement, replace the conflicting rupees in this report with that statement.

## Fine print — AI-assisted authoring

This report was drafted with AI-assisted news authoring and reviewed before publication. AI tools can add a print table wrongly, or treat two different rupee figures as one sanction. Cross-check the 19 December print page and the earlier corporation reports before you treat ₹264 crore, ₹5 crore, or ₹30 crore as the cost of the work on your street.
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
      "Tambaram’s six civic plans were billed at ₹264 crore. The print table adds to ₹254 crore, and most work is still waiting.",
    summary:
      "A 19 December print review said six Tambaram projects worth ₹264 crore had made little progress. The six lines add to ₹254 crore. Earlier reports put Radial Road water at ₹5 crore, not ₹30 crore. The ₹165 crore lake package still needs a WRD no-objection, and leftover-area drainage is waiting on a fresh tender.",
    dek: "Water, parks, parking, a landmark tower, a sewage plant, and seven lakes. Several rupee figures on the print page do not match the sanctions reported when the works were announced.",
    body,
    reportBody,
    analysisBody,
    category: "Chennai",
    areaHubSlug: null,
    status: "published" as const,
    publishedAt,
    featured: true,
    heroImageUrl: HERO_IMAGE_URL,
    sourceUrl: TOI_LAKES,
    sourceName:
      "Times of India print review (19 Dec 2026) and earlier Times of India reports (Feb–Dec 2026); The New Indian Express; DT Next; The Hindu; Citizen Matters",
    authorByline: "mychennaicity.in editorial",
    interactiveJson: {
      type: "faq",
      items: [
        {
          question: "Do the six Tambaram projects add up to ₹264 crore?",
          answer:
            "The 19 December print headline says ₹264 crore. The six lines on the same page — ₹30, ₹20, ₹8, ₹25, ₹6 and ₹165 crore — add to ₹254 crore. The page does not show a seventh project that would close the ₹10 crore gap.",
        },
        {
          question: "Is the Radial Road water project ₹5 crore or ₹30 crore?",
          answer:
            "Times of India reports on 11 July, 9 August and 2 November 2026 put the pipeline at ₹5 crore. The 19 December print table lists ₹30 crore. This report keeps both figures until the corporation publishes a sanction order.",
        },
        {
          question: "Which seven lakes are in the ₹165 crore plan?",
          answer:
            "The Times of India named Madambakkam, Veeraraghavan, Nemilichery, Nanmangalam, Selaiyur, Peerkankaranai and Rajakilpakkam on 26 July 2026. The commissioner said work would start after a Water Resources Department no-objection certificate.",
        },
        {
          question: "Is the Madambakkam sewage plant a ₹6 crore project?",
          answer:
            "The 19 December print table lists ₹6 crore. That rupee figure appears in older lake-cleanup reports. The 2026 sewerage papers describe a 267 km network and a treatment plant measured in tens of millions of litres a day, inside a leftover-area scheme reported at ₹585 crore.",
        },
        {
          question: "Does Tambaram already have underground drainage?",
          answer:
            "Mayor Vasantha Kumari told Citizen Matters on 15 December 2026 that only about half the corporation has underground drainage, and that leftover-area tenders halted by the election and the change of government need a fresh start.",
        },
      ],
    } as Record<string, unknown>,
    updatedAt: now,
  };

  if (existing) {
    await db.update(articles).set(values).where(eq(articles.id, existing.id));
    console.log("[seed-tambaram-stalled] Refreshed article:", SLUG);
  } else {
    await db.insert(articles).values({
      ...values,
      createdAt: now,
    });
    console.log("[seed-tambaram-stalled] Inserted article:", SLUG);
  }

  console.log(
    "[seed-tambaram-stalled] Public URL:",
    `https://mychennaicity.in/chennai-local-news/${SLUG}`,
  );

  if (live) {
    await revalidateNewsAfterSeed({
      slug: SLUG,
      label: "seed-tambaram-stalled",
    });
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
