/**
 * KYC Agent — Manipal group. Form said all locations in Chennai.
 * Flyer says across Tamil Nadu / All Over Tamil Nadu.
 * Received 19 Dec 2026. One role. Freshers and experienced.
 * Form: full-time, fieldwork. Smartphone and bike mandatory.
 * Flyer: 10+2 / Intermediate / Graduation, basic English, Android phone, bike,
 * travel and customer visits. Earnings ₹30,000–₹40,000 per month (Commission Based).
 * Commission based, so structured salary stays undisclosed.
 * Phone icon 9110508337 is the apply button. No WhatsApp printed. No timings.
 * Not featured — no single area hub.
 *
 * Flyer: `public/images/listings/manipal-group-kyc-agent-chennai-december-2026.jpg`
 *
 * Dev:  `npm run db:seed:chennai-job:manipal-group-kyc-agent`
 * Live: `npm run db:seed:chennai-job:manipal-group-kyc-agent:live`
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

const EMPLOYER_SLUG = "manipal-group";
const EMPLOYER_NAME = "Manipal group";
const JOB_SLUG = "kyc-agent-manipal-group-chennai-december-2026";
const PHONE = "9110508337";
const PHONE_DISPLAY = "91105 08337";
const TEL = `tel:+91${PHONE}`;
const FLYER_IMAGE =
  "/images/listings/manipal-group-kyc-agent-chennai-december-2026.jpg";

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
![KYC Agents Required flyer — Tamil Nadu](${FLYER_IMAGE})

**${EMPLOYER_NAME}** is hiring a **KYC Agent**. The form says the place is **all locations in Chennai**. The flyer says **across Tamil Nadu** and **All Over Tamil Nadu**. The flyer does not print the company name. **${EMPLOYER_NAME}** is the name on the form.

The form says the job is **full-time** and **fieldwork**. **Fresher or experienced** people can apply. The flyer says the same.

Earnings on the flyer are **₹30,000 – ₹40,000 per month (Commission Based)**. The form says **30k to 40k based on performance**. Because the pay is commission based, the structured salary on this page stays undisclosed.

Timings are not printed. No street or seat count is printed.

## Eligibility (as printed on the flyer)

- Qualification: **10+2 / Intermediate / Graduation**
- Basic English communication skills
- Must have a **Smartphone (Android)**
- Must have a **Two-Wheeler (Bike)**
- Smart working and good communication skills
- Willingness to travel and visit customers
- **Freshers and experienced** candidates can apply

## Job responsibilities (as printed)

- Customer KYC verification
- Customer document collection and verification
- Field visits and customer onboarding
- Complete KYC processes as per company guidelines

## Role at a glance

| | |
| --- | --- |
| **Role** | KYC Agent |
| **Employer** | ${EMPLOYER_NAME} |
| **Place** | Form: all locations in Chennai. Flyer: all over Tamil Nadu |
| **Job type** | Full-time, fieldwork |
| **Who can apply** | Freshers and experienced. 10+2, Intermediate, or Graduation. Android phone and bike |
| **Pay** | ₹30,000–₹40,000 per month, commission based |
| **Timings** | Not printed |

## How to apply

Call **[${PHONE_DISPLAY}](${TEL})**. The flyer shows a phone icon. It does not say WhatsApp.

Mention that you saw the opening on **MyChennaiCity jobs**.

**Safety note:** Do **not** pay any upfront registration or security fee. The only number on the flyer is **${PHONE_DISPLAY}**. Commission-based earnings are not a fixed salary until the company confirms the offer in writing.

## Common questions

### What is the pay?

The flyer prints **₹30,000 to ₹40,000 per month** and says **Commission Based**. The form says the same range is based on performance.

### Who can apply?

**Freshers and experienced** candidates. Qualification is **10+2, Intermediate, or Graduation**. You need an **Android smartphone** and a **bike**, basic English, and a willingness to travel and visit customers.

### Where is the job?

The form says **all locations in Chennai**. The flyer says **all over Tamil Nadu**. No street is printed.

### How do I apply?

Call **${PHONE_DISPLAY}**.
`.trim();

  const values = {
    employerId,
    cityId: city.id,
    slug: JOB_SLUG,
    title: "KYC Agent — Manipal group (Chennai and Tamil Nadu)",
    body,
    locationLabel: "Chennai and across Tamil Nadu",
    status: "open" as const,
    employmentType: "FULL_TIME",
    validThrough,
    applicationUrl: TEL,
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
    label: "seed-chennai-job-manipal-group-kyc-agent",
  });
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
