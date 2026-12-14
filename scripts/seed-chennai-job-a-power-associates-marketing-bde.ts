/**
 * Marketing & Business Development Executive — A Power Associates, Chennai.
 * Flyer 12 Dec 2026. Office, 9:00 AM–6:00 PM. Experience 0–3 years.
 * The flyer asks for a female candidate. One title.
 * No rupee figure, no seat count, no website.
 * Office: Old No. 60, New No. 5/60, Magazine Road, Butt Road,
 * St Thomas Mount, Chennai 600016.
 * Email: apowerassociates.mktg@gmail.com
 * WhatsApp by language: Hindi 90925 41617, Tamil 78458 64241, English 63804 03750.
 * Apply button is the email. The three WhatsApp lines stay in the body.
 * No tel: link, so the page does not collapse them into one Call button.
 *
 * Dev:  `npm run db:seed:chennai-job:a-power-associates-marketing-bde`
 * Live: `npm run db:seed:chennai-job:a-power-associates-marketing-bde:live`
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

const EMPLOYER_SLUG = "a-power-associates";
const EMPLOYER_NAME = "A Power Associates";
const EMAIL = "apowerassociates.mktg@gmail.com";
const JOB_SLUG =
  "marketing-business-development-executive-a-power-associates-chennai-december-2026";
const FLYER_IMAGE =
  "/images/listings/a-power-associates-marketing-bde-chennai-december-2026.jpg";
const LOCATION_LABEL =
  "Old No. 60, New No. 5/60, Magazine Road, Butt Road, St Thomas Mount 600016, Chennai";
const MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=Old+No+60+New+No+5/60+Magazine+Road+Butt+Road+St+Thomas+Mount+Chennai+600016";
const EMAIL_APPLY = `mailto:${EMAIL}?subject=${encodeURIComponent(
  "Application - Marketing and Business Development Executive - A Power Associates",
)}`;

const WHATSAPP = [
  { language: "Hindi", display: "90925 41617", digits: "919092541617" },
  { language: "Tamil", display: "78458 64241", digits: "917845864241" },
  { language: "English", display: "63804 03750", digits: "916380403750" },
] as const;

function waHref(digits: string): string {
  const text = encodeURIComponent(
    "Hello, I am applying for Marketing and Business Development Executive at A Power Associates. I saw the opening on MyChennaiCity jobs.",
  );
  return `https://wa.me/${digits}?text=${text}`;
}

async function main() {
  const phoneNeedles = WHATSAPP.flatMap((row) => [
    ilike(jobPostings.body, `%${row.digits.slice(2)}%`),
    ilike(jobPostings.body, `%${row.display}%`),
    ilike(jobPostings.applicationUrl, `%${row.digits}%`),
  ]);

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
        eq(jobPostings.slug, JOB_SLUG),
        ...phoneNeedles,
      ),
    );

  const other = matches.filter((row) => row.slug !== JOB_SLUG);
  if (other.length > 0) {
    console.log(
      "[seed-job] Same email or phone already on another listing. Skipping.",
    );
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

  const whatsappLines = WHATSAPP.map(
    (row) =>
      `- **${row.language}:** [${row.display}](${waHref(row.digits)})`,
  ).join("\n");

  const body = `
![A Power Associates hiring flyer — Marketing and Business Development Executive, Chennai](${FLYER_IMAGE})

**${EMPLOYER_NAME}** (Apower) is hiring a **Marketing & Business Development Executive** at **St Thomas Mount, Chennai 600016**. The flyer says they are **seeking a female** candidate for this marketing role. The work is **from the office**, **9:00 AM to 6:00 PM**.

The office address is **Old No. 60, New No. 5/60, Magazine Road, Butt Road, St Thomas Mount, Chennai 600016**. [Map](${MAPS_URL}).

The company describes its work as events, exhibitions, interiors, and promotional activities. The flyer does not print a salary, a website, a weekly off, or a seat count.

This page is compiled from the hiring flyer.

## Role at a glance

| | |
| --- | --- |
| **Role** | Marketing & Business Development Executive |
| **Employer** | ${EMPLOYER_NAME} |
| **Place** | Old No. 60, New No. 5/60, Magazine Road, Butt Road, St Thomas Mount, Chennai 600016 |
| **Work mode** | Work from office |
| **Hours** | 9:00 AM – 6:00 PM |
| **Who they want** | A female candidate. Graduate in any discipline. 0–3 years in marketing or business development |
| **Pay** | Not printed. The flyer names a competitive salary and performance-based incentives |

## What you will do

- Client relationship management and engagement
- Lead generation and business development
- Coordination with design and production teams
- Proposal development and presentation
- Client follow-up and project management

## Qualifications

- Graduate in any discipline
- 0–3 years of experience in marketing or business development
- Strong communication and interpersonal skills
- Proficiency in MS Office and digital tools
- Proactive attitude with good organizational skills

## What they also name

- Competitive salary and performance-based incentives
- Career growth and professional development
- A collaborative and supportive work environment

The flyer does not print the salary amount or the incentive amount.

## How to apply

Email **[${EMAIL}](${EMAIL_APPLY})**.

WhatsApp, by the language on the flyer:

${whatsappLines}

Mention that you saw the opening on **MyChennaiCity jobs**.

**Safety note:** Do **not** pay any upfront registration or security fee. Use only **${EMAIL}** and the three WhatsApp numbers printed above.

## Common questions

### What is the pay?

The flyer does not print a salary. It names a competitive salary and performance-based incentives, without amounts.

### Who can apply?

The flyer says they are seeking a **female** candidate. A **graduate in any discipline**, with **0 to 3 years** in marketing or business development. MS Office, digital tools, communication, and organization are listed.

### Where is the job, and what are the hours?

**Old No. 60, New No. 5/60, Magazine Road, Butt Road, St Thomas Mount, Chennai 600016**. [Map](${MAPS_URL}). **Work from office**, **9:00 AM to 6:00 PM**. The flyer does not name the weekly off.

### How do I apply?

Email **${EMAIL}**, or WhatsApp the language line on the flyer: Hindi **90925 41617**, Tamil **78458 64241**, English **63804 03750**.
`.trim();

  const values = {
    employerId,
    cityId: city.id,
    slug: JOB_SLUG,
    title:
      "Marketing & Business Development Executive (A Power Associates, St Thomas Mount)",
    body,
    locationLabel: LOCATION_LABEL,
    status: "open" as const,
    employmentType: "FULL_TIME",
    validThrough,
    applicationUrl: EMAIL_APPLY,
    salaryDisclosed: false,
    salaryMin: null,
    salaryMax: null,
    salaryUnit: null,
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
    label: "seed-chennai-job-a-power-associates-marketing-bde",
  });
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
