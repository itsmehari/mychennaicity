/**
 * Indian Dance Festival — Shore Temple, Mamallapuram, 18 Dec 2026–17 Jan 2027.
 *
 * Dev:  `npm run db:seed:event:indian-dance-festival-mamallapuram`
 * Live: `npm run db:seed:event:indian-dance-festival-mamallapuram:live`
 *
 * Poster hours: 05:30 PM – 08:00 PM. Tamil Nadu Tourism event page: 5:30 PM – 8:30 PM.
 * Print both. Opening-night card on the poster ends at 8:00 PM.
 * Sources read 19 Dec 2026: poster, https://www.tndancefestival.com,
 * https://www.tamilnadutourism.tn.gov.in/events/indian-dance-festival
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

export const INDIAN_DANCE_FESTIVAL_SLUG =
  "indian-dance-festival-shore-temple-mamallapuram-2026-27";

const SITE = "https://www.tndancefestival.com";
const TOURISM =
  "https://www.tamilnadutourism.tn.gov.in/events/indian-dance-festival";

const live = isLiveSeed();
loadEventSeedEnv(live);
const db = drizzle(neon(requireDatabaseUrl(live)), { schema });

const DESCRIPTION = `**Organiser:** Department of Tourism, Government of Tamil Nadu

The poster prints **Indian Dance Festival** and **இந்திய நாட்டியத் திருவிழா**. The [Tamil Nadu Tourism event page](${TOURISM}) names the department.

The festival runs at the Shore Temple through mid-January. Opening night was **Friday 18 December 2026**. The run continues through **Sunday 17 January 2027**.

**When:** **18 December 2026 – 17 January 2027**. The poster prints **05:30 PM – 08:00 PM**. The [Tamil Nadu Tourism event page](${TOURISM}) prints **5:30 PM – 8:30 PM**. Both clocks stay. Opening night on the poster ends at **8:00 PM**.

**Where:** **Shore Temple, Mamallapuram**. The tourism page names the **Sea Shore Temple Complex, Mamallapuram**, near the Arjuna’s Penance relief. The poster does not print a gate or a street.

**Entry:** **Free entry** on the poster. The official site says **Free entry · All are welcome**.

Official programme: [tndancefestival.com](${SITE}). Tourism note: [Indian Dance Festival](${TOURISM}).

### Grand inauguration — Friday 18 December 2026

Poster line: **Hon’ble Minister for Tourism Thiru S. RAJESH KUMAR**.

- 5:30–6:00 PM — Mangala Isai, **Govt. Music College, Chennai**
- 6:00–6:30 PM — Inauguration
- 6:30–7:00 PM — Bharathanatyam, **Padmashree Kalaimamani Smt. Meenakshi Sitharanjan**, Chennai
- 7:00–7:30 PM — Folk, **Kalaivalarmani Thiru. G. Sundharamoorthi**, Sundaramoorthi Dance Company, Kancheepuram
- 7:30–8:00 PM — Bharathanatyam, **Thiru. V. Sankar “Sankaralaya”**, The Temple of Music & Dance, Chennai

### Saturday 19 December 2026 — official site, read 19 December

The festival site marked **Day 2 / 31** and listed:

- 5.30–6.00 PM — **Thiru. D. Kumar**, Sri Padavettamman, Sri Mariyamman Therukoothu Nadaga kuzhu, Tiruvannamalai (Folk)
- 6.00–6.30 PM — **Naatiya Kalaimani Guru Dr. S. Narmadha**, Sri Narumugai Naatyalaya, Chennai (Bharathanatyam)
- 6.30–7.00 PM — **Tmt. M. Sakthi**, Sri Om Sakthi puravi Natya Nayyandi mela kalai kuzhu, Cuddalore (Folk)
- 7.00–7.30 PM — **Ms. S. Sujitha & S. Vinitha**, Shri Bharatha Kala Mandhir, Chennai (Bharathanatyam)
- 7.30–8.00 PM — **Smt. Lalitha Ganapathi**, Sri Noopurlaya School of Performing arts, Chennai (Bharathanatyam)

The same site prints **31 evenings of dance**, **155 performances**, and **11 dance forms**. Later evenings are on the official programme. This listing does not copy the full month.

Contact printed on the festival site: **1800 4253 1111**, **tntourism@tn.gov.in**. The tourism department page prints toll-free **1800-425-31111**. Both numbers stay.

This listing is compiled from the poster, the festival site, and the Tamil Nadu Tourism event page. Confirm the evening’s line-up before you drive down ECR.`.trim();

async function main() {
  const cityId = await getChennaiCityId(db);
  const result = await upsertEvent(db, cityId, {
    slug: INDIAN_DANCE_FESTIVAL_SLUG,
    title:
      "Indian Dance Festival — Shore Temple, Mamallapuram (18 Dec 2026–17 Jan 2027)",
    description: DESCRIPTION,
    startsAt: istToUtcDate(2026, 12, 18, 17, 30),
    endsAt: istToUtcDate(2027, 1, 17, 20, 30),
    allDay: false,
    venueName: "Shore Temple",
    venueAddress: "Sea Shore Temple Complex, Mamallapuram, Tamil Nadu",
    localityLabel: "Mamallapuram",
    featured: true,
  });
  console.log(
    "[seed-event-indian-dance-festival-mamallapuram]",
    result,
    INDIAN_DANCE_FESTIVAL_SLUG,
  );
  await finishListingSeedLive({
    eventSlug: INDIAN_DANCE_FESTIVAL_SLUG,
    label: "seed-event-indian-dance-festival-mamallapuram",
  });
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
