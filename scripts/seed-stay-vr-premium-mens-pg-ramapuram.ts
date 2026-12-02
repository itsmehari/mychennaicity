/**
 * VR Premium Men's PG, Ramapuram.
 *
 * Dev:  `npm run db:seed:stay:vr-premium-mens-pg-ramapuram`
 * Live: `npm run db:seed:stay:vr-premium-mens-pg-ramapuram:live`
 */
import { config as loadEnv } from "dotenv";
import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import { and, eq } from "drizzle-orm";
import * as schema from "../src/db/schema";
import { cities, stayListings } from "../src/db/schema/tables";

const live = process.env.SEED_LIVE === "1" || process.argv.includes("--live");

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
      : "DATABASE_URL missing — add to .env.local",
  );
  process.exit(1);
}

const db = drizzle(neon(url), { schema });

const SLUG = "vr-premium-mens-pg-ramapuram";
const PHOTO = "/images/stays/vr-premium-mens-pg-ramapuram";

const listing = {
  slug: SLUG,
  kind: "pg" as const,
  title: "VR Premium Men's PG",
  summary:
    "Men's PG in Ramapuram. Single sharing ₹15,500, double ₹8,500, triple ₹7,500, and dormitory ₹5,500 a month. AC rooms. Near SRM College and DLF IT Park.",
  body: [
    "VR Premium Men's PG is a men's paying-guest house in Ramapuram, Chennai. The owner sent this notice to MyChennaiCity on 2 December 2026.",
    "Monthly rent, as sent: single sharing ₹15,500, double sharing ₹8,500, triple sharing ₹7,500, and dormitory ₹5,500.",
    "The owner lists AC rooms, a washing machine, a water purifier, and covered car parking. The owner describes the rooms as clean and comfortable.",
    "Nearby places named by the owner are SRM College and DLF IT Park. No street address was sent. Food, deposit, and how many beds are free were not stated.",
    "The photos show a corridor, two-bed and three-bed rooms, and bathrooms at the property.",
  ].join("\n\n"),
  audience: "Men",
  locationLabel: "Ramapuram, Chennai",
  nearby: ["SRM College", "DLF IT Park"],
  facilities: ["AC rooms", "Washing machine", "Water purifier", "Covered car parking"],
  rates: [
    { label: "Single sharing", amountInr: 15500, period: "month" as const },
    { label: "Double sharing", amountInr: 8500, period: "month" as const },
    { label: "Triple sharing", amountInr: 7500, period: "month" as const },
    { label: "Dormitory", amountInr: 5500, period: "month" as const },
  ],
  contactPhone: "9597434736",
  contactPhoneGated: true,
  imageUrls: [
    `${PHOTO}/corridor.jpg`,
    `${PHOTO}/room-two.jpg`,
    `${PHOTO}/room-three-light.jpg`,
    `${PHOTO}/room-three.jpg`,
    `${PHOTO}/bathroom-shower.jpg`,
    `${PHOTO}/bathroom-wash.jpg`,
  ],
  featured: true,
  status: "open" as const,
  publishedAt: new Date("2026-12-02T06:00:00.000Z"),
  expiresAt: new Date("2027-03-02T18:29:59.000Z"),
};

async function main() {
  const [city] = await db
    .select({ id: cities.id })
    .from(cities)
    .where(eq(cities.slug, "chennai"))
    .limit(1);
  if (!city) {
    console.error("City slug 'chennai' not found.");
    process.exit(1);
  }

  const [existing] = await db
    .select({ id: stayListings.id })
    .from(stayListings)
    .where(and(eq(stayListings.cityId, city.id), eq(stayListings.slug, SLUG)))
    .limit(1);

  if (existing) {
    await db
      .update(stayListings)
      .set({ ...listing, updatedAt: new Date() })
      .where(eq(stayListings.id, existing.id));
    console.log("[seed-stay] updated", SLUG);
  } else {
    await db.insert(stayListings).values({ ...listing, cityId: city.id });
    console.log("[seed-stay] inserted", SLUG);
  }
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
