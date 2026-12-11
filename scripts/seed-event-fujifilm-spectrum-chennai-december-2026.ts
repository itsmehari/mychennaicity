/**
 * Fujifilm Spectrum — Chennai edition, Victoria Public Hall, 11–13 Dec 2026.
 * Source: https://spectrum.fujifilmxacademy.com/ (live page and /register, 3 Dec 2026).
 * Venue line: Greater Chennai Corporation visit note and CMDA heritage list.
 *
 * Dev:  `npm run db:seed:event:fujifilm-spectrum-chennai`
 * Live: `npm run db:seed:event:fujifilm-spectrum-chennai:live`
 *
 * Lead pin: `HUB_LEAD_EVENT_SLUGS` in `src/lib/events/event-hub-helpers.ts`.
 * Poster: `public/images/events/fujifilm-spectrum-chennai-victoria-public-hall-december-2026.png`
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

export const FUJIFILM_SPECTRUM_CHENNAI_SLUG =
  "fujifilm-spectrum-chennai-victoria-public-hall-december-2026";

const SITE = "https://spectrum.fujifilmxacademy.com/";
const REGISTER = "https://spectrum.fujifilmxacademy.com/register";
const GCC = "https://gccservices.in/victoriapublichall/visit";

const live = isLiveSeed();
loadEventSeedEnv(live);
const db = drizzle(neon(requireDatabaseUrl(live)), { schema });

const DESCRIPTION = `**Presented by:** FUJIFILM India (Fujifilm X Academy)

**Fujifilm Spectrum 2026 — Chennai edition** is the city’s stop on FUJIFILM India’s imaging festival. The official page’s line is **Imagine. Create. Inspire.** It describes a pan-India “Click to Print” festival for the X-Series, GFX-Series, instax, photo imaging, and Fujinon optics.

**When:** **Friday 11 December to Sunday 13 December 2026**, **11:00 AM onwards**. A closing time is **not** printed.

**Where:** **Victoria Public Hall**, Chennai. The Greater Chennai Corporation visit note places the hall **beside Ripon Building, E.V.R. Periyar Salai, Park Town, Chennai 600003** ([gccservices.in](${GCC})). The Spectrum page links a maps search for the hall and does not print a door number.

**Entry:** The tickets block says **Free Registration**. The live form is at [spectrum.fujifilmxacademy.com/register](${REGISTER}). The FAQ on the same site still says registrations for Chennai “will open soon.” Use the form, and write to **fujifilmxacademy@gmail.com** if the two lines disagree.

### Programme on the Chennai page

The floor stays open as **Exhibition Gallery and Experience Zones** from **11:00 AM onwards** each day. Named sessions:

**Day 1 — Friday 11 December**

- 12:00 PM – 1:30 PM — **Get Real**, Iqbal Mohamed (Guest Mentor)
- 3:00 PM – 5:00 PM — **Finding stories in everyday life**, Mouhamed Moustapha (X-Ambassador)

**Day 2 — Saturday 12 December**

- 12:00 PM – 1:30 PM — **Beginning of a new ERA**, Saravanakumar (X-Ambassador)
- 3:00 PM – 5:00 PM — **From Citylight to Starlight**, Arun Siddharth (Nex-Gen Creator)

**Day 3 — Sunday 13 December**

- 12:00 PM – 1:30 PM — **Photography as a way of life**, Avani Rai (X-Ambassador)
- 3:00 PM – 5:00 PM — **Beyond the frame — The Art and Science of Visual Storytelling**, Rathnavelu ISC (Randy), listed as Guest Mentor and “Legendary Cinematographer”

### What the overview cards name

Touch and Try (X and GFX), Master Insight sessions, a creator exhibition, a community meet, an instax zone, imaging and print, gifts, a Fujinon binoculars zone, and a Creator Quest. The page does not print a zone-by-zone timetable beyond the sessions above.

### Registration

The form asks for name, email, phone, an age range that starts at **18–22**, an optional Instagram handle, a **day-wise pass** (11 December, 12 December, 13 December, or all three days), whether you use Fujifilm, gender, a photography or video style, workshop interest (yes or no), where you heard about Spectrum, and a reason for attending. No ticket price is printed.

Official page: [spectrum.fujifilmxacademy.com](${SITE}).

This listing is compiled from that page, the registration form, the Corporation’s hall note, and the CMDA draft heritage list (Victoria Public Hall, E.V.R. Periyar Salai, Park Town). It is not an FUJIFILM India press note. Confirm the pass and the day’s clock on the official page before you travel.`.trim();

async function main() {
  const cityId = await getChennaiCityId(db);
  const result = await upsertEvent(db, cityId, {
    slug: FUJIFILM_SPECTRUM_CHENNAI_SLUG,
    title:
      "Fujifilm Spectrum — Victoria Public Hall, Chennai (11–13 Dec 2026)",
    description: DESCRIPTION,
    startsAt: istToUtcDate(2026, 12, 11, 11, 0),
    endsAt: istToUtcDate(2026, 12, 13, 23, 59),
    allDay: false,
    venueName: "Victoria Public Hall",
    venueAddress:
      "Beside Ripon Building, E.V.R. Periyar Salai, Park Town, Chennai 600003",
    localityLabel: "Park Town",
    featured: true,
  });
  console.log(
    "[seed-event-fujifilm-spectrum-chennai]",
    result,
    FUJIFILM_SPECTRUM_CHENNAI_SLUG,
  );
  await finishListingSeedLive({
    eventSlug: FUJIFILM_SPECTRUM_CHENNAI_SLUG,
    label: "seed-event-fujifilm-spectrum-chennai",
  });
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
