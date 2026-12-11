/**
 * Helpers — plastic garment hanger assembly — Shiram Industries, Keelkattalai.
 * Source note (4 Dec 2026): male and female; no experience; age above 20;
 * day shift only; food provided; local candidates preferred;
 * ₹6,000–₹7,000 per month; contact Durgaprasad +91 94454 05329.
 * Street address and vacancy count not stated. English only.
 *
 * Dev:  `npm run db:seed:chennai-job:shiram-industries-helpers-keelkattalai`
 * Live: `npm run db:seed:chennai-job:shiram-industries-helpers-keelkattalai:live`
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

const EMPLOYER_SLUG = "shiram-industries-keelkattalai";
const EMPLOYER_NAME = "Shiram Industries";
const JOB_SLUG =
  "helpers-plastic-garment-hangers-shiram-industries-keelkattalai-december-2026";
const PHONE = "9445405329";
const PHONE_DISPLAY = "94454 05329";
const CONTACT = "Durgaprasad";
const CALL_APPLY = `tel:+91${PHONE}`;
const WA_APPLY = `https://wa.me/91${PHONE}?text=${encodeURIComponent(
  "Hi, I saw the Helpers opening at Shiram Industries, Keelkattalai (plastic garment hanger assembly) on MyChennaiCity and would like to apply.",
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
        ilike(jobPostings.body, `%${PHONE}%`),
        ilike(jobPostings.body, `%${PHONE_DISPLAY}%`),
        ilike(jobPostings.applicationUrl, `%${PHONE}%`),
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
**Shiram Industries, Keelkattalai** is hiring **helpers** (male and female) to **assemble plastic garment hangers**. **No experience** is required. Age **above 20 years**. **Day shift only**. **Food** will be provided. **Local candidates** around Keelkattalai are preferred. Pay is **₹6,000 to ₹7,000 per month**, as stated. Contact **${CONTACT}** on **+91 ${PHONE_DISPLAY}**.

The note does not give a street address or how many seats are open.

## Role at a glance

| | |
| --- | --- |
| **Employer** | Shiram Industries |
| **Work** | Assembly of plastic garment hangers |
| **Open to** | Male and female candidates |
| **Experience** | Not required |
| **Age** | Above 20 years |
| **Shift** | Day shift only |
| **Place** | Keelkattalai, Chennai |
| **Pay** | ₹6,000–₹7,000 per month |
| **Perks** | Food provided (as stated) |
| **Preference** | Local candidates |

Exact working hours and weekly offs are not in the note. Confirm on call or WhatsApp.

## How to apply

Call or WhatsApp **${CONTACT}**: **[+91 ${PHONE_DISPLAY}](${CALL_APPLY})** · [WhatsApp apply](${WA_APPLY})

Say you are applying for the helper role at Shiram Industries, Keelkattalai, and that you saw it on **MyChennaiCity jobs**.

This page is compiled from the hiring note. It is not the company’s own careers page.

**Safety note:** Do **not** pay any upfront “registration” or “security” fee to third parties — verify the workplace and pay with ${CONTACT} before you join.

## Common questions

### Where is the job?

Shiram Industries, **Keelkattalai, Chennai**. The note does not print a door number or street.

### Who can apply?

Male and female candidates above **20 years**. **No prior experience** is required. **Local candidates** are preferred.

### What is the pay and shift?

**₹6,000 to ₹7,000 per month**. **Day shift only**. **Food** is provided, as stated.

### How do I apply?

Call or WhatsApp **${CONTACT}** at **+91 ${PHONE_DISPLAY}**.
`.trim();

  const values = {
    employerId,
    cityId: city.id,
    slug: JOB_SLUG,
    title:
      "Helpers — plastic garment hangers (Shiram Industries · Keelkattalai)",
    body,
    locationLabel: "Keelkattalai, Chennai",
    status: "open" as const,
    employmentType: "FULL_TIME",
    validThrough,
    applicationUrl: WA_APPLY,
    salaryDisclosed: true,
    salaryMin: 6_000,
    salaryMax: 7_000,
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
    label: "seed-chennai-job-shiram-industries-helpers-keelkattalai",
  });
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});