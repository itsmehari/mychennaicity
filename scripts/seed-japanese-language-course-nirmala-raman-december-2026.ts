/**
 * Classified: Japanese language course — Nirmala Raman, Mekiki Partners.
 * Category `tuition`. Flyer prints JLPT N5 & N4, NAT-TEST 5Q & 4Q,
 * new batch from 21 December 2026, registrations open.
 * No fee, hours, mode, street, or locality on the flyer.
 * Call + WhatsApp on the listing. Phone is printed, so it stays public.
 *
 * Dev:  `npm run db:seed:japanese-language-course-nirmala-raman`
 * Live: `npm run db:seed:japanese-language-course-nirmala-raman:live`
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
      : "DATABASE_URL missing — add to .env.local or secrets/database.local.env",
  );
  process.exit(1);
}

const db = drizzle(neon(url), { schema });
const sql = neon(url);

async function ensureFeaturedImageColumns() {
  await sql`ALTER TABLE classified_listings ADD COLUMN IF NOT EXISTS featured boolean DEFAULT false NOT NULL`;
  await sql`ALTER TABLE classified_listings ADD COLUMN IF NOT EXISTS image_urls jsonb`;
}

const SLUG = "japanese-language-course-jlpt-n5-n4-december-2026";
const PHONE = "9841084294";
const PHONE_DISPLAY = "98410 84294";
const EMAIL = "nirmalram@gmail.com";
const POSTER_NAME = "Nirmala Raman";
const IMAGE = "/images/classifieds/japanese-language-course-nirmala-raman-december-2026.png";

async function main() {
  await ensureFeaturedImageColumns();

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
## Japanese language course — new batch from 21 December 2026

**${POSTER_NAME}**, Japanese Language Trainer, is taking registrations for **Japanese language courses**. The flyer says **new batches** start on **21 December 2026**. Registrations are open.

### Courses printed on the flyer
- **JLPT (N5 & N4)**
- **NAT-TEST (5Q & 4Q)**

The flyer also prints **Learn Japanese** and **日本語を学ぼう**, and names **Mekiki Partners**.

### What the flyer does not print
No fee, class hours, online or classroom mode, street, or locality.

### Contact
**${POSTER_NAME}** — Japanese Language Trainer  
Call / WhatsApp: **${PHONE_DISPLAY}**  
Email: **${EMAIL}**

Use the **Call** and **WhatsApp** buttons on this page. WhatsApp opens a ready message that names **MyChennaiCity** and this ad.

Mention that you saw this course on **MyChennaiCity**.

### Before you pay
MyChennaiCity does not run the course. Confirm the fee, timetable, and whether classes are online or in person before you register or transfer money.

More tuition ads: [Chennai tuition classifieds](/chennai-classifieds?category=tuition).
`.trim();

  const values = {
    cityId: city.id,
    slug: SLUG,
    title:
      "Japanese language course — JLPT N5 & N4, batch from 21 December 2026",
    body,
    category: "tuition",
    posterName: POSTER_NAME,
    posterUrl: null,
    locationLabel: null,
    contactPhone: PHONE,
    contactPhoneGated: false,
    areaHubSlug: null,
    featured: false,
    imageUrls: [IMAGE],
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
    label: "seed-japanese-language-course-nirmala-raman",
  });
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
