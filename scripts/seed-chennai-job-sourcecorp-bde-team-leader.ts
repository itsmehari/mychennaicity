/**
 * SOURCECORP Solution Private Limited — Business Development Executive & Team Leader.
 * Poster (Nov 2026): one headline, 2+ years, resume to hr@sourcecorp.in.
 * Job description PDF: BDE only; freshers and experienced; ₹15,000–₹50,000 / month;
 * incentives up to ₹25,000; phones 9962183131 and 7845225571;
 * No 7-733, D Sector, Anna Nagar West Extension, Chennai 600101.
 * Two titles on one URL, and the documents disagree on experience, so JobPosting stays off.
 *
 * Flyer: `public/images/listings/sourcecorp-bde-team-leader-hiring-chennai-november-2026.png`
 *
 * Dev:  `npm run db:seed:chennai-job:sourcecorp-bde-team-leader`
 * Live: `npm run db:seed:chennai-job:sourcecorp-bde-team-leader:live`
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

const EMPLOYER_SLUG = "sourcecorp-solution";
const EMPLOYER_NAME = "SOURCECORP Solution Private Limited";
const WEBSITE = "https://sourcecorp.in";
const FLYER =
  "/images/listings/sourcecorp-bde-team-leader-hiring-chennai-november-2026.png";
const JOB_SLUG =
  "business-development-executive-team-leader-sourcecorp-anna-nagar-november-2026";
const EMAIL = "hr@sourcecorp.in";
const PHONE_PRIMARY = "9962183131";
const PHONE_PRIMARY_DISPLAY = "99621 83131";
const PHONE_SECONDARY = "7845225571";
const PHONE_SECONDARY_DISPLAY = "78452 25571";
const TEL_PRIMARY = `tel:+91${PHONE_PRIMARY}`;
const TEL_SECONDARY = `tel:+91${PHONE_SECONDARY}`;
const LOCATION_LABEL =
  "No 7-733, D Sector, Anna Nagar West Extension, Chennai 600101";
const MAPS =
  "https://www.google.com/maps/search/?api=1&query=No+7-733+D+Sector+Anna+Nagar+West+Extension+Chennai+600101";
/** 30 days from the 29 Nov 2026 post, through 11:59 PM IST. */
const VALID_THROUGH = new Date("2026-12-29T23:59:59+05:30");

const APPLY_MAIL = `mailto:${EMAIL}?subject=${encodeURIComponent(
  "Application — Business Development Executive & Team Leader — SOURCECORP",
)}`;
const WA_APPLY = `https://wa.me/91${PHONE_PRIMARY}?text=${encodeURIComponent(
  "Hello SOURCECORP, I want to apply for Business Development Executive & Team Leader. I saw this opening on MyChennaiCity.",
)}`;

const body = `
![SOURCECORP Solution Private Limited — We're hiring a Business Development Executive and Team Leader](${FLYER})

**${EMPLOYER_NAME}** is hiring a **Business Development Executive** and **Team Leader** in **Anna Nagar West Extension, Chennai**. The poster and the job description do not use the same experience line. Both are quoted below.

This page keeps both titles together. The job description is written for the Business Development Executive. It does not use the words Team Leader.

## Role at a glance

| | |
| --- | --- |
| **Poster headline** | Business Development Executive & Team Leader |
| **Job description title** | Business Development Executive (BDE) |
| **Employer** | ${EMPLOYER_NAME} |
| **Address on the job description** | ${LOCATION_LABEL} |
| **Poster experience** | 2+ years in a similar field |
| **Job description experience** | Freshers and experienced candidates are encouraged to apply |
| **Education** | Any degree |
| **Languages** | Tamil and English, spoken and written |
| **Pay on the job description** | ₹15,000 to ₹50,000 per month. It says the figure may vary for candidates with relevant experience in the same field. |
| **Incentive** | Up to ₹25,000, based on performance |
| **Open through** | 29 December 2026, 11:59 PM IST |

The poster does not print a rupee figure, a street, a phone number, or a vacancy count. Hours and full-time or part-time are not stated on either document.

## What the poster asks for

- 2+ years experience in a similar field
- Lead generation, customer handling, and target achievement
- Strong leadership, communication, and teamwork skills
- Send a resume to **[${EMAIL}](${APPLY_MAIL})**
- The buttons on this page open WhatsApp and a call to **[${PHONE_PRIMARY_DISPLAY}](${TEL_PRIMARY})**

## What the job description says

The Business Development Executive is described as the person who finds leads, builds client relationships, and closes sales.

**Lead generation.** Research leads. Use cold calling, referrals, and digital platforms.

**Clients.** Contact people by phone, email, and meetings. Present SOURCECORP’s services. Keep existing clients, seek repeat business, and hold an 80%+ client retention rate. Collect feedback every month.

**Relationships.** Follow up, and aim for 30% of monthly revenue from existing clients.

**Reporting.** Keep sales records. Update 3–5 new leads a day in the CRM or shared sheet. Review a pipeline of at least 20 active leads with the manager each week. Review the monthly target in the first week of the next month.

**Qualifications.** Any degree. Freshers and experienced candidates. Tamil and English, spoken and written. Basic MS Office, email, and digital lead follow-up.

**Benefits as printed.** A company laptop, internet support, and the tools the role needs. Incentives up to ₹25,000 based on performance. A practical learning environment in business development and client handling.

## Where

The job description prints **[${LOCATION_LABEL}](${MAPS})**. The poster does not print a street. It names SOURCECORP Solution Private Limited and points candidates to the resume mailbox.

Company site as printed: [${WEBSITE}](${WEBSITE}).

## How to apply

Use the **Apply on WhatsApp** and **Call** buttons on this page. Both reach **[${PHONE_PRIMARY_DISPLAY}](${TEL_PRIMARY})**, the first number on the job description. WhatsApp opens with a short message you can send.

The poster still asks for a resume at **[${EMAIL}](${APPLY_MAIL})**. The second number on the job description is **[${PHONE_SECONDARY_DISPLAY}](${TEL_SECONDARY})**.

Mention that you saw the opening on **MyChennaiCity jobs**.

**Safety note:** Do not pay a registration fee to a third party. Confirm you are writing to ${EMPLOYER_NAME}.

This page is compiled from the hiring poster and the company’s job description. It is not the employer’s own careers page. Confirm which experience line applies to you, the pay, and the joining place with HR before you share documents.

## Common questions

### How many years does SOURCECORP ask for?

The poster says **2+ years in a similar field** for Business Development Executive and Team Leader. The job description says **freshers and experienced candidates** are encouraged to apply for the Business Development Executive. This listing does not choose between those lines.

### What is the salary?

The job description prints **₹15,000 to ₹50,000 per month**, and says it may vary for candidates with relevant experience in the same field. Incentives are printed as **up to ₹25,000** based on performance. The poster does not print a rupee figure.

### Where is the office?

The job description prints **No 7-733, D Sector, Anna Nagar West Extension, Chennai 600101**. The poster does not print a street.

### How do I apply?

Use the WhatsApp and Call buttons. They reach ${PHONE_PRIMARY_DISPLAY}. You can also email ${EMAIL}, or call ${PHONE_SECONDARY_DISPLAY}. The company site printed on the job description is ${WEBSITE}.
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
        ilike(jobPostings.body, `%${EMAIL}%`),
        ilike(jobPostings.body, `%${PHONE_PRIMARY}%`),
        ilike(jobPostings.body, `%${PHONE_SECONDARY}%`),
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
  const stillOpen = VALID_THROUGH.getTime() > now.getTime();

  const values = {
    employerId,
    cityId: city.id,
    slug: JOB_SLUG,
    title:
      "Business Development Executive & Team Leader — SOURCECORP (Anna Nagar West Extension, Chennai)",
    body,
    locationLabel: LOCATION_LABEL,
    status: (stillOpen ? "open" : "closed") as "open" | "closed",
    employmentType: null,
    validThrough: VALID_THROUGH,
    applicationUrl: WA_APPLY,
    salaryDisclosed: true,
    salaryMin: 15_000,
    salaryMax: 50_000,
    salaryUnit: "MONTH",
    schemaEligible: false,
    remotePolicy: "unspecified",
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

  console.log(
    "[seed-job] Detail:",
    `https://mychennaicity.in/chennai-jobs/${JOB_SLUG}`,
  );
  await finishListingSeedLive({
    jobSlug: JOB_SLUG,
    label: "seed-sourcecorp-bde-team-leader",
  });
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
