/**
 * Classified: ground-floor shop wanted across Chennai for a tea shop,
 * biryani shop, or small restaurant. Category `property`.
 * Size 200–400 sq ft. Rent ₹15,000–₹25,000. No poster name, no street.
 * Contact is printed as 984077239 (9 digits). Do not pad it into tel: or wa.me.
 * The page shows Call and WhatsApp only for a 10-digit mobile, so those
 * buttons stay off until a full number is given.
 *
 * Dev:  `npm run db:seed:shop-wanted-tea-biryani-chennai`
 * Live: `npm run db:seed:shop-wanted-tea-biryani-chennai:live`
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

const SLUG = "shop-wanted-tea-biryani-small-restaurant-chennai-december-2026";
const PHONE = "984077239";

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
## கடை வாடகைக்கு தேவை – சென்னை

சென்னை முழுவதும் **டீக்கடை / பிரியாணி கடை / சிறிய உணவகம்** நடத்த **Ground Floor** கடை தேவை.

- அளவு: **200–400 sq ft**
- வாடகை: **₹15,000–₹25,000**
- ஏற்கெனவே ஓடிக்கொண்டிருக்கும் கடை அல்லது **goodwill** கடை முன்னுரிமை
- **Main road** மற்றும் நல்ல மக்கள் நடமாட்டம் உள்ள இடம் தேவை
- நேரடி உரிமையாளர்கள் மற்றும் புரோக்கர்கள் தொடர்புகொள்ளலாம்

தொடர்பு எண்: **${PHONE}**

## Shop wanted on rent — Chennai

A reader wants a **ground-floor shop** anywhere in **Chennai** to run a **tea shop, biryani shop, or small restaurant**. This is a requirement, not a shop offered for rent.

| | |
| --- | --- |
| **Size** | 200–400 sq ft |
| **Rent** | ₹15,000–₹25,000 |
| **Floor** | Ground floor |
| **Preferred** | A shop that is already running, or a goodwill shop |
| **Place** | A main road with good footfall, anywhere in Chennai |
| **Who can reply** | Owners and brokers |

No street, deposit, or poster name was given.

## Contact

**${PHONE}**

The number is printed as given. This page does not turn it into a call or WhatsApp button.

Mention that you saw this requirement on **MyChennaiCity**.

## Before you share a shop or a token

- MyChennaiCity does not inspect the shop or broker the deal.
- Confirm the rent, the street, and what is included before you hand over keys or a token.

Other property ads: [Chennai property classifieds](/chennai-classifieds?category=property).
`.trim();

  const values = {
    cityId: city.id,
    slug: SLUG,
    title:
      "Shop wanted on rent — tea shop, biryani shop, or small restaurant, Chennai",
    body,
    category: "property",
    posterName: null,
    posterUrl: null,
    locationLabel: "Chennai",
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
    label: "seed-shop-wanted-tea-biryani-chennai",
  });
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
