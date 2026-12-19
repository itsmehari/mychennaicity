/**
 * Counsellor & Opticals — Dr. Agarwal's Eye Hospital, Neelangarai (ECR).
 * Flyer received 16 Dec 2026.
 * One headline joining two roles, so one listing and schemaEligible false.
 * Experience 3+ years. Salary printed as "Best in the Market" — not a rupee band.
 * WhatsApp updated resume to 9345088963.
 * No street, shift, or seat count.
 * Not featured — Neelangarai has no area hub.
 * Separate from the November Neelankarai healthcare flyer (Vishwa HR).
 *
 * Flyer: `public/images/listings/dr-agarwals-eye-hospital-counsellor-opticals-neelangarai-december-2026.jpg`
 *
 * Dev:  `npm run db:seed:chennai-job:dr-agarwals-counsellor-opticals-neelangarai`
 * Live: `npm run db:seed:chennai-job:dr-agarwals-counsellor-opticals-neelangarai:live`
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

const EMPLOYER_SLUG = "dr-agarwals-eye-hospital";
const EMPLOYER_NAME = "Dr. Agarwal's Eye Hospital";
const WEBSITE = "https://www.dragarwal.com/";
const JOB_SLUG =
  "counsellor-opticals-dr-agarwals-eye-hospital-neelangarai-december-2026";
const PHONE = "9345088963";
const PHONE_DISPLAY = "93450 88963";
const TEL = `tel:+91${PHONE}`;
const FLYER_IMAGE =
  "/images/listings/dr-agarwals-eye-hospital-counsellor-opticals-neelangarai-december-2026.jpg";
const WA_APPLY = `https://wa.me/91${PHONE}?text=${encodeURIComponent(
  "Hi, I saw the Counsellor & Opticals opening at Dr. Agarwal's Eye Hospital, Neelangarai (ECR), on MyChennaiCity. I have 3+ years of experience and I am sharing my updated resume.",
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
![Dr. Agarwal's Eye Hospital hiring flyer — Counsellor and Opticals, Neelangarai](${FLYER_IMAGE})

**${EMPLOYER_NAME}** is hiring **Counsellor & Opticals** at **Neelangarai, Chennai (ECR)**. The flyer prints the place as **Neelangarai**. Experience asked for is **3+ years**.

**Salary — Best in the Market** (as printed). There is no rupee figure on the flyer, so the structured salary on this page stays undisclosed.

The flyer does not print a street, a shift, or a seat count. **Counsellor** and **Opticals** are both on the same position line, so this page is one listing.

This is a community listing from the hospital’s flyer. It is separate from the earlier Neelankarai healthcare seats notice, which uses a different contact.

## Role at a glance

| | |
| --- | --- |
| **Position** | Counsellor & Opticals |
| **Employer** | ${EMPLOYER_NAME} |
| **Place** | Neelangarai, Chennai (ECR) |
| **Experience** | 3+ years |
| **Pay** | Best in the Market (no rupee figure printed) |

## How to apply

WhatsApp your **updated resume** to **[${PHONE_DISPLAY}](${TEL})** · [WhatsApp](${WA_APPLY}).

Mention that you saw the opening on **MyChennaiCity jobs**.

**Safety note:** Do **not** pay any upfront registration or security fee. The only number on this flyer is **${PHONE_DISPLAY}**. “Best in the Market” is not a fixed offer until the hospital confirms it in writing.

## Common questions

### What is the pay?

The flyer says **Best in the Market**. It does not print a rupee amount, a monthly band, or a yearly CTC.

### Who can apply?

People with **3+ years** of experience. The flyer does not print a qualification, an age band, or whether freshers can apply.

### Where is the job?

**Neelangarai, Chennai (ECR)**, at **${EMPLOYER_NAME}**. The flyer does not print a street or a door number.

### How do I apply?

WhatsApp an **updated resume** to **${PHONE_DISPLAY}**.
`.trim();

  const values = {
    employerId,
    cityId: city.id,
    slug: JOB_SLUG,
    title:
      "Counsellor & Opticals — Dr. Agarwal's Eye Hospital (Neelangarai, ECR)",
    body,
    locationLabel: "Neelangarai, Chennai (ECR)",
    status: "open" as const,
    employmentType: null,
    validThrough,
    applicationUrl: WA_APPLY,
    salaryDisclosed: false,
    salaryMin: null,
    salaryMax: null,
    salaryUnit: null,
    schemaEligible: false,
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
    label: "seed-chennai-job-dr-agarwals-counsellor-opticals-neelangarai",
  });
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
