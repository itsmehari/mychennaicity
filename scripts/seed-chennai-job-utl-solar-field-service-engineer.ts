/**
 * Field Service Engineer (inverter / battery) — UTL Solar, Chennai.
 * WhatsApp note, 5 Dec 2026, from Sreevidya (HR, confirmed on the same chat).
 * Resume: sreevidya@utlups.com. Phone on the chat: 93113 71834
 * (same email and mobile on her public UTL Solar hiring posts).
 * Pay: ₹20,000–₹30,000 / month in-hand, based on experience.
 * Extra, not inside the band: PF, ESI, insurance, bonus, SIM card, petrol allowance.
 * Freshers with electrical / electronics / electrician qualification, or
 * experience in the same field. Two-wheeler and driving licence mandatory.
 * Area: Chennai. No street, shift, seat count, or employment type stated.
 * Site they named: https://www.upsinverter.com/
 *
 * Dev:  `npm run db:seed:chennai-job:utl-solar-field-service-engineer`
 * Live: `npm run db:seed:chennai-job:utl-solar-field-service-engineer:live`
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

const EMPLOYER_SLUG = "utl-solar";
const EMPLOYER_NAME = "UTL Solar";
const WEBSITE = "https://www.upsinverter.com/";
const JOB_SLUG =
  "field-service-engineer-inverter-battery-utl-solar-chennai-december-2026";
const PHONE = "9311371834";
const PHONE_DISPLAY = "93113 71834";
const EMAIL = "sreevidya@utlups.com";
const TEL = `tel:+91${PHONE}`;
const EMAIL_APPLY = `mailto:${EMAIL}?subject=${encodeURIComponent(
  "Application — Field Service Engineer — UTL Solar (Chennai)",
)}`;
const WA_APPLY = `https://wa.me/91${PHONE}?text=${encodeURIComponent(
  "Hi, I saw the Field Service Engineer (inverter and battery service) opening at UTL Solar, Chennai, on MyChennaiCity. I would like to apply and can share my resume.",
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
        ilike(jobPostings.body, `%${EMAIL}%`),
      ),
    );

  const other = matches.filter((row) => row.slug !== JOB_SLUG);
  if (other.length > 0) {
    console.log("[seed-job] Same phone or email already on another listing. Skipping.");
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
**${EMPLOYER_NAME}** is hiring a **Field Service Engineer** for **inverter and battery service** at customer sites in **Chennai**.

Pay is **₹20,000 to ₹30,000 per month in-hand**, **based on experience**, as HR stated on 5 December 2026. **PF, ESI, insurance, bonus, a SIM card, and petrol allowance** are extra. They are not added into that band. The note does not print a street, a shift, how many seats are open, or whether the role is full-time.

## Role at a glance

| | |
| --- | --- |
| **Role** | Field Service Engineer (inverter / battery service) |
| **Employer** | ${EMPLOYER_NAME} |
| **Site** | [upsinverter.com](${WEBSITE}) |
| **Place** | Chennai — customer sites (no street printed) |
| **Pay** | ₹20,000–₹30,000 / month in-hand, based on experience |
| **Also stated** | PF, ESI, insurance, bonus, SIM card, petrol allowance |
| **Who they want** | Freshers with an electrical, electronics, or electrician qualification, or experience in the same field |
| **Mandatory** | Two-wheeler and a valid driving licence |

## What the work is

- Service and maintain inverter and battery systems at customer sites
- Diagnose technical issues
- Carry out repairs, replacements, and testing

## Who can apply

- Freshers with an **electrical**, **electronics**, or **electrician** qualification
- Or people with experience in inverter and battery service
- A **two-wheeler** and a valid **driving licence** are mandatory

## How to apply

Send an updated resume to **Sreevidya** at **[${EMAIL}](${EMAIL_APPLY})**.

You can also WhatsApp or call **[${PHONE_DISPLAY}](${TEL})** · [WhatsApp](${WA_APPLY}).

Say you are applying for the Field Service Engineer role in Chennai, and that you saw it on **MyChennaiCity jobs**.

The public contact page on [upsinverter.com](${WEBSITE}) uses the **utlups.com** mail domain. This page is compiled from the hiring note. It is not the employer’s own careers page. Confirm the in-hand pay, the benefits, the workplace, and the reporting location before you join.

**Safety note:** Do **not** pay registration or security fees to third parties — verify you are dealing with ${EMPLOYER_NAME}.

## Common questions

### What is the salary?

**₹20,000 to ₹30,000 per month in-hand**, based on experience. PF, ESI, insurance, bonus, a SIM card, and petrol allowance were named separately and are not inside that band.

### Who is this for?

Freshers with an electrical, electronics, or electrician qualification, or people with experience in inverter and battery service. A two-wheeler and a driving licence are mandatory.

### Where is the job?

**Chennai**, at customer sites. The note does not print a street or a door number.

### How do I apply?

Email your resume to **${EMAIL}**, or WhatsApp or call **${PHONE_DISPLAY}**.
`.trim();

  const values = {
    employerId,
    cityId: city.id,
    slug: JOB_SLUG,
    title:
      "Field Service Engineer — inverter & battery (UTL Solar · Chennai)",
    body,
    locationLabel: "Chennai",
    status: "open" as const,
    employmentType: null,
    validThrough,
    applicationUrl: WA_APPLY,
    salaryDisclosed: true,
    salaryMin: 20_000,
    salaryMax: 30_000,
    salaryUnit: "MONTH",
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
    label: "seed-utl-solar-field-service-engineer",
  });
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
