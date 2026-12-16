/**
 * Office Staff / Office Assistant — VIHANA ENTERPRISES, Guindy.
 * Note received 16 Dec 2026. One slash headline, so one listing.
 * Tamil candidates only. 10th / 12th / diploma / any degree.
 * Freshers and experienced. Permanent. Salary ₹23,000–₹45,000
 * (under ₹1.2 lakh, stored as a monthly band).
 * Call or WhatsApp 86081 50560. Email vihanaenterprises160300@gmail.com.
 * No street, shift, or seat count.
 * Featured on saidapet-guindy-alandur through 16 Mar 2027.
 *
 * Dev:  `npm run db:seed:chennai-job:vihana-enterprises-office-staff-guindy`
 * Live: `npm run db:seed:chennai-job:vihana-enterprises-office-staff-guindy:live`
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

const EMPLOYER_SLUG = "vihana-enterprises";
const EMPLOYER_NAME = "VIHANA ENTERPRISES";
const JOB_SLUG =
  "office-staff-office-assistant-vihana-enterprises-guindy-december-2026";
const EMAIL = "vihanaenterprises160300@gmail.com";
const PHONE = "8608150560";
const PHONE_DISPLAY = "86081 50560";
const TEL = `tel:+91${PHONE}`;
const MAILTO = `mailto:${EMAIL}`;
const WA_APPLY = `https://wa.me/91${PHONE}?text=${encodeURIComponent(
  "Hi, I saw the Office Staff / Office Assistant opening at VIHANA ENTERPRISES, Guindy, on MyChennaiCity and would like to apply.",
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
        ilike(jobPostings.applicationUrl, `%${EMAIL}%`),
        eq(jobPostings.slug, JOB_SLUG),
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
**${EMPLOYER_NAME}** is hiring **Office Staff / Office Assistant** in **Guindy, Chennai**. The note asks for **Tamil candidates only**. **Freshers and experienced** people can apply.

The printed salary is **₹23,000–₹45,000**. The note does not write “per month”. A figure in this range is shown here as a **monthly** band.

The job type is **permanent**. The note does not print a street, a shift, or a seat count.

This page is compiled from the hiring note.

## Role at a glance

| | |
| --- | --- |
| **Role** | Office Staff / Office Assistant |
| **Employer** | ${EMPLOYER_NAME} |
| **Place** | Guindy, Chennai |
| **Who they want** | Tamil candidates only. 10th, 12th, diploma, or any degree. Freshers and experienced |
| **Job type** | Permanent |
| **Pay** | ₹23,000–₹45,000 a month |
| **Email** | [${EMAIL}](${MAILTO}) |

## How to apply

Call or WhatsApp **[${PHONE_DISPLAY}](${TEL})** · [WhatsApp](${WA_APPLY}).

You can also email **[${EMAIL}](${MAILTO})**.

Mention that you saw the opening on **MyChennaiCity jobs**.

**Safety note:** Do **not** pay any upfront registration or security fee. The only number on the note is **${PHONE_DISPLAY}**.

## Common questions

### What is the pay?

**₹23,000 to ₹45,000 a month.** The note prints that band and does not write “per month” or “per year”.

### Who can apply?

**Tamil candidates only.** Qualification is **10th, 12th, diploma, or any degree**. **Freshers and experienced** people are both named. The job type is **permanent**.

### Where is the job?

**Guindy, Chennai**, at **${EMPLOYER_NAME}**. The note does not print a street or a door number, and it does not name the shift.

### How do I apply?

Call or WhatsApp **${PHONE_DISPLAY}**, or email **${EMAIL}**.
`.trim();

  const values = {
    employerId,
    cityId: city.id,
    slug: JOB_SLUG,
    title: "Office Staff / Office Assistant — VIHANA ENTERPRISES (Guindy)",
    body,
    locationLabel: "Guindy, Chennai",
    status: "open" as const,
    employmentType: null,
    validThrough,
    applicationUrl: WA_APPLY,
    salaryDisclosed: true,
    salaryMin: 23_000,
    salaryMax: 45_000,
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
    label: "seed-chennai-job-vihana-enterprises-office-staff-guindy",
  });
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
