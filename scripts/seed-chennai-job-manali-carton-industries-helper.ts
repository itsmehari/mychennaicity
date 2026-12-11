/**
 * Helper — Manali Carton Industries, Manali 600068.
 * Flyer received 10 Dec 2026. The photo ends at the free-food line.
 * No phone, email, street, or seat count on the image.
 * Pay ₹18,000 / month. Hostel ₹1,000 deduction stays in the body.
 * Apply button asks MyChennaiCity for the hiring contact until a number is on the notice.
 *
 * Dev:  `npm run db:seed:chennai-job:manali-carton-helper`
 * Live: `npm run db:seed:chennai-job:manali-carton-helper:live`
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

const EMPLOYER_SLUG = "manali-carton-industries";
const EMPLOYER_NAME = "Manali Carton Industries";
const WEBSITE = "https://manalicartons.in/";
const JOB_SLUG = "helper-manali-carton-industries-manali-december-2026";
const FLYER_IMAGE =
  "/images/listings/manali-carton-industries-helper-manali-december-2026.jpg";
const APPLY_URL = "https://mychennaicity.in/contact#jobs";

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
        ilike(jobPostings.body, "%Manali Carton Industries%Helper%"),
        eq(jobPostings.slug, JOB_SLUG),
      ),
    );

  const other = matches.filter((row) => row.slug !== JOB_SLUG);
  if (other.length > 0) {
    console.log("[seed-job] Another Manali Carton helper listing exists. Skipping.");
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
        websiteUrl: WEBSITE,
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
        websiteUrl: WEBSITE,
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
![Manali Carton Industries hiring flyer — Helper, Manali, Chennai 600068](${FLYER_IMAGE})

**${EMPLOYER_NAME}** (மணலி கார்டன் இண்டஸ்ட்ரீஸ்) is hiring a **Helper** (ஹெல்பர்) in **Manali, Chennai 600068**. The flyer says **helper only**.

Pay is **₹18,000 per month**. Food is **completely free**. A hostel fee, where it applies, is deducted from that pay and is not a second salary.

The photo we received ends at the food line. It does not show a phone number, an email address, a street, or a seat count.

## Role at a glance

| | |
| --- | --- |
| **Role** | Helper only |
| **Employer** | ${EMPLOYER_NAME} |
| **Place** | Manali, Chennai 600068 |
| **Pay** | ₹18,000 per month |
| **Education** | 10th, 12th, ITI, Diploma, or any degree |
| **Food** | Free |
| **Local shift** | General shift, from 9:00 AM |

## Shifts (as printed)

The flyer lists two timings:

- Morning **6:00** to afternoon **2:00**
- Afternoon **2:00** to night **10:00**

**Local workers:** general shift only, from **9:00 in the morning**. The note does not print the finish time for that shift.

## Outstation workers

- Accommodation is available
- Hostel is for **male candidates only**
- Hostel charge is **₹1,000 per month**, deducted from the salary

The helper role itself is not printed as male-only. The male-only line is the hostel.

## How to apply

This flyer image has no phone or email. Use **[Ask us for the hiring contact](${APPLY_URL})** and we will pass on a number when we have one from this notice.

Company site: [manalicartons.in](${WEBSITE}). That site is not this flyer’s apply line.

**Safety note:** Do **not** pay any upfront registration or security fee. The only deduction printed here is the **₹1,000** monthly hostel charge for outstation men who stay in the hostel.

## Common questions

### What is the pay?

**₹18,000 per month.** Food is free. Outstation men who use the hostel have **₹1,000 per month** deducted from the salary.

### Who can apply?

**10th, 12th, ITI, Diploma, or any degree.** The flyer does not print an experience requirement or an age limit.

### Where is the job, and what are the hours?

**Manali, Chennai 600068.** No street is printed. The flyer lists **6:00 AM–2:00 PM** and **2:00 PM–10:00 PM**. Local workers are on the general shift, from **9:00 AM**.

### How do I apply?

The photo does not include a phone or an email. Ask MyChennaiCity for the hiring contact.
`.trim();

  const values = {
    employerId,
    cityId: city.id,
    slug: JOB_SLUG,
    title: "Helper — Manali Carton Industries (Manali)",
    body,
    locationLabel: "Manali 600068, Chennai",
    status: "open" as const,
    employmentType: null,
    validThrough,
    applicationUrl: APPLY_URL,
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
    label: "seed-chennai-job-manali-carton-helper",
  });
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
