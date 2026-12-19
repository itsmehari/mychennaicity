/**
 * Telecaller — SHANVI OKOK TAXI PRIVATE LTD, Guindy.
 * Note and flyer received 19 Dec 2026. One role.
 * Note: full-time, fresher and 1 to 2 years, ₹15,000–₹20,000 plus weekly incentive,
 * Tamil and Hindi, Kannada, Malayalam, Telugu, computer skills, basic English,
 * listening and writing.
 * Flyer: OKOK TAXI, office Guindy, 1–2 years preferred, freshers welcome,
 * speaking skill compulsory, English preferred / Hindi / Malayalam,
 * male 21–25, female 21–35, walk-in interview, Call 7305360999.
 * Weekly incentive amount is not printed. Phone icon is a call button.
 * Featured on saidapet-guindy-alandur through 19 Mar 2027.
 *
 * Flyer: `public/images/listings/okok-taxi-telecaller-guindy-december-2026.jpg`
 *
 * Dev:  `npm run db:seed:chennai-job:shanvi-okok-taxi-telecaller-guindy`
 * Live: `npm run db:seed:chennai-job:shanvi-okok-taxi-telecaller-guindy:live`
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

const EMPLOYER_SLUG = "shanvi-okok-taxi";
const EMPLOYER_NAME = "SHANVI OKOK TAXI PRIVATE LTD";
const JOB_SLUG = "telecaller-shanvi-okok-taxi-guindy-december-2026";
const PHONE = "7305360999";
const PHONE_DISPLAY = "73053 60999";
const TEL = `tel:+91${PHONE}`;
const FLYER_IMAGE =
  "/images/listings/okok-taxi-telecaller-guindy-december-2026.jpg";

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
![OKOK Taxi telecaller flyer — Guindy, Chennai](${FLYER_IMAGE})

**${EMPLOYER_NAME}** is hiring for a **telecalling role** at the **Guindy** office. The flyer prints the brand as **OKOK TAXI** and the role as **TELECALLER**. The note says the job is **full-time**.

Salary on both the note and the flyer is **₹15,000 to ₹20,000**. Both also say **weekly incentive**. The incentive amount is not printed, so it stays outside the monthly band.

## Who they want

The note asks for a **fresher** or someone with **1 to 2 years**. The flyer says **1–2 years experience preferred** and **freshers are also welcome**. The flyer adds **speaking skill compulsory**.

Languages on the note: **Tamil and Hindi, Kannada, Malayalam, Telugu**. The note also asks for **basic knowledge of English**. Languages on the flyer: **English (Preferred) / Hindi / Malayalam**.

The note asks for **computer skills**, **listening skills**, and **writing skills**.

The flyer says **both female and male** candidates can apply. Age limit on the flyer: **male 21 to 25**, **female 21 to 35**.

No street, shift, or seat count is printed.

## Role at a glance

| | |
| --- | --- |
| **Role** | Telecaller |
| **Employer** | ${EMPLOYER_NAME} |
| **Place** | Office: Guindy, Chennai |
| **Job type** | Full-time |
| **Pay** | ₹15,000–₹20,000 a month, plus weekly incentive |
| **Interview** | Call, or walk-in for interview |

## How to apply

The flyer says **walking interview** and **call or directly walk-in**.

Call **[${PHONE_DISPLAY}](${TEL})**.

Mention that you saw the opening on **MyChennaiCity jobs**.

**Safety note:** Do **not** pay any upfront registration or security fee. The only number on the flyer is **${PHONE_DISPLAY}**.

## Common questions

### What is the pay?

**₹15,000 to ₹20,000 a month**, plus a **weekly incentive**. The incentive amount is not printed.

### Who can apply?

Freshers and people with **1 to 2 years**. The flyer prefers 1–2 years and says speaking skill is compulsory. The flyer age limit is **21 to 25 for male** candidates and **21 to 35 for female** candidates.

### Where is the job?

**Office: Guindy, Chennai.** No door number is printed.

### How do I apply?

Call **${PHONE_DISPLAY}**, or walk in for the interview.
`.trim();

  const values = {
    employerId,
    cityId: city.id,
    slug: JOB_SLUG,
    title: "Telecaller — SHANVI OKOK TAXI PRIVATE LTD (Guindy)",
    body,
    locationLabel: "Guindy, Chennai",
    status: "open" as const,
    employmentType: "FULL_TIME",
    validThrough,
    applicationUrl: TEL,
    salaryDisclosed: true,
    salaryMin: 15_000,
    salaryMax: 20_000,
    salaryUnit: "MONTH",
    schemaEligible: true,
    openingsCount: 1,
    remotePolicy: "onsite" as const,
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
    label: "seed-chennai-job-shanvi-okok-taxi-telecaller-guindy",
  });
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
