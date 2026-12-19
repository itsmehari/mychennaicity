/**
 * Part-Time Vehicle Inspector — AAA Insurance Work, across Chennai.
 * Note and flyer received 17 Dec 2026. Same number, one listing.
 * Note: freshers, part-time / freelance, own vehicle, driving licence, flexible hours.
 * Flyer: own bike, good camera phone, part-time / full-time, work in your area.
 * Pay ₹100–₹120 per inspection — not a monthly band, so salary stays undisclosed.
 * WhatsApp 6238369949. No street or seat count. Company name is on the note only.
 * employmentType stays unset because the two notes name different job types.
 * Not featured — no single area hub.
 *
 * Flyer: `public/images/listings/aaa-insurance-work-vehicle-inspection-chennai-december-2026.jpg`
 *
 * Dev:  `npm run db:seed:chennai-job:aaa-insurance-vehicle-inspector`
 * Live: `npm run db:seed:chennai-job:aaa-insurance-vehicle-inspector:live`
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

const EMPLOYER_SLUG = "aaa-insurance-work";
const EMPLOYER_NAME = "AAA Insurance Work";
const JOB_SLUG =
  "part-time-vehicle-inspector-aaa-insurance-work-chennai-december-2026";
const PHONE = "6238369949";
const PHONE_DISPLAY = "62383 69949";
const TEL = `tel:+91${PHONE}`;
const FLYER_IMAGE =
  "/images/listings/aaa-insurance-work-vehicle-inspection-chennai-december-2026.jpg";
const WA_APPLY = `https://wa.me/91${PHONE}?text=${encodeURIComponent(
  "Hi, I saw the Part-Time Vehicle Inspector opening at AAA Insurance Work on MyChennaiCity. I have a valid driving licence and my own vehicle, and I would like to apply.",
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
![Vehicle inspection network flyer — Chennai, own bike, ₹100 to ₹120 per inspection](${FLYER_IMAGE})

**${EMPLOYER_NAME}** is hiring for its **Vehicle Inspection Network** in **Chennai**. The flyer says **Join our Vehicle Inspection Network**, **Got a Bike? Got a Phone?**, and **Work in Your Area**. The written note says the role is **Part-Time Vehicle Inspector** and the area is **across Chennai**. **Freshers can apply.**

The flyer does not print the company name. **${EMPLOYER_NAME}** is the name on the written note. The WhatsApp number is the same on both.

Pay on the flyer is **Earn ₹100 – ₹120 per Inspection**. The written note says the same rate. That is not a monthly salary, so the pay line on the jobs board stays blank and the rate is only on this page.

## What you need

The flyer asks for:

- **Own bike**
- **Good camera phone**
- **Part-time / full-time**

The written note also asks for a **valid driving licence** and your **own vehicle**, and it calls the job type **part-time / freelance**. Hours on the note are **flexible**, based on the inspections assigned to you.

## What the work is

From the written note:

- Visit customer locations for vehicle inspections.
- Take vehicle photos from different angles.
- Collect basic vehicle details and upload them to the assigned platform.

The flyer does not print a street or a seat count.

## Role at a glance

| | |
| --- | --- |
| **Role** | Part-Time Vehicle Inspector |
| **Employer** | ${EMPLOYER_NAME} (name on the note; the flyer says Vehicle Inspection Network) |
| **Place** | Chennai — work in your area |
| **Job type** | Flyer: part-time / full-time. Note: part-time / freelance |
| **Who can apply** | Freshers. Own bike and a good camera phone. Note also asks for a valid driving licence and own vehicle |
| **Pay** | ₹100–₹120 per inspection |
| **Hours** | Flexible, based on assigned inspections |

## How to apply

The flyer says **WhatsApp Us Now**. The note says WhatsApp or phone.

**[${PHONE_DISPLAY}](${TEL})** · [WhatsApp](${WA_APPLY})

The flyer prints the number as **+91 6238 369 949**.

Mention that you saw the opening on **MyChennaiCity jobs**.

**Safety note:** Do **not** pay any upfront registration or security fee. The only number on the flyer and the note is **${PHONE_DISPLAY}**.

## Common questions

### What is the pay?

**₹100 to ₹120 for each inspection.** Neither the flyer nor the note gives a monthly salary.

### Who can apply?

**Freshers can apply.** The flyer asks for your **own bike** and a **good camera phone**. The note also asks for a **valid driving licence** and your **own vehicle**.

### Where is the job?

**Chennai**, and the flyer says **work in your area**. Inspections are at customer locations. No street is printed.

### How do I apply?

WhatsApp **${PHONE_DISPLAY}**. The same number is a phone contact on the written note.
`.trim();

  const values = {
    employerId,
    cityId: city.id,
    slug: JOB_SLUG,
    title: "Part-Time Vehicle Inspector — AAA Insurance Work (Across Chennai)",
    body,
    locationLabel: "Chennai — work in your area",
    status: "open" as const,
    employmentType: null,
    validThrough,
    applicationUrl: WA_APPLY,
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
    await db.update(jobPostings).set(values).where(eq(jobPostings.id, existingJob.id));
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
    label: "seed-chennai-job-aaa-insurance-vehicle-inspector",
  });
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
