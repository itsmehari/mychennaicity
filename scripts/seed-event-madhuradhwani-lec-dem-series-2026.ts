/**
 * Madhuradhwani / Adi Sankara Fine Arts Lec Dem Series
 * Arkay Convention Center, Mylapore. Poster: daily 31 Dec 2026–5 Jan 2027, 6:30 pm.
 * Five dated cards are printed. Friday 1 January is not on the poster.
 *
 * Dev:  `npm run db:seed:event:madhuradhwani-lec-dem`
 * Live: `npm run db:seed:event:madhuradhwani-lec-dem:live`
 *
 * Poster does not print a fare. Rasika.life lists the 31 Dec talk as free.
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

export const MADHURADHWANI_LEC_DEM_SLUG =
  "madhuradhwani-adi-sankara-lec-dem-series-mylapore-december-2026";

const live = isLiveSeed();
loadEventSeedEnv(live);
const db = drizzle(neon(requireDatabaseUrl(live)), { schema });

const DESCRIPTION = `**Presented by:** Madhuradhwani and Adi Sankara Fine Arts (marks on the poster).

**Lec Dem Series** is a set of evening lecture-demonstrations. The poster header prints **Daily from 31st Dec 2026 to 5th Jan 2027 at 6.30 pm**. Five dated cards follow. **Friday 1 January 2027 is not listed.**

**When:** **Thursday 31 December 2026 to Tuesday 5 January 2027**, **6:30 PM – 8:30 PM** on each printed card.

**Where:** **Arkay Convention Center, Mylapore**. The poster does not print a door number or a street.

**Entry:** the poster does not print a fare. [Rasika.life](https://rasika.life/events/talk-on-thyagesar-kuravanji-by-madhusudhanan-kalaiselvan-3NJgETQ9Oin9xAIoKx0Hju9EKuC) lists the 31 December talk as **free**. Confirm at the hall.

### Printed programme

**Thursday, 31st Dec 2026, 6.30 pm – 8.30 pm**
Talk on *“Thyagesar Kuravanji (தியாகேச குறவஞ்சி)”* by **Madhusudhanan Kalaiselvan**. **J B Keerthana** — Vocal.

**Saturday, 2nd Jan 2027, 6.30 pm – 8.30 pm**
Talk by **Dr Chita Madhavan**: *Srivilliputtur – The Sacred Sthalam and Its Divine Music*. **Padmashree Srinivasan** — Vocal.

**Sunday, 3rd Jan 2027, 6.30 pm – 8.30 pm**
**மலரும் நினைவுகள் / Malarum Ninaivugal — Memories that Bloom**. A special music remembering two towering personalities of Carnatic music: Nadhaswara Chakravarthy **T. N. Rajarathnam Pillai** and Sangita Kalanidhi **Maharajapuram Viswanatha Iyer**. Participating artists: **Neyveli R. Santhanagopalan**, **Maharajapuram Srinivasan**, **Nagai Muralidharan**, **Injikudi Subramaniam**.

**Monday, 4th Jan 2027, 4.30 pm – 6.30 pm**
*“Patrons & Carnatic Music”*. Talk by **Ravi Rajagopal**. **Ashwath Narayanan** — Vocal.
The header still says 6.30 pm. This card prints **4.30 pm – 6.30 pm**. Both lines stay as printed.

**Tuesday, 5th Jan 2027, 6.30 pm – 8.30 pm**
**Dr Sriram Parasuram** will do lec-dem on *“Beyond Sound – re-imagining Indian Classical Music as Architecture and Visual Art”*.

This listing is compiled from the poster. It is not a Madhuradhwani press note. Confirm the evening before you travel.`.trim();

async function main() {
  const cityId = await getChennaiCityId(db);
  const result = await upsertEvent(db, cityId, {
    slug: MADHURADHWANI_LEC_DEM_SLUG,
    title:
      "Madhuradhwani Lec Dem Series — Arkay Convention Center, Mylapore (31 Dec 2026–5 Jan 2027)",
    description: DESCRIPTION,
    startsAt: istToUtcDate(2026, 12, 31, 18, 30),
    endsAt: istToUtcDate(2027, 1, 5, 20, 30),
    allDay: false,
    venueName: "Arkay Convention Center",
    venueAddress: "Arkay Convention Center, Mylapore, Chennai",
    localityLabel: "Mylapore",
    featured: true,
  });
  console.log(
    "[seed-event-madhuradhwani-lec-dem]",
    result,
    MADHURADHWANI_LEC_DEM_SLUG,
  );
  await finishListingSeedLive({
    eventSlug: MADHURADHWANI_LEC_DEM_SLUG,
    label: "seed-event-madhuradhwani-lec-dem",
  });
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
