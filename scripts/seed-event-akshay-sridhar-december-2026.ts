/**
 * Akshay Sridhar — Chennai December Music Season 2026 Concert Schedule.
 * Three Mylapore dates. 22 and 23 December print a finish. 25 December does not.
 *
 * Dev:  `npm run db:seed:event:akshay-sridhar`
 * Live: `npm run db:seed:event:akshay-sridhar:live`
 *
 * Poster: `public/images/music/akshay-sridhar-chennai-december-music-season-2026.png`
 * The sheet does not print a ticket link or a fare.
 */
import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import * as schema from "../src/db/schema";
import { akshaySridhar } from "../src/content/music/artists/akshay-sridhar";
import { concertEventDescription, concertEventTitle } from "../src/content/music/event-copy";
import { concertHoldEnd, concertPrintsFinish } from "../src/content/music/format";
import {
  finishListingSeedLive,
  getChennaiCityId,
  istToUtcDate,
  isLiveSeed,
  loadEventSeedEnv,
  requireDatabaseUrl,
  upsertEvent,
} from "./lib/seed-event-shared";

const live = isLiveSeed();
loadEventSeedEnv(live);
const db = drizzle(neon(requireDatabaseUrl(live)), { schema });

function ymd(date: string): [number, number, number] {
  const [year, month, day] = date.split("-").map(Number);
  return [year, month, day];
}

async function main() {
  const cityId = await getChennaiCityId(db);
  const artist = akshaySridhar;
  const chennaiDates = artist.concerts.filter((concert) => concert.eventSlug);
  let firstSlug = "";

  for (const concert of chennaiDates) {
    if (
      concert.startHour == null ||
      concert.startMinute == null ||
      !concert.eventSlug
    ) {
      throw new Error(`Cannot seed ${concert.id}: missing start`);
    }
    const [year, month, day] = ymd(concert.date);
    let endHour: number;
    let endMinute: number;
    if (concertPrintsFinish(concert)) {
      endHour = concert.printedEndHour!;
      endMinute = concert.printedEndMinute!;
    } else {
      const hold = concertHoldEnd(concert);
      if (!hold || hold.hour > 23) {
        throw new Error(`Cannot seed ${concert.id}: missing hold`);
      }
      endHour = hold.hour;
      endMinute = hold.minute;
    }
    const result = await upsertEvent(db, cityId, {
      slug: concert.eventSlug,
      title: concertEventTitle(artist, concert),
      description: concertEventDescription(artist, concert),
      startsAt: istToUtcDate(year, month, day, concert.startHour, concert.startMinute),
      endsAt: istToUtcDate(year, month, day, endHour, endMinute),
      allDay: false,
      venueName: concert.venueName,
      venueAddress: concert.venueAddress,
      localityLabel: concert.localityLabel,
      featured: false,
    });
    if (!firstSlug) firstSlug = concert.eventSlug;
    console.log("[seed-event-akshay-sridhar]", result, concert.eventSlug);
  }

  await finishListingSeedLive({
    eventSlug: firstSlug,
    label: "seed-event-akshay-sridhar",
  });
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
