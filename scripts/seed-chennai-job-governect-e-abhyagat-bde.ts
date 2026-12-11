/**
 * Business Development Executive — e-Abhyagat Online, Governect Digital System.
 * Note received 6 Dec 2026. Two seats, one role:
 * 1 Sholinganallur, 1 Tambaram. Annual CTC ₹2.50–₹3.00 lakh.
 * Petrol/travel allowance, incentives, PF, and ESIC stay in the body.
 * Resume: hr.governectds@gmail.com. Call: 93732 34398.
 *
 * The apply URL is mailto plus a #wa.me/91… fragment so the live job template
 * (which only reads a phone from the apply URL) shows Email and Call together.
 * The body also has a real tel: link for the same number.
 *
 * Dev:  `npm run db:seed:chennai-job:governect-e-abhyagat-bde`
 * Live: `npm run db:seed:chennai-job:governect-e-abhyagat-bde:live`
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

const EMPLOYER_SLUG = "governect-digital-system";
const EMPLOYER_NAME = "Governect Digital System";
const PROJECT = "e-Abhyagat Online";
const PHONE = "9373234398";
const PHONE_DISPLAY = "93732 34398";
const EMAIL = "hr.governectds@gmail.com";
const TEL = `tel:+91${PHONE}`;

type RoleSeed = {
  slug: string;
  title: string;
  place: string;
  locationLabel: string;
};

const ROLES: RoleSeed[] = [
  {
    slug: "business-development-executive-e-abhyagat-governect-sholinganallur-december-2026",
    title: "Business Development Executive — e-Abhyagat (Sholinganallur)",
    place: "Sholinganallur",
    locationLabel: "Sholinganallur, Chennai",
  },
  {
    slug: "business-development-executive-e-abhyagat-governect-tambaram-december-2026",
    title: "Business Development Executive — e-Abhyagat (Tambaram)",
    place: "Tambaram",
    locationLabel: "Tambaram, Chennai",
  },
];

function mailApply(place: string) {
  const subject = encodeURIComponent(
    `Application - Business Development Executive - e-Abhyagat (${place})`,
  );
  return `mailto:${EMAIL}?subject=${subject}#wa.me/91${PHONE}`;
}

function roleBody(role: RoleSeed): string {
  const sister = ROLES.find((other) => other.slug !== role.slug);
  const sisterLine = sister
    ? `The other seat is in **${sister.place}**: [${sister.title}](/chennai-jobs/${sister.slug}).`
    : "";
  const apply = `mailto:${EMAIL}?subject=${encodeURIComponent(
    `Application - Business Development Executive - e-Abhyagat (${role.place})`,
  )}`;

  return `
**${EMPLOYER_NAME}** is hiring a **Business Development Executive** for **${PROJECT}** in **${role.place}, Chennai**. This note is for **1 seat** in ${role.place}. ${sisterLine}

This is a company field role. It is not a government appointment. ${EMPLOYER_NAME} describes itself as a Mumbai-based technology company working on government and e-governance projects. **${PROJECT}** is their online information and management initiative for PGs, hostels, lodges, and other accommodation establishments — digital registration, information management, and regulatory compliance, as stated in the note.

Annual CTC is **₹2,50,000 to ₹3,00,000** (₹2.50 lakh to ₹3.00 lakh). A fixed monthly petrol/travel allowance, performance-based incentives, and PF and ESIC (as applicable) were named separately. The note does not print the allowance amount or the incentive amount, so those are not added into the CTC band. No street address is printed.

## Role at a glance

| | |
| --- | --- |
| **Role** | Business Development Executive |
| **Project** | ${PROJECT} |
| **Employer** | ${EMPLOYER_NAME} |
| **Seat** | 1 in ${role.place}, Chennai |
| **Pay** | ₹2.50 lakh – ₹3.00 lakh annual CTC |
| **Also stated** | Fixed monthly petrol/travel allowance, performance incentives, PF, ESIC |
| **Type** | Full-time, field, 6 days a week |
| **Who they want** | Graduate, or minimum 12th pass. Immediate joiner preferred |
| **Mandatory** | Own a two-wheeler and hold a valid driving licence |

## What the work is

- Daily field visits to PGs, hostels, lodges, and other accommodation establishments in the assigned territory
- Meet owners and managers and explain ${PROJECT}, its purpose, benefits, and registration process
- Generate leads and build relationships with accommodation owners
- Onboard establishments onto the ${PROJECT} portal
- Help owners and staff with registration, documentation, and first use of the platform
- Follow up so onboarding sticks and the establishment keeps using it
- Keep daily visit reports, lead records, and onboarding targets
- Coordinate with the company team on field work and project implementation

Candidates must be willing to travel extensively inside ${role.place}.

## Who can apply

- Graduate, or minimum **12th pass**
- Good communication and convincing skills
- Field sales, business development, or customer onboarding experience is preferred
- Must own a **two-wheeler** and hold a valid **driving licence**
- Comfortable with extensive daily field travel
- Basic smartphone and computer knowledge
- Local area knowledge is an advantage
- **Immediate joiner** preferred

They describe the fit as a self-motivated, target-oriented person who likes meeting people, explaining a digital process, and building relationships with business owners.

- **Benefits:** Fixed monthly petrol/travel allowance (amount not stated), performance-based incentives, PF and ESIC as applicable

## How to apply

Email your resume to **[${EMAIL}](${apply})**. Use the subject for the **${role.place}** seat.

Or call **[${PHONE_DISPLAY}](${TEL})**.

Say you are applying for the Business Development Executive role on ${PROJECT} in ${role.place}, and that you saw it on **MyChennaiCity jobs**.

This page is compiled from the hiring note. It is not the employer’s own careers page. Confirm the CTC, the petrol allowance, the incentive, and the territory before you join.

**Safety note:** Do **not** pay registration or security fees to third parties — verify you are dealing with ${EMPLOYER_NAME}. The contact email on the note is a Gmail address.

## Common questions

### What is the salary?

**₹2,50,000 to ₹3,00,000 a year** (CTC). Petrol/travel allowance, performance incentives, PF, and ESIC were named separately. Amounts for the allowance and the incentive were not printed.

### Where is the seat?

**${role.place}, Chennai.** One seat. The work is field visits inside that territory. No street was printed.

### Who can apply?

A graduate, or someone who has passed 12th. A two-wheeler and a driving licence are mandatory. An immediate joiner is preferred.

### How do I apply?

Email **${EMAIL}**, or call **${PHONE_DISPLAY}**.
`.trim();
}

async function main() {
  const slugs = new Set(ROLES.map((role) => role.slug));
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
        ilike(jobPostings.body, `%${EMAIL}%`),
      ),
    );

  const other = matches.filter((row) => !slugs.has(row.slug));
  if (other.length > 0) {
    console.log("[seed-job] Same phone or email already on another listing. Skipping.");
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

  const now = new Date();
  const validThrough = new Date(now);
  validThrough.setDate(validThrough.getDate() + 90);

  for (const role of ROLES) {
    const [existingJob] = await db
      .select({ id: jobPostings.id })
      .from(jobPostings)
      .where(and(eq(jobPostings.cityId, city.id), eq(jobPostings.slug, role.slug)))
      .limit(1);

    const values = {
      employerId,
      cityId: city.id,
      slug: role.slug,
      title: role.title,
      body: roleBody(role),
      locationLabel: role.locationLabel,
      status: "open" as const,
      employmentType: "FULL_TIME",
      validThrough,
      applicationUrl: mailApply(role.place),
      salaryDisclosed: true,
      salaryMin: 250_000,
      salaryMax: 300_000,
      salaryUnit: "YEAR",
      schemaEligible: true,
      openingsCount: 1,
      remotePolicy: "field" as const,
      updatedAt: now,
    };

    if (existingJob) {
      await db
        .update(jobPostings)
        .set(values)
        .where(eq(jobPostings.id, existingJob.id));
      console.log("[seed-job] Refreshed:", role.slug);
    } else {
      await db.insert(jobPostings).values({
        ...values,
        publishedAt: now,
        createdAt: now,
      });
      console.log("[seed-job] Inserted:", role.slug);
    }
  }

  console.log("[seed-job] Done:", ROLES.map((role) => `/chennai-jobs/${role.slug}`).join("\n"));
  await finishListingSeedLive({
    jobSlug: ROLES[0]?.slug,
    label: "seed-governect-e-abhyagat-bde",
  });
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
