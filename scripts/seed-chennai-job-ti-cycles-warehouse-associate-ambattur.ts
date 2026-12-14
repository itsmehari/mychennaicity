/**
 * Warehouse Associate — TI Cycles, Ambattur, Chennai.
 * Flyer 13 Dec 2026. Male or female. Freshers and experienced.
 * 10th / 12th / any degree. Take-home ₹18,000 / month.
 * ESI, PF, canteen, safety shoe, and uniform stay in the body.
 * Phone icon: 73974 24163. No street, shift, seat count, or website.
 * Featured on ambattur-annanagar through 13 Mar 2027.
 *
 * Dev:  `npm run db:seed:chennai-job:ti-cycles-warehouse-associate-ambattur`
 * Live: `npm run db:seed:chennai-job:ti-cycles-warehouse-associate-ambattur:live`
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

const EMPLOYER_SLUG = "ti-cycles";
const EMPLOYER_NAME = "TI Cycles";
const JOB_SLUG = "warehouse-associate-ti-cycles-ambattur-december-2026";
const FLYER_IMAGE =
  "/images/listings/ti-cycles-warehouse-associate-ambattur-december-2026.jpg";
const PHONE = "7397424163";
const PHONE_DISPLAY = "73974 24163";
const TEL = `tel:+91${PHONE}`;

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
        ilike(jobPostings.body, `%${PHONE}%`),
        ilike(jobPostings.body, `%${PHONE_DISPLAY}%`),
        ilike(jobPostings.applicationUrl, `%${PHONE}%`),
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
      .set({
        name: EMPLOYER_NAME,
        updatedAt: new Date(),
      })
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
![TI Cycles hiring flyer — Warehouse Associate, Ambattur, Chennai](${FLYER_IMAGE})

**${EMPLOYER_NAME}** is hiring a **Warehouse Associate** in **Ambattur, Chennai**. The flyer says **male or female**. **Freshers and experienced** people can apply.

Take-home pay is **₹18,000 a month**. ESI and PF, a canteen, a safety shoe, and a uniform are named separately and are not added into that figure.

The flyer does not print a street, a shift, a seat count, or a website.

This page is compiled from the hiring flyer.

## Role at a glance

| | |
| --- | --- |
| **Role** | Warehouse Associate |
| **Employer** | ${EMPLOYER_NAME} |
| **Place** | Ambattur, Chennai |
| **Who they want** | Male or female. 10th, 12th, or any degree. Freshers and experienced |
| **Pay** | ₹18,000 take-home a month |
| **Also stated** | ESI and PF, canteen, safety shoe, uniform |

## What you will do

- Warehouse operations
- Inward and outward activities
- Packing and scanning

## How to apply

Call **[${PHONE_DISPLAY}](${TEL})**.

Mention that you saw the opening on **MyChennaiCity jobs**.

**Safety note:** Do **not** pay any upfront registration or security fee. The only number on the flyer is **${PHONE_DISPLAY}**.

## Common questions

### What is the pay?

**₹18,000 take-home a month.** ESI, PF, the canteen, the safety shoe, and the uniform stay outside that figure. The flyer does not print their amounts.

### Who can apply?

**Male or female.** Qualification is **10th, 12th, or any degree**. **Freshers and experienced** people are both named.

### Where is the job?

**Ambattur, Chennai.** The flyer does not print a street or a door number, and it does not name the shift.

### How do I apply?

Call **${PHONE_DISPLAY}**.
`.trim();

  const values = {
    employerId,
    cityId: city.id,
    slug: JOB_SLUG,
    title: "Warehouse Associate — TI Cycles (Ambattur)",
    body,
    locationLabel: "Ambattur, Chennai",
    status: "open" as const,
    employmentType: null,
    validThrough,
    applicationUrl: TEL,
    salaryDisclosed: true,
    salaryMin: 18_000,
    salaryMax: 18_000,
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
    label: "seed-chennai-job-ti-cycles-warehouse-associate-ambattur",
  });
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
