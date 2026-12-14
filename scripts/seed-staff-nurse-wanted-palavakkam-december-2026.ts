/**
 * Classified: staff nurse wanted for a newly opening clinic in Palavakkam.
 * No clinic name. Pay negotiable. Contact 88258 31225.
 * Unnamed hirer → services, not the jobs desk.
 *
 * Dev:  `npm run db:seed:staff-nurse-wanted-palavakkam`
 * Live: `npm run db:seed:staff-nurse-wanted-palavakkam:live`
 */
import { config as loadEnv } from "dotenv";
import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import { and, eq, ilike, or } from "drizzle-orm";
import * as schema from "../src/db/schema";
import { cities, classifiedListings } from "../src/db/schema/tables";
import { finishListingSeedLive } from "./lib/seed-event-shared";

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
      : "DATABASE_URL missing — add to .env.local",
  );
  process.exit(1);
}

const db = drizzle(neon(url), { schema });

const SLUG = "staff-nurse-wanted-newly-opening-clinic-palavakkam-december-2026";
const PHONE = "8825831225";
const PHONE_DISPLAY = "88258 31225";
const PHONE_TEL = `tel:+91${PHONE}`;

async function main() {
  const matches = await db
    .select({
      slug: classifiedListings.slug,
      title: classifiedListings.title,
      status: classifiedListings.status,
    })
    .from(classifiedListings)
    .where(
      or(
        ilike(classifiedListings.contactPhone, `%${PHONE}%`),
        ilike(classifiedListings.body, `%${PHONE}%`),
        ilike(classifiedListings.body, `%${PHONE_DISPLAY}%`),
        eq(classifiedListings.slug, SLUG),
      ),
    );

  const other = matches.filter((row) => row.slug !== SLUG);
  if (other.length > 0) {
    console.log("[seed-classified] Same number already on another ad. Skipping.");
    for (const row of other) {
      console.log(`- ${row.status} /chennai-classifieds/${row.slug} — ${row.title}`);
    }
    process.exit(0);
  }

  const [city] = await db
    .select({ id: cities.id })
    .from(cities)
    .where(eq(cities.slug, "chennai"))
    .limit(1);
  if (!city) {
    console.error("City slug 'chennai' not found. Seed cities first.");
    process.exit(1);
  }

  const now = new Date();
  const expiresAt = new Date(now);
  expiresAt.setDate(expiresAt.getDate() + 90);

  const body = `
## Staff nurse wanted — Palavakkam

A **newly opening clinic** in **Palavakkam, Chennai** needs a **staff nurse**.

The note does not name the clinic, the shift, the qualification, or a salary figure. Pay is **negotiable**.

## Contact

Call **[${PHONE_DISPLAY}](${PHONE_TEL})**.

Mention that you saw this notice on **MyChennaiCity**.

**Safety note:** Do **not** pay any upfront registration or security fee. The only number in the note is **${PHONE_DISPLAY}**.

More help-wanted ads: [Chennai services classifieds](/chennai-classifieds?category=services).
`.trim();

  const values = {
    cityId: city.id,
    slug: SLUG,
    title: "Staff nurse wanted — newly opening clinic, Palavakkam",
    body,
    category: "services",
    posterName: null,
    posterUrl: null,
    locationLabel: "Palavakkam, Chennai",
    contactPhone: PHONE,
    contactPhoneGated: false,
    areaHubSlug: null,
    featured: false,
    imageUrls: null,
    status: "open" as const,
    expiresAt,
    updatedAt: now,
  };

  const [existing] = await db
    .select({ id: classifiedListings.id })
    .from(classifiedListings)
    .where(
      and(eq(classifiedListings.cityId, city.id), eq(classifiedListings.slug, SLUG)),
    )
    .limit(1);

  if (existing) {
    await db
      .update(classifiedListings)
      .set(values)
      .where(eq(classifiedListings.id, existing.id));
    console.log("[seed-classified] Refreshed listing:", SLUG);
  } else {
    await db.insert(classifiedListings).values({
      ...values,
      publishedAt: now,
      createdAt: now,
    });
    console.log("[seed-classified] Inserted listing:", SLUG);
  }

  console.log("[seed-classified] Public URL:", `/chennai-classifieds/${SLUG}`);

  await finishListingSeedLive({
    classifiedSlug: SLUG,
    label: "seed-staff-nurse-wanted-palavakkam",
  });
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
