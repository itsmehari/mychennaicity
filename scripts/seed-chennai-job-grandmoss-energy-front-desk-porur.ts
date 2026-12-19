/**
 * Front Desk & Admin Assistant — Grandmoss Energy, Porur.
 * Note and flyer received 19 Dec 2026. Same number, one listing.
 * Note title: Female Front Desk & Admin Assistant. Flyer title: Front Desk & Admin Assistant.
 * Note asks for a female candidate. Flyer does not print Female.
 * Flyer duty: Service reminders (customer follow-up).
 * Note duty: Customer follow-ups & service reminders.
 * Salary ₹12,000–₹15,000 per month on both.
 * Call / WhatsApp 98404 94094.
 * No street, shift, or seat count.
 * Featured on valasaravakkam-porur through 19 Mar 2027.
 *
 * Flyer: `public/images/listings/grandmoss-energy-front-desk-admin-porur-december-2026.png`
 *
 * Dev:  `npm run db:seed:chennai-job:grandmoss-energy-front-desk-porur`
 * Live: `npm run db:seed:chennai-job:grandmoss-energy-front-desk-porur:live`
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

const EMPLOYER_SLUG = "grandmoss-energy";
const EMPLOYER_NAME = "Grandmoss Energy";
const JOB_SLUG =
  "front-desk-admin-assistant-grandmoss-energy-porur-december-2026";
const PHONE = "9840494094";
const PHONE_DISPLAY = "98404 94094";
const TEL = `tel:+91${PHONE}`;
const WA_APPLY = `https://wa.me/91${PHONE}?text=${encodeURIComponent(
  "Hi, I saw the Front Desk & Admin Assistant opening at Grandmoss Energy, Porur, on MyChennaiCity and would like to apply.",
)}`;
const FLYER_IMAGE =
  "/images/listings/grandmoss-energy-front-desk-admin-porur-december-2026.png";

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
![Grandmoss Energy hiring flyer — Front Desk and Admin Assistant, Porur](${FLYER_IMAGE})

**${EMPLOYER_NAME}** is hiring in **Porur, Chennai**. The flyer title is **Front Desk & Admin Assistant**. The note title is **Female Front Desk & Admin Assistant**. The note asks for a **female** candidate. The flyer does not print **Female**.

Salary on both the note and the flyer is **₹12,000 to ₹15,000 per month**.

Neither source prints a street, a shift, a job type, or a seat count.

This page is compiled from the hiring note and the flyer.

## Job responsibilities

The flyer lists:

- Daily invoicing
- Handling customer calls
- New vehicle enquiries
- Service reminders (customer follow-up)
- Front office & general admin work

The note lists **Customer follow-ups & service reminders** and **Front office and general administrative work**.

## Who they want

The flyer says **Basic computer skills & good communication required**. The note says **Basic computer knowledge** and **Good communication skills**.

Both say **Tally Preferred (Training Provided)**. The note writes **Tally knowledge preferred**.

## Role at a glance

| | |
| --- | --- |
| **Role** | Front Desk & Admin Assistant. The note adds Female |
| **Employer** | ${EMPLOYER_NAME} |
| **Place** | Porur, Chennai |
| **Who they want** | Note: female candidate. Flyer: basic computer skills and good communication required. Tally preferred; training provided |
| **Pay** | ₹12,000–₹15,000 a month |

## How to apply

Call or WhatsApp **[${PHONE_DISPLAY}](${TEL})** · [WhatsApp](${WA_APPLY}).

Mention that you saw the opening on **MyChennaiCity jobs**.

**Safety note:** Do **not** pay any upfront registration or security fee. The only number on the note and the flyer is **${PHONE_DISPLAY}**.

## Common questions

### What is the pay?

**₹12,000 to ₹15,000 per month.**

### Who can apply?

The note asks for a **female** candidate. The flyer does not print Female. Both ask for basic computer skills and good communication. **Tally is preferred**, and **training will be provided**.

### Where is the job?

**Porur, Chennai**, at **${EMPLOYER_NAME}**. Neither source prints a street or a door number.

### How do I apply?

Call or WhatsApp **${PHONE_DISPLAY}**.
`.trim();

  const values = {
    employerId,
    cityId: city.id,
    slug: JOB_SLUG,
    title: "Front Desk & Admin Assistant — Grandmoss Energy (Porur)",
    body,
    locationLabel: "Porur, Chennai",
    status: "open" as const,
    employmentType: null,
    validThrough,
    applicationUrl: WA_APPLY,
    salaryDisclosed: true,
    salaryMin: 12_000,
    salaryMax: 15_000,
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
    label: "seed-chennai-job-grandmoss-energy-front-desk-porur",
  });
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
