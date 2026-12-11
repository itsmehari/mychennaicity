/**
 * Field Executive — Clinic Property Acquisition — Pentabay Softwares, Chennai.
 * Flyer 10 Dec 2026. Full-time, field. Experience 1–3 years.
 * Department: Business Development / Operations.
 * Resume: sumitra.p@pentabay.com. No phone, no rupee figure, no street, no seat count.
 * Site: https://pentabay.com/
 *
 * Dev:  `npm run db:seed:chennai-job:pentabay-field-executive-clinic-property`
 * Live: `npm run db:seed:chennai-job:pentabay-field-executive-clinic-property:live`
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

const EMPLOYER_SLUG = "pentabay-softwares";
const EMPLOYER_NAME = "Pentabay Softwares";
const WEBSITE = "https://pentabay.com/";
const EMAIL = "sumitra.p@pentabay.com";
const JOB_SLUG =
  "field-executive-clinic-property-acquisition-pentabay-chennai-december-2026";
const FLYER_IMAGE =
  "/images/listings/pentabay-field-executive-clinic-property-acquisition-chennai-december-2026.jpg";
const EMAIL_APPLY = `mailto:${EMAIL}?subject=${encodeURIComponent(
  "Application - Field Executive, Clinic Property Acquisition - Pentabay",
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
        ilike(jobPostings.body, `%${EMAIL}%`),
        ilike(jobPostings.applicationUrl, `%${EMAIL}%`),
        eq(jobPostings.slug, JOB_SLUG),
      ),
    );

  const other = matches.filter((row) => row.slug !== JOB_SLUG);
  if (other.length > 0) {
    console.log("[seed-job] Same email already on another listing. Skipping.");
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
![Pentabay Softwares hiring flyer — Field Executive, Clinic Property Acquisition, Chennai](${FLYER_IMAGE})

**${EMPLOYER_NAME}** is hiring a **Field Executive** for **clinic property acquisition** in **Chennai**. The role is **full-time**, in **Business Development / Operations**. It needs **1 to 3 years** of experience.

The flyer does not print a salary, a street, a shift, or a seat count. Referrals are welcome.

This page is compiled from the hiring flyer. Company site: [pentabay.com](${WEBSITE}).

## Role at a glance

| | |
| --- | --- |
| **Role** | Field Executive — Clinic Property Acquisition |
| **Employer** | ${EMPLOYER_NAME} |
| **Place** | Chennai |
| **Department** | Business Development / Operations |
| **Type** | Full-time · field |
| **Experience** | 1–3 years |
| **Pay** | Not printed on the flyer |

## What you will do

- Identify suitable rental properties across Chennai
- Coordinate with property owners, landlords, and brokers
- Conduct physical property visits
- Negotiate rent, security deposits, and lease terms
- Maintain property leads and follow up until finalization

## Preferred background

- Real estate or property consultancy
- Commercial leasing
- Property acquisition
- Field sales or business development

## Preferred skills

- Good knowledge of Chennai locations
- Strong Tamil and English communication
- Negotiation and relationship-building
- Willingness to travel throughout Chennai
- A two-wheeler and a valid driving licence are preferred

## How to apply

Email an updated resume to **[${EMAIL}](${EMAIL_APPLY})**.

The flyer also says you may refer suitable candidates.

Mention that you saw the opening on **MyChennaiCity jobs**.

**Safety note:** Do **not** pay any upfront registration or security fee. Send the resume only to **${EMAIL}**.

## Common questions

### What is the pay?

The flyer does not print a salary.

### Who can apply?

People with **1 to 3 years** of experience. A background in real estate, property consultancy, commercial leasing, property acquisition, or field sales is preferred. Tamil and English, knowledge of Chennai locations, and a two-wheeler with a valid driving licence are preferred.

### Where is the job?

**Chennai.** The work is field visits across the city. The flyer does not print a street or a door number.

### How do I apply?

Email your updated resume to **${EMAIL}**. Referrals are welcome.
`.trim();

  const values = {
    employerId,
    cityId: city.id,
    slug: JOB_SLUG,
    title:
      "Field Executive — Clinic Property Acquisition (Pentabay Softwares, Chennai)",
    body,
    locationLabel: "Chennai",
    status: "open" as const,
    employmentType: "FULL_TIME",
    validThrough,
    applicationUrl: EMAIL_APPLY,
    salaryDisclosed: false,
    salaryMin: null,
    salaryMax: null,
    salaryUnit: null,
    schemaEligible: true,
    openingsCount: 1,
    remotePolicy: "field" as const,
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
    label: "seed-chennai-job-pentabay-field-executive-clinic-property",
  });
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
