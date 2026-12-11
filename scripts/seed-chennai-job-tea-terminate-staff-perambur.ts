/**
 * Staff — Tea Terminate, Pallavan Salai, Perambur.
 * Flyer 11 Dec 2026. Two shifts, two monthly figures. Male or female.
 * Phone icon: 89395 68061 and 88257 70324. No door number, seat count, or qualification.
 * Not featured — Perambur has no area-hub page.
 *
 * Dev:  `npm run db:seed:chennai-job:tea-terminate-staff-perambur`
 * Live: `npm run db:seed:chennai-job:tea-terminate-staff-perambur:live`
 */
import { config as loadEnv } from "dotenv";
import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import { and, eq, ilike, or } from "drizzle-orm";
import { finishListingSeedLive } from "./lib/seed-event-shared";
import * as schema from "../src/db/schema";
import { cities, employers, jobPostings } from "../src/db/schema/tables";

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

const EMPLOYER_SLUG = "tea-terminate";
const EMPLOYER_NAME = "Tea Terminate";
const JOB_SLUG = "staff-tea-terminate-pallavan-salai-perambur-december-2026";
const FLYER_IMAGE =
  "/images/listings/tea-terminate-staff-perambur-december-2026.png";
const PHONE_A = "8939568061";
const PHONE_A_DISPLAY = "89395 68061";
const PHONE_B = "8825770324";
const PHONE_B_DISPLAY = "88257 70324";
const TEL_A = `tel:+91${PHONE_A}`;
const TEL_B = `tel:+91${PHONE_B}`;
const WA_A = `https://wa.me/91${PHONE_A}?text=${encodeURIComponent(
  "Hi, I saw the staff opening at Tea Terminate, Pallavan Salai, Perambur, on MyChennaiCity and would like to apply.",
)}`;
const WA_B = `https://wa.me/91${PHONE_B}?text=${encodeURIComponent(
  "Hi, I saw the staff opening at Tea Terminate, Pallavan Salai, Perambur, on MyChennaiCity and would like to apply.",
)}`;

async function main() {
  const matches = await db
    .select({
      slug: jobPostings.slug,
      title: jobPostings.title,
      status: jobPostings.status,
    })
    .from(jobPostings)
    .where(
      or(
        ilike(jobPostings.body, `%${PHONE_A}%`),
        ilike(jobPostings.body, `%${PHONE_A_DISPLAY}%`),
        ilike(jobPostings.body, `%${PHONE_B}%`),
        ilike(jobPostings.body, `%${PHONE_B_DISPLAY}%`),
        ilike(jobPostings.applicationUrl, `%${PHONE_A}%`),
        ilike(jobPostings.applicationUrl, `%${PHONE_B}%`),
        eq(jobPostings.slug, JOB_SLUG),
      ),
    );

  const other = matches.filter((row) => row.slug !== JOB_SLUG);
  if (other.length > 0) {
    console.log("[seed-job] Same phone already on another listing. Skipping.");
    for (const row of other) {
      console.log(`- ${row.status} /chennai-jobs/${row.slug} — ${row.title}`);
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

  let employerId: string;
  const [existingEmp] = await db
    .select({ id: employers.id })
    .from(employers)
    .where(eq(employers.slug, EMPLOYER_SLUG))
    .limit(1);
  if (existingEmp) {
    employerId = existingEmp.id;
    await db
      .update(employers)
      .set({ name: EMPLOYER_NAME, updatedAt: new Date() })
      .where(eq(employers.id, employerId));
    console.log("[seed-job] Employer refreshed:", EMPLOYER_SLUG);
  } else {
    const [ins] = await db
      .insert(employers)
      .values({
        name: EMPLOYER_NAME,
        slug: EMPLOYER_SLUG,
        verified: false,
      })
      .returning({ id: employers.id });
    employerId = ins.id;
    console.log("[seed-job] Inserted employer:", EMPLOYER_SLUG);
  }

  const [existingJob] = await db
    .select({ id: jobPostings.id })
    .from(jobPostings)
    .where(and(eq(jobPostings.cityId, city.id), eq(jobPostings.slug, JOB_SLUG)))
    .limit(1);

  const now = new Date();
  const validThrough = new Date(now);
  validThrough.setDate(validThrough.getDate() + 90);

  const body = `
![Tea Terminate wanted-staff flyer — Pallavan Salai, Perambur](${FLYER_IMAGE})

**${EMPLOYER_NAME}** is hiring **staff** at **Pallavan Salai, Perambur**. The poster says **male or female**.

The two boxes are two shifts, not one combined pay:

- **6:00 AM – 11:00 AM** — **₹7,000 per month**
- **6:00 AM – 11:00 AM and 8:00 PM – 10:00 PM** — **₹8,500 per month**

No door number, qualification, or seat count is printed. The name on the poster is **TEA TERMINATE**.

## Role at a glance

| | |
| --- | --- |
| **Role** | Staff |
| **Place** | Pallavan Salai, Perambur, Chennai |
| **Who can apply** | Male or female |
| **Morning only** | 6:00 AM – 11:00 AM · ₹7,000 / month |
| **Split shift** | 6:00 AM – 11:00 AM and 8:00 PM – 10:00 PM · ₹8,500 / month |

## How to apply

The poster shows a phone. Call either number:

- **[${PHONE_A_DISPLAY}](${TEL_A})** · [WhatsApp](${WA_A})
- **[${PHONE_B_DISPLAY}](${TEL_B})** · [WhatsApp](${WA_B})

Say you are applying for staff at Tea Terminate, Pallavan Salai, Perambur, and which shift you want. Say you saw it on **MyChennaiCity jobs**.

**Safety note:** Do **not** pay any upfront registration or security fee. Confirm the shift and the pay for that shift before you join.

## Common questions

### What is the pay?

**₹7,000 per month** for **6:00 AM – 11:00 AM**. **₹8,500 per month** for **6:00 AM – 11:00 AM and 8:00 PM – 10:00 PM**. The higher figure is not added on top of the lower one.

### Who can apply?

**Male or female.** The poster does not print an age limit, a qualification, or years of experience.

### Where is the job?

**Pallavan Salai, Perambur, Chennai.** No door number is printed.

### How do I apply?

Call **${PHONE_A_DISPLAY}** or **${PHONE_B_DISPLAY}**.
`.trim();

  const values = {
    employerId,
    cityId: city.id,
    slug: JOB_SLUG,
    title: "Staff — Tea Terminate (Pallavan Salai, Perambur)",
    body,
    locationLabel: "Pallavan Salai, Perambur, Chennai",
    status: "open" as const,
    employmentType: null,
    validThrough,
    applicationUrl: TEL_A,
    salaryDisclosed: true,
    salaryMin: 7_000,
    salaryMax: 8_500,
    salaryUnit: "MONTH",
    schemaEligible: true,
    openingsCount: 1,
    remotePolicy: "onsite" as const,
    updatedAt: now,
  };

  if (existingJob) {
    await db
      .update(jobPostings)
      .set(values)
      .where(eq(jobPostings.id, existingJob.id));
    console.log("[seed-job] Refreshed:", JOB_SLUG);
  } else {
    await db.insert(jobPostings).values({
      ...values,
      publishedAt: now,
      createdAt: now,
    });
    console.log("[seed-job] Inserted:", JOB_SLUG);
  }

  console.log("[seed-job] Done:", `/chennai-jobs/${JOB_SLUG}`);
  await finishListingSeedLive({
    jobSlug: JOB_SLUG,
    label: "seed-chennai-job-tea-terminate-staff-perambur",
  });
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
