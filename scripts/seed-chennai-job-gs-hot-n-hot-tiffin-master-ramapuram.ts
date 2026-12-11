/**
 * Tiffin Master — GS HOT N HOT, Ramapuram.
 * Note received 8 Dec 2026 from Shyam R, 90805 99560.
 * Full-time. Male and female. On-time payment. Stay and accommodation provided.
 * Immediate hiring. ₹20,000–₹25,000 per month.
 * Street, shift, weekly off, and seat count not stated.
 *
 * Dev:  `npm run db:seed:chennai-job:gs-hot-n-hot-tiffin-master-ramapuram`
 * Live: `npm run db:seed:chennai-job:gs-hot-n-hot-tiffin-master-ramapuram:live`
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

const EMPLOYER_SLUG = "gs-hot-n-hot";
const EMPLOYER_NAME = "GS HOT N HOT";
const JOB_SLUG = "tiffin-master-gs-hot-n-hot-ramapuram-december-2026";
const PHONE = "9080599560";
const PHONE_DISPLAY = "90805 99560";
const CONTACT = "Shyam R";
const CALL_APPLY = `tel:+91${PHONE}`;
const WA_APPLY = `https://wa.me/91${PHONE}?text=${encodeURIComponent(
  "Hi Shyam, I saw the Tiffin Master opening at GS HOT N HOT, Ramapuram, on MyChennaiCity and would like to apply.",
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
**${EMPLOYER_NAME}** in **Ramapuram** is hiring a **Tiffin Master**, full-time. The note says hiring is **immediate**. **Male and female** candidates can apply.

Pay is **₹20,000 to ₹25,000 per month**. The note also says **on-time payment**, and that **stay and accommodation** are provided. Those are not added into the monthly band. No street, shift, or weekly off is printed.

This page is compiled from the hiring note. It is not the kitchen’s own careers page. Confirm the workplace, the stay, and the pay with ${CONTACT} before you join.

## Role at a glance

| | |
| --- | --- |
| **Role** | Tiffin Master |
| **Employer** | ${EMPLOYER_NAME} |
| **Place** | Ramapuram, Chennai |
| **Type** | Full-time |
| **Pay** | ₹20,000–₹25,000 per month |
| **Stay** | Stay and accommodation provided, as stated |
| **Who can apply** | Male and female |
| **Joining** | Immediate |

## How to apply

WhatsApp or call **${CONTACT}**: **[${PHONE_DISPLAY}](${CALL_APPLY})** · [WhatsApp](${WA_APPLY})

Say you are applying for the Tiffin Master role at ${EMPLOYER_NAME}, Ramapuram, and that you saw it on **MyChennaiCity jobs**.

**Safety note:** Do **not** pay any upfront registration or security fee to third parties — verify the workplace and pay with ${CONTACT} before you join.

## Common questions

### What is the pay?

**₹20,000 to ₹25,000 per month.** The note also says payment is on time. Stay and accommodation are provided and are not added into that band.

### Who can apply?

**Male and female** candidates. The note does not print an experience requirement, an age limit, or a qualification.

### Where is the job?

**${EMPLOYER_NAME}, Ramapuram, Chennai.** The note does not print a street or a door number.

### How do I apply?

WhatsApp or call **${CONTACT}** at **${PHONE_DISPLAY}**. Hiring is immediate.
`.trim();

  const values = {
    employerId,
    cityId: city.id,
    slug: JOB_SLUG,
    title: "Tiffin Master — GS HOT N HOT (Ramapuram)",
    body,
    locationLabel: "Ramapuram, Chennai",
    status: "open" as const,
    employmentType: "FULL_TIME",
    validThrough,
    applicationUrl: WA_APPLY,
    salaryDisclosed: true,
    salaryMin: 20_000,
    salaryMax: 25_000,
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
    label: "seed-chennai-job-gs-hot-n-hot-tiffin-master-ramapuram",
  });
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
