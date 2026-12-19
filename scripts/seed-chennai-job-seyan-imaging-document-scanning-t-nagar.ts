/**
 * Document scanning — Seyan Imaging, T. Nagar Pondy Bazaar.
 * WhatsApp note received 17 Dec 2026 from Kannan.
 * One role. Take-home ₹12,000 a month. Minimum +2, any degree.
 * WhatsApp 8610591712 is the apply button. No shift, door number, or seat count.
 * Featured on kodambakkam-t-nagar through 17 Mar 2027.
 *
 * Dev:  `npm run db:seed:chennai-job:seyan-imaging-document-scanning-t-nagar`
 * Live: `npm run db:seed:chennai-job:seyan-imaging-document-scanning-t-nagar:live`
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

const EMPLOYER_SLUG = "seyan-imaging";
const EMPLOYER_NAME = "Seyan Imaging";
const JOB_SLUG =
  "document-scanning-seyan-imaging-t-nagar-pondy-bazaar-december-2026";
const PHONE = "8610591712";
const PHONE_DISPLAY = "86105 91712";
const TEL = `tel:+91${PHONE}`;
const CONTACT = "Kannan";
const WA_APPLY = `https://wa.me/91${PHONE}?text=${encodeURIComponent(
  "Hi Kannan, I saw the document scanning opening at Seyan Imaging, T. Nagar Pondy Bazaar, on MyChennaiCity and would like to apply. My qualification is Plus Two or a degree.",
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
**${EMPLOYER_NAME}** is hiring for **document scanning** at **T. Nagar, Pondy Bazaar**. The note writes the place as **T nagar pondi bazar**. Contact is **${CONTACT}**.

The note first says **12k salary**, then **12k take home**. This page shows **₹12,000 take-home a month**.

Qualification is **minimum +2** (Plus Two). The note also says **any degree**. Experience, shift, door number, and seat count are not written.

This page is compiled from the hiring note.

## Role at a glance

| | |
| --- | --- |
| **Role** | Document scanning |
| **Employer** | ${EMPLOYER_NAME} |
| **Contact** | ${CONTACT} |
| **Place** | T. Nagar, Pondy Bazaar, Chennai |
| **Who they want** | Minimum +2. Any degree |
| **Pay** | ₹12,000 take-home a month |

## How to apply

WhatsApp **${CONTACT}** on **[${PHONE_DISPLAY}](${TEL})** · [WhatsApp](${WA_APPLY}).

Mention that you saw the opening on **MyChennaiCity jobs**.

**Safety note:** Do **not** pay any upfront registration or security fee. The only number on the note is **${PHONE_DISPLAY}**.

## Common questions

### What is the pay?

**₹12,000 take-home a month.** The note says 12k salary and then 12k take home. No other allowance is named.

### Who can apply?

**Minimum +2** (Plus Two). **Any degree** is also named. The note does not print years of experience.

### Where is the job?

**T. Nagar, Pondy Bazaar**, at **${EMPLOYER_NAME}**. The note does not print a door number or a shift.

### How do I apply?

WhatsApp **${CONTACT}** on **${PHONE_DISPLAY}**.
`.trim();

  const values = {
    employerId,
    cityId: city.id,
    slug: JOB_SLUG,
    title: "Document Scanning — Seyan Imaging (T. Nagar, Pondy Bazaar)",
    body,
    locationLabel: "T. Nagar, Pondy Bazaar, Chennai",
    status: "open" as const,
    employmentType: null,
    validThrough,
    applicationUrl: WA_APPLY,
    salaryDisclosed: true,
    salaryMin: 12_000,
    salaryMax: 12_000,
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
    label: "seed-chennai-job-seyan-imaging-document-scanning-t-nagar",
  });
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
