/**
 * Team Leader (TL) — telesales and field sales — Ayyappar Solutions Private Limited.
 * Source note (4 Dec 2026): ₹25,000–₹30,000/month (performance-linked);
 * manage sales executives; ASPL products; min 10 team members;
 * team target 250 sales/month; any degree preferred; sales or team management
 * experience preferred. Contact 76958 41317; info@ayyapparsolutions.com.
 * Street and vacancy count not stated. English only.
 *
 * Dev:  `npm run db:seed:chennai-job:ayyappar-solutions-team-leader`
 * Live: `npm run db:seed:chennai-job:ayyappar-solutions-team-leader:live`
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

const EMPLOYER_SLUG = "ayyappar-solutions-pvt-ltd";
const EMPLOYER_NAME = "Ayyappar Solutions Private Limited";
const JOB_SLUG = "team-leader-telesales-field-sales-ayyappar-solutions-chennai-december-2026";
const PHONE = "7695841317";
const PHONE_DISPLAY = "76958 41317";
const EMAIL = "info@ayyapparsolutions.com";
const TEL = `tel:+91${PHONE}`;
const EMAIL_APPLY = `mailto:${EMAIL}?subject=${encodeURIComponent(
  "Application — Team Leader — Ayyappar Solutions",
)}`;
const WA_APPLY = `https://wa.me/91${PHONE}?text=${encodeURIComponent(
  "Hi, I saw the Team Leader (telesales and field sales) opening at Ayyappar Solutions Private Limited on MyChennaiCity jobs. I would like to apply.",
)}`;

const SISTER_LINKS = `
- [Telecalling Executive (Work From Home)](/chennai-jobs/telecalling-executive-work-from-home-ayyappar-solutions-chennai)
- [Field Sales Executive](/chennai-jobs/field-sales-executive-ayyappar-solutions-chennai)
- [HR Executive](/chennai-jobs/hr-executive-ayyappar-solutions-chennai)
`.trim();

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
**${EMPLOYER_NAME}** is hiring an experienced and motivated **Team Leader (TL)** to manage **telesales and field sales** teams, monitor performance, and achieve business targets in **Chennai**.

Pay is **₹25,000 to ₹30,000 per month**, **performance-linked**, as stated. The note does not print a street address or how many TL seats are open.

## Role at a glance

| | |
| --- | --- |
| **Role** | Team Leader (TL) |
| **Employer** | ${EMPLOYER_NAME} |
| **Scope** | Telesales and field sales teams |
| **Pay** | ₹25,000–₹30,000 / month (performance-linked) |
| **Qualification** | Any degree preferred |
| **Experience** | Previous sales or team management experience preferred |
| **Team size** | Minimum **10** team members |
| **Team target** | **250** sales per month (team target) |
| **Place** | Chennai (no street printed) |

Hours, shift, and full-time vs contract are not in the note.

## Job description

We are looking for experienced and motivated Team Leaders to manage telesales and field sales teams, monitor performance and achieve business targets.

### Roles & responsibilities

- Manage and supervise a team of sales executives
- Recruit and support team members
- Train employees about **ASPL products** and sales processes
- Monitor daily team sales performance
- Allocate targets and monitor achievements
- Conduct daily team meetings
- Support employees in lead conversion
- Prepare daily, weekly and monthly performance reports
- Coordinate with HR and management
- Maintain team discipline and employee retention

### Requirements

- Any degree preferred
- Previous sales or team management experience preferred
- Strong leadership and communication skills
- Ability to manage and motivate a team
- Target-oriented mindset

## How to apply

- **Phone / WhatsApp:** **[${PHONE_DISPLAY}](${TEL})** · [WhatsApp apply](${WA_APPLY})
- **Email:** **[${EMAIL}](${EMAIL_APPLY})**

Say you are applying for the Team Leader role, and that you saw it on **MyChennaiCity jobs**.

This page is compiled from the hiring note. It is not the employer’s own careers page. Confirm pay (including performance-linked parts), workplace, and targets before you join.

**Safety note:** Do **not** pay registration or security fees to third parties — verify you are dealing with ${EMPLOYER_NAME}.

## Other openings from this employer on MyChennaiCity

These use a different contact number on an earlier flyer (**74183 56713**):

${SISTER_LINKS}

## Common questions

### What is the salary?

**₹25,000 to ₹30,000 per month**, performance-linked, as stated.

### What does the team look like?

Minimum **10** team members. Team target is **250 sales per month**.

### Where is the job?

**Chennai.** The note does not print a street or door number.

### How do I apply?

Call or WhatsApp **${PHONE_DISPLAY}**, or email **${EMAIL}**.
`.trim();

  const values = {
    employerId,
    cityId: city.id,
    slug: JOB_SLUG,
    title:
      "Team Leader — telesales & field sales (Ayyappar Solutions · Chennai)",
    body,
    locationLabel: "Chennai",
    status: "open" as const,
    employmentType: null,
    validThrough,
    applicationUrl: WA_APPLY,
    salaryDisclosed: true,
    salaryMin: 25_000,
    salaryMax: 30_000,
    salaryUnit: "MONTH",
    schemaEligible: true,
    openingsCount: 1,
    remotePolicy: "unspecified" as const,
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
    label: "seed-ayyappar-solutions-team-leader",
  });
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});