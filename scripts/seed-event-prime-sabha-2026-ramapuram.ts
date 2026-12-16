/**
 * Prime Sabha 2026 — The Geetham Auditorium, SRM Prime Hospital, Ramapuram.
 * Poster: 25, 26 and 27 December 2026, 5 PM onwards. Entry free, limited entries.
 * QR opens a Google Form titled "Prime Sabha by SRM Prime Hospital".
 * No artist names, door number, or closing time are printed.
 *
 * Dev:  `npm run db:seed:event:prime-sabha-2026`
 * Live: `npm run db:seed:event:prime-sabha-2026:live`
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

export const PRIME_SABHA_2026_SLUG =
  "prime-sabha-2026-geetham-auditorium-srm-prime-ramapuram";

const REGISTER =
  "https://docs.google.com/forms/d/e/1FAIpQLScWwbs91JIrjca2qQsYQ7cDS3vXT-6diC7DlMg2y_lsqUzjmw/viewform";

const live = isLiveSeed();
loadEventSeedEnv(live);
const db = drizzle(neon(requireDatabaseUrl(live)), { schema });

const DESCRIPTION = `**Presented by:** SRM Prime Hospital, Ramapuram

**Prime Sabha 2026** is billed as a celebration of classical arts and culture. The poster does not name the artists.

**When:** **Friday 25, Saturday 26, and Sunday 27 December 2026**, **5:00 PM onwards** each day. A closing time is not printed.

**Where:** **The Geetham Auditorium**, SRM Prime Hospital, Ramapuram, Chennai. The poster does not print a door number or a street.

**Entry:** **Free.** The poster also says **limited entries**.

### Register

The poster QR opens a Google Form titled **Prime Sabha by SRM Prime Hospital**: [register](${REGISTER}).

This listing is compiled from the poster and that form title. It is not an SRM Prime Hospital press note. Confirm the evening and your registration before you travel.`.trim();

async function main() {
  const cityId = await getChennaiCityId(db);
  const result = await upsertEvent(db, cityId, {
    slug: PRIME_SABHA_2026_SLUG,
    title:
      "Prime Sabha 2026 — Geetham Auditorium, SRM Prime Hospital, Ramapuram",
    description: DESCRIPTION,
    startsAt: istToUtcDate(2026, 12, 25, 17, 0),
    endsAt: istToUtcDate(2026, 12, 27, 23, 59),
    allDay: false,
    venueName: "The Geetham Auditorium, SRM Prime Hospital",
    venueAddress: "SRM Prime Hospital, Ramapuram, Chennai",
    localityLabel: "Ramapuram",
    featured: true,
  });
  console.log("[seed-event-prime-sabha-2026]", result, PRIME_SABHA_2026_SLUG);
  await finishListingSeedLive({
    eventSlug: PRIME_SABHA_2026_SLUG,
    label: "seed-event-prime-sabha-2026",
  });
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
