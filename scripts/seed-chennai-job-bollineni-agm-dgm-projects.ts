/**
 * AGM/DGM — Projects, Bollineni Group.
 * Note 15 Dec 2026. One printed title. B.Tech Civil. 20+ years.
 * High-rise residential, G+15 and above, Mivan, commencement to execution.
 * CTC ₹20–25 LPA. Work: Sithalapakkam, Perumbakkam, Chennai.
 * Email hr@bscpl.net. Phone 77021 77255.
 * No street, shift, or seat count. Salary unit YEAR.
 *
 * Dev:  `npm run db:seed:chennai-job:bollineni-agm-dgm-projects`
 * Live: `npm run db:seed:chennai-job:bollineni-agm-dgm-projects:live`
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

const EMPLOYER_SLUG = "bollineni-group";
const EMPLOYER_NAME = "Bollineni Group";
const EMAIL = "hr@bscpl.net";
const PHONE = "7702177255";
const PHONE_DISPLAY = "77021 77255";
const TEL = `tel:+91${PHONE}`;
const JOB_SLUG =
  "agm-dgm-projects-bollineni-group-sithalapakkam-perumbakkam-december-2026";
const EMAIL_APPLY = `mailto:${EMAIL}?subject=${encodeURIComponent(
  "Application - AGM/DGM Projects - Bollineni Group",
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
        ilike(jobPostings.body, `%${EMAIL}%`),
        ilike(jobPostings.applicationUrl, `%${EMAIL}%`),
        ilike(jobPostings.body, `%${PHONE}%`),
        ilike(jobPostings.body, `%${PHONE_DISPLAY}%`),
        ilike(jobPostings.applicationUrl, `%${PHONE}%`),
        eq(jobPostings.slug, JOB_SLUG),
      ),
    );

  const other = matches.filter((row) => row.slug !== JOB_SLUG);
  if (other.length > 0) {
    console.log("[seed-job] Same email or phone already on another listing. Skipping.");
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
**${EMPLOYER_NAME}** is hiring an **AGM/DGM — Projects** for **Sithalapakkam and Perumbakkam, Chennai**. The note gives one title, one qualification, and one salary range.

Qualification is **B.Tech Civil**. Experience is **20 years and above**, handling **high-rise residential projects (G+15 and above)** from **commencement to execution**, with **Mivan technology**.

Annual CTC is **₹20 lakh to ₹25 lakh** (20 to 25 LPA).

The note does not print a door number, a shift, or a seat count.

## Role at a glance

| | |
| --- | --- |
| **Role** | AGM/DGM — Projects |
| **Employer** | ${EMPLOYER_NAME} |
| **Place** | Sithalapakkam, Perumbakkam, Chennai |
| **Qualification** | B.Tech — Civil |
| **Experience** | 20 years and above. High-rise residential, G+15 and above, Mivan technology, commencement to execution |
| **Pay** | ₹20–25 LPA |

## How to apply

Email **[${EMAIL}](${EMAIL_APPLY})**.

Call **[${PHONE_DISPLAY}](${TEL})**.

Mention that you saw the opening on **MyChennaiCity jobs**.

**Safety note:** Do **not** pay any upfront registration or security fee. Use only **${EMAIL}** and **${PHONE_DISPLAY}**.

## Common questions

### What is the pay?

**₹20 lakh to ₹25 lakh a year** (20 to 25 LPA).

### Who can apply?

**B.Tech Civil**, with **20 years and above** in high-rise residential projects of **G+15 and above**, from commencement to execution, using **Mivan technology**.

### Where is the job?

**Sithalapakkam, Perumbakkam, Chennai.** The note does not print a door number.

### How do I apply?

Email **${EMAIL}**, or call **${PHONE_DISPLAY}**.
`.trim();

  const values = {
    employerId,
    cityId: city.id,
    slug: JOB_SLUG,
    title: "AGM/DGM — Projects (Bollineni Group, Sithalapakkam & Perumbakkam)",
    body,
    locationLabel: "Sithalapakkam, Perumbakkam, Chennai",
    status: "open" as const,
    employmentType: null,
    validThrough,
    applicationUrl: EMAIL_APPLY,
    salaryDisclosed: true,
    salaryMin: 2_000_000,
    salaryMax: 2_500_000,
    salaryUnit: "YEAR",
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
    label: "seed-chennai-job-bollineni-agm-dgm-projects",
  });
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
