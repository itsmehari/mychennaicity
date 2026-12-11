/**
 * Event & Donor Relations Coordinator — Bizknowmics, Chennai.
 * Note received 9 Dec 2026. Full-time, field. Annual CTC ₹2.4–4 LPA.
 * Bachelor's in any discipline. Freshers and experienced.
 * WhatsApp HR 73059 55784 with their prefilled message (name, mobile, email, CV).
 * Site: https://www.bizknowmics.com
 * No street, shift, or seat count. Not featured — no locality.
 *
 * Dev:  `npm run db:seed:chennai-job:bizknowmics-event-donor-relations`
 * Live: `npm run db:seed:chennai-job:bizknowmics-event-donor-relations:live`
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

const EMPLOYER_SLUG = "bizknowmics";
const EMPLOYER_NAME = "Bizknowmics";
const WEBSITE = "https://www.bizknowmics.com";
const JOB_SLUG =
  "event-donor-relations-coordinator-bizknowmics-chennai-december-2026";
const PHONE = "7305955784";
const PHONE_DISPLAY = "73059 55784";
const CALL_APPLY = `tel:+91${PHONE}`;
const WA_APPLY =
  "https://wa.me/917305955784?text=Hi%20HR%20Team%2C%20I%20would%20like%20to%20apply%20at%20Bizknowmics.%0A%0AFull%20Name%3A%20%0AMobile%20Number%3A%20%0AEmail%20ID%3A%20%0AJob%20Applied%20For%3A%20Event%20%26%20Donor%20Relations%20Coordinator";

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
        ilike(jobPostings.body, "%bizknowmics.com%"),
      ),
    );

  const other = matches.filter((row) => row.slug !== JOB_SLUG);
  if (other.length > 0) {
    console.log("[seed-job] Same phone or site already on another listing. Skipping.");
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
**${EMPLOYER_NAME}** (Business Knowledge Economics) is hiring an **Event & Donor Relations Coordinator** in **Chennai**. The role is **full-time** and **field-facing**. Bizknowmics supports NGOs across India through fundraising and direct marketing.

Annual CTC is **₹2.4 LPA to ₹4 LPA**. Training, performance-based growth, and leadership opportunities are named separately and are not added into that band. The note does not print a street, a shift, or a seat count.

This page is compiled from the hiring note. Confirm the workplace and the package with Bizknowmics before you join. Company site: [bizknowmics.com](${WEBSITE}).

## Role at a glance

| | |
| --- | --- |
| **Role** | Event & Donor Relations Coordinator |
| **Employer** | ${EMPLOYER_NAME} (Business Knowledge Economics) |
| **Place** | Chennai |
| **Type** | Full-time · field |
| **Pay** | ₹2.4–4 LPA annual CTC |
| **Qualification** | Bachelor's degree in any discipline |
| **Experience** | Freshers and experienced candidates |

## What you will do

- Coordinate fundraising events and promotional campaigns
- Speak with potential donors face to face, and represent NGO partners at corporate venues, public events, and community campaigns
- Build relationships with donors and corporate partners, and identify new fundraising opportunities
- Work with the marketing team to meet campaign goals, and take part in professional training

## What they offer

- Hands-on training and experience in corporate and community events
- Performance-based growth, and a chance to develop leadership and management skills
- Work that supports social causes

## Who can apply

A **bachelor's degree in any discipline**. **Freshers and experienced** candidates are welcome. The note looks for someone who enjoys meeting people and wants to build a career in events, fundraising, marketing, or business development.

## How to apply

WhatsApp the HR team at **[${PHONE_DISPLAY}](${CALL_APPLY})** · [WhatsApp](${WA_APPLY}).

The message already has the job title. Fill in your **full name**, **mobile number**, and **email ID**, and **attach your updated CV** before you send.

Say you saw the opening on **MyChennaiCity jobs**.

**Safety note:** Do **not** pay any upfront registration or security fee. Verify you are messaging Bizknowmics HR on **${PHONE_DISPLAY}**.

## Common questions

### What is the pay?

**₹2.4 LPA to ₹4 LPA** annual CTC. Training and performance-based growth are named separately and are not inside that band.

### Who can apply?

Anyone with a **bachelor's degree in any discipline**. Freshers and experienced candidates are both welcome.

### Where is the job?

**Chennai.** It is a field role: corporate venues, public events, and community campaigns. The note does not print a street or a door number.

### How do I apply?

WhatsApp **${PHONE_DISPLAY}**. The starter message already says Event & Donor Relations Coordinator. Add your full name, mobile number, and email ID, and attach your CV.
`.trim();

  const values = {
    employerId,
    cityId: city.id,
    slug: JOB_SLUG,
    title: "Event & Donor Relations Coordinator — Bizknowmics (Chennai)",
    body,
    locationLabel: "Chennai",
    status: "open" as const,
    employmentType: "FULL_TIME",
    validThrough,
    applicationUrl: WA_APPLY,
    salaryDisclosed: true,
    salaryMin: 240_000,
    salaryMax: 400_000,
    salaryUnit: "YEAR",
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
    label: "seed-chennai-job-bizknowmics-event-donor-relations",
  });
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
