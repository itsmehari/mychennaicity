/**
 * Classified: 2 BHK for rent — Saligramam (near Jaigopal Garodia Government School).
 * Category `property`. Families only. Call + WhatsApp on the listing.
 *
 * Dev:  `npm run db:seed:flat-rent-2bhk-saligramam-november-2026`
 * Live: `npm run db:seed:flat-rent-2bhk-saligramam-november-2026:live`
 */
import { config as loadEnv } from "dotenv";
import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import { and, eq } from "drizzle-orm";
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

const SLUG = "flat-rent-2bhk-saligramam-november-2026";

const PHONE = "9444507009";
const PHONE_DISPLAY = "94445 07009";
const MAPS = "https://maps.app.goo.gl/pTgZySMzVfmNmtW56";

const IMAGES = [
  "/images/classifieds/2bhk-saligramam-november-2026-entrance.jpg",
  "/images/classifieds/2bhk-saligramam-november-2026-bedroom.jpg",
  "/images/classifieds/2bhk-saligramam-november-2026-kitchen.jpg",
  "/images/classifieds/2bhk-saligramam-november-2026-bathroom-basin.jpg",
  "/images/classifieds/2bhk-saligramam-november-2026-bathroom.jpg",
];

async function main() {
  await ensureFeaturedImageColumns();

  const [city] = await db
    .select({ id: cities.id })
    .from(cities)
    .where(eq(cities.slug, "chennai"))
    .limit(1);

  if (!city) {
    console.error("City slug 'chennai' not found. Run db:seed or create city first.");
    process.exit(1);
  }

  const now = new Date();
  const expiresAt = new Date(now);
  expiresAt.setDate(expiresAt.getDate() + 90);

  const body = `## Flat for rent — 2 BHK, Saligramam

**2 BHK apartment for rent** in **Saligramam**, Chennai — about **1,100 sq ft**, **second floor with a lift**. The advertiser says the flat is **for families only**. Bachelors and pets are not permitted.

### Rent and advance
- **Rent:** ₹27,000 per month (**maintenance included**)
- **Advance:** ₹2,00,000
- **No monthly maintenance charges** (as stated)

### Layout
- **2 BHK** — about **1,100 sq ft**
- **2 bathrooms** — **1 attached** and **1 common**
- **Second floor** with **lift**
- **Corporation water** supply
- **Two-wheeler parking**

### Who can apply
- **Families only**
- **Bachelors are not permitted**
- **Pets are not permitted**
- If you visit, share the **number of family members** and a **preferred time**

### Location
**Saligramam**, Chennai. Nearby landmark: **Jaigopal Garodia Government School** and **Saligramam Bus Depot**.

Map pin shared by the advertiser: [open the location](${MAPS}).

A door number was not printed on the note. Confirm the building before you visit.

### Photos
The five photos show the entrance hall, a bedroom with loft storage, the kitchen, and both bathrooms. Confirm what you see on a visit.

### Contact
**${PHONE_DISPLAY}**

Use the **Call** and **WhatsApp** buttons on this page. WhatsApp opens a ready message that names **MyChennaiCity** and this flat, and leaves lines for the number of family members and a visit time.

### Before you pay
MyChennaiCity does not inspect the flat or broker the deal. Visit in person, confirm rent, advance, family rules, and get terms in writing before you transfer any deposit.

More property ads: [Chennai property classifieds](/chennai-classifieds?category=property).`.trim();

  const values = {
    cityId: city.id,
    slug: SLUG,
    title: "2 BHK for rent — Saligramam, 1,100 sq ft, ₹27,000 (families only)",
    body,
    category: "property",
    posterName: "Owner",
    posterUrl: null,
    locationLabel: "Saligramam, Chennai (near Jaigopal Garodia Government School)",
    contactPhone: PHONE,
    contactPhoneGated: false,
    areaHubSlug: "kodambakkam-t-nagar",
    featured: true,
    imageUrls: IMAGES,
    status: "open" as const,
    publishedAt: now,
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
      createdAt: now,
    });
    console.log("[seed-classified] Inserted listing:", SLUG);
  }

  console.log(
    "[seed-classified] Public URL:",
    `https://mychennaicity.in/chennai-classifieds/${SLUG}`,
  );

  await finishListingSeedLive({
    classifiedSlug: SLUG,
    label: "seed-flat-rent-2bhk-saligramam-november-2026",
  });
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
